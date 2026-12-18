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
      <div className="grid grid-cols-1 items-stretch gap-3 min-[370px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {features.map((feature, index) => (
          <Link key={feature.id} href={"/design-ideas/" + feature.id} data-arrive="frame"
            className={`group relative overflow-hidden bg-stone-100 ${index === 0 ? "aspect-[4/3] min-[370px]:col-span-2" : "aspect-[4/3] min-[370px]:aspect-[2/3] sm:aspect-square lg:aspect-auto"}`}>
            <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
              <Image data-depth="photo" src={feature.src!} alt={feature.title} fill
                sizes={index === 0 ? "(min-width: 1024px) 46vw, 92vw" : "(min-width: 1024px) 25vw, (min-width: 370px) 46vw, 92vw"}
                className="object-cover" />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 to-transparent p-3 pt-12 text-white sm:p-5 sm:pt-20">
              <p className="eyebrow mb-2 text-white/90 max-sm:text-[10px] max-sm:tracking-[.08em]">{feature.location}</p>
              <h3 className="flex items-center justify-between gap-2 text-base sm:text-xl min-[370px]:max-sm:text-[.9375rem]">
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
