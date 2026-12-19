import { RoomStudy } from "@/components/services/room-study"
import { ProjectTimeline } from "@/components/services/project-timeline"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CalendarDays, Check, ClipboardList, Ruler } from "lucide-react"
import { FooterSection } from "@/components/sections/footer-section"
import { Offerings } from "@/components/services/offerings"
import { coreServices, visitFee } from "@/lib/consultation"
import { pricingData } from "@/lib/pricing-data"

const payments = [
  ["30%", "Initial deposit", "When your project starts"],
  ["40%", "Design phase", "When you approve the design"],
  ["25%", "Material procurement", "For material purchases"],
  ["5%", "Final payment", "On project completion"],
]

const visitSteps = [
  {
    icon: CalendarDays,
    title: "Before we arrive",
    description: "Share your address and preferred date. We’ll confirm the time, fee and access arrangements. Have any floor plans and a rough budget ready.",
  },
  {
    icon: Ruler,
    title: "In your space",
    description: "Show us what you’d like to keep or change. We’ll measure the rooms, check daylight and fixtures, and take photos with your permission.",
  },
  {
    icon: ClipboardList,
    title: "After the visit",
    description: "Allow 3–5 days for measurements and initial recommendations. We’ll review the scope together before preparing a quote.",
  },
]

export default function ServicesPage() {
  return (
    <>
      <main>
        <ProjectTimeline hero />
        <section className="bg-white">
          <div className="site-width grid items-center gap-10 py-12 md:grid-cols-2 md:py-16">
            <div className="services-intro">
              <p className="eyebrow mb-5 text-muted-foreground">Sajawat Interiors · Pokhara</p>
              <h2 className="section-title">Interior design and installation</h2>
              <p className="mt-6 max-w-md leading-7 text-muted-foreground">
                We design and install modular kitchens, fitted furniture and complete interiors.
                Choose a single room or plan your whole project with us.
              </p>
              <nav aria-label="Project information" className="mt-7 grid max-w-sm grid-cols-2 gap-4 text-sm font-medium">
                {[
                  ["What we do", "#offerings"],
                  ["Project timing", "#timing"],
                  ["Site visits", "#field-visit"],
                  ["Payment options", "#payment"],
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
        <section id="field-visit" aria-labelledby="visit-title" className="site-width scroll-mt-8">
          <div className="grid overflow-hidden rounded-xl bg-(--paper) lg:grid-cols-[.95fr_1.05fr]">
            <div data-arrive="frame" className="relative aspect-[4/3] overflow-hidden sm:aspect-[2/1] lg:aspect-auto">
              <Image src="/images/studio/site-visit.webp" alt="A designer reviewing floor plans beside a window on site"
                fill data-depth="photo" sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
            </div>
            <div className="p-6 sm:p-10 xl:p-14">
              <h2 id="visit-title" className="section-title">Site visits</h2>
              <p className="mt-3 leading-7 text-muted-foreground">
                Estimated fee of <strong className="font-medium text-foreground">{visitFee}</strong> per visit.
              </p>
              <ol data-arrive="list" className="my-8 space-y-6">
                {visitSteps.map(({ icon: Icon, title, description }) => (
                  <li key={title} className="flex gap-4">
                    <Icon size={22} aria-hidden className="mt-0.5" />
                    <div>
                      <h3 className="text-xl">{title}</h3>
                      <p className="mt-1.5 text-[.95rem] leading-6 text-muted-foreground">{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link href="/contact?visit=1" className="button-primary rounded-lg">
                Request a visit <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
        <section id="payment" className="site-width section-space">
          <h2 className="section-title">Payment options</h2>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {payments.map(([amount, stage, description], index) => (
              <li key={stage} className="flex items-center gap-5 rounded-xl bg-(--paper) p-5 sm:flex-col sm:items-start xl:p-7">
                <div className="relative grid size-20 shrink-0 place-items-center text-xl tracking-tight sm:size-24 sm:text-2xl">
                  <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" fill="none" strokeWidth="3">
                    <circle cx="50" cy="50" r="47" stroke="#e5e5e5" />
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
        <section id="pricing" className="site-width scroll-mt-8 pb-20 md:pb-28">
          <h2 className="section-title">Pricing & packages</h2>
          <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">{pricingData.pricingNote}</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pricingData.packages.map((pkg, index) => (
              <article key={pkg.id} data-arrive="package" data-order={index}
                className={`row-span-4 grid grid-rows-subgrid rounded-xl p-5 xl:p-6 ${pkg.popular ? "bg-foreground text-white" : "bg-(--paper)"}`}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-2xl">{pkg.name}</h3>
                  {pkg.popular && <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs">Popular</span>}
                </div>
                <div>
                  <p className="font-medium">{pkg.priceLabel}</p>
                  <p className={`mt-2 text-sm leading-6 ${pkg.popular ? "text-white/80" : "text-muted-foreground"}`}>{pkg.description}</p>
                </div>
                <ul className="space-y-3 text-sm">
                  {pkg.features.map(feature => (
                    <li key={feature} className="flex gap-2"><Check className={`mt-0.5 ${pkg.popular ? "text-white/80" : "text-(--accent)"}`} size={16} />{feature}</li>
                  ))}
                </ul>
                <Link href="/contact" aria-label={"Get started with " + pkg.name}
                  className={`button-primary mt-3 rounded-lg ${pkg.popular ? "bg-white text-foreground hover:bg-stone-200" : ""}`}>
                  Get started <ArrowRight size={17} />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  )
}
