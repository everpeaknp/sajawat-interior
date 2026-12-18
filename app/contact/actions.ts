"use server"

import { currentCustomer } from "@/lib/customers"
import { addLead, booking } from "@/lib/leads"

export async function requestConsultation(form: FormData) {
  const result = booking.safeParse(Object.fromEntries(form))
  if (!result.success) {
    const issue = result.error.issues[0]
    return { error: "Please check " + issue.path[0] + ". " + issue.message }
  }
  try {
    const customer = await currentCustomer()
    if (!(await addLead(result.data, customer?.id))) return { error: "Please wait a few minutes before making another request." }
    return { error: "" }
  } catch {
    return { error: "We couldn’t save this request. Please try again later or email the studio." }
  }
}
