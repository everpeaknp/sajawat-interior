import { CenteredCardCarousel } from "@/components/services/centered-card-carousel"
import type { coreServices } from "@/lib/consultation"

export function Offerings({ services }: { services: typeof coreServices }) {
  const cards = services.map(service => ({
    id: service.id,
    title: service.title,
    subtitle: service.description,
    image: service.image,
    ctaText: service.path ? "View designs" : "Book a consultation",
    href: service.path ?? service.booking,
    details: service.includes,
  }))

  return (
    <section id="offerings" aria-labelledby="offerings-title" className="site-width section-space">
      <div className="mb-8">
        <h2 id="offerings-title" className="section-title">What we do</h2>
      </div>
      <CenteredCardCarousel cards={cards} autoSlideInterval={4000} />
    </section>
  )
}
