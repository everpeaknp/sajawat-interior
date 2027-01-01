"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef, useState } from "react"
import { ArrowRight, Lightbulb, LightbulbOff } from "lucide-react"
import { motion, useAnimationFrame, useInView, useMotionTemplate, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion"
import { jumpToPosition } from "@/components/page-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"
import styles from "./room-lamp.module.css"

const rooms = [
  { id: "living-room", name: "Living room", title: "Room for what you love.", image: "/images/work/living-01.jpg" },
  { id: "dining-room", name: "Dining room", title: "Dinner under two floors.", image: "/images/work/dining-01.jpg" },
  { id: "bedroom", name: "Bedroom", title: "Light behind the timber.", image: "/images/work/bedroom-04.jpg" },
  { id: "kitchen", name: "Kitchen", title: "Stone on both sides.", image: "/images/work/kitchen-01.jpg" },
]

// A dark room you light with the pointer. Scrolling or the thumbnails change rooms.
function LampStage() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const pointedAt = useRef(0)
  const inView = useInView(stage)
  const [view, setView] = useState({ index: 0, previous: 0 })
  const [lit, setLit] = useState(false)
  const x = useSpring(50, { stiffness: 120, damping: 22 })
  const y = useSpring(45, { stiffness: 120, damping: 22 })
  const at = useMotionTemplate`${x}% ${y}%`
  const room = rooms[view.index]

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] })
  useMotionValueEvent(scrollYProgress, "change", value => {
    const index = Math.min(rooms.length - 1, Math.max(0, Math.floor(value * rooms.length)))
    setView(current => current.index === index ? current : { index, previous: current.index })
  })

  // The card grows while the section scrolls in and shrinks while it scrolls out.
  const { scrollYProgress: arriving } = useScroll({ target: section, offset: ["start end", "start start"] })
  const { scrollYProgress: leaving } = useScroll({ target: section, offset: ["end end", "end start"] })
  const scale = useTransform([arriving, leaving], ([enter, exit]: number[]) => 0.82 + 0.18 * Math.min(enter, 1 - exit))

  // Left alone, the lamp wanders so the room never looks switched off.
  useAnimationFrame(time => {
    if (!inView || lit || time - pointedAt.current < 2500) return
    x.set(50 + Math.sin(time / 2100) * 28)
    y.set(46 + Math.sin(time / 1500) * 14)
  })

  const point = (event: React.PointerEvent) => {
    const box = stage.current!.getBoundingClientRect()
    x.set((event.clientX - box.left) / box.width * 100)
    y.set((event.clientY - box.top) / box.height * 100)
    pointedAt.current = performance.now()
  }

  const show = (index: number) => {
    const element = section.current!
    const travel = element.offsetHeight - window.innerHeight
    jumpToPosition(element.getBoundingClientRect().top + window.scrollY + travel * (index + .5) / rooms.length)
  }

  return (
    <section ref={section} id="technology" data-running aria-label="Explore by room" className="room-sequence relative text-white">
      <div className="sticky top-(--header-height) h-[calc(100svh-var(--header-height))] p-3 sm:p-5 lg:p-7">
      <motion.div ref={stage} onPointerMove={point} onPointerDown={point} style={{ scale }} className="relative isolate flex h-full touch-pan-y items-end overflow-hidden rounded-[2rem] bg-foreground">
        {rooms.map((item, index) => (
          <div key={item.id} aria-hidden
            className={`absolute inset-0 ${index === view.index ? `z-[1] ${styles.wipe}` : index === view.previous ? "" : "invisible"}`}>
            <Image src={item.image} fill alt="" sizes="100vw" className="object-cover" />
          </div>
        ))}
        <motion.div aria-hidden className={`${styles.dark} ${lit ? "opacity-0" : ""}`} style={{ "--at": at } as never} />
        <div aria-hidden className="pointer-events-none absolute inset-0 z-[2] bg-linear-to-t from-black/75 via-black/10 via-45% to-black/30" />

        <button type="button" aria-pressed={lit} onClick={() => setLit(!lit)}
          className="absolute right-4 top-4 z-10 flex min-h-12 items-center gap-3 border border-white/40 bg-black/40 px-5 text-sm font-medium backdrop-blur-sm transition-colors hover:bg-white hover:text-black aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-black sm:right-8">
          {lit ? <Lightbulb size={18} aria-hidden /> : <LightbulbOff size={18} aria-hidden />}
          {lit ? "Lights on" : "Switch on the lights"}
        </button>

        <div className="site-width relative z-10 flex flex-col gap-5 pb-6 sm:pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p key={room.id} className={`${styles.title} max-w-[12ch] text-[clamp(2rem,min(5.5vw,10svh),5.5rem)] leading-[1.02] tracking-[-.045em]`}>{room.title}</p>
            <Link href={"/rooms/" + room.id} className="group mt-3 inline-flex min-h-12 items-center gap-5 text-base">
              See the {room.name.toLowerCase()}
              <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div role="group" aria-label="Choose a room" className="grid grid-cols-4 gap-2 lg:w-[26rem]">
            {rooms.map((item, index) => (
              <button key={item.id} type="button" aria-pressed={index === view.index} onClick={() => show(index)}
                className="group text-left text-xs text-white/70 aria-pressed:text-white">
                <span className="relative block aspect-[4/5] overflow-hidden border-2 border-transparent group-aria-pressed:border-[#e99816]">
                  <Image src={item.image} fill alt="" sizes="110px" className="object-cover brightness-75 transition duration-500 group-hover:scale-110 group-hover:brightness-100 group-aria-pressed:brightness-100" />
                </span>
                <span className="mt-2 block truncate">{item.name}</span>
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
  if (useMotionEnabled()) return <LampStage />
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
