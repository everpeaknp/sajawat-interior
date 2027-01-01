import { FooterSection } from "@/components/sections/footer-section"
import { AsymmetricGrid } from "@/components/ui/asymmetric-grid"

const spacePlanningImages = [
  "/images/work/bedroom-02.jpg",
  "/images/work/living-08.jpg",
  "/images/work/living-01.jpg",
  "/images/work/bedroom-01.jpg",
  "/images/work/living-09.jpg",
  "/images/work/living-06.jpg",
]

export default function SpacePlanningPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">
        <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-(--paper)">
          <div className="site-width">
            <div className="text-center">
              <h1 className="mb-6 page-title">Space Planning</h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                We mark doors and windows on a measured floor plan, then compare furniture layouts and the walking routes between them.
              </p>
            </div>
          </div>
        </section>

        <section className="section-space bg-white">
          <div className="site-width">
            <AsymmetricGrid images={spacePlanningImages} />
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}
