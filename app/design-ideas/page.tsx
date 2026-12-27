import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FooterSection } from "@/components/sections/footer-section"
import { MasonryGallery } from "./masonry-gallery"
import { RoomStudio } from "./room-studio"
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
          <h1>Design ideas</h1>
          <Link href="#studio" className="text-link">Try it in your own room <ArrowRight size={16} aria-hidden /></Link>
        </div>
        <MasonryGallery />
        <RoomStudio />
      </main>
      <FooterSection />
    </>
  )
}
