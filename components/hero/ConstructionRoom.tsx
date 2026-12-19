"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { Component, useCallback, useState, type ReactNode } from "react"
import { ArrowDown, ArrowRight } from "lucide-react"
import { jumpToPosition } from "@/components/page-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"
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
      style={{ height: enabled ? roomConfig.scrollVh + "vh" : undefined, background: roomConfig.colors.background }}
    >
      <div
        ref={panel}
        className={`h-svh overflow-hidden pt-(--header-height) ${enabled ? "sticky top-0" : "relative"}`}
      >
        <div className="relative h-full">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            {enabled ? (
              <RoomBoundary onFailure={onFailure}>
                <RoomParts progress={progress} onFailure={onFailure} />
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
              <p className="eyebrow text-(--accent)">Design process</p>
              <div aria-live="polite" aria-atomic="true" className="room-step">
                <div key={step}>
                  <h2>{designSteps[step].title}</h2>
                  <p>{designSteps[step].detail}</p>
                </div>
              </div>
              <nav aria-label="Design steps" className="flex items-center">
                {designSteps.map(({ title, preview }, i) => (
                  <button
                    key={title}
                    type="button"
                    title={title}
                    aria-label={`Step ${i + 1} of ${designSteps.length}, ${title}`}
                    aria-current={i === step ? "step" : undefined}
                    onClick={() => showStep(preview)}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </button>
                ))}
              </nav>
            </div>
          )}
          <div
            ref={title}
            className="room-title absolute inset-x-4 top-[66%] flex flex-col items-center text-center md:inset-y-0 md:left-[5%] md:right-auto md:items-start md:justify-center md:text-left"
          >
            <h1 className="text-[clamp(2.4rem,5.8vw,7rem)] leading-[.98] font-medium tracking-[-.065em]">
              Sajawat <span className="md:block">Interior</span>
            </h1>
            <p className="mt-3 text-base tracking-tight text-stone-600 md:text-[clamp(1rem,1.5vw,1.65rem)]">
              Designing Better Living
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex min-h-12 items-center gap-5 rounded-full bg-stone-900 px-6 text-sm font-medium text-white transition-colors hover:bg-(--accent) md:mt-8"
            >
              Start Your Project <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
          <div
            aria-hidden
            ref={cue}
            className="room-cue pointer-events-none absolute bottom-[6%] left-[5%] flex items-center gap-2 text-sm text-stone-600 opacity-0"
          >
            Scroll through the design <ArrowDown size={16} />
          </div>
        </div>
      </div>
      {!enabled && (
        <section className="site-width section-space" aria-labelledby="design-process">
          <h2 id="design-process" className="section-title">
            Design process
          </h2>
          <ol className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {designSteps.map(({ title, detail }, i) => (
              <li key={title}>
                <span className="eyebrow text-(--accent)">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="my-2 text-2xl">{title}</h3>
                <p className="max-w-sm leading-relaxed text-stone-600">{detail}</p>
              </li>
            ))}
          </ol>
        </section>
      )}
    </section>
  )
}
