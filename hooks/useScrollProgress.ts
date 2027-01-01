"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export const roomConfig = {
  scrollVh: 500,
  mobile: "(max-width: 767px), (pointer: coarse)",
  colors: {
    background: "#ffffff",
    steel: "#aaa39e",
    marble: "#f6e8da",
    grout: "#ab9d8e",
    cream: "#E8D9C6",
    walnut: "#6B4A32",
    charcoal: "#3B3836",
    gold: "#E0A526",
    wood: "#925d36",
    darkWood: "#412717",
    led: "#ffd197",
    glow: "#ffac4a",
    plaster: "#f3e9dd",
    linen: "#d6d2cf",
    tan: "#b78054",
    throw: "#5c514a",
    white: "#fffaf4",
    ink: "#191718",
    screen: "#14100e",
    sky: "#ddebfa",
    distant: "#a5ae7c",
    leaves: "#516331",
    moss: "#86913a",
    pine: "#293e1d",
    key: "#ffdfbf",
    fill: "#dbebff",
    shade: "#52433f",
  },
  time: {
    plan: [0.07, 0.14],
    cabinet: [0.14, 0.25],
    panel: [0.28, 0.345],
    tv: [0.32, 0.394],
    leds: [0.34, 0.403],
    screen: [0.38, 0.41],
    slats: [0.44, 0.535],
    shelves: [0.51, 0.57],
    rug: [0.6, 0.671],
    sofa: [0.637, 0.724],
    table: [0.69, 0.757],
    plant: [0.78, 0.86],
    decor: [0.82, 0.9],
    guideExit: [0.92, 0.964],
    camera: [0.92, 0.984],
    headline: [0.964, 1],
  },
} as const

const { time } = roomConfig
export const designSteps = [
  {
    start: 0,
    preview: 0,
    title: "Space planning",
    detail: "Plan the seating around daylight and easy movement.",
  },
  {
    start: time.cabinet[0],
    preview: time.cabinet[1],
    title: "Built-in storage",
    detail: "Floating storage keeps the room open and clutter-free.",
  },
  {
    start: time.panel[0],
    preview: time.screen[1],
    title: "TV & lighting",
    detail: "Frame the TV with soft, warm lighting.",
  },
  {
    start: time.slats[0],
    preview: time.shelves[1],
    title: "Wood detailing",
    detail: "Add walnut slats and shelves for warmth.",
  },
  {
    start: time.rug[0],
    preview: time.table[1],
    title: "Furniture layout",
    detail: "Bring the sofa, rug, and coffee table together.",
  },
  {
    start: time.plant[0],
    preview: time.decor[1],
    title: "Final touches",
    detail: "Finish with plants, artwork, and ceramics.",
  },
] as const

export function phase(p: number, [start, end]: readonly [number, number]) {
  return Math.max(0, Math.min(1, (p - start) / (end - start)))
}

const glide = gsap.parseEase("sine.inOut")

// Which way the room faces, from 1 to -1. It turns on the spot as each step begins
// and squares up with the closing camera move.
export function roomTurn(p: number) {
  let turn = 1
  designSteps.slice(1).forEach(({ start }, i) => {
    const next = i % 2 ? 1 : -1
    turn += (next - turn) * glide(phase(p, [start - 0.04, start + 0.04]))
  })
  return turn * (1 - glide(phase(p, time.camera)))
}

export type RoomProgress = { value: number; render?: () => void }

export function useScrollProgress(enabled: boolean) {
  const track = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLDivElement>(null)
  const guide = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const cue = useRef<HTMLDivElement>(null)
  const progress = useRef<RoomProgress>({ value: 0 })
  const pinDistance = useRef(0)

  useLayoutEffect(() => {
    const section = track.current!
    const frame = panel.current!
    const copy = title.current!
    const cursor = progress.current
    const observer = new IntersectionObserver(([entry]) => {
      section.dataset.visible = String(entry.isIntersecting)
    })
    observer.observe(section)

    let active = -1
    function setProgress(p: number) {
      const exit = phase(p, time.guideExit)
      if (cue.current) {
        cue.current.style.opacity = String(1 - exit)
        cue.current.style.visibility = exit === 1 ? "hidden" : "visible"
      }
      if (guide.current) {
        guide.current.style.opacity = String(1 - exit)
        guide.current.style.visibility = exit === 1 ? "hidden" : "visible"
        let index = designSteps.length - 1
        while (index > 0 && p < designSteps[index].start) index--
        // The words and numeral read these. --drift runs -0.5 to 0.5 through a step;
        // --show drops to 0 at each handover, so the text changes unseen as the room turns.
        const end = designSteps[index + 1]?.start ?? time.guideExit[0]
        const gap = Math.min(...designSteps.slice(1).map(({ start }) => Math.abs(p - start)))
        frame.style.setProperty("--drift", (phase(p, [designSteps[index].start, end]) - 0.5).toFixed(4))
        frame.style.setProperty("--show", phase(gap, [0.005, 0.03]).toFixed(4))
        frame.style.setProperty("--exit", exit.toFixed(4))
        if (index !== active) {
          active = index
          setStep(index)
        }
      }
      const reveal = phase(p, roomConfig.time.headline)
      copy.style.opacity = String(reveal)
      copy.style.visibility = reveal ? "visible" : "hidden"
      copy.style.transform = "translateY(" + (1 - reveal) * 20 + "px)"
      if (cursor.value !== p) {
        cursor.value = p
        cursor.render?.()
      }
    }

    if (!enabled) {
      // Keep the finished room in view if the scroll track collapses while pinned.
      if (pinDistance.current) {
        const top = section.getBoundingClientRect().top
        if (top < 0 && -top <= pinDistance.current + 1) {
          window.scrollBy({ top, behavior: "instant" })
        }
        pinDistance.current = 0
      }
      setProgress(1)
      return () => observer.disconnect()
    }

    gsap.registerPlugin(ScrollTrigger)
    const playhead = { p: 0 }
    // The sticky panel pins natively, including during a resize or history restoration.
    const ctx = gsap.context(() => {
      setProgress(0)
      gsap.to(playhead, {
        p: 1,
        ease: "none",
        onUpdate: () => setProgress(playhead.p),
        scrollTrigger: {
          trigger: section,
          start: "top top",
          scrub: true,
          end: () => {
            pinDistance.current = section.offsetHeight - frame.offsetHeight
            return "+=" + pinDistance.current
          },
        },
      })
    }, section)
    return () => {
      observer.disconnect()
      ctx.revert()
    }
  }, [enabled])

  return { track, panel, title, cue, guide, step, progress }
}
