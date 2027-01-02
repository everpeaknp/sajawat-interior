"use client"

import { useActionState, useState } from "react"

export function SaveLead({ save, children }: {
  save: (previous: string, form: FormData) => Promise<string>
  children: React.ReactNode
}) {
  const [message, action, pending] = useActionState(save, "")
  const [editing, setEditing] = useState(false)
  return (
    <form action={action} className="grid min-w-0 gap-4 text-sm"
      onChange={() => setEditing(true)} onSubmit={() => setEditing(false)}>
      {children}
      <button disabled={pending} className="cursor-pointer bg-[#e99816] px-5 py-3 font-medium text-white hover:bg-[#d8890b] disabled:opacity-60">
        {pending ? "Saving…" : "Save changes"}
      </button>
      <span role="status" className="text-green-800">{!pending && !editing && message}</span>
    </form>
  )
}
