"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, X, ZoomIn } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { InteriorImage } from "@/components/interior-image"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

type Photo = { image: string; alt: string; fallback?: string; description?: string }

export function PhotoViewer({ photos, initial, onClose }: {
  photos: Photo[]
  initial: number
  onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(initial)
  const enabled = useMotionEnabled()
  const photo = photos[index]
  const multiple = photos.length > 1
  function move(delta: number) {
    setIndex(i => (i + delta + photos.length) % photos.length)
  }

  useLayoutEffect(() => {
    const element = dialog.current!
    const opener = document.activeElement
    element.showModal()
    return () => {
      element.close()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog ref={dialog} aria-label="Photo viewer" data-lenis-prevent=""
      className="fixed inset-0 m-auto h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-white backdrop:bg-black/95"
      onCancel={onClose} onKeyDown={event => {
        if (event.key === "ArrowRight") move(1)
        if (event.key === "ArrowLeft") move(-1)
      }}>
      <div className="grid h-full grid-rows-[auto_1fr_auto] gap-3 px-4 py-4 md:px-10 md:py-6"
        onClick={event => { if (event.target === event.currentTarget) onClose() }}>
        <div className="flex items-center justify-between">
          <span className="tabular-nums text-sm">{index + 1} / {photos.length}</span>
          <button type="button" onClick={onClose} aria-label="Close viewer" className="grid size-11 place-items-center">
            <X />
          </button>
        </div>
        <motion.div className="relative min-h-0 touch-pan-y overflow-hidden" onPanEnd={(_, info) => {
          if (multiple && Math.abs(info.offset.x) > 55 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) {
            move(info.offset.x < 0 ? 1 : -1)
          }
        }}>
          <AnimatePresence initial={false}>
            <motion.div key={index} className="absolute inset-0 flex items-center justify-center"
              initial={enabled ? { opacity: 0, scale: .98 } : false} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }} transition={{ duration: enabled ? .28 : 0 }}
              onClick={event => { if (event.target === event.currentTarget) onClose() }}>
              <InteriorImage src={photo.image} alt={photo.alt} fallback={photo.fallback ?? photo.image}
                draggable={false} className="max-h-full max-w-full select-none object-contain" />
            </motion.div>
          </AnimatePresence>
        </motion.div>
        <div className="flex items-center justify-center gap-4">
          {multiple && <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className="grid size-11 shrink-0 place-items-center"><ArrowLeft /></button>}
          <p aria-live="polite" className="max-h-[30dvh] w-full max-w-lg overflow-y-auto text-center text-sm">
            {photo.alt}
            {photo.description && <span className="mt-2 block leading-6 text-white/80">{photo.description}</span>}
          </p>
          {multiple && <button type="button" aria-label="Next photo" onClick={() => move(1)} className="grid size-11 shrink-0 place-items-center"><ArrowRight /></button>}
        </div>
      </div>
    </dialog>
  )
}

export function PhotoButton({ photo, onOpen, className }: {
  photo: Photo
  onOpen: () => void
  className: string
}) {
  return (
    <button type="button" data-arrive="frame" onClick={onOpen} aria-label={"Enlarge " + photo.alt}
      className={"group relative block w-full overflow-hidden bg-stone-200 " + className}>
      <InteriorImage src={photo.image} alt={photo.alt} fallback={photo.fallback ?? photo.image} loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <span aria-hidden className="absolute bottom-3 left-3 grid size-10 place-items-center rounded-full bg-black/45 text-white transition-opacity [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
        <ZoomIn size={18} />
      </span>
    </button>
  )
}
