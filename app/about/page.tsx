"use client"

import Link from "next/link"
import { FooterSection } from "@/components/sections/footer-section"
import { ArrowRight } from "lucide-react"
import { PokharaProfile, StudioPanorama } from "./studio-motion"

import { Fragment, useState } from "react"
import { PhotoTransition } from "@/components/photo-transition"

export default function AboutPage() {
  const [active, setActive] = useState(0)
  const values = [
    {
      number: "01",
      title: "Innovation",
      image: "/images/hero-interior-right-1.png",
      alt: "Pale timber cabinetry and a stone kitchen island in natural light",
      description:
        "An island can be a prep counter on one side and a breakfast table on the other. We look for places where one piece can do both jobs.",
    },
    {
      number: "02",
      title: "Quality",
      image: "/design-ideas/newari-fusion.jpg",
      alt: "Detailed woodwork in a Newari-inspired interior",
      description:
        "We pay attention to how a drawer slides, how timber joins and how each finish will wear.",
    },
    {
      number: "03",
      title: "Sustainability",
      image: "/design-ideas/nepali-rustic.jpg",
      alt: "Timber and woven fabrics in a fireside seating area",
      description:
        "We start with what you can keep, then choose durable materials and pieces you can repair.",
    },
  ]

  const team = [
    {
      name: "Aarav Sharma",
      role: "Lead Designer",
      description:
        "Leads the design brief and turns daily routines into layouts, drawing on over ten years of experience.",
    },
    {
      name: "Priya Rai",
      role: "Architectural Specialist",
      description:
        "Reviews daylight, circulation and material choices to make each room comfortable throughout the day.",
    },
    {
      name: "Kushagra Bhatta",
      role: "Design Director",
      description:
        "Guides the project concept, from the first mood board to the final selection of furniture and finishes.",
    },
    {
      name: "Rina Gurung",
      role: "Interior Consultant",
      description:
        "Helps clients compare options, clarify priorities and prepare for their first site visit.",
    },
  ]

  return (
    <>
      <main>
        <section className="site-width pt-32 md:pt-40">
          <div className="mb-10 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-16">
            <div>
              <p className="eyebrow mb-5 text-muted-foreground">About Sajawat Interiors</p>
              <h1 className="page-title studio-title">
                {"Our studio in Pokhara".split(" ").map((word, i) => (
                  <Fragment key={word}>{i > 0 && " "}<span style={{ animationDelay: i * .085 + "s" }}>{word}</span></Fragment>
                ))}
              </h1>
            </div>
            <p className="max-w-lg leading-7 text-muted-foreground">
              Sajawat Interiors is an interior design studio on BP Marga in Pokhara, Nepal.
              We plan, furnish and finish homes, offices, cafés and hospitality spaces,
              from a single modular kitchen to a complete fit-out.
            </p>
          </div>
          <StudioPanorama />
          <nav aria-label="About the studio" className="flex flex-wrap gap-x-8 gap-y-4 border-b py-6 text-sm">
            <a href="#story" className="hover:underline">Our story</a>
            <a href="#vision" className="hover:underline">Mission & vision</a>
            <a href="#values" className="hover:underline">Our values</a>
            <a href="#team" className="hover:underline">Meet the team</a>
          </nav>
        </section>

        <section id="story" className="site-width section-space grid gap-9 lg:grid-cols-[1fr_1.18fr] lg:gap-24">
          <div className="self-start lg:sticky lg:top-32">
            <p className="eyebrow mb-5 text-muted-foreground">Our story</p>
            <h2 className="section-title max-w-md">How we started</h2>
            <PokharaProfile />
          </div>
          <div className="max-w-2xl space-y-5 leading-7 text-muted-foreground">
            <p data-arrive="">Sajawat began as a small studio with a simple question. How can a room feel unmistakably
              yours and still change as your needs do? In a family home, that can mean a dining table
              that doubles as a study space or a kitchen with room for several people to cook together.</p>
            <p data-arrive="">That same attention to everyday use guides our commercial work. We trace the route from
              a café counter to the tables, check where daylight falls on office desks and plan storage
              before choosing finishes. We pair timber, woven textures and local motifs with clean, practical layouts.</p>
            <div id="vision" data-arrive="list" className="grid gap-7 border-t pt-7 sm:grid-cols-2">
              <div>
                <h3 className="mb-3 text-xl text-foreground">Our mission</h3>
                <p>We guide you from the first sketch to installation, reviewing layouts, samples and costs with you before work starts.</p>
              </div>
              <div>
                <h3 className="mb-3 text-xl text-foreground">Our vision</h3>
                <p>To create spaces that carry the character of Nepal and adapt to the people who use them over time.</p>
              </div>
            </div>
            <div data-arrive="" className="border-t pt-7">
              <h3 className="mb-3 text-xl text-foreground">Our approach</h3>
              <p>We work with you to sketch different layouts, compare samples and decide which
                details to keep. A family heirloom or a favourite textile can guide the proportions
                and colours of a room.</p>
            </div>
          </div>
        </section>

        <section id="values" aria-labelledby="values-heading" className="bg-(--paper)">
          <div className="site-width section-space grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
            <div className="relative h-60 overflow-hidden sm:h-80 lg:h-full lg:min-h-[32rem]" data-arrive="frame">
              <PhotoTransition src={values[active].image} alt={values[active].alt} sizes="(min-width: 1024px) 40vw, 90vw" wipe />
            </div>
            <div>
              <h2 id="values-heading" className="section-title mb-9 md:mb-12">What Matters to Us</h2>
              <ol data-arrive="list" className="border-t border-stone-300">
                {values.map((value, i) => (
                  <li key={value.number} className="relative border-b border-stone-300">
                    <button type="button" className="grid w-full grid-cols-[2rem_1fr] gap-3 py-6 text-left md:gap-6 md:py-7"
                      onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} aria-pressed={i === active}>
                      <span aria-hidden className="pt-1 text-sm tabular-nums text-[#80664b]">{value.number}</span>
                      <span>
                        <span className="mb-2 block text-2xl tracking-tight md:text-[1.7rem]">{value.title}</span>
                        <span className="block max-w-md text-[.975rem] leading-6 text-muted-foreground">{value.description}</span>
                      </span>
                      <span aria-hidden className={"absolute inset-x-0 -bottom-px h-px origin-left bg-[#80664b] transition-transform duration-500 " + (active === i ? "scale-x-100" : "scale-x-0")} />
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="team" className="site-width section-space">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="section-title">Meet the team</h2>
            <Link className="text-link" href="/services">Our services <ArrowRight size={18} /></Link>
          </div>
          <div className="divide-y border-y" data-arrive="list">
            {team.map(member => (
              <article key={member.name} className="grid items-baseline gap-2 py-7 md:grid-cols-[1fr_1fr_2fr] md:gap-8">
                <h3 className="text-2xl">{member.name}</h3>
                <p className="text-sm text-[#80664b]">{member.role}</p>
                <p className="max-w-lg leading-6 text-muted-foreground">{member.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  )
}
