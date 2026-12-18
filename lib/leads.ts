import "server-only"
import { db } from "./studio-db"
import { createHash, randomBytes, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"
import { z } from "zod"
import { leadStages, meetingTypes, projectTypes, todayInNepal, visitFee } from "./consultation"

export const booking = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(90),
  phone: z.string().trim().regex(/^\+?[\d ()-]{7,24}$/).refine(
    value => /^\d{7,15}$/.test(value.replace(/\D/g, "")), "Check the phone number."
  ),
  email: z.string().trim().email("Check your email address.").max(254).or(z.literal("")),
  meeting: z.enum(meetingTypes),
  project: z.enum(projectTypes),
  location: z.string().trim().min(2, "Please enter the project location.").max(180),
  preferred: z.string().date().refine(date => date >= todayInNepal(), "Choose today or a future date."),
  message: z.string().trim().max(2000),
})

export function addLead(data: z.infer<typeof booking>, customerId?: number) {
  const sql = db()
  const recent = sql.prepare("SELECT count(*) AS total FROM leads WHERE phone = ? AND created >= datetime('now','-10 minutes')")
    .get(data.phone)
  if (Number(recent?.total) >= 5) return false
  sql.exec("BEGIN IMMEDIATE")
  try {
    const { lastInsertRowid } = sql.prepare(`INSERT INTO leads (name, phone, email, meeting, project, location, preferred, message, fee)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(data.name, data.phone, data.email, data.meeting,
        data.project, data.location, data.preferred, data.message, data.meeting === "Site visit" ? visitFee : "")
    if (customerId) {
      sql.prepare("INSERT INTO customer_requests (lead_id, customer_id) VALUES (?, ?)").run(lastInsertRowid, customerId)
    }
    sql.exec("COMMIT")
    return true
  } catch (error) {
    sql.exec("ROLLBACK")
    throw error
  }
}

const sessionName = "sajawat_staff"
const hash = (value: string) => createHash("sha256").update(value).digest()
const sessionHash = (token: string) => hash(token + ":" + process.env.LEADS_ADMIN_PASSWORD).toString("hex")

export async function isStaff() {
  const token = (await cookies()).get(sessionName)?.value
  if (!token || !process.env.LEADS_ADMIN_PASSWORD) return false
  return Boolean(db().prepare("SELECT 1 FROM sessions WHERE token = ? AND expires > ?").get(sessionHash(token), Date.now()))
}

export async function signIn(password: string) {
  const secret = process.env.LEADS_ADMIN_PASSWORD
  if (!secret || secret.length < 16) return false
  const now = Date.now()
  const sql = db()
  sql.prepare("DELETE FROM attempts WHERE time < ?").run(now - 60000)
  if (Number(sql.prepare("SELECT count(*) AS total FROM attempts").get()?.total) >= 10) return false
  if (!timingSafeEqual(hash(secret), hash(password))) {
    sql.prepare("INSERT INTO attempts VALUES (?)").run(now)
    return false
  }
  const token = randomBytes(32).toString("hex")
  const maxAge = 8 * 3600
  sql.prepare("DELETE FROM sessions WHERE expires <= ?").run(now)
  sql.prepare("INSERT INTO sessions VALUES (?, ?)").run(sessionHash(token), now + maxAge * 1000)
  const jar = await cookies()
  jar.set(sessionName, token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/admin", maxAge,
  })
  return true
}

export async function signOut() {
  const jar = await cookies()
  const token = jar.get(sessionName)?.value
  if (token) db().prepare("DELETE FROM sessions WHERE token = ?").run(sessionHash(token))
  jar.set(sessionName, "", { path: "/admin", maxAge: 0 })
}

type Lead = z.infer<typeof booking> & {
  id: number, created: string, fee: string, status: string, followup: string, notes: string,
}

export async function getLeads(stage: string) {
  if (!(await isStaff())) throw new Error("Sign in required")
  return db().prepare("SELECT * FROM leads WHERE (? = '' OR status = ?) ORDER BY id DESC").all(stage, stage) as Lead[]
}

export async function updateLead(form: FormData) {
  if (!(await isStaff())) throw new Error("Sign in required")
  const data = z.object({
    id: z.coerce.number().int().positive(),
    status: z.enum(leadStages),
    followup: z.string().date().or(z.literal("")),
    notes: z.string().max(4000),
  }).parse(Object.fromEntries(form))
  db().prepare("UPDATE leads SET status = ?, followup = ?, notes = ? WHERE id = ?")
    .run(data.status, data.followup, data.notes, data.id)
}
