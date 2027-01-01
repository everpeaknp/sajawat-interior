import { FooterSection } from "@/components/sections/footer-section"
import { AsymmetricGrid } from "@/components/ui/asymmetric-grid"

const accessoryStylingImages = [
  "/images/work/bedroom-01.jpg",
  "/images/work/bedroom-03.jpg",
  "/images/work/living-06.jpg",
  "/images/work/bedroom-03.jpg",
  "/images/work/dining-01.jpg",
  "/images/work/bedroom-01.jpg",
]

export default function AccessoryStylingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">
        <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-(--paper)">
          <div className="site-width">
            <div className="text-center">
              <h1 className="mb-6 page-title">Accessory Styling</h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                We start with the objects you already own and try different groupings on shelves, tables and walls.
              </p>
            </div>
          </div>
        </section>

        <section className="section-space bg-white">
          <div className="site-width">
            <AsymmetricGrid images={accessoryStylingImages} />
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}
