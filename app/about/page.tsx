
"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { FooterSection } from "@/components/sections/footer-section"
import { Sparkles, Target, Leaf, ArrowRight, Check } from "lucide-react"
import { motion } from "motion/react"

const API = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api"

type HomeData = {
  projects_completed: number
  expert_designers: number
  happy_clients: number
  design_styles: number
  featured_section_title?: string
  featured_section_description?: string
}

const DEFAULTS: HomeData = {
  projects_completed: 500,
  expert_designers: 50,
  happy_clients: 1000,
  design_styles: 15,
}

export default function AboutPage() {
  const [home, setHome] = useState<HomeData>(DEFAULTS)

  useEffect(() => {
    fetch(`${API}/`)
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (data) setHome({ ...DEFAULTS, ...data })
      })
      .catch(() => {})
  }, [])

  const stats = [
    { number: "10+", label: "Years Experience" },
    { number: `${home.projects_completed}+`, label: "Projects Completed" },
    { number: `${home.expert_designers}+`, label: "Expert Designers" },
    { number: `${home.happy_clients}+`, label: "Happy Clients" },
  ]

  const values = [
    {
      number: "01",
      title: "Innovation",
      description:
        "Fresh ideas and creative design solutions that bring a unique perspective to every space.",
      icon: Sparkles,
    },
    {
      number: "02",
      title: "Quality",
      description:
        "A commitment to thoughtful craftsmanship, lasting materials and attention to every detail.",
      icon: Target,
    },
    {
      number: "03",
      title: "Sustainability",
      description:
        "Making considered choices through responsible materials and environmentally conscious design.",
      icon: Leaf,
    },
  ]

  const team = [
    {
      name: "Aaryan Sharma",
      role: "Lead Designer",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=687&auto=format&fit=crop",
      description:
        "Creating thoughtful spaces with over 10 years of design experience.",
    },
    {
      name: "Shreeyukti Koirala",
      role: "Architectural Specialist",
      image:
        "https://images.unsplash.com/photo-1781888681811-332968760c2a?q=80&w=687&auto=format&fit=crop",
      description:
        "Bringing nature and sustainable design into everyday living.",
    },
    {
      name: "Kushagra Bhattaa",
      role: "Design Director",
      image:
        "https://images.unsplash.com/photo-1770510067230-1059f0776b3a?q=80&w=772&auto=format&fit=crop",
      description:
        "Turning creative concepts into distinctive contemporary spaces.",
    },
    {
      name: "Lojina Gurung",
      role: "Interior Consultant",
      image:
        "https://images.unsplash.com/photo-1618491609764-0dc04604a02a?q=80&w=715&auto=format&fit=crop",
      description:
        "Designing warm and inviting spaces inspired by individual personalities.",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow"> 
      
{/* Hero */}
<motion.section
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.7 }}
  className="bg-[#FFF7E6] pt-[74px] md:pt-0"
