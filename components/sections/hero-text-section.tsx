"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

const phrases = [
  "A kitchen for two cooks.",
  "A window seat for one.",
  "A table for the whole family.",
]

export function HeroTextSection() {
  const [index, setIndex] = useState(0)
  const section = useRef<HTMLElement>(null)
  const visible = useInView(section, { amount: .5 })
  const enabled = useMotionEnabled()

  useEffect(() => {
    if (!visible || !enabled) return
    const timer = window.setInterval(() => setIndex(i => (i + 1) % phrases.length), 3500)
    return () => window.clearInterval(timer)
  }, [visible, enabled])

  return (
    <section ref={section} className="site-width bg-white pt-20 pb-10 text-center md:pt-28">
      <h1 data-hero-transition-target className="eyebrow mb-6 text-muted-foreground">Sajawat Interiors · Pokhara</h1>
      <div className="grid items-center text-[clamp(min(11vw,2.75rem),4.6vw,4.6rem)] leading-[1.1] tracking-[-.045em]">
        {/* Reserve the tallest line wrap so changing text never moves the gallery. */}
        {phrases.map(phrase => <p key={phrase} aria-hidden className="invisible col-start-1 row-start-1">{phrase}</p>)}
        <p key={index} className="col-start-1 row-start-1">
          {Array.from(phrases[index]).map((letter, i) => (
            <span key={i} className="archive-letter" style={{ animationDelay: i * .04 + "s" }}>{letter}</span>
          ))}
        </p>
      </div>
    </section>
  )
}
