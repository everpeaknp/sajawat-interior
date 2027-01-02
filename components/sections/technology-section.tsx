"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef, useState } from "react"
import { ArrowRight } from "lucide-react"
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion"
import { jumpToPosition } from "@/components/page-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"
import { wave } from "@/lib/wave"
import styles from "./room-lamp.module.css"

const rooms = [
  { id: "living-room", name: "Living room", title: "A TV wall made for display.", caption: "Lit glass shelves for brass and copper, around a timber and marble panel.", image: "/images/work/living-01.jpg" },
  { id: "dining-room", name: "Dining room", title: "Dining under a double-height ceiling.", caption: "A quilted table base, grey chairs and a lit staircase beside them.", image: "/images/work/dining-01.jpg" },
  { id: "bedroom", name: "Bedroom", title: "A full wall of timber wardrobes.", caption: "With lit glass shelves, a round mirror and a floating dressing table.", image: "/images/work/bedroom-04.jpg" },
  { id: "kitchen", name: "Kitchen", title: "A kitchen with two granite counters.", caption: "Sink by the window, hob across from it and glass cabinets at the end.", image: "/images/work/kitchen-01.jpg" },
]

// One room's full panel. It rises over the room before it, then sinks back a little as the next one arrives.
function Panel({ room, index, progress }: { room: (typeof rooms)[number]; index: number; progress: MotionValue<number> }) {
  // Each change takes the middle of its stretch of scroll, so every room also gets a still moment.
  const step = (from: number) => Math.min(1, Math.max(0, (progress.get() * (rooms.length - 1) - from - .15) / .7))
  const y = useTransform(() => index ? `${(1 - step(index - 1)) * 100}%` : "0%")
  const clipPath = useTransform(() => wave(index ? step(index - 1) : 0))
  const imageY = useTransform(() => index < rooms.length - 1 ? `${step(index) * -18}%` : "0%")

  return (
    <motion.div aria-hidden className={styles.panel} style={{ y }}>
      <motion.div className="absolute inset-0 overflow-hidden" style={{ clipPath }}>
        <motion.div className="absolute inset-0" style={{ y: imageY }}>
          <Image src={room.image} fill alt="" sizes="100vw" className="object-cover" />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

// Scrolling or the thumbnails move between full-bleed rooms.
function RoomFilm() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const room = rooms[active]

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] })
  useMotionValueEvent(scrollYProgress, "change", value => {
    setActive(Math.round(value * (rooms.length - 1)))
  })

  // The card grows while the section scrolls in and shrinks while it scrolls out.
  const { scrollYProgress: arriving } = useScroll({ target: section, offset: ["start end", "start start"] })
  const { scrollYProgress: leaving } = useScroll({ target: section, offset: ["end end", "end start"] })
  const scale = useTransform([arriving, leaving], ([enter, exit]: number[]) => 0.82 + 0.18 * Math.min(enter, 1 - exit))

  const show = (index: number) => {
    const element = section.current!
    const travel = element.offsetHeight - window.innerHeight
    jumpToPosition(element.getBoundingClientRect().top + window.scrollY + travel * index / (rooms.length - 1))
  }

  return (
    <section ref={section} id="technology" data-running aria-label="Explore by room" className="room-sequence relative text-white">
      <div className="sticky top-(--header-height) h-[calc(100svh-var(--header-height))] p-3 sm:p-5 lg:p-7">
      <motion.div ref={stage} style={{ scale }} className="relative isolate flex h-full touch-pan-y items-end overflow-hidden rounded-[2rem] bg-foreground">
        {rooms.map((item, index) => <Panel key={item.id} room={item} index={index} progress={scrollYProgress} />)}
        <div aria-hidden className="pointer-events-none absolute inset-0 z-[2] bg-linear-to-t from-black/60 via-transparent via-50% to-transparent max-lg:from-black/85 max-lg:via-black/35 max-lg:to-75% max-md:from-black/75 max-md:via-black/10" />

        <div className="site-width relative z-10 flex flex-col gap-5 pb-6 sm:pb-10 lg:flex-row lg:items-end lg:justify-between">
          {/* Phones show only the room's name and an arrow. */}
          <div className="max-md:flex max-md:items-center max-md:justify-between">
            <p key={room.id} className={`${styles.title} max-w-[16ch] text-[clamp(1.75rem,min(4.2vw,8svh),4rem)] leading-[1.05] tracking-[-.035em] text-balance`}><span className="md:hidden">{room.name}</span><span className="max-md:hidden">{room.title}</span></p>
            <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-white/85 max-md:hidden sm:text-base">{room.caption}</p>
            <Link href={"/rooms/" + room.id} className="group mt-3 inline-flex min-h-12 items-center gap-5 text-base max-md:mt-0 max-md:size-12 max-md:justify-center max-md:rounded-full max-md:bg-[#e99816]">
              <span className="max-md:sr-only">See the {room.name.toLowerCase()}</span>
              <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div role="group" aria-label="Choose a room" className="grid grid-cols-4 gap-2 lg:w-[26rem]">
            {rooms.map((item, index) => (
              <button key={item.id} type="button" aria-pressed={index === active} onClick={() => show(index)}
                className="group text-left text-xs text-white/85 aria-pressed:text-white">
                <span className="relative block aspect-[4/5] overflow-hidden border-2 border-transparent group-aria-pressed:border-[#e99816]">
                  <Image src={item.image} fill alt="" sizes="110px" className="object-cover transition duration-500 group-hover:scale-110" />
                </span>
                <span className="mt-2 block truncate max-md:sr-only">{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
      </div>
    </section>
  )
}

export function TechnologySection() {
  if (useMotionEnabled()) return <RoomFilm />
  return (
    <section id="technology" aria-label="Explore by room" className="room-sequence relative grid bg-foreground text-white">
      {rooms.map(room => (
        <Link key={room.id} className="relative flex aspect-[4/3] items-end" href={"/rooms/" + room.id}>
          <Image src={room.image} fill alt="" sizes="100vw" className="object-cover" />
          <span className="relative flex w-full items-center justify-between bg-linear-to-t from-black/75 p-7 text-xl">
            {room.name}<ArrowRight size={18} />
          </span>
        </Link>
      ))}
    </section>
  )
}
