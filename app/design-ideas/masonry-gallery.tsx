"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import { designIdeasItems } from "@/lib/design-ideas-data"
import styles from "./design.module.css"

type Shot = { src: string; title: string; href?: string }

const photos: Shot[] = [
  { src: "/images/work/living-01.jpg", title: "Living room with a lit display wall and leaf-pattern rug" },
  { src: "/images/work/bedroom-01.jpg", title: "Bedroom with a wave-shaped light above a grey headboard" },
  { src: "/images/work/kitchen-01.jpg", title: "White kitchen with a granite island and black hood" },
  { src: "/images/work/dining-01.jpg", title: "Double-height dining room with a glass gallery" },
  { src: "/images/work/dressing-01.jpg", title: "Dressing area with a glass wardrobe and round mirror" },
  { src: "/images/work/living-02.jpg", title: "Long living room with a stepped ceiling and timber coffee tables" },
  { src: "/images/work/bedroom-02.jpg", title: "Bed below a lit marble headboard panel" },
  { src: "/images/work/kitchen-02.jpg", title: "Grey kitchen counter with pendant lights" },
  { src: "/images/work/dining-03.jpg", title: "Dining table below a hanging chandelier" },
  { src: "/images/work/dressing-04.jpg", title: "Floating dresser with a round mirror" },
  { src: "/images/work/living-03.jpg", title: "Living room with brown sofas and a layered ceiling" },
  { src: "/images/work/bedroom-03.jpg", title: "Cream bedroom with a padded headboard" },
  { src: "/images/work/kitchen-03.jpg", title: "Granite counter under brass pendant lights" },
  { src: "/images/work/dining-04.jpg", title: "Staircase with lit steps beside the dining table" },
  { src: "/images/work/living-05.jpg", title: "Timber display unit with warm shelf lighting" },
  { src: "/images/work/bedroom-04.jpg", title: "Timber wardrobe and round backlit mirror" },
  { src: "/images/work/kitchen-07.jpg", title: "Brown kitchen with an island" },
  { src: "/images/work/living-06.jpg", title: "Timber-framed sofas on a marble floor under an orange-lit ceiling" },
  { src: "/images/work/bedroom-05.jpg", title: "Channelled headboard against fluted wall panels" },
  { src: "/images/work/kitchen-09.jpg", title: "White kitchen with a granite worktop" },
  { src: "/images/work/living-07.jpg", title: "Living room with grey sofas and a timber media wall" },
  { src: "/images/work/bedroom-11.jpg", title: "Bedroom with a cove-lit ceiling" },
  { src: "/images/work/living-08.jpg", title: "Living room with dark sofas and a chandelier" },
  { src: "/images/work/living-09.jpg", title: "Living room with a chandelier and fluted timber television wall" },
  { src: "/images/work/living-10.jpg", title: "Open living and kitchen space with a marble floor" },
  { src: "/images/work/living-11.jpg", title: "Backlit television wall with white cabinets" },
]

// A photo that belongs to a design idea links to it.
const shots = photos.map(photo => {
  const idea = designIdeasItems.find(item => item.src === photo.src)
  return idea ? { ...photo, href: "/design-ideas/" + idea.id } : photo
})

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
