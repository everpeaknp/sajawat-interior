"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"
import { currentCustomer } from "@/lib/customers"
import { designIdeasItems, designStyles } from "@/lib/design-ideas-data"
import { booking } from "@/lib/leads"
import { batch, run } from "@/lib/studio-db"

const profile = z.object({
  name: booking.shape.name,
  phone: z.string().trim().pipe(booking.shape.phone.or(z.literal(""))),
  location: z.string().trim().pipe(booking.shape.location.or(z.literal(""))),
  project: booking.shape.project.or(z.literal("")),
  style: z.string().refine(value => !value || designStyles.some(idea => idea.style === value)),
})

export async function updateProfile(form: FormData) {
  const customer = await currentCustomer()
  if (!customer) return "Please log in again to edit your profile."
  const parsed = profile.safeParse(Object.fromEntries(form))
  if (!parsed.success) {
    const issue = parsed.error.issues[0]
    return issue.path[0] === "phone" ? "Enter a phone number with 7 to 15 digits." : issue.message
  }
  const { name, phone, location, project, style } = parsed.data
  await batch(
    ["UPDATE customers SET name = ? WHERE id = ?", name, customer.id],
    [`INSERT INTO customer_profiles (customer_id, phone, location, project, style) VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(customer_id) DO UPDATE SET phone = excluded.phone, location = excluded.location,
      project = excluded.project, style = excluded.style`, customer.id, phone, location, project, style],
  )
  revalidatePath("/profile")
  revalidatePath("/contact")
}

export async function setDesignSaved(ideaId: string, saved: boolean) {
  const customer = await currentCustomer()
  if (!customer) return "Please log in again."
  if (typeof saved !== "boolean" || !designIdeasItems.some(idea => idea.id === ideaId)) {
    return "This design is unavailable."
  }
  if (saved) {
    await run("INSERT INTO saved_designs (customer_id, idea_id) VALUES (?, ?) ON CONFLICT DO NOTHING", customer.id, ideaId)
  } else {
    await run("DELETE FROM saved_designs WHERE customer_id = ? AND idea_id = ?", customer.id, ideaId)
  }
  revalidatePath("/profile")
}
