import { FooterSection } from "@/components/sections/footer-section"
import { AsymmetricGrid } from "@/components/ui/asymmetric-grid"

const residentialInteriorImages = [
  "/images/work/living-06.jpg",
  "/images/work/living-10.jpg",
  "/images/work/living-01.jpg",
  "/images/work/living-03.jpg",
  "/images/work/living-05.jpg",
  "/images/work/living-07.jpg",
]

export default function ResidentialInteriorPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">
        <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-(--paper)">
          <div className="site-width">
            <div className="text-center">
              <h1 className="mb-6 page-title">Residential Interior Design</h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                Tell us where you cook, work and spend time together. We use those routines to plan the layout, lighting and furniture in your home.
              </p>
            </div>
          </div>
        </section>

        <section className="section-space bg-white">
          <div className="site-width">
            <AsymmetricGrid images={residentialInteriorImages} />
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}