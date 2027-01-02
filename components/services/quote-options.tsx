import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { quoteNote, quoteServices } from "@/lib/consultation"

export function QuoteOptions() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="site-width section-space">
      <h2 id="pricing-title" className="section-title">Pricing &amp; packages</h2>
      <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
        {quoteNote}
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {quoteServices.map(service => (
          <article key={service.id} className="flex flex-col items-start rounded-[1.5rem] bg-neutral-50 p-6 lg:p-8">
            <h3 className="text-2xl">{service.title}</h3>
            <p className="mt-3 mb-6 leading-7 text-muted-foreground">{service.description}</p>
            <Link href={service.booking} className="mt-auto inline-flex min-h-11 items-center gap-3 font-medium hover:text-(--accent)"
              aria-label={`Request a quote for ${service.title}`}>
              Request a quote <ArrowRight size={18} />
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
