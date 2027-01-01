import { FooterSection } from "@/components/sections/footer-section"
import { AsymmetricGrid } from "@/components/ui/asymmetric-grid"

const artSelectionImages = [
  "/images/work/living-09.jpg",
  "/images/work/living-07.jpg",
  "/images/work/living-08.jpg",
  "/images/work/living-10.jpg",
  "/images/work/living-09.jpg",
]

export default function ArtSelectionPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">
        <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-(--paper)">
          <div className="site-width">
            <div className="text-center">
              <h1 className="mb-6 page-title">Art Selection</h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                We help you choose pieces, compare frames and work out how high to hang each one in the room.
              </p>
            </div>
          </div>
        </section>

        <section className="section-space bg-white">
          <div className="site-width">
            <AsymmetricGrid images={artSelectionImages} />
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}
