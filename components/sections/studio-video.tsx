"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

// Plays silently while on screen. With reduced motion it waits for the play button.
export function StudioVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const enabled = useMotionEnabled()
  const [choice, setChoice] = useState<boolean | null>(null)
  const [playing, setPlaying] = useState(false)
  const wanted = choice ?? enabled

  useEffect(() => {
    const element = video.current!
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && wanted) element.play().catch(() => {})
      else element.pause()
    }, { threshold: 0.35 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [wanted])

  return (
    <>
      <video ref={video} src={src} poster={poster} muted loop playsInline preload="none" aria-label={title}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover" />
      <button type="button" onClick={() => setChoice(!playing)} aria-label={`${playing ? "Pause" : "Play"} ${title}`}
        className="absolute bottom-0 right-0 grid size-11 place-items-center bg-white text-black hover:bg-[#e99816] hover:text-white">
        {playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
      </button>
    </>
  )
}
