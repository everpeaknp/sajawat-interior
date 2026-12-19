import { RoomStudy } from "@/components/services/room-study"
import { ProjectTimeline } from "@/components/services/project-timeline"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FooterSection } from "@/components/sections/footer-section"
import { Offerings } from "@/components/services/offerings"
import { QuoteOptions } from "@/components/services/quote-options"
import { coreServices } from "@/lib/consultation"

export default function ServicesPage() {
  return (
    <>
      <main className="services-overview">
        <ProjectTimeline hero />
        <section className="bg-white">
          <div className="site-width grid items-center gap-10 py-12 md:grid-cols-2 md:py-16">
            <div className="services-intro">
              <p className="eyebrow mb-5 text-muted-foreground">Sajawat Interiors · Pokhara</p>
              <h2 className="section-title">Interior design and furniture</h2>
              <p className="mt-6 max-w-md leading-7 text-muted-foreground">
                Modular kitchens, furniture design and interior work for your space.
              </p>
              <nav aria-label="Project information" className="mt-7 grid max-w-sm grid-cols-2 gap-4 text-sm font-medium">
                {[
                  ["What we do", "#offerings"],
                  ["Kitchen design", "#timing"],
                  ["Site visits", "#field-visit"],
                  ["Pricing & packages", "#pricing"],
                ].map(([label, href]) => (
                  <a key={href} href={href} className="flex items-center gap-2 hover:text-(--accent)">
                    {label} <ArrowRight size={15} />
                  </a>
                ))}
              </nav>
            </div>
            <RoomStudy />
          </div>
        </section>
        <Offerings services={coreServices} />
        <section id="field-visit" aria-labelledby="visit-title" className="site-width">
          <div className="grid items-center overflow-hidden rounded-xl bg-neutral-50 lg:grid-cols-2">
            <div data-arrive="frame" className="relative aspect-[5/3] overflow-hidden">
              <Image src="/images/instagram/wardrobe.jpg" alt="Fitted wardrobe and dressing area by Sajawat Interiors"
                fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
            </div>
            <div className="p-6 sm:p-10 xl:p-14">
              <h2 id="visit-title" className="section-title">Site visits</h2>
              <p className="mt-4 max-w-md leading-7 text-muted-foreground">
                Share your project location and preferred date to request a visit. Contact the studio for availability and any applicable fees.
              </p>
              <Link href="/contact?visit=1" className="mt-6 inline-flex min-h-11 items-center gap-3 font-medium hover:text-(--accent)">
                Request a visit <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
        <QuoteOptions />
      </main>
      <FooterSection />
    </>
  )
}
