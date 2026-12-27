"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { coreServices } from "@/lib/consultation"
import styles from "./services-page.module.css"

export function ServiceList({ services }: { services: typeof coreServices }) {
  const [active, setActive] = useState(0)

  return (
    <div className={styles.stage}>
      {/* The chosen service fills the screen behind its name. */}
      <div className={styles.backdrop} aria-hidden>
        <div>
          {services.map((service, index) => (
            <Image key={service.id} src={service.image} alt="" fill sizes="100vw" data-active={index === active} />
          ))}
        </div>
      </div>

      <ul className={`site-width ${styles.list}`}>
      {services.map((service, index) => {
        const open = index === active
        return (
          <li key={service.id} data-open={open} className={styles.item}>
            <h3>
              <button type="button" aria-expanded={open} aria-controls={`${service.id}-preview`}
                onClick={() => setActive(index)}
                onPointerEnter={event => { if (event.pointerType === "mouse" && window.innerWidth >= 1024) setActive(index) }}>
                {service.title} <ArrowRight aria-hidden />
              </button>
            </h3>
            <div id={`${service.id}-preview`} className={styles.preview}>
              <p>{service.description}</p>
              <ul>
                {service.includes.map(item => <li key={item}>{item}</li>)}
              </ul>
              <div className={styles.actions}>
                {service.path && (
                  <Link href={service.path} className={styles.primary} aria-label={`View designs: ${service.title}`}>
                    View designs <ArrowRight size={16} aria-hidden />
                  </Link>
                )}
                <Link href={service.booking} className={service.path ? styles.secondary : styles.primary}
                  aria-label={`Book a consultation: ${service.title}`}>
                  {service.path ? "Book" : "Book a consultation"} <ArrowRight size={16} aria-hidden />
                </Link>
              </div>
            </div>
          </li>
        )
      })}
      </ul>
    </div>
  )
}
