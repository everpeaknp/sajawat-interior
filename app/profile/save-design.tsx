"use client"

import { useEffect, useState, useTransition } from "react"
import { Heart } from "lucide-react"
import { setDesignSaved } from "./actions"

function guestLikes(key: string) {
  const items = JSON.parse(localStorage.getItem(key) || "[]")
  return new Set<string>(Array.isArray(items) ? items : [])
}

export function SaveDesign({ id, title, saved, placement, guestPage }: {
  id: string
  title: string
  saved?: boolean
  placement: "hero" | "related" | "card"
  guestPage?: string
}) {
  const [local, setLocal] = useState(false)
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState("")
  const selected = saved ?? local
  // Preserve the previous browser-only format for guests on shared devices.
  const storageKey = "idea-" + (guestPage ?? id)
  const itemKey = guestPage ? "g-" + id : "hero"

  useEffect(() => {
    if (saved !== undefined) return
    try { setLocal(guestLikes(storageKey).has(itemKey)) } catch { setLocal(false) }
  }, [saved, storageKey, itemKey])

  function toggle() {
    setError("")
    startTransition(async () => {
      try {
        if (saved !== undefined) {
          const message = await setDesignSaved(id, !saved)
          if (message) setError(message)
          return
        }
        const likes = guestLikes(storageKey)
        if (local) likes.delete(itemKey)
        else likes.add(itemKey)
        localStorage.setItem(storageKey, JSON.stringify([...likes]))
        setLocal(!local)
      } catch {
        setError("Couldn’t update saved designs. Please try again.")
      }
    })
  }

  return (
    <div className={placement === "card" ? "absolute top-3 right-3 flex flex-col items-end gap-2" : ""}>
      <button type="button" onClick={toggle} disabled={pending} aria-pressed={selected}
        aria-label={placement === "hero" ? undefined : (selected ? "Remove " : "Save ") + title}
        className={`flex min-h-11 min-w-11 items-center justify-center gap-2 disabled:opacity-50 ${placement === "card" ? "rounded-full bg-white text-(--accent) shadow-sm" : ""}`}>
        <Heart size={18} className={selected ? "fill-current" : ""} aria-hidden />
        {placement === "hero" && (selected ? "Saved" : "Save")}
      </button>
      {error && <p role="alert" className="max-w-52 rounded bg-white p-2 text-sm text-red-800">{error}</p>}
    </div>
  )
}
