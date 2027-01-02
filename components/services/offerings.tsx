"use client"

import { useEffect, useRef, useState, type FocusEvent, type MouseEvent } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { jumpToPosition } from "@/components/page-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"
import { useIsMobile } from "@/hooks/use-mobile"
import type { coreServices } from "@/lib/consultation"
import { OfferingDeck } from "./offering-deck"
import styles from "./offerings.module.css"

export function Offerings({ services }: { services: typeof coreServices }) {
  const moving = useMotionEnabled()
  const phone = useIsMobile()
  const deck = moving && phone
  const enabled = moving && !phone
  const track = useRef<HTMLDivElement>(null)
  const wheel = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)

  // Scrolling down turns the wheel: one card at a time comes to the top.
  useEffect(() => {
    if (!enabled) return
    gsap.registerPlugin(ScrollTrigger)
    const cards = Array.from(wheel.current!.children) as HTMLElement[]
    const turn = (position: number) => {
      cards.forEach((card, index) => {
        const away = index - position
        card.style.setProperty("--turn", `${away * 45}deg`)
        // Cards further round sit in front, and those under the wheel are hidden.
        card.style.visibility = Math.abs(away) < 2.6 ? "visible" : "hidden"
        card.style.zIndex = String(Math.round(Math.abs(away) * 10))
      })
      setActive(Math.round(position))
    }
    const context = gsap.context(() => {
      const state = { position: 0 }
      turn(0)
      gsap.to(state, {
        position: cards.length - 1,
        ease: "none",
        onUpdate: () => turn(state.position),
        scrollTrigger: { trigger: track.current, start: "top top", end: "bottom bottom", scrub: 0.4 },
      })
    })
    return () => context.revert()
  }, [enabled])

  function scrollToCard(index: number) {
    const box = track.current!.getBoundingClientRect()
    jumpToPosition(window.scrollY + box.top + (box.height - window.innerHeight) * (index / (services.length - 1)))
  }

  // A card at the side turns to the top first; the top card opens its page.
  function choose(event: MouseEvent, index: number) {
    if (!enabled || index === active || event.detail === 0) return
    event.preventDefault()
    scrollToCard(index)
  }

  // Tabbing to a card that is off screen scrolls the page until it is in view.
  function reveal(event: FocusEvent, index: number) {
    if (!enabled || !event.target.matches(":focus-visible")) return
    scrollToCard(index)
  }

  const service = services[active]

  return (
    <section id="offerings" aria-labelledby="offerings-title">
      <div ref={track} className={styles.track} data-motion={enabled}
        style={enabled ? { height: `${100 + (services.length - 1) * 35}svh` } : undefined}>
        <div className={styles.stage}>
          <div className={`site-width ${styles.head}`}>
            <h2 id="offerings-title" className="section-title">What we do</h2>
            <Link href="/services" className="text-link">All services <ArrowRight size={16} aria-hidden /></Link>
          </div>
          {deck ? <OfferingDeck services={services} /> : enabled ? (
            <>
            <div className={styles.dial}>
              <ul ref={wheel}>
                {services.map((item, index) => (
                  <li key={item.id} className={styles.spoke} data-active={index === active}>
                    <Link href={item.path ?? item.booking} aria-label={item.title} className={styles.leaf}
                      onFocus={event => reveal(event, index)} onClick={event => choose(event, index)}>
                      <Image src={item.image} alt="" fill loading="eager" sizes="(min-width: 40rem) 300px, 200px" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
              <div key={service.id} className={styles.caption}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link href={service.path ?? service.booking} className="text-link">
                  {service.path ? "View designs" : "Book a consultation"} <ArrowRight size={16} aria-hidden />
                </Link>
              </div>
            </>
          ) : (
            <div className={`site-width ${styles.window}`}>
              <ul className={styles.row}>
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
          )}
        </div>
      </div>
    </section>
  )
}
