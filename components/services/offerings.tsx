"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, Plus } from "lucide-react"
import { FilterGrid } from "@/components/filter-grid"
import type { coreServices } from "@/lib/consultation"

export function Offerings({ services }: { services: typeof coreServices }) {
  const [filter, setFilter] = useState("All")
  const categories = ["All", ...new Set(services.map(service => service.category))]
  const visible = services.filter(service => filter === "All" || service.category === filter)

  return (
    <section id="offerings" aria-labelledby="offerings-title" className="site-width section-space">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
        <h2 id="offerings-title" className="section-title">What we do</h2>
        <div role="group" aria-label="Filter services" className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button key={category} type="button" aria-pressed={filter === category}
              onClick={() => setFilter(category)}
              className="min-h-11 rounded-full border border-stone-300 px-4 text-sm transition-colors hover:border-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-white">
              {category}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">{visible.length} services shown</p>
      <FilterGrid className="items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map(service => (
          <article key={service.id} className="overflow-hidden rounded-xl bg-(--paper) transition-shadow hover:shadow-md">
            <Link href={service.path ?? service.booking} className="group block focus-visible:-outline-offset-2">
              <div className="relative aspect-[3/2] overflow-hidden bg-neutral-100">
                <Image src={service.image} alt="" fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 400px"
                  className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" />
              </div>
              <div className="p-5 xl:p-7">
                <h3 className="text-2xl">{service.title}</h3>
                <p className="my-3 leading-7 text-muted-foreground sm:min-h-21">{service.description}</p>
                <span className="flex items-center gap-3 pt-2 text-sm font-medium text-(--accent)">
                  {service.path ? "View designs" : "Book a consultation"}
                  <ArrowRight size={17} className="transition-transform motion-safe:group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
            <details className="group mx-5 border-t border-stone-300 text-sm xl:mx-7">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 py-4 font-medium [&::-webkit-details-marker]:hidden">
                <span>What’s included<span className="sr-only"> in {service.title}</span></span>
                <Plus size={18} aria-hidden className="transition-transform group-open:rotate-45" />
              </summary>
              <ul className="space-y-3 pb-5">
                {service.includes.map(detail => (
                  <li className="flex gap-2" key={detail}><Check size={17} aria-hidden className="text-(--accent)" />{detail}</li>
                ))}
              </ul>
              {service.path && (
                <Link href={service.booking} aria-label={`Book a consultation for ${service.title}`} className="text-link mb-5">
                  Book a consultation <ArrowRight size={16} />
                </Link>
              )}
            </details>
          </article>
        ))}
      </FilterGrid>
      <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4 text-sm">
        <span className="font-semibold">Explore by project</span>
        {[["Residential", "residential-interior"], ["Offices", "office-workspace"], ["Hospitality & cafés", "hospitality-cafe"], ["Retail", "retail-design"]].map(([label, path]) =>
          <Link key={path} href={"/services/" + path} className="text-muted-foreground hover:text-(--accent)">{label}</Link>)}
      </div>
    </section>
  )
}
