import { FooterSection } from "@/components/sections/footer-section"
import { AsymmetricGrid } from "@/components/ui/asymmetric-grid"

const retailDesignImages = [
  "/images/work/dining-01.jpg",
  "/images/work/kitchen-03.jpg",
  "/images/work/kitchen-07.jpg",
  "/images/work/living-09.jpg",
  "/images/work/dining-01.jpg",
  "/images/work/kitchen-03.jpg",
]

export default function RetailDesignPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">
        <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-(--paper)">
          <div className="site-width">
            <div className="text-center">
              <h1 className="mb-6 page-title">Retail Design</h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                We plan what customers see from the door and how they move between displays, fitting areas and the till.
              </p>
            </div>
          </div>
        </section>

        <section className="section-space bg-white">
          <div className="site-width">
            <AsymmetricGrid collection="hospitality" images={retailDesignImages} />
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}
