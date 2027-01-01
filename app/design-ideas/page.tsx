import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FooterSection } from "@/components/sections/footer-section"
import { MasonryGallery } from "./masonry-gallery"
import { RoomStudio } from "./room-studio"
import { Drift, Furniture3D } from "./parallax"
import styles from "./design.module.css"

export const metadata = {
  title: "Design Ideas | Sajawat Interiors",
  description: "Browse interior designs, try furniture on a photo of your own room and estimate the cost.",
}

export default function DesignIdeaPage() {
  return (
    <>
      <main className="bg-white pt-(--header-height)">
        <div className={`site-width ${styles.head}`}>
          <Drift distance={-50} className={styles.headText}>
            <h1>Design ideas</h1>
            <p>Find a room you like, then try it on a photo of your own.</p>
            <Link href="#studio" className="text-link">Try it in your own room <ArrowRight size={16} aria-hidden /></Link>
          </Drift>
          <div className={styles.headScene}><Furniture3D /></div>
        </div>
        <MasonryGallery />
        <RoomStudio />
      </main>
      <FooterSection />
    </>
  )
}
