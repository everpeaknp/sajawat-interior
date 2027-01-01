"use client"

import Image from "next/image"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

const surfaces = [
  { name: "Compact Model", price: "NRs 285,000", image: "/images/work/living-03.jpg",
    notes: "120 m² · Ivory upholstery, a pale rug and a low oak table.", colours: ["#eceae2", "#d0cabe", "#b19370", "#42413c"] },
  { name: "Standard Model", price: "NRs 395,000", image: "/images/work/kitchen-01.jpg",
    notes: "180 m² · A solid timber table framed by black mullions.", colours: ["#f1eee6", "#cdc3ae", "#967558", "#272923"] },
  { name: "Premium Model", price: "NRs 525,000", image: "/images/work/bedroom-01.jpg",
    notes: "250 m² · Linen curtains and chalk walls soften the morning light.", colours: ["#f5f2ec", "#e5dccb", "#c1ad95", "#83664d"] },
  { name: "Warm Minimal", price: "NRs 460,000", image: "/images/work/kitchen-01.jpg",
    notes: "Light stone counters over flat oak cabinet fronts.", colours: ["#ede7d9", "#caba9c", "#ac957d", "#677254"] },
  { name: "Earth & Stone", price: "NRs 485,000", image: "rusted-metal",
    notes: "Weathered steel panels with a deep red patina.", colours: ["#c87e4b", "#a54d28", "#713820", "#37271f"] },
  { name: "Light & Line", price: "NRs 560,000", image: "/images/work/living-02.jpg",
    notes: "Dark window frames against plaster and walnut.", colours: ["#f7f5ee", "#ccd4d5", "#865f48", "#35312d"] },
  { name: "Signature Model", price: "NRs 650,000", image: "/images/work/bedroom-05.jpg",
    notes: "Sheer curtains against deep brown wall panels.", colours: ["#ebd1b0", "#b07747", "#765039", "#342721"] },
]

export function CollectionSection() {
  const slider = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const enabled = useMotionEnabled()

  useEffect(() => {
    const list = slider.current!
    const update = () => {
      const width = list.children[1].getBoundingClientRect().left - list.children[0].getBoundingClientRect().left
      setActive(Math.round(list.scrollLeft / width))
    }
    const resize = new ResizeObserver(update)
    resize.observe(list)
    list.addEventListener("scroll", update, { passive: true })
    return () => {
      resize.disconnect()
      list.removeEventListener("scroll", update)
    }
  }, [])

  function move(step: number) {
    const list = slider.current!
    const width = list.children[1].getBoundingClientRect().left - list.children[0].getBoundingClientRect().left
    const target = list.scrollLeft + step * width
    const end = list.scrollWidth - list.clientWidth
    const left = target < -1 ? end : target > end + 1 ? 0 : target
    list.scrollTo({ left, behavior: enabled ? "smooth" : "instant" })
  }

  return (
    <section id="accessories" className="site-width section-space">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <h2 className="section-title">Surface options</h2>
          <p className="mt-3 text-muted-foreground">Select a finish to see its colour palette.</p>
        </div>
        <div className="flex gap-2">
          {[-1, 1].map(step => (
            <button key={step} type="button" onClick={() => move(step)}
              aria-label={step < 0 ? "Previous surface option" : "Next surface option"}
              className="grid size-11 place-items-center border border-stone-300 transition-colors hover:bg-foreground hover:text-white">
              {step < 0 ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
            </button>
          ))}
        </div>
      </div>
      <div ref={slider} role="group" aria-label="Surface options carousel"
        className="surface-strip grid snap-x snap-mandatory grid-flow-col gap-5 overflow-x-auto pb-6 pt-1 [scrollbar-width:none]">
        {surfaces.map((surface, index) => (
          <button key={surface.name} aria-pressed={selected === index}
            onClick={() => setSelected(selected === index ? null : index)}
            className="group snap-start text-left focus-visible:-outline-offset-2">
            <div className="relative aspect-[4/5] overflow-hidden bg-(--paper)">
              <Image src={surface.image} alt="" fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 85vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 flex h-[20%]" aria-hidden>
                {surface.colours.map((colour, i) => (
                  <motion.span key={colour} className="flex-1" style={{ backgroundColor: colour }}
                    initial={false} animate={{ y: selected === index ? "0%" : "102%" }}
                    transition={{ duration: enabled ? .45 : 0, delay: enabled ? i * .05 : 0, ease: [.22, 1, .36, 1] }} />
                ))}
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-xl tracking-tight">{surface.name}</span>
              <span className="text-sm tabular-nums">{surface.price}</span>
            </div>
            <span className="mt-2 block min-h-12 text-sm leading-6 text-muted-foreground">
              {selected === index ? surface.colours.join("  ·  ") : surface.notes}
            </span>
            <span className="mt-3 inline-flex items-center gap-3 text-sm font-medium">
              {selected === index ? "Hide palette" : "View palette"} <ArrowRight size={16} />
            </span>
          </button>
        ))}
      </div>
      <div aria-hidden className="surface-track h-px bg-stone-200">
        <div style={{ transform: `translateX(${active * 100}%)` }} className="h-full bg-foreground transition-transform duration-500" />
      </div>
    </section>
  )
}
