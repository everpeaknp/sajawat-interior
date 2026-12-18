import { FooterSection } from "@/components/sections/footer-section"
import { AsymmetricGrid } from "@/components/ui/asymmetric-grid"

const spacePlanningImages = [
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505693314120-0d443867891c?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?q=80&w=800&auto=format&fit=crop",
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
