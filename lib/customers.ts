import "server-only"

import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"
import { z } from "zod"
import { all, batch, first, run } from "./studio-db"

export type Customer = {
  id: number
  name: string
  email: string
  created: string
  phone: string
  location: string
  project: string
  style: string
}

const cookie = "sajawat_customer"
const lifetime = 7 * 24 * 60 * 60
const digest = (value: string) => createHash("sha256").update(value).digest("hex")
const credentials = z.object({
  email: z.string().trim().toLowerCase().max(254).email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password.").max(128, "Use at most 128 characters."),
})
const registration = credentials.extend({
  name: z.string().trim().min(1, "Enter your name.").max(90, "Use at most 90 characters for your name."),
  password: credentials.shape.password.min(12, "Use at least 12 characters for your password."),
})

function passwordKey(password: string, salt: string) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, Buffer.from(salt, "hex"), 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 },
      (err, key) => err ? reject(err) : resolve(key))
  })
}

// Reserve the attempt before the asynchronous password work, including for unknown emails.
async function allowAttempt(email: string) {
  const now = Date.now()
  const identifier = digest(email)
  const [, result] = await batch(
    ["DELETE FROM customer_attempts WHERE time <= ?", now - 60_000],
    [`INSERT INTO customer_attempts (identifier, time)
    SELECT ?, ? WHERE (SELECT COUNT(*) FROM customer_attempts WHERE identifier = ?) < 8
    AND (SELECT COUNT(*) FROM customer_attempts) < 80`, identifier, now, identifier],
  )
  return result.changes === 1
}

async function startSession(customerId: number) {
  const jar = await cookies()
  const old = jar.get(cookie)?.value
  const token = randomBytes(32).toString("hex")
  const now = Date.now()
  await batch(
    ["DELETE FROM customer_sessions WHERE expires <= ? OR digest = ?", now, digest(old ?? "")],
    ["INSERT INTO customer_sessions (digest, customer_id, expires) VALUES (?, ?, ?)",
      digest(token), customerId, now + lifetime * 1000],
  )
  jar.set(cookie, token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: lifetime,
  })
}

const slowDown = "Too many attempts. Please wait a minute and try again."

export async function registerCustomer(form: FormData) {
  const parsed = registration.safeParse(Object.fromEntries(form))
  if (!parsed.success) return parsed.error.issues[0].message
  const { email, name, password } = parsed.data
  if (!(await allowAttempt(email))) return slowDown
  const salt = randomBytes(16).toString("hex")
  const key = await passwordKey(password, salt)
  const result = await run(`INSERT INTO customers (email, name, salt, password_hash)
    VALUES (?, ?, ?, ?) ON CONFLICT(email) DO NOTHING`, email, name, salt, key.toString("hex"))
  if (!result.changes) return "Couldn’t create an account with those details. Try logging in or use a different email."
  await startSession(Number(result.lastInsertRowid))
}

export async function loginCustomer(form: FormData) {
  const parsed = credentials.safeParse(Object.fromEntries(form))
  if (!parsed.success) return parsed.error.issues[0].message
  const { email, password } = parsed.data
  if (!(await allowAttempt(email))) return slowDown
  const record = await first("SELECT id, salt, password_hash FROM customers WHERE email = ?", email)
  const key = await passwordKey(password, record ? String(record.salt) : randomBytes(16).toString("hex"))
  if (!record || !timingSafeEqual(key, Buffer.from(String(record.password_hash), "hex"))) {
    return "The email or password is incorrect."
  }
  await startSession(Number(record.id))
}

export async function currentCustomer() {
  const token = (await cookies()).get(cookie)?.value
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null
  const record = await first<Customer>(`SELECT c.id, c.name, c.email, c.created,
    COALESCE(p.phone, '') AS phone, COALESCE(p.location, '') AS location,
    COALESCE(p.project, '') AS project, COALESCE(p.style, '') AS style
    FROM customers c
    JOIN customer_sessions s ON s.customer_id = c.id
    LEFT JOIN customer_profiles p ON p.customer_id = c.id
    WHERE s.digest = ? AND s.expires > ?`, digest(token), Date.now())
  return record ? { ...record } : null
}

export async function endCustomerSession() {
  const jar = await cookies()
  const token = jar.get(cookie)?.value
  if (token) await run("DELETE FROM customer_sessions WHERE digest = ?", digest(token))
  jar.delete(cookie)
}

type CustomerRequest = { id: number; project: string; meeting: string; preferred: string; location: string }

export async function savedDesignIds(customerId: number) {
  const rows = await all<{ idea_id: string }>(
    "SELECT idea_id FROM saved_designs WHERE customer_id = ? ORDER BY id DESC", customerId)
  return rows.map(row => row.idea_id)
}

export async function customerAccount() {
  const customer = await currentCustomer()
  if (!customer) return null
  // Only requests made during a signed-in session belong to this account. Never match by email.
  const requests = await all<CustomerRequest>(`SELECT l.id, l.project, l.meeting, l.preferred, l.location
    FROM leads l JOIN customer_requests r ON r.lead_id = l.id
    WHERE r.customer_id = ? ORDER BY l.id DESC`, customer.id)
  const saved = await savedDesignIds(customer.id)
  return { customer, requests, saved }
}
