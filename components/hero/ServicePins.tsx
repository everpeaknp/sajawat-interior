"use client"

import { useRef, useState, type RefObject } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, X } from "lucide-react"
import { coreServices } from "@/lib/consultation"

// RoomParts moves each [data-pin] onto its spot in the room and reveals the layer once built.
export function ServicePins({ layer }: { layer: RefObject<HTMLDivElement | null> }) {
  const [picked, setPicked] = useState<string | null>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const service = coreServices.find(item => item.id === picked)

  function close() {
    setPicked(null)
    opener.current?.focus()
  }

  return (
    <div ref={layer} className="room-pins" data-picked={picked !== null}
      onKeyDown={event => { if (event.key === "Escape" && picked) close() }}>
      {coreServices.map((item, index) => (
        <button key={item.id} type="button" data-pin={item.id} className="room-pin"
          aria-pressed={item.id === picked} aria-label={item.title}
          onClick={event => { opener.current = event.currentTarget; setPicked(item.id) }}>
          <i aria-hidden>{index + 1}</i>
          <span aria-hidden>{item.title}</span>
        </button>
      ))}

      {service && (
        <aside key={service.id} className="room-card" aria-labelledby="room-card-title" data-lenis-prevent>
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
