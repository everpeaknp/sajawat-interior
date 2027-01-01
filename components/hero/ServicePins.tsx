"use client"

import { useEffect, useRef, useState, type PointerEvent, type RefObject } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, X } from "lucide-react"
import { coreServices } from "@/lib/consultation"

// These two aren't in a living room, so they sit beside it as plain buttons.
const elsewhere = ["modular-kitchens", "bedroom-design"]

// RoomParts moves each [data-pin] onto its spot in the room and reveals the layer once built.
export function ServicePins({ layer }: { layer: RefObject<HTMLDivElement | null> }) {
  const [picked, setPicked] = useState<string | null>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const service = coreServices.find(item => item.id === picked)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  // Mouse hover only; touch and keyboard open a card with a tap or Enter.
  // The waits stop points passed on the way to the card from taking over.
  function hover(event: PointerEvent, next: string | null, wait: number) {
    if (event.pointerType !== "mouse") return
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setPicked(next), wait)
  }
  const stay = () => clearTimeout(timer.current)

  function close() {
    stay()
    setPicked(null)
    opener.current?.focus()
  }

  return (
    <div ref={layer} className="room-pins" data-picked={picked !== null}
      onKeyDown={event => { if (event.key === "Escape" && picked) close() }}>
      {coreServices.map(item => {
        const away = elsewhere.includes(item.id)
        return (
          <button key={item.id} type="button" data-pin={away ? undefined : item.id}
            className={away ? "room-more" : "room-pin"} data-more={away ? item.id : undefined}
            aria-pressed={item.id === picked} aria-label={item.title}
            onPointerEnter={event => { opener.current = event.currentTarget; hover(event, item.id, 120) }}
            onPointerLeave={event => hover(event, null, 600)}
            onClick={event => { stay(); opener.current = event.currentTarget; setPicked(item.id) }}>
            {away ? <>{item.title} <ArrowRight size={14} aria-hidden /></> : <><span aria-hidden>{item.title}</span><i aria-hidden /></>}
          </button>
        )
      })}

      {service && (
        <aside key={service.id} className="room-card" aria-labelledby="room-card-title" data-lenis-prevent
          onPointerEnter={stay} onPointerLeave={event => hover(event, null, 600)}>
          <button type="button" className="room-card-close" aria-label="Close" onClick={close}><X size={18} /></button>
          <div className="room-card-photo">
            <Image src={service.image} alt="" fill sizes="(orientation: portrait) 92vw, 26rem" />
          </div>
          <h2 id="room-card-title">{service.title}</h2>
          <p>{service.description}</p>
          <ul>
            {service.includes.map(item => <li key={item}>{item}</li>)}
          </ul>
          <div className="room-card-actions">
            {service.path && <Link href={service.path}>View designs <ArrowRight size={16} aria-hidden /></Link>}
            <Link href={service.booking}>Book <ArrowRight size={16} aria-hidden /></Link>
          </div>
        </aside>
      )}
    </div>
  )
}
