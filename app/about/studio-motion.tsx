"use client"

import Image from "next/image"
import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

export function StudioPanorama() {
  const photo = useRef<HTMLDivElement>(null)
  const enabled = useMotionEnabled()
  const { scrollYProgress } = useScroll({ target: photo, offset: ["start 60%", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"])
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1.2])

  return (
    <div ref={photo} className="studio-panorama relative isolate h-[clamp(18rem,38vw,35rem)] overflow-hidden">
      <motion.div className="absolute inset-0" style={enabled ? { y, scale } : {}}>
        <Image src="/design-ideas/nepali-biophilic.jpg" fill sizes="(min-width: 1440px) 1280px, 90vw" priority
          alt="Sunlit seating area with timber beams, greenery and patterned cushions" className="object-cover" />
      </motion.div>
      <div aria-hidden className="pointer-events-none absolute inset-0 flex">
        {[0, 1, 2, 3, 4].map(i => (
          <span key={i} className="flex-1 origin-top" style={{ animationDelay: .16 + i * .105 + "s" }} />
        ))}
      </div>
    </div>
  )
}

// The lines trace the mountain skyline and reflections as the story comes into view.
export function PokharaProfile() {
  const scene = useRef<HTMLDivElement>(null)
  const enabled = useMotionEnabled()
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start 95%", "end 55%"] })
  const peaks = useTransform(scrollYProgress, [0, .72], [0, 1])
  const hills = useTransform(scrollYProgress, [.18, .9], [0, 1])
  const lake = useTransform(scrollYProgress, [.48, 1], [0, 1])
  return (
    <div ref={scene} aria-hidden className="mt-6 max-w-sm md:mt-10">
      <svg viewBox="0 0 450 170" fill="none" stroke="currentColor" strokeWidth="1.3"
        strokeLinejoin="round" strokeLinecap="round" className="w-full text-[#8b745b]">
        <motion.path style={enabled ? { pathLength: peaks } : {}}
          d="M2 114 34 93 45 95 63 76 87 89 118 55 127 63 142 49 159 72 169 67 196 85 213 65 226 61 247 33 263 6 275 30 289 18 299 52 317 74 327 67 347 90 369 79 379 84 394 67 421 91 446 96" />
        <motion.path style={enabled ? { pathLength: hills } : {}}
          d="M262 9 260 45 241 60 234 82 215 92 M274 31 283 61 292 71 306 94 M142 50 130 88 117 92 M63 79 72 99 M395 69 387 101 M11 127Q41 98 98 97T212 116Q247 104 294 99T436 124 M45 132Q95 104 148 107T255 129Q365 95 423 132" />
        <motion.path style={enabled ? { pathLength: lake } : {}}
          d="M5 133H445 M113 142H251 M270 142H369 M173 151H306 M201 160H235" />
      </svg>
    </div>
  )
}
