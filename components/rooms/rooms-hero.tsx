"use client"

import Link from "next/link"
import { ArrowDown, Pause, Play } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

export function RoomsHero() {
  const video = useRef<HTMLVideoElement>(null)
  const enabled = useMotionEnabled()
  const [playing, setPlaying] = useState(false)
  const [manual, setManual] = useState<boolean>()

  useEffect(() => setManual(undefined), [enabled])

  useEffect(() => {
    const element = video.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && (manual ?? enabled)) void element.play().catch(() => setPlaying(false))
      else element.pause()
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [enabled, manual])

  return (
    <section data-hero="photo" className="relative isolate overflow-hidden bg-neutral-950 text-white">
      <video ref={video} preload="none" poster="/design-ideas/nepali-minimalist.jpg" loop muted playsInline
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover" aria-hidden>
        <source src="/videos/rooms-hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-transparent" />
      <div className="relative site-width flex min-h-[32rem] flex-col justify-end pb-12 pt-32 md:min-h-[min(75svh,48rem)] md:pb-16">
        <div data-arrive="list">
          <h1 className="mb-5 page-title">Rooms</h1>
          <p className="max-w-md leading-7 text-white/95">
            Find a layout for your home, office or café. See how furniture, light and storage fit together in each room.
          </p>
        </div>
        <div className="mt-8 flex items-center justify-between">
          <Link href="#room-collection" className="text-link">Browse designs <ArrowDown size={17} /></Link>
          <button type="button" aria-label={playing ? "Pause video" : "Play video"}
            className="grid size-12 place-items-center rounded-full border border-white/70 hover:bg-white/20"
            onClick={() => {
              setManual(!playing)
              if (playing) video.current?.pause()
              else void video.current?.play().catch(() => setManual(undefined))
            }}>
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
        </div>
      </div>
    </section>
  )
}
