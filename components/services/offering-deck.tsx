"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { animate, motion, useInView, useMotionValue, useTransform, type PanInfo } from "framer-motion"
import type { coreServices } from "@/lib/consultation"
import styles from "./offering-deck.module.css"

type Service = (typeof coreServices)[number]

// depth 0 is the card on top, 1 and up wait underneath, below 0 has been thrown off the screen.
function Card({ service, depth, nudge, onThrow }: { service: Service; depth: number; nudge: boolean; onThrow: () => void }) {
  const x = useMotionValue(depth < 0 ? -700 : 0)
  const rotate = useTransform(x, [-300, 300], [-16, 16])
  const y = useTransform(x, [-300, 0, 300], [36, 0, 36])
  const thrown = useRef(depth < 0)
  const dragged = useRef(false)

  function fly(side: number, velocity: number) {
    thrown.current = true
    animate(x, side * 700, { type: "spring", stiffness: 60, damping: 16, velocity })
  }

  useEffect(() => {
    if (depth < 0 && !thrown.current) fly(-1, -600)
    if (depth === 0 && thrown.current) {
      thrown.current = false
      animate(x, 0, { type: "spring", stiffness: 160, damping: 22 })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [depth])

  // A small tug the first time the deck comes into view shows that the card can be grabbed.
  useEffect(() => {
    if (!nudge || depth !== 0) return
    const tug = animate(x, [0, -46, 0], { duration: 0.9, delay: 0.5, ease: "easeInOut" })
    return () => tug.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nudge])

  function release(_: unknown, { offset, velocity }: PanInfo) {
    const hard = Math.abs(velocity.x) > 350 && Math.sign(velocity.x) === Math.sign(offset.x)
    if (hard || Math.abs(offset.x) > 90) {
      fly(Math.sign(offset.x), velocity.x)
      onThrow()
    } else animate(x, 0, { type: "spring", stiffness: 300, damping: 22, velocity: velocity.x })
  }

  const under = Math.max(0, depth)
  return (
    <motion.li className={styles.slot} style={{ zIndex: 10 - depth }} inert={depth !== 0} initial={false}
      animate={{ scale: 1 - under * 0.05, y: under * 14, rotate: under ? (under % 2 ? 4 : -4) : 0 }}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}>
      <motion.div className={styles.card} style={{ x, y, rotate }} drag={depth === 0 ? "x" : false} dragMomentum={false}
        onPointerDown={() => { dragged.current = false }} onDragStart={() => { dragged.current = true }} onDragEnd={release}
        whileDrag={{ scale: 1.03 }}>
        {/* Letting go of a dragged card must not open its page. */}
        <Link href={service.path ?? service.booking} aria-label={service.title} draggable={false}
          onClick={event => { if (dragged.current && event.detail !== 0) event.preventDefault() }}>
          <Image src={service.image} alt="" fill sizes="75vw" draggable={false} />
        </Link>
      </motion.div>
    </motion.li>
  )
}

// Phones: a deck of cards to grab and throw aside. It goes round without an end.
export function OfferingDeck({ services }: { services: readonly Service[] }) {
  const [top, setTop] = useState(0)
  const deck = useRef<HTMLUListElement>(null)
  const seen = useInView(deck, { once: true, amount: 0.7 })
  const at = (position: number) => ((position % services.length) + services.length) % services.length
  const service = services[at(top)]

  return (
    <div className={styles.wrap}>
      <ul ref={deck} className={styles.deck}>
        {[-2, -1, 0, 1, 2].map(depth => (
          <Card key={top + depth} service={services[at(top + depth)]} depth={depth} nudge={seen && top === 0}
            onThrow={() => setTop(current => current + 1)} />
        ))}
      </ul>
      <div className={styles.bar}>
        <button type="button" aria-label="Previous service" onClick={() => setTop(top - 1)}><ArrowLeft size={18} aria-hidden /></button>
        <div aria-live="polite">
          <h3 key={service.id}>{service.title}</h3>
          <p>{at(top) + 1} / {services.length}</p>
        </div>
        <button type="button" aria-label="Next service" onClick={() => setTop(top + 1)}><ArrowRight size={18} aria-hidden /></button>
      </div>
    </div>
  )
}
