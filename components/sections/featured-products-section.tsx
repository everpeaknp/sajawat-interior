import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { designIdeasItems } from "@/lib/design-ideas-data"

const features = designIdeasItems.filter(idea => idea.category === "featured")

export function FeaturedProductsSection() {
  return (
    <section id="services" className="site-width overflow-hidden pb-20 pt-10 md:pb-32 md:pt-16">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <h2 className="section-title">Design inspiration</h2>
        <Link href="/design-ideas" className="text-link">All design ideas <ArrowRight size={18} /></Link>
      </div>
      <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(feature => (
          <Link key={feature.id} href={"/design-ideas/" + feature.id} data-arrive="frame" className="group block">
            <div className="relative h-[clamp(16rem,min(34vw,50svh),28rem)] overflow-hidden rounded-[1.5rem] bg-stone-100">
              <Image data-depth="photo" src={feature.src!} alt="" fill sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 92vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            </div>
            <div className="mt-5 flex items-start justify-between gap-4 px-1">
              <div>
                <h3 className="text-xl leading-snug tracking-[-.015em]">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-black/15 transition-colors group-hover:border-[#e99816] group-hover:bg-[#e99816] group-hover:text-white">
                <ArrowRight size={18} aria-hidden />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
