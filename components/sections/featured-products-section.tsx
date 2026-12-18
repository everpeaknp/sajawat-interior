import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { designIdeasItems } from "@/lib/design-ideas-data"

const features = designIdeasItems.filter(idea => idea.category === "featured")

export function FeaturedProductsSection() {
  return (
    <section id="services" className="site-width overflow-hidden pb-20 pt-10 md:pb-32 md:pt-16">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <h2 className="section-title">Featured projects</h2>
        <Link href="/design-ideas" className="text-link">All design ideas <ArrowRight size={18} /></Link>
      </div>
      <div className="grid grid-cols-2 items-stretch gap-3 md:grid-cols-4 md:gap-4">
        {features.map((feature, index) => (
          <Link key={feature.id} href={"/design-ideas/" + feature.id} data-arrive="frame"
            className={`group relative overflow-hidden bg-stone-100 ${index === 0 ? "col-span-2 aspect-[4/3]" : "aspect-[2/3] md:aspect-auto"}`}>
            <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
              <Image data-depth="photo" src={feature.src!} alt={feature.title} fill
                sizes={index === 0 ? "(min-width: 768px) 46vw, 92vw" : "(min-width: 768px) 25vw, 46vw"}
                className="object-cover" />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 to-transparent p-4 pt-16 text-white sm:p-6 sm:pt-24">
              <p className="eyebrow mb-2 text-white/80">{feature.location}</p>
              <h3 className="flex items-center justify-between gap-2 text-base sm:text-xl">
                {feature.title}
                <ArrowRight className="hidden transition-transform group-hover:translate-x-1 sm:block" size={18} />
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
