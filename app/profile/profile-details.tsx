"use client"

import { useState, type FormEvent } from "react"
import { Check, House, LockKeyhole, Mail, MapPin, Palette, Pencil, Phone, UserRound } from "lucide-react"
import type { Customer } from "@/lib/customers"
import { projectTypes } from "@/lib/consultation"
import { designStyles } from "@/lib/design-ideas-data"
import { updateProfile } from "./actions"

const field = "mt-2 block h-12 w-full rounded-lg border border-stone-300 bg-white px-3 text-base text-foreground"

export function ProfileDetails({ customer }: { customer: Customer }) {
  const [editing, setEditing] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")
  const [saved, setSaved] = useState(false)
  const style = designStyles.find(idea => idea.style === customer.style)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const form = new FormData(event.currentTarget)
    setPending(true)
    setError("")
    try {
      const message = await updateProfile(form)
      if (message) return setError(message)
      setEditing(false)
      setSaved(true)
    } catch {
      setError("We couldn’t save your profile. Please try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <section aria-labelledby="details-heading" className="min-w-0 rounded-3xl bg-white p-5 shadow-(--lift) sm:p-8">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <h2 id="details-heading" className="text-2xl sm:text-3xl">{editing ? "Edit profile" : "Personal details"}</h2>
        {!editing && (
          <button className="flex min-h-11 items-center gap-2 rounded-full border border-stone-300 px-4 text-sm font-medium hover:bg-(--paper)"
            onClick={() => { setSaved(false); setError(""); setEditing(true) }}>
            <Pencil size={15} aria-hidden /> Edit profile
          </button>
        )}
      </div>
      {editing ? (
        <form onSubmit={submit}>
          <fieldset disabled={pending} className="grid gap-5 text-sm sm:grid-cols-2">
            <label>Full name
              <input name="name" defaultValue={customer.name} autoComplete="name" required maxLength={90} className={field} />
            </label>
            <label><span className="flex items-center gap-2">Login email <LockKeyhole size={14} aria-hidden /></span>
              <input readOnly value={customer.email} className={field + " bg-stone-100! text-muted-foreground!"} />
            </label>
            <label>Phone
              <input name="phone" defaultValue={customer.phone} type="tel" autoComplete="tel" maxLength={24} className={field} />
            </label>
            <label>Project location
              <input name="location" defaultValue={customer.location} minLength={2} maxLength={180} className={field} />
            </label>
            <label>Project type
              <select className={field} name="project" defaultValue={customer.project}>
                <option value="">No preference</option>
                {projectTypes.map(project => <option key={project}>{project}</option>)}
              </select>
            </label>
            <label>Design style
              <select className={field} name="style" defaultValue={style?.style ?? ""}>
                <option value="">No preference</option>
                {designStyles.map(idea => <option key={idea.id} value={idea.style}>{idea.title}</option>)}
              </select>
            </label>
          </fieldset>
          <p className="mt-5 text-sm text-muted-foreground">We’ll use your contact and project details to fill in new consultation requests.</p>
          {error && <p role="alert" className="mt-3 text-sm text-red-800">{error}</p>}
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <button disabled={pending} className="button-primary rounded-lg disabled:opacity-60">
              {pending ? "Saving…" : "Save changes"} <Check size={17} />
            </button>
            <button type="button" disabled={pending} className="min-h-11 text-sm hover:underline" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </form>
      ) : (
        <dl className="grid gap-3 sm:grid-cols-2">
          {([
            ["Full name", customer.name, UserRound], ["Login email", customer.email, Mail],
            ["Phone", customer.phone, Phone], ["Project location", customer.location, MapPin],
            ["Project type", customer.project, House], ["Design style", style?.title, Palette],
          ] as const).map(([label, value, Icon]) => (
            <div key={label} className="flex min-w-0 items-center gap-4 rounded-2xl bg-(--paper) p-4 !shadow-none">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-(--accent)"><Icon size={18} aria-hidden /></span>
              <div className="min-w-0">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-0.5 font-medium [overflow-wrap:anywhere]">{value || <span className="font-normal text-muted-foreground">Not set</span>}</dd>
              </div>
            </div>
          ))}
        </dl>
      )}
      {saved && <p role="status" className="mt-6 flex items-center gap-2 text-sm text-green-800"><Check size={16} /> Profile saved</p>}
    </section>
  )
}
