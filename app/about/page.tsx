import Link from "next/link"
import { ArrowRight, Instagram } from "lucide-react"
import { FooterSection } from "@/components/sections/footer-section"
import { InstagramSection } from "@/components/sections/instagram-section"
import { instagramHandle, instagramUrl } from "@/lib/instagram"
import { DesignerJourney } from "./designer-journey"

export default function AboutPage() {
  return (
    <>
      <main>
        <DesignerJourney intro={
          <div data-arrive="list">
            <p className="eyebrow mb-5 text-muted-foreground">Interior design · Pokhara</p>
            <h1 className="page-title">Sajawat Interiors</h1>
            <p className="mt-6 max-w-lg leading-7 text-muted-foreground">
              Sajawat Interiors offers interior work, modular kitchen design and furniture design.
              Explore our work or get in touch to discuss your space.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link href="/services" className="button-primary rounded-lg">Our services <ArrowRight size={17} /></Link>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:underline">
                <Instagram size={17} aria-hidden /> {instagramHandle}
              </a>
            </div>
          </div>
        } />
        <InstagramSection />
      </main>
      <FooterSection />
    </>
  )
}
