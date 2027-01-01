"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { PhotoViewer } from "@/components/photo-viewer"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

type Shot = { src: string, name: string, alt: string }

// One large photo with two stacked beside it; the sides swap on every next set.
export function BentoGallery({ photos }: { photos: readonly Shot[] }) {
  const root = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const enabled = useMotionEnabled()
  const sets = Array.from({ length: Math.ceil(photos.length / 3) }, (_, i) => photos.slice(i * 3, i * 3 + 3))

  // Tiles show a grey block, then the photo wipes up into it.
  useEffect(() => {
    if (!enabled) return
    const tiles = Array.from(root.current!.querySelectorAll<HTMLElement>(".bento-tile"))
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return
      ;(entry.target as HTMLElement).dataset.state = "in"
      observer.unobserve(entry.target)
    }), { threshold: .2 })
    tiles.forEach(tile => {
      tile.dataset.state = "wait"
      observer.observe(tile)
    })
    return () => {
      observer.disconnect()
      tiles.forEach(tile => delete tile.dataset.state)
    }
  }, [enabled, photos.length])

  return (
    <div ref={root} className="space-y-3 md:space-y-4">
      {sets.map((set, s) => (
        <div key={set[0].src} className="bento" data-count={set.length} data-flip={s % 2 === 1 || undefined}>
          {set.map((photo, i) => (
            <button key={photo.src} type="button" className="bento-tile" aria-label={"Enlarge " + photo.name}
              onClick={() => setSelected(s * 3 + i)}>
              <Image src={photo.src} alt={photo.alt} fill sizes={i === 0 ? "(min-width: 768px) 820px, 92vw" : "(min-width: 768px) 410px, 46vw"} />
              <span className="bento-tag">{photo.name}</span>
            </button>
          ))}
        </div>
      ))}
      {selected !== null && (
        <PhotoViewer photos={photos.map(photo => ({ image: photo.src, alt: photo.name, description: photo.alt }))}
          initial={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}
