import Link from "next/link"
import { SaveLead } from "./save-lead"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { leadStages } from "@/lib/consultation"
import { getLeads, isStaff, signIn, signOut, updateLead } from "@/lib/leads"

export const metadata = { title: "Consultation enquiries | Sajawat", robots: { index: false, follow: false } }

async function login(form: FormData) {
  "use server"
  const ok = await signIn(String(form.get("password") || ""))
  redirect(ok ? "/admin/leads" : "/admin/leads?failed=1")
}

async function logout() {
  "use server"
  await signOut()
  redirect("/admin/leads")
}

async function save(_: string, form: FormData) {
  "use server"
  await updateLead(form)
  revalidatePath("/admin/leads")
  return "Changes saved"
}

const button = "cursor-pointer bg-[#e99816] px-5 py-3 text-sm font-medium text-white hover:bg-[#d8890b]"
const field = "mt-2 block w-full min-w-0 border border-stone-300 bg-white p-3 text-base"

export default async function LeadsPage({ searchParams }: {
  searchParams: Promise<{ failed?: string, stage?: string }>
}) {
  const { failed, stage = "" } = await searchParams

  if (!(await isStaff())) return (
    <main className="grid min-h-svh place-items-center bg-(--paper) px-6 pt-24">
      <form action={login} className="grid w-full max-w-md gap-6 border border-stone-200 bg-white p-8">
        <p className="eyebrow text-muted-foreground">Sajawat Interiors</p>
        <h1 className="text-3xl tracking-tight">Staff sign in</h1>
        <label>Staff password<input className={field} autoComplete="current-password" type="password" name="password" required /></label>
        {failed && <p role="alert" className="text-red-800">Sign-in failed. Check your password or wait a minute before retrying.</p>}
        <button className={button}>View enquiries</button>
      </form>
    </main>
  )

  const leads = await getLeads(stage)
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 pb-20 pt-36 text-stone-800">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl tracking-tight md:text-5xl">Consultation enquiries</h1>
        <form action={logout}><button className={button}>Sign out</button></form>
      </div>
      <nav aria-label="Enquiry status" className="my-8 flex flex-wrap gap-3">
        {["", ...leadStages].map(value => (
          <Link key={value} href={"/admin/leads?stage=" + value} aria-current={stage === value ? "page" : undefined}
            className="border px-4 py-2 text-sm aria-[current]:border-[#e99816] aria-[current]:bg-[#e99816] aria-[current]:text-white">{value || "All"}</Link>
        ))}
      </nav>
      {!leads.length && <p>No enquiries in this view.</p>}
      {leads.map(lead => (
        <article key={lead.id} className="mb-6 grid gap-8 border border-stone-200 bg-(--paper) p-6 wrap-anywhere md:grid-cols-2">
          <div className="space-y-3 text-sm leading-6">
            <p className="text-stone-600">#{lead.id} · Received {lead.created} UTC</p>
            <h2 className="text-2xl font-medium">{lead.name}</h2>
            <p>{lead.meeting} · {lead.preferred} (requested)</p>
            <p>{lead.project} · {lead.location}</p>
            {lead.fee && <p>Visit estimate shown — {lead.fee}</p>}
            <div className="flex flex-wrap gap-4 underline">
              <a href={"tel:" + lead.phone}>{lead.phone}</a>
              {lead.email && <a href={"mailto:" + lead.email}>{lead.email}</a>}
            </div>
            <p className="whitespace-pre-wrap">{lead.message}</p>
          </div>
          <SaveLead save={save}>
            <input type="hidden" name="id" value={lead.id}/>
            <div className="grid gap-4 sm:grid-cols-2">
              <label>Status<select className={field} name="status" defaultValue={lead.status}>
                {leadStages.map(s => <option key={s}>{s}</option>)}
              </select></label>
              <label>Follow-up date<input className={field} name="followup" type="date" defaultValue={lead.followup}/></label>
            </div>
            <label>Internal notes<textarea className={field} name="notes" rows={3} maxLength={4000} defaultValue={lead.notes}/></label>
          </SaveLead>
        </article>
      ))}
    </main>
  )
}
