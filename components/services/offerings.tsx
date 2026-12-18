import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { coreServices } from "@/lib/consultation"

export function Offerings() {
  return (
    <section id="offerings" className="site-width section-space">
      <h2 className="mb-8 section-title">What we do</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {coreServices.map((service, index) => (
          <article className="flex" key={service.title}>
            <Link href={service.path} className="group flex w-full flex-col overflow-hidden rounded-xl bg-(--paper) transition-shadow hover:shadow-md">
              <div data-arrive="frame" className="relative aspect-[3/2] overflow-hidden bg-neutral-100">
                <div className="relative size-full transition-transform duration-700 group-hover:scale-105">
                  <Image data-depth="photo" src={service.image} alt="" fill sizes="(max-width: 767px) 90vw, (max-width: 1376px) 30vw, 400px" className="object-cover"/>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5 lg:p-7">
                <h3 className="text-2xl">{service.title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{service.description}</p>
                <ul className="my-6 space-y-3 text-sm">
                  {service.includes.map(detail => <li className="flex gap-2" key={detail}><Check size={17} className="text-(--accent)"/>{detail}</li>)}
                </ul>
                <span className="mt-auto flex items-center gap-3 text-sm font-medium text-(--accent)">
                  {index === 2 ? "Plan a turnkey project" : "View designs"}<ArrowRight size={17} className="transition-transform group-hover:translate-x-1"/>
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4 text-sm">
        <span className="font-semibold">Explore by project</span>
        {[["Residential", "residential-interior"], ["Offices", "office-workspace"], ["Hospitality & cafés", "hospitality-cafe"], ["Retail", "retail-design"]].map(([label, path]) =>
          <Link key={path} href={"/services/" + path} className="text-muted-foreground hover:text-(--accent)">{label}</Link>)}
      </div>
    </section>
  )
}
