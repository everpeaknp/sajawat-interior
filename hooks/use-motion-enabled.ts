"use client"

import { useSyncExternalStore } from "react"

const preference = "(prefers-reduced-motion: no-preference)"

function subscribe(update: () => void) {
  const query = window.matchMedia(preference)
  query.addEventListener("change", update)
  return () => query.removeEventListener("change", update)
}

// Server HTML and the first hydration pass show the complete, static layout.
export function useMotionEnabled() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(preference).matches, () => false)
}
