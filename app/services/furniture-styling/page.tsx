import { FooterSection } from "@/components/sections/footer-section"
import { AsymmetricGrid } from "@/components/ui/asymmetric-grid"

const furnitureStylingImages = [
  "/images/work/bedroom-01.jpg",
  "/images/work/bedroom-03.jpg",
  "/images/work/living-06.jpg",
  "/images/work/bedroom-03.jpg",
  "/images/work/dining-01.jpg",
  "/images/work/bedroom-01.jpg",
]

export default function FurnitureStylingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">
        <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-(--paper)">
          <div className="site-width">
            <div className="text-center">
              <h1 className="mb-6 page-title">Furniture & Styling</h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                We try different furniture arrangements on the floor plan, checking sightlines and the space you need to walk between pieces.
              </p>
            </div>
          </div>
        </section>

        <section className="section-space bg-white">
          <div className="site-width">
            <AsymmetricGrid images={furnitureStylingImages} />
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}
