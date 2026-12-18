"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { jumpToPosition } from "@/components/page-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"
import styles from "./project-timeline.module.css"
import { useInView } from "framer-motion"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { KitchenStudy } from "./kitchen-study"

const stages = [
  { title: "Initial consultation", time: "1–2 days" },
  { title: "Design concept", time: "1–2 weeks" },
  { title: "Final design", time: "2–4 weeks" },
  { title: "Implementation", time: "4–12 weeks" },
  { title: "Completion", time: "Handover" },
]

const last = stages.length - 1
// Hold the completed kitchen briefly before the sticky panel releases.
const scrollStages = last + .32

export function ProjectTimeline({ hero = false }: { hero?: boolean }) {
  const section = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const visible = useInView(section)
  const nearby = useInView(section, { once: true, margin: "700px 0px", initial: hero })
  const motion = useMotionEnabled()
  const [ready, setReady] = useState(false)
  const [stage, setStage] = useState(0)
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
    }
  }

  const Heading = hero ? "h1" : "h2"
  return (
    <section ref={section} id="timing" aria-labelledby="timing-title" className={styles.track}
      data-visible={visible} data-hero={hero ? "light" : undefined}>
      <div ref={panel} className={styles.panel}>
        <div className={styles.viewport} aria-hidden>
          {!ready && <KitchenStudy stage={stage} />}
          <canvas ref={canvas} style={{ visibility: ready ? "visible" : "hidden" }} />
        </div>

        <div className={styles.caption}>
          <div>
            <Heading id="timing-title">{hero ? "Our services" : "Project timing"}</Heading>
            <p className={styles.stage} aria-live="polite" aria-atomic="true">
              <span>{current.title}</span>
              <span className="text-muted-foreground">{current.time}</span>
            </p>
            <Link href={hero ? "#offerings" : "/services#offerings"} className="text-link">
              Explore services <ArrowRight size={17} />
            </Link>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <button type="button" aria-label="Previous stage" onClick={() => select(stage === 0 ? last : stage - 1)}>
              <ArrowLeft size={20} />
            </button>
            <span className="hidden text-sm tabular-nums sm:block">{stage + 1} / {stages.length}</span>
            <button type="button" aria-label="Next stage" onClick={() => select((stage + 1) % stages.length)}>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
        <div className={styles.steps}>
          <span aria-hidden style={{ transform: `scaleX(${(stage + 1) / stages.length})` }} />
          {stages.map(({ title }, i) => (
            <button key={title} type="button" aria-label={title} aria-current={stage === i ? "step" : undefined}
              title={title} onClick={() => select(i)} />
          ))}
        </div>
      </div>
    </section>
  )
}
