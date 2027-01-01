import { FooterSection } from "@/components/sections/footer-section"
import { AsymmetricGrid } from "@/components/ui/asymmetric-grid"

const officeWorkspaceImages = [
  "/images/work/living-08.jpg",
  "/images/work/living-01.jpg",
  "/images/work/bedroom-01.jpg",
  "/images/work/living-09.jpg",
  "/images/work/living-11.jpg",
  "/images/work/living-02.jpg",
  "/images/work/living-06.jpg",
]

export default function OfficeWorkspacePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">
        <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-(--paper)">
          <div className="site-width">
            <div className="text-center">
              <h1 className="mb-6 page-title">Office & Workspace Design</h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                We map where people work together, where they take calls and how daylight falls across their desks.
              </p>
            </div>
          </div>
        </section>

        <section className="section-space bg-white">
          <div className="site-width">
            <AsymmetricGrid collection="workspace" images={officeWorkspaceImages} />
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}