>
  <div className="mx-auto grid h-[calc(100svh-74px)] max-w-[1500px] grid-rows-[auto_minmax(0,1fr)] overflow-hidden md:h-auto md:min-h-[580px] md:grid-cols-2 md:grid-rows-1">
      {/* Hero Text */}
      <motion.div
        initial={{ opacity: 0, x: -25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="flex flex-col justify-center px-6 py-5 sm:px-8 sm:py-7 md:px-14 md:py-20 lg:px-20"
      >
        <p className="mb-4 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#A66C17] sm:text-xs md:mb-6 md:tracking-[0.3em]">
          <span className="h-px w-9 shrink-0 bg-[#F5A623]" />
          The People Behind the Spaces
        </p>

        <h1
          className="mb-4 text-4xl leading-[1.1] text-[#38362F] sm:text-5xl md:mb-7 md:text-6xl lg:text-7xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Designing
          <br />
          Spaces. <span className="text-[#D99520]">Creating</span>
          <br />
          Stories.
        </h1>

        <p className="mb-5 max-w-md text-sm leading-6 text-[#716D63] sm:text-base sm:leading-7 md:mb-9 md:leading-8">
          At Sajawat Interiors, we believe great design goes beyond
          appearance. It is about creating meaningful spaces that
          reflect your personality, inspire everyday living and
          feel truly yours.
        </p>

        <Link
          href="/contact"
          className="group inline-flex w-fit items-center gap-4 bg-[#F5A623] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#38362F] transition-colors hover:bg-[#38362F] hover:text-white md:px-7 md:py-4"
        >
          Get to Know Us
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>

      {/* Hero Image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative min-h-0 overflow-hidden"
      >
        <img
          src="/images/luxury-living-room.png"
          alt="Elegant interior designed by Sajawat Interiors"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/5" />

        <div className="absolute bottom-5 left-6 border-l-2 border-[#F5A623] pl-4 text-white md:bottom-8 md:left-8 md:pl-5">
          <p className="text-[10px] uppercase tracking-[0.25em] md:text-xs">
            Sajawat Interiors
          </p>
          <p
            className="mt-2 text-xl md:text-2xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Spaces with meaning.
          </p>
        </div>
      </motion.div>

    </div>
  </motion.section>

      {/* Our Story */}
      <section className="bg-[#FFF7E6] px-6 py-24 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-16 md:grid-cols-2">

            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -bottom-4 -right-4 h-full w-full border border-[#F5A623]/70" />

              <div className="relative aspect-[5/4] overflow-hidden">
                <img
                  src="/images/luxury-living-room.png"
                  alt="Beautifully designed living space"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="absolute -bottom-7 left-6 bg-[#F5A623] px-7 py-5 text-[#38362F]">
                <p
                  className="text-2xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Thoughtfully
                </p>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em]">
                  Designed for living
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:pl-5"
            >
              <p className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-[#A66C17]">
                <span className="h-px w-8 bg-[#F5A623]" />
                A Little About Us
              </p>

              <h2
                className="mb-8 text-4xl leading-tight text-[#38362F] md:text-5xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Every space has a story.
                <span className="text-[#D99520]"> Here's ours.</span>
              </h2>

              <p className="mb-5 text-sm leading-8 text-[#716D63]">
                Founded with a passion for creating beautiful, functional spaces,
                Sajawat Interiors has grown from a small design studio to a leading
                interior design company in Nepal. Our journey began with a simple
                belief: that every space has the potential to inspire and transform lives.
              </p>

              <p className="text-sm leading-8 text-[#716D63]">
                Today, we continue to push the boundaries of interior design,
                blending traditional Nepali aesthetics with modern contemporary
                elements to create spaces that are both timeless and innovative.
              </p>

              <div className="mt-9 border-t border-[#D8D1C4] pt-7">
                <p
                  className="text-xl text-[#A66C17]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  "Good design isn't just seen. It's experienced."
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

        {/* Mission & Values */}
        <section className="bg-[#FFF7E6] px-6 py-24 md:px-12 md:py-28">
          <div className="mx-auto max-w-7xl">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mx-auto mb-16 max-w-3xl text-center"
            >
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-[#A66C17]">
                What Drives Us
              </p>

              <h2
                className="mb-6 text-4xl leading-tight text-[#38362F] md:text-5xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Design with purpose.
                <span className="text-[#D99520]"> Create with passion.</span>
              </h2>

              <p className="text-sm leading-8 text-[#716D63] md:text-base">
                To transform every space we touch into a reflection of our clients'
                dreams, while creating environments that inspire, connect and endure.
              </p>
            </motion.div>

            <div className="grid gap-5 md:grid-cols-3">
              {values.map((value, index) => (
                <motion.div
                  key={value.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative overflow-hidden border border-[#DDD5C7] bg-[#F8F6F0] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#F5A623] hover:shadow-xl md:p-10"
                >
                  <div className="mb-12 flex items-start justify-between">
                    <span className="text-sm font-medium uppercase tracking-[0.2em] text-[#A66C17]">
                      OUR VALUES
                    </span>

                    <span
                      className="text-5xl leading-none text-[#F5A623]/70 transition-colors duration-300 group-hover:text-[#D99520]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {value.number}
                    </span>
                  </div>

                  <h3
                    className="mb-4 text-2xl text-[#38362F]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {value.title}
                  </h3>

                  <p className="text-sm leading-7 text-[#716D63]">
                    {value.description}
                  </p>

                  <div className="mt-9 h-[3px] w-12 bg-[#F5A623] transition-all duration-500 group-hover:w-full" />
                </motion.div>
              ))}
            </div>

          </div>
        </section>

      {/* Team */}
      <section className="bg-[#FFF7E6] px-6 py-24 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">
            <p className="mb-5 flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-[#A66C17]">
              <span className="h-px w-8 bg-[#F5A623]" />
              The Creative Minds
              <span className="h-px w-8 bg-[#F5A623]" />
            </p>

            <h2
              className="mb-5 text-4xl text-[#38362F] md:text-6xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Meet Our <span className="text-[#D99520]">Team.</span>
            </h2>

            <p className="mx-auto max-w-lg text-sm leading-7 text-[#716D63]">
              Behind every thoughtfully designed space is a team of passionate
              people who bring ideas to life.
            </p>
          </div>

          <div className="grid items-stretch gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex min-h-[430px] flex-col items-center rounded-[150px] border border-[#DDD5C7] bg-[#FFF7E6] px-6 pb-9 pt-9 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#F5A623] hover:bg-[#F5F2EA] hover:shadow-xl"
              >
                <div className="mb-7 h-32 w-32 shrink-0 overflow-hidden rounded-full border-[6px] border-[#F8F6F0] bg-[#DDD5C7] shadow-sm transition-transform duration-500 group-hover:scale-105">
                  <img
                  src={member.image}
                  alt={member.name}
                  className={`h-full w-full object-cover ${
                    index === 0 || index === 1
                      ? "object-[center_20%]"
                      : "object-center"
                  }`}
                />
                </div>

                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A66C17]">
                  {member.role}
                </p>

                <h3
                  className="mb-4 text-xl leading-snug text-[#38362F]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {member.name}
                </h3>

                <div className="mb-4 h-[3px] w-10 bg-[#F5A623] transition-all duration-300 group-hover:w-16" />

                <p className="text-xs leading-6 text-[#716D63]">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
              
      {/* Stats */}
      <section className="relative overflow-hidden bg-[#F5A623] py-24 md:py-28">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#38362F]/15" />
        <div className="pointer-events-none absolute -right-10 -top-14 h-52 w-52 rounded-full border border-[#38362F]/15" />

        <div className="relative mx-auto max-w-7xl px-6 md:px-10">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
          >
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-[#38362F]">
              Our Achievements
            </p>

            <h2
              className="text-3xl text-[#38362F] md:text-5xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Numbers That Tell Our Story
            </h2>

            <div className="mx-auto mt-6 h-[3px] w-14 bg-[#38362F]" />
          </motion.div>

          <div className="grid grid-cols-2 gap-y-12 md:grid-cols-4 md:gap-0">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className={`group flex flex-col items-center px-4 text-center ${
                  index !== 0 && index !== 2
                    ? "md:border-l md:border-[#38362F]/25"
                    : ""
                }`}
              >
                <div
                  className="mb-4 text-5xl text-[#38362F] transition-transform duration-300 group-hover:-translate-y-2 md:text-6xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {stat.number}
                </div>

                <div className="mb-5 h-[2px] w-9 bg-[#38362F]/70 transition-all duration-300 group-hover:w-16" />

                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#38362F]/80 md:text-xs">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
        
      {/* Our Approach */}
      <section className="bg-[#FFF7E6] px-6 py-24 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 md:grid-cols-2 md:gap-20">

            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-[#A66C17]">
                <span className="h-px w-8 bg-[#F5A623]" />
                What We Believe
              </p>

              <h2
                className="mb-7 text-4xl leading-tight text-[#38362F] md:text-5xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Thoughtful spaces.
                <br />
                <span className="text-[#D99520]">
                  Meaningful living.
                </span>
              </h2>

              <p className="mb-8 text-sm leading-8 text-[#716D63] md:text-base">
                At Sajawat Interiors, great design should be both beautiful and
                functional. We combine aesthetic excellence with practical
                solutions, ensuring every space not only looks stunning but
                enhances the quality of life for those who inhabit it.
              </p>

              <div className="flex items-center gap-4 border-t border-[#E3D8C5] pt-6">
                <div className="h-[3px] w-12 bg-[#F5A623]" />
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#8A806E]">
                  Designed with intention
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border border-[#E3D8C5] bg-[#FFFBF1] p-8 shadow-sm md:p-10"
            >
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#A66C17]">
                How We Work
              </p>

              <h3
                className="mb-8 text-3xl text-[#38362F]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Our Approach
              </h3>

              <ul className="space-y-6">
                {[
                  "Client-Centric Design Process",
                  "Collaborative Approach with Open Communication",
                  "Attention to Detail in Every Project",
                  "Sustainable and Eco-Friendly Practices",
                  "Blend of Traditional and Modern Aesthetics",
                ].map((item, index) => (
                  <li key={index} className="group flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#F5A623]/20 text-xs font-semibold text-[#A66C17] transition-colors duration-300 group-hover:bg-[#F5A623] group-hover:text-[#38362F]">
                      0{index + 1}
                    </span>

                    <span className="pt-1 text-sm leading-6 text-[#716D63] transition-colors group-hover:text-[#38362F]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

          </div>
        </div>
      </section>
        
      {/* CTA */}
      <section className="relative overflow-hidden bg-[#F5A623] px-6 py-24 md:py-28">
        <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border border-[#38362F]/15" />
        <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full border border-[#38362F]/15" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-4xl text-center"
        >
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-[#38362F]">
            Let's Create Something Beautiful
          </p>

          <h2
            className="mb-6 text-4xl font-normal leading-tight text-[#38362F] md:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Ready to Transform
            <br />
            Your Space?
          </h2>

          <p className="mx-auto mb-10 max-w-xl text-sm leading-8 text-[#38362F]/80 md:text-base">
            Let's discuss your ideas, understand your vision, and create a space
            that feels uniquely yours.
          </p>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-4 bg-[#38362F] px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-all duration-300 hover:bg-[#FFFBF1] hover:text-[#38362F]"
          >
            Start Your Project
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </section>

      </main>

      <FooterSection />
    </div>
  )
}
