"use client"

import { useEffect, useRef, useState } from "react"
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
  const [active, setActive] = useState(0)
  const last = services.length - 1

  // Each scroll step wipes the next photograph up over the current one.
  useEffect(() => {
    if (!enabled) return
    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      const panels = Array.from(track.current!.querySelectorAll<HTMLElement>(":scope > div > ol > li"))
      const timeline = gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: {
          trigger: track.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.4,
          onUpdate: self => setActive(Math.round(self.progress * last)),
        },
      })
      panels.slice(1).forEach((panel, index) => {
        timeline
          .fromTo(panel, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, index)
          .fromTo(panel.querySelector("img"), { scale: 1.3, yPercent: 12 }, { scale: 1, yPercent: 0 }, index)
          .fromTo(panel.querySelector("[data-copy]"), { y: 120 }, { y: 0 }, index)
          .fromTo(panels[index].querySelector("img"), { yPercent: 0 }, { yPercent: -12, immediateRender: false }, index)
          .fromTo(panels[index].querySelector("[data-copy]"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.35, immediateRender: false }, index)
      })
    }, track)
    return () => context.revert()
  }, [enabled, last])

  function show(index: number) {
    const box = track.current!.getBoundingClientRect()
    jumpToPosition(window.scrollY + box.top + (box.height - window.innerHeight) * (index / last))
  }

  return (
    <section id="offerings" aria-labelledby="offerings-title">
      <div className={`site-width ${styles.head}`}>
        <h2 id="offerings-title">What we do</h2>
        <Link href="/services" className="text-link">All services <ArrowRight size={16} aria-hidden /></Link>
      </div>
      <div ref={track} className={styles.track} data-motion={enabled}
        style={enabled ? { height: `${services.length * 85}svh` } : undefined}>
        <div className={styles.stage}>
          <ol>
            {services.map((service, index) => (
              <li key={service.id} inert={enabled && index !== active}>
                <Image src={service.image} alt="" fill sizes="100vw" />
                <div className={`site-width ${styles.copy}`} data-copy>
                  <h3>{service.title}</h3>
                  <div>
                    <p>{service.description}</p>
                    <ul>{service.includes.map(item => <li key={item}>{item}</li>)}</ul>
                    <Link href={service.path ?? service.booking}>
                      {service.path ? "View designs" : "Book a consultation"} <ArrowRight size={18} aria-hidden />
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          {enabled && (
            <nav aria-label="Jump to a service" className={styles.index}>
              {services.map((service, index) => (
                <button key={service.id} type="button" aria-current={index === active || undefined} onClick={() => show(index)}>
                  <span>{service.title}</span><i aria-hidden />
                </button>
              ))}
            </nav>
          )}
        </div>
      </div>
    </section>
  )
}
