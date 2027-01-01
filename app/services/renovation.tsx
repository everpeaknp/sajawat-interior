"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"
import { coreServices } from "@/lib/consultation"
import { wave } from "@/lib/wave"
import styles from "@/components/services/services-page.module.css"

const service = coreServices.find(item => item.id === "renovation")!
const notes = [
  "We measure the rooms and check what is already there before anything is drawn.",
  "Where things sit, and where the switches, lights and water points need to move.",
  "Walls, floors and ceilings first, then the furniture that fits the finished room.",
]

export function Renovation() {
  const section = useRef<HTMLElement>(null)
  const moving = useMotionEnabled()
  // The sheet rises with one wave along its top, and settles flat as the section takes the screen.
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "start 0.2"] })
  const y = useTransform(scrollYProgress, [0, 1], [140, 0])
  const clipPath = useTransform(() => wave(scrollYProgress.get()))

  return (
    <section ref={section} id="renovation" aria-labelledby="renovation-title" className={styles.renovationSection}>
      <motion.div className={styles.renovationLift} style={{ y: moving ? y : 0 }}>
      <motion.div className={styles.renovationSheet} style={{ clipPath: moving ? clipPath : "none" }}>
      <div className={`site-width ${styles.renovation}`}>
      <div className={styles.renovationPhoto}>
        <Image src={service.image} alt="Finished living room and kitchen with a marble floor and lit ceiling" fill sizes="(min-width: 64rem) 55vw, 100vw" />
      </div>
      <div>
        <h2 id="renovation-title" className="section-title">{service.title}</h2>
        <p className={styles.renovationIntro}>{service.description}</p>
        <ol className={styles.renovationSteps}>
          {service.includes.map((item, index) => (
            <li key={item}>
              <h3>{item}</h3>
              <p>{notes[index]}</p>
            </li>
          ))}
        </ol>
        <div className={styles.renovationActions}>
          <Link href={service.booking} className="button-primary">Book a renovation visit <ArrowRight size={17} aria-hidden /></Link>
          <Link href="/design-ideas#price-estimate" className="text-link">Estimate the cost <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </div>
      </div>
      </motion.div>
      </motion.div>
    </section>
  )
}
