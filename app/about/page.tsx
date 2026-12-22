import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Instagram } from "lucide-react"
import { FooterSection } from "@/components/sections/footer-section"
import { InstagramSection } from "@/components/sections/instagram-section"
import { instagramHandle, instagramUrl } from "@/lib/instagram"
import { TeamGallery } from "@/app/about/team-gallery"

export default function AboutPage() {
  return (
    <>
      <main>
        <section className="site-width grid items-center gap-10 pb-16 pt-32 md:grid-cols-2 md:gap-16 md:pb-24 md:pt-40">
          <div>
            <p className="eyebrow mb-5 text-muted-foreground">Interior design · Pokhara</p>
            <h1 className="page-title">Sajawat Interiors</h1>
            <p className="mt-6 max-w-lg leading-7 text-muted-foreground">
              Sajawat Interiors offers interior work, modular kitchen design and furniture design.
              Explore our work or get in touch to discuss your space.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link href="/services" className="button-primary rounded-lg">Our services <ArrowRight size={17} /></Link>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:underline">
                <Instagram size={17} aria-hidden /> {instagramHandle}
              </a>
            </div>
          </div>
          <div data-arrive="frame" className="relative aspect-[5/4] overflow-hidden rounded-xl">
            <Image src="/images/instagram/primary-bedroom.jpg" alt="Bedroom interior featured by Sajawat Interiors"
              fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
          </div>
        </section>
        <section className="site-width section-space" aria-labelledby="team-title">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow mb-4 text-muted-foreground">The people behind the work</p>
            <h2 id="team-title" className="section-title">Meet our designers</h2>
            <p className="mt-5 leading-7 text-muted-foreground">
              Our team brings planning, creativity and practical detail together to shape spaces that feel considered and personal.
            </p>
          </div>
          <TeamGallery />
        </section>
        <InstagramSection />
      </main>
      <FooterSection />
    </>
  )
}
