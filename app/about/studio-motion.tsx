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

export function StoryPhotos() {
  const scene = useRef<HTMLDivElement>(null)
  const enabled = useMotionEnabled()
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start end", "end start"] })
  const offset = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"])

  return (
    <div ref={scene} className="relative mx-auto aspect-[6/5] w-full max-w-xl">
      <div data-arrive="frame" className="absolute inset-0 bottom-[9%] left-[21%] overflow-hidden">
        <Image src="/images/studio/worktable.webp" alt="Floor plans, timber samples and woven fabric on a designer’s worktable"
          data-depth="photo" fill sizes="(min-width: 768px) 36vw, 70vw" className="object-cover object-top" />
      </div>
      <motion.div style={enabled ? { y: offset } : undefined}
        className="absolute bottom-0 left-0 aspect-[4/3] w-[56%] bg-white p-1.5 sm:p-2.5">
        <div className="relative size-full">
          <Image src="/design-ideas/nepali-minimalist.jpg" alt="A sunlit sitting room with timber beams and woven chairs"
            fill sizes="(min-width: 768px) 24vw, 50vw" className="object-cover" />
        </div>
      </motion.div>
    </div>
  )
}
