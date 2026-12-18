"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

const team = [
  {
    name: "Aarav Sharma",
    role: "Lead Designer",
    portrait: "/images/studio/aarav.webp",
    description: "Aarav draws on over ten years of experience to turn your daily routines into a layout that works for you.",
  },
  {
    name: "Priya Rai",
    role: "Architectural Specialist",
    portrait: "/images/studio/priya.webp",
    description: "Priya studies daylight, circulation and material choices to make each room comfortable throughout the day.",
  },
  {
    name: "Kushagra Bhatta",
    role: "Design Director",
    portrait: "/images/studio/kushagra.webp",
    description: "Kushagra guides the design from the first mood board to the final selection of furniture and finishes.",
  },
  {
    name: "Rina Gurung",
    role: "Interior Consultant",
    portrait: "/images/studio/rina.webp",
    description: "Rina helps you compare options, clarify priorities and prepare for your first site visit.",
  },
]

export function TeamGallery() {
  const [active, setActive] = useState(0)
  const gallery = useRef<HTMLDivElement>(null)
  const swiping = useRef(false)
  const visible = useInView(gallery, { once: true, amount: 0.25 })
  const enabled = useMotionEnabled()
  const current = team[active]

  function move(direction: number) {
    const next = (active + direction + team.length) % team.length
    if (gallery.current?.contains(document.activeElement)) {
      gallery.current.querySelectorAll("button")[next].focus({ preventScroll: true })
    }
    setActive(next)
  }

  return (
    <div role="group" aria-label="Team profiles" aria-roledescription="carousel"
      className="grid items-center gap-9 lg:grid-cols-[1.6fr_1fr] lg:gap-16"
      onKeyDown={event => {
        if (event.key === "ArrowLeft") move(-1)
        if (event.key === "ArrowRight") move(1)
      }}>
      <motion.div ref={gallery} className="relative isolate mx-auto aspect-[1.87] w-full max-w-3xl touch-pan-y select-none"
        onPointerDownCapture={() => { swiping.current = false }}
        onPanStart={() => { swiping.current = true }}
        onPanEnd={(_, { offset }) => {
          if (Math.abs(offset.x) > 40 && Math.abs(offset.x) > Math.abs(offset.y)) {
            move(offset.x < 0 ? 1 : -1)
          }
        }}>
        {team.map((member, index) => {
          const position = (index - active + team.length) % team.length
          const front = position === 0
          const hidden = position > 1 && position < team.length - 1
          const side = position === 1 ? 1 : -1
          const spread = !front && !hidden && (!enabled || visible)
          return (
            <motion.button key={member.name} type="button"
              aria-label={member.name} aria-pressed={front} aria-hidden={hidden} tabIndex={hidden ? -1 : 0}
              className="absolute inset-y-0 left-[29%] w-[42%] bg-white p-1 shadow-lg sm:p-2"
              style={{ zIndex: front ? 2 : hidden ? 0 : 1, pointerEvents: hidden ? "none" : "auto" }}
              initial={false}
              animate={{
                x: spread ? side * 68 + "%" : "0%",
                rotate: spread ? side * 8 : 0,
                scale: front ? 1 : hidden ? 0.7 : 0.82,
                opacity: hidden ? 0 : 1,
              }}
              transition={{ duration: enabled ? 0.65 : 0, ease: [0.22, 1, 0.36, 1] }}
              onClick={event => {
                if (!swiping.current || event.detail === 0) setActive(index)
              }}>
              <span className="relative block size-full overflow-hidden">
                <Image src={member.portrait} alt="" fill draggable={false} unoptimized
                  className="pointer-events-none object-cover" />
              </span>
            </motion.button>
          )
        })}
      </motion.div>
      <div className="mx-auto w-full max-w-md text-center lg:text-left">
        <div aria-live="polite" aria-atomic="true">
          <motion.div key={current.name} initial={enabled ? { opacity: 0, y: 14 } : false}
            animate={{ opacity: 1, y: 0 }} transition={{ duration: enabled ? 0.4 : 0 }}>
            <h3 className="text-3xl tracking-tight xl:text-4xl">{current.name}</h3>
            <p className="eyebrow mt-3 text-muted-foreground">{current.role}</p>
            <p className="mt-5 min-h-[5.25rem] leading-7 text-muted-foreground">{current.description}</p>
          </motion.div>
        </div>
        <div className="mt-6 flex items-center justify-center gap-5 lg:justify-start">
          <button type="button" aria-label="Previous team member" onClick={() => move(-1)}
            className="grid size-12 place-items-center rounded-full bg-(--paper) transition-colors hover:bg-foreground hover:text-white">
            <ArrowLeft size={20} />
          </button>
          <span className="text-sm tabular-nums">{active + 1} / {team.length}</span>
          <button type="button" aria-label="Next team member" onClick={() => move(1)}
            className="grid size-12 place-items-center rounded-full bg-(--paper) transition-colors hover:bg-foreground hover:text-white">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}
