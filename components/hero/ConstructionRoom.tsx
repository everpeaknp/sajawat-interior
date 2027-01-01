"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { Component, useCallback, useRef, useState, type ReactNode } from "react"
import { ArrowDown, ArrowRight } from "lucide-react"
import { jumpToPosition } from "@/components/page-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"
import { ServiceList } from "@/components/services/service-list"
import { coreServices } from "@/lib/consultation"
import { ServicePins } from "./ServicePins"
import { designSteps, roomConfig, useScrollProgress } from "@/hooks/useScrollProgress"

const RoomParts = dynamic(() => import("./RoomParts"), { ssr: false })

class RoomBoundary extends Component<{ children: ReactNode; onFailure: () => void }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onFailure()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export function ConstructionRoom() {
  const motion = useMotionEnabled()
  const [failed, setFailed] = useState(false)
  const onFailure = useCallback(() => setFailed(true), [])
  const enabled = motion && !failed
  const pins = useRef<HTMLDivElement>(null)
  const { track, panel, title, cue, guide, step, progress } = useScrollProgress(enabled)

  function showStep(preview: number) {
    if (!track.current || !panel.current) return
    const start = window.scrollY + track.current.getBoundingClientRect().top
    jumpToPosition(start + (track.current.offsetHeight - panel.current.offsetHeight) * preview)
  }

  return (
    <section
      id="timing"
      ref={track}
      aria-label="Sajawat Interior room design"
      data-static={failed}
      className="relative"
      style={{ height: enabled ? roomConfig.scrollVh + "vh" : undefined, background: roomConfig.colors.background }}
    >
      <div
        ref={panel}
        className={`h-svh overflow-hidden pt-(--header-height) ${enabled ? "sticky top-0" : "relative"}`}
      >
        <div className="relative h-full">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            {enabled && <span className="room-numeral">{step + 1}</span>}
            {enabled ? (
              <RoomBoundary onFailure={onFailure}>
                <RoomParts progress={progress} onFailure={onFailure} pins={pins} />
              </RoomBoundary>
            ) : (
              <div
                className="room-poster absolute inset-x-[3%] top-[3%] bottom-[34%] bg-contain bg-center bg-no-repeat md:inset-y-[4%] md:left-[34%]"
                style={{ backgroundImage: "url(/room-fallback.jpg)" }}
              />
            )}
          </div>
          {enabled && (
            <div ref={guide} className="room-guide">
              <div className="room-process-copy">
                <p className="eyebrow text-(--accent)">Design process</p>
                <div aria-live="polite" aria-atomic="true" className="room-step">
                  <div key={step}>
                    <h2>{designSteps[step].title}</h2>
                    <p>{designSteps[step].detail}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          {enabled && (
            <div ref={cue} className="room-cue">
              <button
                type="button"
                className="room-scroll"
                onClick={() => showStep(step < designSteps.length - 1 ? designSteps[step + 1].preview : 1)}
                aria-label={
                  step < designSteps.length - 1
                    ? "Scroll down to the next design step"
                    : "Scroll down to the finished room"
                }
              >
                <span>Scroll down</span>
                <ArrowDown size={17} aria-hidden />
              </button>
              <button type="button" className="room-scroll room-skip" onClick={() => showStep(1)}>
                Skip to services <ArrowRight size={16} aria-hidden />
              </button>
            </div>
          )}
          <div
            ref={title}
            className="room-title absolute inset-x-4 top-[66%] flex flex-col items-center text-center md:inset-y-0 md:left-[5%] md:right-auto md:items-start md:justify-center md:text-left"
          >
            <h1 className="text-[clamp(2.4rem,5.8vw,7rem)] leading-[.98] font-medium tracking-[-.065em]">
              Sajawat <span className="md:block">Interior</span>
            </h1>
            <p className="mt-3 text-base tracking-tight text-muted-foreground md:text-[clamp(1rem,1.5vw,1.65rem)]">
              Designing Better Living
            </p>
            {enabled && <p className="mt-4 text-sm">Point at or tap a marker in the room to see a service.</p>}
            <Link href="/contact" className="button-primary mt-5 min-h-12 px-6 md:mt-8">
              Start Your Project <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
          {enabled && <ServicePins layer={pins} />}
        </div>
      </div>
      {/* Links to #offerings land on the finished room, where the points are. */}
      {enabled && <span id="offerings" className="absolute bottom-[calc(100svh-var(--header-height))]" />}
      {!enabled && (
        <section id="offerings" aria-label="Services">
          <ServiceList services={coreServices} />
        </section>
      )}
      {!enabled && (
        <section className="site-width section-space" aria-labelledby="design-process">
          <h2 id="design-process" className="section-title">
            Design process
          </h2>
          <ol className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {designSteps.map(({ title, detail }) => (
              <li key={title} className="room-process-copy">
                <h3 className="my-2 text-2xl">{title}</h3>
                <p className="max-w-sm leading-relaxed text-muted-foreground">{detail}</p>
              </li>
            ))}
          </ol>
        </section>
      )}
    </section>
  )
}
