"use client"

import Image from "next/image"
import { useLayoutEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import { RoomActions } from "@/components/rooms/room-actions"

export type Shot = { src: string, name: string, alt: string }

// A full page view of one room's photos: the picture, its details and the next steps.
export function RoomViewer({ photos, initial, room, title, onClose }: {
  photos: readonly Shot[]
  initial: number
  room: string
  title: string
  onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(initial)
  const photo = photos[index]
  const move = (delta: number) => setIndex(i => (i + delta + photos.length) % photos.length)

  useLayoutEffect(() => {
    const element = dialog.current!
    const opener = document.activeElement
    const overflow = document.documentElement.style.overflow
    element.showModal()
    document.documentElement.style.overflow = "hidden"
    return () => {
      element.close()
      document.documentElement.style.overflow = overflow
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])

  useLayoutEffect(() => {
    dialog.current!.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }, [index])

  return (
    <dialog ref={dialog} aria-labelledby="viewer-title" data-lenis-prevent="" className="room-viewer"
      onCancel={onClose} onKeyDown={event => {
        if (event.key === "ArrowRight") move(1)
        if (event.key === "ArrowLeft") move(-1)
      }}>
      <header className="viewer-bar">
        <button type="button" onClick={onClose} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium">
          <ArrowLeft size={18} aria-hidden /> Back to {title}
        </button>
        <button type="button" onClick={onClose} aria-label="Close" className="grid size-11 place-items-center"><X /></button>
      </header>

      <div className="viewer-body">
        <div className="viewer-stage">
          <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="(min-width: 64rem) 70vw, 100vw" priority />
        </div>

        <div className="viewer-info">
          <p className="eyebrow text-(--accent)">{title}</p>
          <h2 id="viewer-title" className="mt-3 text-3xl font-semibold tracking-tight">{photo.name}</h2>
          <p aria-live="polite" className="mt-3 leading-7 text-muted-foreground">{photo.alt}</p>

          {photos.length > 1 && (
            <>
              <div className="mt-7 flex items-center justify-between border-t pt-5">
                <span className="text-sm tabular-nums">Photo {index + 1} of {photos.length}</span>
                <span className="flex gap-2">
                  <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className="viewer-arrow"><ArrowLeft size={18} /></button>
                  <button type="button" aria-label="Next photo" onClick={() => move(1)} className="viewer-arrow"><ArrowRight size={18} /></button>
                </span>
              </div>
              <div className="viewer-thumbs">
                {photos.map((item, i) => (
                  <button key={item.src} type="button" aria-label={item.name} aria-current={i === index ? "true" : undefined} onClick={() => setIndex(i)}>
                    <Image src={item.src} alt="" fill sizes="96px" />
                  </button>
                ))}
              </div>
            </>
          )}

          <div className="mt-8 border-t pt-6">
            <p className="mb-4 font-medium">Like this {title.toLowerCase()}?</p>
            <RoomActions room={room} />
          </div>
        </div>
      </div>
    </dialog>
  )
}
