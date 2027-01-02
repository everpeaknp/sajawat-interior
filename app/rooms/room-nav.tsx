"use client"

import { useEffect, useRef, useState } from "react"

// Stays under the header for the whole page and marks the room being read.
export function RoomNav({ rooms }: { rooms: { id: string; title: string }[] }) {
  const row = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState("")

  useEffect(() => {
    // A room counts as current while it crosses a line a third of the way down the screen.
    const watch = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id)
        else setActive(current => current === entry.target.id ? "" : current)
      }
    }, { rootMargin: "-33% 0px -66% 0px" })
    rooms.forEach(room => watch.observe(document.getElementById(room.id)!))
    return () => watch.disconnect()
  }, [rooms])

  // On phones the row scrolls sideways, so keep the current room in view.
  useEffect(() => {
    const link = row.current!.querySelector<HTMLElement>("[aria-current]")
    if (link) row.current!.scrollTo({ left: link.offsetLeft - (row.current!.clientWidth - link.offsetWidth) / 2, behavior: "smooth" })
  }, [active])

  return (
    <nav aria-label="Room types" className="sticky top-(--header-height) z-30 border-b border-border bg-white">
      <div ref={row} className="site-width relative flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
        {rooms.map(room => (
          <a key={room.id} href={"#" + room.id} aria-current={active === room.id ? "true" : undefined}
            className="shrink-0 whitespace-nowrap rounded-full border border-foreground/20 bg-white px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground aria-[current]:border-[#e99816] aria-[current]:bg-[#e99816] aria-[current]:text-white">
            {room.title}
          </a>
        ))}
      </div>
    </nav>
  )
}
