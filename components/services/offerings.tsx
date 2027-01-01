"use client"

import { useEffect, useRef, type FocusEvent } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { jumpToPosition } from "@/components/page-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"
import type { coreServices } from "@/lib/consultation"
import styles from "./offerings.module.css"

export function Offerings({ services }: { services: typeof coreServices }) {
  const enabled = useMotionEnabled()
  const track = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLUListElement>(null)

  // Scrolling down rolls the row of cards sideways.
  useEffect(() => {
    if (!enabled) return
    gsap.registerPlugin(ScrollTrigger)
    const list = row.current!
    const context = gsap.context(() => {
      gsap.to(list, {
        x: () => list.clientWidth - list.scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: track.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      })
    })
    return () => context.revert()
  }, [enabled])

  // Tabbing to a card that is off screen scrolls the page until it is in view.
  function reveal(event: FocusEvent, index: number) {
    if (!enabled || !event.target.matches(":focus-visible")) return
    const box = track.current!.getBoundingClientRect()
    jumpToPosition(window.scrollY + box.top + (box.height - window.innerHeight) * (index / (services.length - 1)))
  }

  return (
    <section id="offerings" aria-labelledby="offerings-title">
      <div ref={track} className={styles.track} data-motion={enabled}
        style={enabled ? { height: `${100 + (services.length - 3) * 40}svh` } : undefined}>
        <div className={styles.stage}>
          <div className={`site-width ${styles.head}`}>
            <h2 id="offerings-title" className="section-title">What we do</h2>
            <Link href="/services" className="text-link">All services <ArrowRight size={16} aria-hidden /></Link>
          </div>
          <div className={`site-width ${styles.window}`}>
            <ul ref={row} className={styles.row}>
              {services.map((service, index) => (
                <li key={service.id} onFocus={event => reveal(event, index)}>
                  <Link href={service.path ?? service.booking} className={styles.card}>
                    <div className={styles.photo}>
                      <Image src={service.image} alt="" fill sizes="(min-width: 64rem) 420px, (min-width: 40rem) 50vw, 85vw" />
                    </div>
                    <div className={styles.text}>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                      <span>{service.path ? "View designs" : "Book a consultation"} <ArrowRight size={16} aria-hidden /></span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
