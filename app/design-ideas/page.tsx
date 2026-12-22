import { FooterSection } from "@/components/sections/footer-section"
import { IdeasGallery } from "./ideas-gallery"
import { PriceEstimate } from "./price-estimate"

export const metadata = {
  title: "Design Ideas & Mood Boards | Sajawat Interiors",
  description: "Explore Nepali interior styles, colour palettes and featured spaces by room or location.",
}

export default function DesignIdeaPage() {
  return (
    <>
      <main><IdeasGallery /><PriceEstimate /></main>
      <FooterSection />
    </>
  )
}
