"use server"

import { redirect } from "next/navigation"
import { endCustomerSession, loginCustomer, registerCustomer } from "@/lib/customers"

export async function authenticate(register: boolean, _state: string, form: FormData) {
  let error: string | undefined
  try {
    error = await (register ? registerCustomer(form) : loginCustomer(form))
  } catch {
    return "We couldn’t open your account. Please try again in a moment."
  }
  if (error) return error
  redirect("/profile")
}

export async function logout() {
  await endCustomerSession()
  redirect("/login")
}
