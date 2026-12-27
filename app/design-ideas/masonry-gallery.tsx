"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import { designIdeasItems } from "@/lib/design-ideas-data"
import styles from "./design.module.css"

type Shot = { src: string; title: string; href?: string }

const studio: Shot[] = [
  { src: "/images/instagram/primary-bedroom.jpg", title: "Backlit stone headboard" },
  { src: "/images/instagram/wardrobe.jpg", title: "Fitted wardrobe and mirror" },
  { src: "/images/instagram/timber-seating.jpg", title: "Timber living room seating" },
  { src: "/images/instagram/vanity.jpg", title: "Dressing vanity" },
  { src: "/images/instagram/upholstered-bed.jpg", title: "Upholstered bed and side lights" },
  { src: "/images/instagram/bedside.jpg", title: "Bedroom with warm lighting" },
]
const ideas: Shot[] = designIdeasItems.map(item => ({ src: item.src!, title: item.title, href: "/design-ideas/" + item.id }))

// Alternate studio photos with ideas so tall and wide pictures mix down each column.
const shots = ideas.flatMap((idea, index) => (studio[index] ? [studio[index], idea] : [idea]))
  .filter((shot, index, all) => all.findIndex(other => other.src === shot.src) === index)

export function MasonryGallery() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const shot = shots[index]
  const step = (by: number) => setIndex((index + by + shots.length) % shots.length)

  return (
    <section aria-label="Design gallery" className="site-width pb-20">
      <ul className={styles.masonry}>
        {shots.map((item, i) => (
          <li key={item.src}>
            <button type="button" aria-label={`View ${item.title}`} onClick={() => { setIndex(i); dialog.current?.showModal() }}>
              <Image src={item.src} alt="" width={800} height={800} sizes="(min-width: 1024px) 30vw, 50vw" />
              <span aria-hidden>{item.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} className={styles.viewer} aria-label={shot.title} data-lenis-prevent
        onClick={event => { if (event.target === dialog.current) dialog.current?.close() }}
        onKeyDown={event => { if (event.key === "ArrowLeft") step(-1); if (event.key === "ArrowRight") step(1) }}>
        <div>
          <Image key={shot.src} src={shot.src} alt={shot.title} width={1600} height={1600} sizes="90vw" />
          <div className={styles.viewerBar}>
            <p>{shot.title}</p>
            {shot.href && <Link href={shot.href}>View details <ArrowRight size={16} aria-hidden /></Link>}
            <button type="button" aria-label="Previous design" onClick={() => step(-1)}><ArrowLeft size={18} /></button>
            <button type="button" aria-label="Next design" onClick={() => step(1)}><ArrowRight size={18} /></button>
            <button type="button" aria-label="Close" onClick={() => dialog.current?.close()}><X size={18} /></button>
          </div>
        </div>
      </dialog>
    </section>
  )
}
