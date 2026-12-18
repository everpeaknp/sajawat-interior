"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"
import { ArrowRight } from "lucide-react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

const rooms = [
  { id: "living-room", name: "Living room", title: "A seat by the window." },
  { id: "dining-room", name: "Dining room", title: "At the table." },
  { id: "bedroom", name: "Bedroom", title: "Morning light." },
  { id: "kitchen", name: "Kitchen", title: "Around the island." },
]

function RoomFrame({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const start = index / rooms.length
  const end = (index + 1) / rooms.length
  const room = rooms[index]
  const fade = useTransform(progress, [start - .07, start + .07], [0, 1])
  const scale = useTransform(progress, [start - .06, end + .06], [1.09, 1])
  const text = useTransform(progress, [start - .005, start + .06, end - .06, end + .005], [0, 1, 1, 0])
  const y = useTransform(progress, [start, end], [16, -16])

  return (
    <>
      <motion.div className="absolute inset-0" style={{ opacity: index === 0 ? 1 : fade, scale }} aria-hidden>
        <Image src={`/images/luxury-${room.id}.png`} fill alt="" sizes="100vw" className="object-cover" />
      </motion.div>
      <motion.p aria-hidden style={{ opacity: text, y }}
        className="absolute inset-0 z-10 grid place-items-center px-4 text-center text-[clamp(min(8.8vw,2.75rem),6.5vw,6.5rem)] leading-[1.05] tracking-[-.045em] text-balance">
        {room.title}
      </motion.p>
      <Link href={"/rooms/" + room.id} className="group relative z-20 flex min-h-12 items-center py-3 text-xs sm:text-base">
        <span className="flex w-full items-center justify-between gap-1 whitespace-nowrap max-[370px]:text-[11px]">
          {room.name} <ArrowRight className="hidden size-4 transition-transform group-hover:translate-x-1 md:block" />
        </span>
      </Link>
    </>
  )
}

export function TechnologySection() {
  const section = useRef<HTMLElement>(null)
  const enabled = useMotionEnabled()
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] })
  const progress = useTransform(scrollYProgress, [0, 1], [.065, .935])

  return (
    <section ref={section} id="technology" data-running={enabled} aria-label="Explore by room" className="room-sequence relative bg-foreground text-white">
      {enabled ? (
        <div className="sticky top-0 isolate flex h-svh items-end overflow-hidden">
          <div className="site-width grid grid-cols-[auto_auto_auto_auto] justify-between gap-x-1 pb-20 md:grid-cols-4 md:gap-x-6">
            <div aria-hidden className="relative z-20 col-span-full h-px bg-white/40">
              <motion.div style={{ scaleX: scrollYProgress }} className="size-full origin-left bg-white" />
            </div>
            {rooms.map((room, index) => <RoomFrame key={room.id} index={index} progress={progress} />)}
          </div>
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/40 to-black/15" />
        </div>
      ) : (
        <div className="grid sm:grid-cols-2">
          {rooms.map(room => (
            <Link key={room.id} className="relative flex aspect-[4/3] items-end" href={"/rooms/" + room.id}>
              <Image src={`/images/luxury-${room.id}.png`} fill alt="" sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
              <span className="relative flex w-full items-center justify-between bg-linear-to-t from-black/75 p-7 text-xl">
                {room.name}<ArrowRight size={18} />
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
