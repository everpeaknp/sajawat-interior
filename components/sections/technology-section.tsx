"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef, useState } from "react"
import { ArrowRight } from "lucide-react"
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

const rooms = [
  { id: "living-room", name: "Living room", title: "A seat by the window.", image: "/images/work/living-01.jpg" },
  { id: "dining-room", name: "Dining room", title: "At the table.", image: "/images/work/dining-01.jpg" },
  { id: "bedroom", name: "Bedroom", title: "Morning light.", image: "/images/work/bedroom-04.jpg" },
  { id: "kitchen", name: "Kitchen", title: "Around the island.", image: "/images/work/kitchen-01.jpg" },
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
        <Image src={room.image} fill alt="" sizes="100vw" className="object-cover" />
      </motion.div>
      <motion.p aria-hidden style={{ opacity: text, y }}
        className="absolute inset-0 z-10 grid place-items-center px-4 text-center text-[clamp(min(8.8vw,2.75rem),6.5vw,6.5rem)] leading-[1.05] tracking-[-.045em] text-balance">
        {room.title}
      </motion.p>
    </>
  )
}

export function TechnologySection() {
  const section = useRef<HTMLElement>(null)
  const enabled = useMotionEnabled()
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] })
  const progress = useTransform(scrollYProgress, [0, 1], [.065, .935])
  const [activeIndex, setActiveIndex] = useState(0)
  useMotionValueEvent(progress, "change", value => {
    setActiveIndex(Math.min(rooms.length - 1, Math.max(0, Math.floor(value * rooms.length))))
  })
  const activeRoom = rooms[activeIndex]

  return (
    <section ref={section} id="technology" data-running={enabled} aria-label="Explore by room" className="room-sequence relative bg-foreground text-white">
      {enabled ? (
        <div className="sticky top-0 isolate flex h-svh items-end overflow-hidden">
          <div className="site-width pb-20">
            {rooms.map((room, index) => <RoomFrame key={room.id} index={index} progress={progress} />)}
            <Link href={"/rooms/" + activeRoom.id} className="group relative z-20 inline-flex min-h-12 items-center py-3 text-base">
              <motion.span key={activeRoom.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: .3, ease: "easeOut" }}
                className="flex items-center gap-5">
                {activeRoom.name}
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </motion.span>
            </Link>
          </div>
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/40 to-black/15" />
        </div>
      ) : (
        <div className="grid">
          {rooms.map(room => (
            <Link key={room.id} className="relative flex aspect-[4/3] items-end" href={"/rooms/" + room.id}>
              <Image src={room.image} fill alt="" sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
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
