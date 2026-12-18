"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { jumpToPosition } from "@/components/page-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"
import styles from "./project-timeline.module.css"
import { useInView } from "framer-motion"
import { ArrowDown, ArrowLeft, ArrowRight, Plus } from "lucide-react"
import { KitchenStudy } from "./kitchen-study"

const stages = [
  {
    title: "Initial consultation",
    time: "1–2 days",
    detail: "We discuss how you use the space, what you want to keep and the budget you have in mind.",
    drawing: "Room measurements",
  },
  {
    title: "Design concept",
    time: "1–2 weeks",
    detail: "Compare layouts and material samples with your designer, then choose a direction for the room.",
    drawing: "Proposed layout",
  },
  {
    title: "Final design",
    time: "2–4 weeks",
    detail: "We prepare the working drawings. You review the dimensions, finishes and fittings before work begins.",
    drawing: "Working drawing",
  },
  {
    title: "Implementation",
    time: "4–12 weeks",
    detail: "Our team coordinates construction and installation, from fitted furniture to the last light fitting.",
    drawing: "Cabinet installation",
  },
  {
    title: "Completion",
    time: "Handover",
    detail: "We walk through the finished space with you and check the details together before handover.",
    drawing: "Finished kitchen",
  },
]

const last = stages.length - 1
// Hold the completed kitchen briefly before the sticky panel releases.
const scrollStages = last + .32

export function ProjectTimeline({ fullWidth = false }: { fullWidth?: boolean }) {
  const section = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const visible = useInView(section)
  const nearby = useInView(section, { once: true, margin: "700px 0px", initial: fullWidth })
  const motion = useMotionEnabled()
  const [ready, setReady] = useState(false)
  const [stage, setStage] = useState(0)
  const [expanded, setExpanded] = useState(true)
  const current = stages[stage]
  const model = useRef<ReturnType<typeof import("./kitchen-model").createKitchen> | null>(null)
  const progress = useRef(0)

  useEffect(() => {
    if (!nearby) return
    const surface = canvas.current!
    let cancelled = false
    const fallback = () => setReady(false)
    surface.addEventListener("webglcontextlost", fallback)
    import("./kitchen-model").then(({ createKitchen }) => {
      if (cancelled) return
      model.current = createKitchen(surface, progress.current)
      if (!model.current) return
      setReady(true)
    }).catch(fallback)
    return () => {
      cancelled = true
      surface.removeEventListener("webglcontextlost", fallback)
      model.current?.dispose()
      model.current = null
    }
  }, [nearby])

  useEffect(() => {
    if (!motion) return
    const track = section.current!
    const frame = panel.current!
    let target = 0
    let request = 0
    let previous = 0
    let active = -1

    function render(now: number) {
      request = 0
      const dt = previous ? now - previous : 16
      previous = now
      const delta = target - progress.current
      progress.current = Math.abs(delta) < .002 ? target :
        progress.current + delta * (1 - Math.exp(-dt / 75))
      model.current?.draw(progress.current)
      const next = Math.round(progress.current)
      if (next !== active) {
        active = next
        setStage(next)
        setExpanded(true)
      }
      if (progress.current !== target) request = requestAnimationFrame(render)
      else previous = 0
    }

    function sync() {
      const range = track.offsetHeight - frame.offsetHeight
      if (!range) return
      const distance = frame.getBoundingClientRect().top - track.getBoundingClientRect().top
      target = Math.min(last, Math.max(0, distance / range * scrollStages))
      if (!request && (active < 0 || progress.current !== target)) request = requestAnimationFrame(render)
    }

    const observer = new ResizeObserver(sync)
    observer.observe(track)
    observer.observe(frame)
    window.addEventListener("scroll", sync, { passive: true })
    sync()
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", sync)
      cancelAnimationFrame(request)
    }
  }, [motion])

  function select(index: number) {
    if (stage === index) {
      setExpanded(!expanded)
      return
    }
    const track = section.current!
    const frame = panel.current!
    const range = track.offsetHeight - frame.offsetHeight
    if (motion && range > 0) {
      const start = track.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(frame).top)
      jumpToPosition(start + range * index / scrollStages)
    } else {
      progress.current = index
      model.current?.draw(index)
      setStage(index)
      setExpanded(true)
    }
  }

  const Heading = fullWidth ? "h1" : "h2"
  return (
    <section ref={section} data-visible={visible} id="timing" aria-labelledby="timing-title"
      className={styles.track} data-full={fullWidth}>
      <div ref={panel} className={styles.panel}>
        <div className={styles.intro}>
          <div>
            <Heading id="timing-title" className="section-title">{fullWidth ? "Our services" : "Project timing"}</Heading>
            <p className={styles.summary}>We’ll confirm these estimates with you once we know the scope of your project.</p>
          </div>
          <Link href={fullWidth ? "#offerings" : "/services#offerings"} className="text-link">
            Explore services <ArrowRight size={17} />
          </Link>
        </div>

        <figure className={styles.figure}>
          <div className={styles.viewport}>
            {!ready && <KitchenStudy stage={stage} />}
            <canvas ref={canvas} aria-hidden="true" style={{ visibility: ready ? "visible" : "hidden" }} />
          </div>
          <figcaption className={styles.caption}>
            <div aria-live="polite" aria-atomic="true">
              <span className="eyebrow text-muted-foreground">Kitchen study · 0{stage + 1} / 05</span>
              <span className={styles.drawing}>{current.drawing}</span>
              <div className={styles.compact}>
                <p>{current.title} <span>{current.time}</span></p>
                <p>{current.detail}</p>
              </div>
            </div>
            <div className={styles.arrows}>
              {[-1, 1].map(direction => (
                <button type="button" key={direction}
                  aria-label={direction < 0 ? "Previous stage" : "Next stage"}
                  className="grid size-11 place-items-center transition-colors hover:bg-black/5"
                  onClick={() => select((stage + direction + stages.length) % stages.length)}>
                  {direction < 0 ? <ArrowLeft size={21} /> : <ArrowRight size={21} />}
                </button>
              ))}
            </div>
          </figcaption>
        </figure>

        <ol className={styles.list}>
          {stages.map(({ title, time, detail }, i) => {
            const open = expanded && stage === i
            return (
              <li key={title}>
                <h3>
                  <button type="button" aria-expanded={open} aria-controls={"stage-" + i} onClick={() => select(i)}
                    className="group flex w-full items-center gap-4 text-left hover:text-(--accent)">
                    <span aria-hidden className="text-xs tabular-nums text-(--accent)">0{i + 1}</span>
                    <span className="flex-1 font-medium tracking-tight">{title}</span>
                    <span className="text-sm whitespace-nowrap text-muted-foreground">{time}</span>
                    <Plus aria-hidden size={17} className="transition-transform group-aria-expanded:rotate-45" />
                  </button>
                </h3>
                <div id={"stage-" + i} aria-hidden={!open}
                  className={"grid transition-[grid-template-rows,opacity] duration-300 " + (open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <div className="overflow-hidden"><p>{detail}</p></div>
                </div>
              </li>
            )
          })}
        </ol>
        <div className={styles.steps}>
          <span aria-hidden style={{ transform: `scaleX(${(stage + 1) / stages.length})` }} />
          {stages.map(({title}, i) => (
            <button key={title} type="button" aria-label={title} aria-current={stage === i ? "step" : undefined}
              onClick={() => select(i)} />
          ))}
        </div>
        <span className={styles.hint}><ArrowDown size={14} />{stage === last ? "Continue" : "Scroll to explore"}</span>
      </div>
    </section>
  )
}
