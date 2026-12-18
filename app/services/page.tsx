import { RoomStudy } from "@/components/services/room-study"
import { ProjectTimeline } from "@/components/services/project-timeline"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { FooterSection } from "@/components/sections/footer-section"
import { Offerings } from "@/components/services/offerings"
import { visitFee, visitSteps } from "@/lib/consultation"
import { pricingData } from "@/lib/pricing-data"

const payments = [
  ["30%", "Initial deposit", "When your project starts"],
  ["40%", "Design phase", "When you approve the design"],
  ["25%", "Material procurement", "For material purchases"],
  ["5%", "Final payment", "On project completion"],
]

export default function ServicesPage() {
  return (
    <>
      <main className="pt-(--header-height)">
        <ProjectTimeline fullWidth />
        <section className="bg-(--paper)">
          <div className="site-width grid items-center gap-10 py-12 md:grid-cols-2 md:py-16">
            <div className="services-intro">
              <p className="eyebrow mb-5 text-muted-foreground">Sajawat Interiors · Pokhara</p>
              <h2 className="section-title">Interior design and installation</h2>
              <p className="mt-6 max-w-md leading-7 text-muted-foreground">
                From a measured floor plan to custom furniture and complete turnkey interiors,
                choose the support your project needs.
              </p>
              <Link href="#offerings" className="text-link mt-6">Explore services <ArrowRight size={18} /></Link>
            </div>
            <RoomStudy />
          </div>
        </section>
        <Offerings />
        <nav aria-label="Project information" className="site-width">
          <div className="flex flex-wrap gap-x-8 gap-y-4 border-y py-6 text-sm">
            <a href="#timing" className="hover:underline">Project timing</a>
            <a href="#field-visit" className="hover:underline">Visit details</a>
            <a href="#payment" className="hover:underline">Payment options</a>
            <a href="#pricing" className="hover:underline">Pricing & packages</a>
          </div>
        </nav>
        <section id="field-visit" className="bg-(--paper)">
          <div className="site-width section-space grid gap-10 md:grid-cols-[.9fr_1.1fr]">
            <div>
              <h2 className="section-title">Site visits</h2>
              <p className="mt-5 max-w-sm leading-7 text-muted-foreground">
                Estimated fee per visit is {visitFee}. We confirm the fee, timing and access requirements with you in advance.
              </p>
              <Link href="/contact?visit=1" className="text-link mt-5">Request a visit <ArrowRight size={18} /></Link>
            </div>
            <ol data-arrive="list" className="space-y-6">
              {visitSteps.map(step => (
                <li key={step.title}>
                  <h3 className="text-xl">{step.title}</h3>
                  <p className="mt-2 max-w-xl text-[.95rem] leading-6 text-muted-foreground">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="payment" className="site-width section-space">
          <h2 className="section-title">Payment options</h2>
          <ol className="mt-8 grid gap-x-8 border-t sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {payments.map(([amount, stage, description], index) => (
              <li key={stage} className="flex items-center gap-5 border-b py-5 sm:flex-col sm:items-start sm:py-8 lg:border-0 lg:pb-0">
                <div className="relative grid size-20 shrink-0 place-items-center text-xl tracking-tight sm:size-24 sm:text-2xl">
                  <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" fill="none" strokeWidth="3">
                    <circle cx="50" cy="50" r="47" stroke="var(--border)" />
                    <circle cx="50" cy="50" r="47" stroke="var(--accent)" strokeLinecap="round"
                      pathLength="100" strokeDasharray={parseInt(amount) + " 100"} data-arrive="payment" data-order={index} />
                  </svg>
                  {amount}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl">{stage}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section id="pricing" className="bg-(--paper)">
          <div className="site-width section-space">
            <h2 className="section-title">Pricing & packages</h2>
            <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">{pricingData.pricingNote}</p>
            <div className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
              {pricingData.packages.map((pkg, index) => (
                <article key={pkg.id} data-arrive="package" data-order={index}
                  className="row-span-4 grid grid-rows-subgrid border-t border-stone-300 pt-6 pb-7 lg:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-2xl">{pkg.name}</h3>
                    {pkg.popular && <span className="eyebrow text-(--accent)">Popular</span>}
                  </div>
                  <div>
                    <p className="font-medium">{pkg.priceLabel}</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{pkg.description}</p>
                  </div>
                  <ul className="space-y-3 border-t border-stone-300 pt-5 text-sm">
                    {pkg.features.map(feature => (
                      <li key={feature} className="flex gap-2"><Check className="mt-0.5 text-(--accent)" size={16} />{feature}</li>
                    ))}
                  </ul>
                  <Link href="/contact" aria-label={"Get started with " + pkg.name} className="text-link justify-self-start">Get started <ArrowRight size={17} /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  )
}
