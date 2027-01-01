import { FooterSection } from "@/components/sections/footer-section"
import { AsymmetricGrid } from "@/components/ui/asymmetric-grid"

const customDesignImages = [
  "/images/work/dressing-04.jpg",
  "/images/work/dressing-01.jpg",
  "/images/work/bedroom-01.jpg",
  "/images/work/bedroom-03.jpg",
]

export default function CustomDesignPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">
        <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-(--paper)">
          <div className="site-width">
            <div className="text-center">
              <h1 className="mb-6 page-title">Custom Design</h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                For a fitted cabinet, desk or bench, we work from the dimensions of the room and the things you want to store.
              </p>
            </div>
          </div>
        </section>

        <section className="section-space bg-white">
          <div className="site-width">
            <AsymmetricGrid images={customDesignImages} />
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}
