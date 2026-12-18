import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { coreServices } from "@/lib/consultation"

export function Offerings() {
  return (
    <section id="offerings" className="section-space bg-white">
      <div className="site-width">
        <h2 className="mb-10 section-title">What we do</h2>
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
          {coreServices.map((service, index) => (
            <article className="group flex flex-col" key={service.title}>
              <div data-arrive="frame" className="relative aspect-[5/4] overflow-hidden bg-stone-100">
                <Link href={service.path} aria-label={"Explore " + service.title} className="relative block size-full transition-transform duration-700 group-hover:scale-105">
                  <Image data-depth="photo" src={service.image} alt={service.title} fill sizes="(max-width: 767px) 90vw, 380px" className="object-cover"/>
                </Link>
              </div>
              <h3 className="mb-3 mt-6 text-2xl font-medium tracking-tight">{service.title}</h3>
              <p className="mb-5 leading-7 text-stone-600">{service.description}</p>
              <ul className="mb-6 space-y-3 border-t border-stone-200 pt-5 text-sm">
                {service.includes.map(detail => <li className="flex gap-3" key={detail}><Check size={17} className="shrink-0 text-[#716757]"/>{detail}</li>)}
              </ul>
              <Link href={service.path} className="mt-auto inline-flex w-fit items-center gap-3 border-b border-[#716757] py-2 text-sm font-medium">
                {index === 2 ? "Plan a turnkey project" : "View designs"}<ArrowRight size={17}/>
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-stone-200 pt-6 text-sm">
          <span className="font-semibold">Explore by project</span>
          {[["Residential", "residential-interior"], ["Offices", "office-workspace"], ["Hospitality & cafés", "hospitality-cafe"], ["Retail", "retail-design"]].map(([label, path]) =>
            <Link key={path} href={"/services/" + path} className="underline decoration-stone-400 underline-offset-4 hover:decoration-[#716757]">{label}</Link>)}
        </div>
      </div>
    </section>
  )
}
