"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from "react"
import { motion, useMotionValueEvent, useScroll, useInView } from "framer-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"
import { DesignerHero } from "./designer-hero"
import type { Trip } from "./designer-scene"
import { ArrowIcon, FittingIcon, LayoutIcon, ListenIcon, MeasureIcon } from "./line-icons"

// WebGL only exists in the browser.
const scene = () => import("./designer-scene")
if (typeof window !== "undefined") void scene() // ahead of the first render that needs it
const Walker = dynamic(() => scene().then(module => module.DesignerWalker), { ssr: false })
const Scenery = dynamic(() => scene().then(module => module.PathScenery), { ssr: false })

const steps = [
  { icon: ListenIcon, title: "Listens first", text: "How you live, what you store and the look you like." },
  { icon: MeasureIcon, title: "Measures the room", text: "Walls, windows, power points and the furniture you are keeping." },
  { icon: LayoutIcon, title: "Draws your layout", text: "Furniture, storage, lighting and finishes, planned together." },
  { icon: FittingIcon, title: "Follows the fitting", text: "Checks the work on site against the agreed design." },
]

// Match the 3D camera: the height it sees, where the floor is, and how tall the designer stands.
const view = 4.659, floor = 1.85, tall = 3.5

type Plan = { d: string; start: number; leave: number; stops: number[]; width: number; height: number; feet: number; fit: number; small: number; wide: boolean }

