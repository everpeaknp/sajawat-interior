"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { animate, inView, scroll, stagger } from "motion"
import Lenis from "lenis"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

const ease = [.22, 1, .36, 1] as const

let scroller: Lenis | undefined

export function jumpToPosition(top: number) {
  if (scroller) scroller.scrollTo(top, { immediate: true })
  else window.scrollTo({ top, behavior: "instant" })
}

export function PageMotion() {
  const pathname = usePathname()
  const enabled = useMotionEnabled()

  useEffect(() => {
    if (!enabled) return
    const lenis = new Lenis({ autoRaf: true, allowNestedScroll: true, autoToggle: true, anchors: true, lerp: .14 })
    scroller = lenis
    return () => {
      scroller = undefined
      lenis.destroy()
    }
  }, [enabled])

  useEffect(() => {
    if (!enabled) return
    const cleanup: (() => void)[] = []

    // Only animate explicitly marked views. Content stays readable before hydration.
    const stop = inView("[data-arrive]", element => {
      const el = element as HTMLElement | SVGElement
      const kind = el.dataset.arrive
      if (kind === "payment" || kind === "package") {
        const columns = window.innerWidth >= 1024 ? 4 : window.innerWidth >= 640 ? 2 : 1
        const delay = (Number(el.dataset.order) % columns) * 110
        const ring = kind === "payment"
        const animation = el.animate(ring
          ? [{ strokeDashoffset: parseFloat(el.getAttribute("stroke-dasharray")!) }, { strokeDashoffset: 0 }]
          : [{ opacity: 0, transform: "translateY(32px)", clipPath: "inset(0 0 70%)" },
             { opacity: 1, transform: "translateY(0)", clipPath: "inset(0)" }],
          { duration: ring ? 1050 : 780, delay, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" })
        cleanup.push(() => animation.cancel())
        return
      }
      const controls = kind === "frame"
        ? animate(el, { clipPath: ["inset(0 0 18% 0)", "inset(0 0 0% 0)"], opacity: [.6, 1] }, { ease, duration: .95 })
        : kind === "list"
        ? animate(Array.from(el.children), { opacity: [.25, 1], x: [16, 0] }, { duration: .65, delay: stagger(.075), ease })
        : animate(el, { opacity: [.45, 1], y: [22, 0] }, { duration: .7, ease })
      cleanup.push(() => controls.cancel())
    }, { margin: "0px 0px -4% 0px" })
    cleanup.push(stop)

    document.querySelectorAll<HTMLElement>("[data-depth]").forEach(el => {
      const target = el.parentElement!
      const hero = el.dataset.depth === "hero"
      const animation = animate(el, {
        transform: hero ? ["translateY(0%)", "translateY(16%)"] :
          ["translateY(-5%) scale(1.12)", "translateY(5%) scale(1.12)"],
      }, { ease: "linear", autoplay: false })
      const unsubscribe = scroll(animation, {
        target, offset: hero ? ["start start", "end start"] : ["start end", "end start"],
      })
      cleanup.push(() => {
        unsubscribe()
        animation.cancel()
      })
    })
    return () => cleanup.forEach(dispose => dispose())
  }, [pathname, enabled])
  return null
}
