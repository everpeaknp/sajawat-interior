"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from "framer-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import { designIdeasItems } from "@/lib/design-ideas-data"
import styles from "./design.module.css"

// size is the photo's own width and height, so its space is held before it loads.
type Shot = { src: string; size: number[]; title: string; href?: string }

const photos: Shot[] = [
  { src: "/images/work/living-01.jpg", size: [1500, 2000], title: "Living room with a lit display wall and leaf-pattern rug" },
  { src: "/images/work/bedroom-01.jpg", size: [1500, 2000], title: "Bedroom with a wave-shaped light above a grey headboard" },
  { src: "/images/work/kitchen-01.jpg", size: [1440, 2560], title: "White kitchen with a granite island and black hood" },
  { src: "/images/work/dining-01.jpg", size: [924, 2000], title: "Double-height dining room with a glass gallery" },
  { src: "/images/work/dressing-01.jpg", size: [1500, 2000], title: "Dressing area with a glass wardrobe and round mirror" },
  { src: "/images/work/living-02.jpg", size: [1126, 2000], title: "Long living room with a stepped ceiling and timber coffee tables" },
  { src: "/images/work/bedroom-02.jpg", size: [1500, 2000], title: "Bed below a lit marble headboard panel" },
  { src: "/images/work/kitchen-02.jpg", size: [924, 2000], title: "Grey kitchen counter with pendant lights" },
  { src: "/images/work/dining-03.jpg", size: [1440, 2560], title: "Dining table below a hanging chandelier" },
  { src: "/images/work/dressing-04.jpg", size: [1500, 2000], title: "Floating dresser with a round mirror" },
  { src: "/images/work/living-03.jpg", size: [1500, 2000], title: "Living room with brown sofas and a layered ceiling" },
  { src: "/images/work/bedroom-03.jpg", size: [1500, 2000], title: "Cream bedroom with a padded headboard" },
  { src: "/images/work/kitchen-03.jpg", size: [1440, 2560], title: "Granite counter under brass pendant lights" },
  { src: "/images/work/dining-04.jpg", size: [1440, 2560], title: "Staircase with lit steps beside the dining table" },
  { src: "/images/work/living-05.jpg", size: [1500, 2000], title: "Timber display unit with warm shelf lighting" },
  { src: "/images/work/bedroom-04.jpg", size: [1500, 2000], title: "Timber wardrobe and round backlit mirror" },
  { src: "/images/work/kitchen-07.jpg", size: [1440, 2560], title: "Brown kitchen with an island" },
  { src: "/images/work/living-06.jpg", size: [1440, 2560], title: "Timber-framed sofas on a marble floor under an orange-lit ceiling" },
  { src: "/images/work/bedroom-05.jpg", size: [1500, 2000], title: "Channelled headboard against fluted wall panels" },
  { src: "/images/work/kitchen-09.jpg", size: [1440, 2560], title: "White kitchen with a granite worktop" },
  { src: "/images/work/living-07.jpg", size: [2000, 1500], title: "Living room with grey sofas and a timber media wall" },
  { src: "/images/work/bedroom-11.jpg", size: [1126, 2000], title: "Bedroom with a cove-lit ceiling" },
  { src: "/images/work/living-08.jpg", size: [2000, 1500], title: "Living room with dark sofas and a chandelier" },
  { src: "/images/work/living-09.jpg", size: [1440, 2560], title: "Living room with a chandelier and fluted timber television wall" },
  { src: "/images/work/living-10.jpg", size: [2000, 1500], title: "Open living and kitchen space with a marble floor" },
  { src: "/images/work/living-11.jpg", size: [1440, 2560], title: "Backlit television wall with white cabinets" },
]

// A photo that belongs to a design idea links to it.
const shots = photos.map(photo => {
  const idea = designIdeasItems.find(item => item.src === photo.src)
  return idea ? { ...photo, href: "/design-ideas/" + idea.id } : photo
})

// How far below its resting place each column starts, so they move at different speeds.
const starts = [0, 180, 70, 240]

const columnCount = () => window.innerWidth >= 1280 ? 4 : window.innerWidth >= 768 ? 3 : 2
function watchWidth(update: () => void) {
  window.addEventListener("resize", update)
  return () => window.removeEventListener("resize", update)
}

// Columns finish with their bottoms level: a short one drifts further down to meet the tallest.
function Column({ start, progress, children }: { start: number; progress: MotionValue<number>; children: React.ReactNode }) {
  const ref = useRef<HTMLUListElement>(null)
  const moving = useMotionEnabled()
  const short = useMotionValue(0)
  useEffect(() => {
    const list = ref.current!
    const measure = () => short.set(Math.max(...Array.from(list.parentElement!.children, el => (el as HTMLElement).offsetHeight)) - list.offsetHeight)
    const watch = new ResizeObserver(measure)
    Array.from(list.parentElement!.children).forEach(el => watch.observe(el))
    return () => watch.disconnect()
  }, [short])
  const y = useTransform(() => start + (short.get() - start) * progress.get())
  return <motion.ul ref={ref} style={{ y: moving ? y : 0 }}>{children}</motion.ul>
}

// The photo slides inside its frame as the frame crosses the screen.
function Tile({ shot, onOpen }: { shot: Shot; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement>(null)
  const moving = useMotionEnabled()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"])
  return (
    <button ref={ref} type="button" aria-label={`View ${shot.title}`} onClick={onOpen}>
      <motion.div style={moving ? { y, scale: 1.14 } : undefined}>
        <Image src={shot.src} alt="" width={shot.size[0]} height={shot.size[1]} sizes="(min-width: 1024px) 30vw, 50vw" />
      </motion.div>
      <span aria-hidden>{shot.title}</span>
    </button>
  )
}

export function MasonryGallery() {
  const gallery = useRef<HTMLDivElement>(null)
  const columns = useSyncExternalStore(watchWidth, columnCount, () => 2)
  const { scrollYProgress } = useScroll({ target: gallery, offset: ["start end", "end end"] })
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const shot = shots[index]
  const step = (by: number) => setIndex((index + by + shots.length) % shots.length)

  return (
    <section aria-label="Design gallery" className="site-width pb-20">
      <div ref={gallery} className={styles.masonry}>
        {Array.from({ length: columns }, (_, column) => (
          <Column key={column} start={starts[column]} progress={scrollYProgress}>
            {shots.map((item, i) => i % columns === column && (
              <li key={item.src}><Tile shot={item} onOpen={() => { setIndex(i); dialog.current?.showModal() }} /></li>
            ))}
          </Column>
        ))}
      </div>

      <dialog ref={dialog} className={styles.viewer} aria-label={shot.title} data-lenis-prevent
        onClick={event => { if (event.target === dialog.current) dialog.current?.close() }}
        onKeyDown={event => { if (event.key === "ArrowLeft") step(-1); if (event.key === "ArrowRight") step(1) }}>
        <div>
          <Image key={shot.src} src={shot.src} alt={shot.title} width={shot.size[0]} height={shot.size[1]} sizes="90vw" />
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