// The designer stands on the hero platform, then walks down through the four steps.
export function DesignerJourney({ intro }: { intro: ReactNode }) {
  const root = useRef<HTMLDivElement>(null), stage = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLDivElement>(null), list = useRef<HTMLOListElement>(null)
  const line = useRef<SVGPathElement>(null), walker = useRef<HTMLDivElement>(null), done = useRef<SVGSVGElement>(null)
  const trip = useRef<Trip>({ heading: 0, away: 0, step: -1 })
  const [plan, setPlan] = useState<Plan>()
  const [reached, setReached] = useState(-1)
  const moving = useMotionEnabled()
  const { scrollY } = useScroll()

  useEffect(() => {
    function measure() {
      const base = root.current!.getBoundingClientRect()
      const hero = stage.current!.getBoundingClientRect(), box = list.current!.getBoundingClientRect()
      const wide = window.matchMedia("(min-width: 64rem)").matches
      const { width: w, height: h } = hero
      const fit = Math.min(1, view * w / h / 4.9)
      const feet = h / 2 + floor * fit * h / view
      const small = (wide ? 230 : 104) / (tall * fit * h / view)
      const lane = (part: number) => box.left - base.left + box.width * part
      const x0 = hero.left - base.left + w / 2, start = hero.top - base.top + feet
      // Straight down beside the heading on wide screens; into the left margin on phones.
      const turn = wide
        ? { x: x0, y: box.top - base.top - 20 }
        : { x: lane(.11), y: title.current!.getBoundingClientRect().top - base.top + 50 }
      const points = [{ x: x0, y: start }, turn, ...Array.from(list.current!.children, (item, i) => {
        const row = item.getBoundingClientRect()
        return { x: lane(wide ? (i % 2 ? .57 : .43) : (i % 2 ? .15 : .08)), y: row.top - base.top + row.height / 2 + (wide ? 90 : 45) }
      })]
      const d = points.slice(1).reduce((path, p, i) => {
        const from = points[i], half = (from.y + p.y) / 2
        return path + ` C${from.x} ${half} ${p.x} ${half} ${p.x} ${p.y}`
      }, `M${x0} ${start}`)
      setPlan({ d, start, leave: turn.y, stops: points.slice(2).map(p => p.y), width: Math.min(w, h * .7), height: h, feet, fit, small, wide })
    }
    const watch = new ResizeObserver(measure)
    watch.observe(root.current!)
    watch.observe(list.current!)
    return () => watch.disconnect()
  }, [])

  const [ready, setReady] = useState(false)
  const near = useInView(list, { once: true, margin: "600px 0px" })

  // Puts the designer's feet on the path at the height the reader has scrolled to.
  const place = useEffectEvent((scroll: number) => {
    if (!plan) return
    const path = line.current!, { start, leave, stops } = plan
    const top = root.current!.getBoundingClientRect().top + window.scrollY
    const eye = window.innerHeight * .72 - top
    // Begins exactly on the platform, whatever the screen height.
    const lead = Math.max(0, eye - start) * Math.max(0, 1 - scroll / 600)
    const y = moving ? Math.max(start, Math.min(stops[3], scroll + eye - lead)) : start
    let low = 0, high = path.getTotalLength()
    for (let i = 0; i < 20; i++) {
      const middle = (low + high) / 2
      if (path.getPointAtLength(middle).y < y) low = middle
      else high = middle
    }
    const point = path.getPointAtLength(low), ahead = path.getPointAtLength(low + 30)
    const part = Math.min(1, (y - start) / (leave - start)), away = part * part * (3 - 2 * part)
    const step = stops.filter(stop => y >= stop - 110).length - 1
    trip.current = { heading: Math.max(-1, Math.min(1, (ahead.x - point.x) / 20)), away, step }
    walker.current!.style.transform = `translate(${point.x - plan.width / 2}px, ${y - plan.feet}px) scale(${1 + (plan.small - 1) * away})`
    done.current!.style.clipPath = `inset(0 0 calc(100% - ${y}px) 0)`
    setReached(step)
  })
  useMotionValueEvent(scrollY, "change", value => place(value))
  useEffect(() => { place(window.scrollY) }, [plan, moving])

  return (
    <div ref={root} className="relative overflow-x-clip">
      <section className="site-width grid items-center gap-10 pb-10 pt-28 md:grid-cols-2 md:gap-12 md:pb-16 md:pt-32">
        {intro}
        <div ref={stage} className="h-[28rem] sm:h-[36rem] lg:h-[40rem]"><DesignerHero ready={ready} /></div>
      </section>

      <section aria-labelledby="designer-title" className="relative bg-(--paper) section-space">
        {ready && near && plan?.wide && (
          <div className="pointer-events-none absolute inset-0 !rounded-none">
            <div className="sticky top-0 h-svh"><Scenery area={list} /></div>
          </div>
        )}
        <div className="site-width relative">
          <div ref={title} className="max-lg:ml-[28%]">
            <p className="eyebrow mb-4 text-(--accent)">Our designer</p>
            <h2 id="designer-title" className="section-title lg:max-w-[60%]">The person who plans your room.</h2>
            <p className="mt-5 max-w-lg leading-7 text-muted-foreground">
              Your designer turns a bare or tired room into a plan you can see before any work begins.
            </p>
          </div>
          <ol ref={list} className="mt-10 grid auto-rows-[15rem] lg:auto-rows-[22rem]">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className={"w-[72%] self-center justify-self-end lg:w-[34%] " + (i % 2 ? "" : "lg:justify-self-start")}>
                <motion.div initial="rest" animate={moving && reached === i ? "move" : "rest"} whileHover={moving ? "move" : undefined}
                  className={"rounded-3xl bg-white p-5 shadow-(--lift) transition duration-500 lg:p-7 " + (reached === i ? "ring-2 ring-(--accent)" : "")}>
                  <Icon size={44} className={"transition-colors duration-500 " + (reached >= i ? "text-(--accent)" : "")} />
                  <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
                </motion.div>
              </li>
            ))}
          </ol>
          <Link href="/contact" className="button-primary mt-10 rounded-full">Meet your designer <ArrowIcon /></Link>
        </div>
      </section>

      <div aria-hidden className="pointer-events-none absolute inset-0 z-10 overflow-hidden !rounded-none">
        <svg className="absolute inset-0 size-full">
          <path ref={line} d={plan?.d} fill="none" stroke="rgb(37 37 31 / .25)" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
        </svg>
        <svg ref={done} className="absolute inset-0 size-full" style={{ clipPath: "inset(0 0 100% 0)" }}>
          <path d={plan?.d} fill="none" stroke="#e99816" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <div ref={walker} className="absolute left-0 top-0 will-change-transform"
          style={plan && { width: plan.width, height: plan.height, transformOrigin: `50% ${plan.feet}px` }}>
          {plan && <Walker trip={trip} fit={plan.fit} onReady={() => setReady(true)} />}
        </div>
      </div>
    </div>
  )
}
