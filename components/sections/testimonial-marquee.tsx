"use client"

import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react"
import { motion, useScroll, useSpring, useTransform } from "framer-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"
import styles from "./testimonial-marquee.module.css"

const testimonials = [
  {
    quote:
      "Sajawat understood how we wanted to live, not just how we wanted the rooms to look. The result feels warm, calm and completely ours.",
    name: "Aarav Sharma",
    detail: "Homeowner · Pokhara",
  },
  {
    quote:
      "Every detail was handled with care, from the first layout discussion to the final furnishing. The process was clear and genuinely collaborative.",
    name: "Priya Gurung",
    detail: "Architectural Client",
  },
  {
    quote:
      "They transformed a tight commercial space into an environment that feels open, useful and memorable for every customer who walks in.",
    name: "Siddharth Thapa",
    detail: "Restaurant Owner · Lakeside",
  },
  {
    quote:
      "The team listened carefully, offered practical ideas and kept our family routine at the center of every design decision.",
    name: "Anita Rai",
    detail: "Residential Client",
  },
]

// Scrolling drives the cards. Wide screens deal them out of one pile; smaller ones stack each card over the last.
function Stories() {
  const list = useRef<HTMLUListElement>(null)
  const moving = useMotionEnabled()
  const { scrollYProgress: arriving } = useScroll({ target: list, offset: ["start 95%", "start 35%"] })
  const { scrollYProgress: passing } = useScroll({ target: list, offset: ["start 90px", "end 450px"] })
  const deal = useSpring(arriving, { stiffness: 120, damping: 24 })
  const stack = useTransform(passing, value => value * (testimonials.length - 1))

  return (
    <motion.ul ref={list} className={styles.stories} style={moving ? { "--deal": deal, "--stack": stack } as object : undefined}>
      {testimonials.map((testimonial, index) => (
        <li key={testimonial.name} style={{ "--i": index, "--off": index - (testimonials.length - 1) / 2 } as CSSProperties}>
          <figure className={styles.card}>
            <div className={styles.cardTop}>
              <div className={styles.stars} role="img" aria-label="5 out of 5 stars">★★★★★</div>
              <span className={styles.arrow} aria-hidden="true"><ArrowRight size={16} /></span>
            </div>
            <blockquote>{testimonial.quote}</blockquote>
            <figcaption className={styles.author}>
              <cite>{testimonial.name}</cite>
              <span>{testimonial.detail}</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </motion.ul>
  )
}

export function TestimonialMarquee() {
  const [authStatus, setAuthStatus] = useState<"checking" | "signed-in" | "signed-out" | "error">("checking")
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    async function checkSession() {
      try {
        const response = await fetch("/api/customer", { cache: "no-store", signal: controller.signal })
        if (!response.ok) throw new Error("Unable to verify your sign-in.")
        const status = await response.json()
        if (!controller.signal.aborted) {
          setAuthStatus(status.signedIn === true ? "signed-in" : "signed-out")
        }
      } catch {
        if (!controller.signal.aborted) setAuthStatus("error")
      }
    }

    void checkSession()
    return () => controller.abort()
  }, [])

  function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className={styles.section} aria-labelledby="testimonial-title">
      <div className={styles.heading}>
        <p className={styles.eyebrow}>Client stories</p>
        <h2 id="testimonial-title" className={styles.title}>
          Spaces shaped around real life.
        </h2>
      </div>

      <Stories />

      <div className={styles.review}>
        <div className={styles.reviewIntro}>
          <p className={styles.eyebrow}>Your experience matters</p>
          <h3 className={styles.reviewTitle}>Add your review</h3>
          <p className={styles.reviewDescription}>
            Share what it was like working with Sajawat Interiors.
          </p>
        </div>
        {authStatus === "checking" && <p className={styles.reviewNote}>Checking your sign-in…</p>}
        {authStatus === "signed-out" && (
          <div className={styles.reviewPrompt}>
            <p>Please log in to add a review.</p>
            <Link href="/login" className={styles.reviewButton}>Log in <ArrowRight size={16} aria-hidden /></Link>
          </div>
        )}
        {authStatus === "error" && (
          <p className={styles.reviewNote} role="alert">
            We couldn’t verify your sign-in. Please refresh the page and try again.
          </p>
        )}
        {authStatus === "signed-in" && (submitted ? (
          <p className={styles.reviewSuccess} role="status">
            Thank you for sharing your review. This form is a preview and does not save submissions yet.
          </p>
        ) : (
          <form className={styles.reviewForm} onSubmit={submitReview}>
            <label>
              Your name
              <input name="name" autoComplete="name" required maxLength={90} />
            </label>
            <label>
              Your review
              <textarea name="review" rows={4} required minLength={10} maxLength={1200} />
            </label>
            <button type="submit" className={styles.reviewButton}>Submit review <ArrowRight size={16} aria-hidden /></button>
            <p className={styles.reviewNote}>Reviews are not saved or published in this preview.</p>
          </form>
        ))}
      </div>
    </section>
  )
}
