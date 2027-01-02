"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { meetingTypes, projectTypes } from "@/lib/consultation"
import { requestConsultation } from "./actions"
import type { Customer } from "@/lib/customers"

const field = "mt-2 block min-w-0 w-full border-b border-stone-300 bg-transparent py-3 text-base focus:border-[#675543]"

export function ConsultationForm({ visit, note, today, customer }: {
  visit: boolean
  note: string
  today: string
  customer: Pick<Customer, "name" | "email" | "phone" | "location" | "project"> | null
}) {
  const [meeting, setMeeting] = useState(visit ? "Site visit" : "Consultation")
  const [status, setStatus] = useState<"ready" | "sending" | "sent">("ready")
  const [error, setError] = useState("")
  const onSite = meeting === "Site visit"

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status !== "ready") return
    const form = new FormData(event.currentTarget)
    setStatus("sending")
    setError("")
    try {
      const response = await requestConsultation(form)
      if (!response.error) {
        setStatus("sent")
        return
      }
      setError(response.error)
    } catch {
      setError("We couldn’t confirm your request. Check your connection or contact us by email.")
    }
    setStatus("ready")
  }

  if (status === "sent") return (
    <div role="status" className="space-y-5">
      <CheckCircle2 size={36} className="text-[#675543]"/>
      <h2 className="text-3xl">Request received</h2>
      <p>We’ll contact you to confirm the date, time and any fees for your {meeting.toLowerCase()}.</p>
      <Link className="text-link" href={customer ? "/profile?tab=consultations" : "/design-ideas"}>
        {customer ? "My requests" : "Browse design ideas"} <ArrowRight size={17} />
      </Link>
    </div>
  )

  return (
    <form onSubmit={submit}>
      <fieldset disabled={status === "sending"} className="grid min-w-0 grid-cols-1 gap-5 text-sm sm:gap-6">
        <legend className="mb-4 text-2xl tracking-tight">Request an appointment</legend>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
          {meetingTypes.map(option =>
            <label key={option} className="flex min-h-12 cursor-pointer items-center justify-center gap-2 border border-stone-300 px-2 py-3 sm:px-4 has-checked:border-[#73614d] has-checked:bg-(--paper)">
              <input className="accent-[#675543]" type="radio" name="meeting" value={option}
                checked={meeting === option} onChange={() => setMeeting(option)}/>{option}
            </label>)}
        </div>
        <p className="bg-(--paper) p-4 leading-6" aria-live="polite">
          The studio will confirm the appointment and any applicable fees. <Link href="/services#field-visit" className="underline underline-offset-4">See visit details</Link>
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          <label>Full name<input className={field} name="name" defaultValue={customer?.name} autoComplete="name" required maxLength={90}/></label>
          <label>Phone<input className={field} name="phone" defaultValue={customer?.phone} autoComplete="tel" type="tel" required minLength={7} maxLength={24}/></label>
        </div>
        <label>Email (optional)<input className={field} name="email" defaultValue={customer?.email} autoComplete="email" type="email" maxLength={254}/></label>
        <label>Project type
          <select className={field} name="project" defaultValue={customer?.project || ""} required>
            <option value="" disabled>Choose your project</option>
            {projectTypes.map(type => <option key={type}>{type}</option>)}
          </select>
        </label>
        <div className="grid gap-6 sm:grid-cols-2">
          <label>{onSite ? "Site address" : "Project location"}<input className={field} name="location" defaultValue={customer?.location} required minLength={2} maxLength={180}/></label>
          <label>Preferred date<input className={field} name="preferred" type="date" min={today} required/></label>
        </div>
        <label>Project details (optional)
          <textarea className={field} name="message" rows={3} maxLength={2000} defaultValue={note} placeholder="Rooms, budget, timing or ideas you like"/>
        </label>
        {error && <p role="alert" className="text-red-800">{error}</p>}
        <button type="submit" className="flex cursor-pointer items-center justify-between bg-[#e99816] px-6 py-4 font-medium text-white hover:bg-[#d8890b] disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Request " + meeting.toLowerCase()} <ArrowRight size={18}/>
        </button>
      </fieldset>
    </form>
  )
}
