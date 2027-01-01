import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { ConstructionRoom } from "@/components/hero/ConstructionRoom"
import { FooterSection } from "@/components/sections/footer-section"
import styles from "@/components/services/services-page.module.css"
import { quoteNote, quoteServices } from "@/lib/consultation"
import { Drift, Furniture3D } from "../design-ideas/parallax"
import { Renovation } from "./renovation"

export const metadata: Metadata = {
  title: "Services | Sajawat Interiors, Pokhara",
  description: "Modular kitchens, custom furniture, space planning and complete interiors from Sajawat Interiors in Pokhara.",
}

const visitSteps = [
  ["Send your details", "Share your project location and preferred date."],
  ["Confirm with the studio", "Contact the studio for availability and any applicable fees."],
  ["Meet at your space", "The visit takes place at your project location."],
]

export default function ServicesPage() {
  return (
    <>
      <main className="services-overview bg-white">
        <ConstructionRoom />

        <Renovation />

        <section id="field-visit" aria-labelledby="visit-title" className={`site-width section-space ${styles.visit}`}>
          <div className={styles.visitPhoto}>
            <Image data-depth="photo" src="/images/work/living-01.jpg" alt="A finished living room with a corner sofa and chandelier"
              fill sizes="(min-width: 80rem) 1280px, 100vw" />
            <Drift distance={-36} className={styles.visitDrift}>
              <div className={styles.visitHead}>
                <h2 id="visit-title">Site visits</h2>
                <Link href="/contact?visit=1" className={styles.primary}>
                  Request a visit <ArrowRight size={16} aria-hidden />
                </Link>
              </div>
            </Drift>
          </div>
          <ol className={styles.visitSteps}>
            {visitSteps.map(([title, detail], index) => (
              <li key={title}>
                <span aria-hidden>{index + 1}</span>
                <h3>{title}</h3>
                <p>{detail}</p>
                {index < visitSteps.length - 1 && <ArrowRight size={20} aria-hidden />}
              </li>
            ))}
          </ol>
        </section>

        <section id="pricing" aria-labelledby="pricing-title" className="site-width section-space">
          <div className={styles.pricingTop}>
            <Drift distance={40} className={styles.pricingHead}>
              <h2 id="pricing-title" className="section-title">Pricing &amp; packages</h2>
              <p>{quoteNote}</p>
            </Drift>
            <Drift distance={-60} className={styles.pricingScene}><Furniture3D /></Drift>
          </div>
          <ul className={styles.packages}>
            {quoteServices.map(service => (
              <li key={service.id}>
                <h3>{service.title}</h3>
                <p>Quoted for your project</p>
                <ul>
                  {service.includes.map(item => <li key={item}><Check size={16} aria-hidden /> {item}</li>)}
                </ul>
                <Link href={service.booking} className={styles.primary} aria-label={`Request a quote for ${service.title}`}>
                  Request a quote <ArrowRight size={16} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <FooterSection />
    </>
  )
}
