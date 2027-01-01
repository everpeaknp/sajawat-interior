import { FooterSection } from "@/components/sections/footer-section"
import { AsymmetricGrid } from "@/components/ui/asymmetric-grid"

const hospitalityCafeImages = [
  "/images/work/dining-03.jpg",
  "/images/work/kitchen-07.jpg",
  "/images/work/dining-04.jpg",
  "/images/work/kitchen-02.jpg",
  "/images/work/dining-03.jpg",
  "/images/work/kitchen-07.jpg",
]

export default function HospitalityCafePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">
        <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-(--paper)">
          <div className="site-width">
            <div className="text-center">
              <h1 className="mb-6 page-title">Hospitality & Café Design</h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                We plan the path from the door to the counter and from the kitchen to each table, leaving room to queue and serve.
              </p>
            </div>
          </div>
        </section>

        <section className="section-space bg-white">
          <div className="site-width">
            <AsymmetricGrid collection="hospitality" images={hospitalityCafeImages} />
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}
