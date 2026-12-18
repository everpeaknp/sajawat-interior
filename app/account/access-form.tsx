"use client"

import { useActionState, useState } from "react"
import { ArrowRight, Eye, EyeOff } from "lucide-react"
import Link from "next/link"
import { authenticate } from "./actions"

const field = "mt-2 block w-full border-b border-stone-300 bg-transparent py-3 text-base focus:border-foreground"

export function AccessForm({ register }: { register: boolean }) {
  const [error, submit, pending] = useActionState(authenticate.bind(null, register), "")
  const [show, setShow] = useState(false)
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")

  return (
    <div className="w-full max-w-sm">
      <p className="eyebrow mb-5 text-muted-foreground">Sajawat Interiors</p>
      <h1 className="section-title">{register ? "Create an account" : "Log in"}</h1>
      <p className="mt-4 leading-7 text-muted-foreground">
        {register ? "Keep your consultation requests in one place." : "View your consultation requests and plan your next visit."}
      </p>
      <form action={submit} className="mt-9 space-y-6 text-sm">
        {register && (
          <label className="block">Full name
            <input name="name" autoComplete="name" className={field} required maxLength={90}
              value={name} onChange={event => setName(event.target.value)} />
          </label>
        )}
        <label className="block">Email address
          <input name="email" type="email" autoComplete="username" autoCapitalize="none" required maxLength={254}
            className={field} value={email} onChange={event => setEmail(event.target.value)} />
        </label>
        <div>
          <label htmlFor="password">Password</label>
          <div className="relative">
            <input id="password" name="password" type={show ? "text" : "password"}
              autoComplete={register ? "new-password" : "current-password"}
              required minLength={register ? 12 : 1} maxLength={128} className={field + " pr-12"}
              aria-describedby={register ? "password-hint" : undefined} />
            <button type="button" aria-label={show ? "Hide password" : "Show password"}
              onClick={() => setShow(!show)} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted-foreground">
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {register && <p id="password-hint" className="mt-2 text-muted-foreground">Use at least 12 characters.</p>}
        </div>
        {error && <p role="alert" className="leading-6 text-red-800">{error}</p>}
        <button type="submit" disabled={pending} className="button-primary w-full disabled:opacity-60">
          {pending ? "Please wait…" : register ? "Create account" : "Log in"} <ArrowRight size={18} />
        </button>
      </form>
      <p className="mt-7 text-sm text-muted-foreground">
        {register ? "Already have an account? " : "New to Sajawat? "}
        <Link href={register ? "/login" : "/register"} className="text-foreground underline underline-offset-4">
          {register ? "Log in" : "Create an account"}
        </Link>
      </p>
    </div>
  )
}
