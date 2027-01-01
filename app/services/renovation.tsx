"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"
import { coreServices } from "@/lib/consultation"
import styles from "@/components/services/services-page.module.css"

const service = coreServices.find(item => item.id === "renovation")!
const notes = [
  "We measure the rooms and check what is already there before anything is drawn.",
  "Where things sit, and where the switches, lights and water points need to move.",
  "Walls, floors and ceilings first, then the furniture that fits the finished room.",
]

const slats = 6

// One shutter over the photo. They open one after another, alternately upwards and downwards.
function Slat({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const scaleY = useTransform(progress, [0.25 + index * 0.07, 0.6 + index * 0.07], [1, 0])
  return <motion.span aria-hidden className={styles.renovationSlat}
    style={{ scaleY, left: `${index * 100 / slats}%`, width: `calc(${100 / slats}% + 1px)`, originY: index % 2 }} />
}

// Rises into place as the section scrolls up, each piece a moment after the one before.
function Rise({ at, progress, moving, as = "div", children }: { at: number; progress: MotionValue<number>; moving: boolean; as?: "div" | "li"; children: React.ReactNode }) {
  const y = useTransform(progress, [at, at + 0.35], [90, 0])
  const Tag = as === "li" ? motion.li : motion.div
  return <Tag style={{ y: moving ? y : 0 }}>{children}</Tag>
}

export function Renovation() {
  const section = useRef<HTMLElement>(null)
  const moving = useMotionEnabled()
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "start 0.15"] })
  const zoom = useTransform(scrollYProgress, [0, 1], [1.35, 1])

  return (
    <section ref={section} id="renovation" aria-labelledby="renovation-title" className={styles.renovationSection}>
      <div className={`site-width ${styles.renovation}`}>
      <div className={styles.renovationPhoto}>
        <motion.div className="absolute inset-0" style={{ scale: moving ? zoom : 1 }}>
          <Image src={service.image} alt="Finished living room and kitchen with a marble floor and lit ceiling" fill sizes="(min-width: 64rem) 55vw, 100vw" />
        </motion.div>
        {moving && Array.from({ length: slats }, (_, index) => <Slat key={index} index={index} progress={scrollYProgress} />)}
      </div>
      <div>
        <Rise at={0.35} progress={scrollYProgress} moving={moving}>
        <h2 id="renovation-title" className="section-title">{service.title}</h2>
        <p className={styles.renovationIntro}>{service.description}</p>
        </Rise>
        <ol className={styles.renovationSteps}>
          {service.includes.map((item, index) => (
            <Rise key={item} as="li" at={0.42 + index * 0.08} progress={scrollYProgress} moving={moving}>
              <h3>{item}</h3>
              <p>{notes[index]}</p>
            </Rise>
          ))}
        </ol>
        <Rise at={0.65} progress={scrollYProgress} moving={moving}>
        <div className={styles.renovationActions}>
          <Link href={service.booking} className="button-primary">Book a renovation visit <ArrowRight size={17} aria-hidden /></Link>
          <Link href="/design-ideas#price-estimate" className="text-link">Estimate the cost <ArrowRight size={16} aria-hidden /></Link>
        </div>
        </Rise>
      </div>
      </div>
    </section>
  )
}
