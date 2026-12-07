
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
      name: "Aarav Sharma",
      role: "Lead Designer",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=687&auto=format&fit=crop",
      description:
        "Creating thoughtful spaces with over 10 years of design experience.",
    },
    {
      name: "Priya Rai",
      role: "Architectural Specialist",
      image:
        "https://images.unsplash.com/photo-1781888681811-332968760c2a?q=80&w=687&auto=format&fit=crop",
      description:
        "Bringing nature and sustainable design into everyday living.",
    },
    {
      name: "Kushagra Bhatta",
      role: "Design Director",
      image:
        "https://images.unsplash.com/photo-1770510067230-1059f0776b3a?q=80&w=772&auto=format&fit=crop",
      description:
        "Turning creative concepts into distinctive contemporary spaces.",
    },
    {
      name: "Rina Gurung",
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
        transition={{ duration: 0.8 }}
        className="bg-[#FFF7E6] px-6 pb-8 pt-20 md:px-12 md:pb-10 md:pt-24"
      >
        <div className="mx-auto max-w-[1500px]">
          {/* Intro */}
          <div className="mb-8 grid gap-6 md:mb-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A66C17] md:text-xs">
                <span className="h-px w-9 bg-[#F5A623]" />
                About Sajawat Interiors
              </p>

            <h1
              className="max-w-4xl text-4xl leading-[1.08] text-[#38362F] sm:text-5xl md:text-6xl lg:text-6xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              We shape spaces
              <br />
              <span className="text-[#D99520]">with purpose.</span>
            </h1>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="md:pb-2 md:pl-8"
            >
              <p className="mb-7 max-w-md text-sm leading-7 text-[#716D63] md:text-base md:leading-8">
                We design spaces that bring together thoughtful details,
                everyday functionality and a sense of belonging.
                Every project begins with understanding how you live.
              </p>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-4 border-b border-[#38362F] pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#38362F] transition-colors hover:border-[#D99520] hover:text-[#A66C17]"
              >
                Get to Know Us
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          {/* Wide Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative h-[280px] overflow-hidden sm:h-[340px] md:h-[420px] lg:h-[460px]"
          >
            <img
              src="/images/luxury-living-room.png"
              alt="Interior space designed by Sajawat Interiors"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white md:bottom-10 md:left-10 md:right-10">
              <div>
                <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.25em] text-white/80 md:text-xs">
                  Sajawat Interiors
                </p>
                <p
                  className="text-2xl md:text-4xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Spaces that feel like yours.
                </p>
              </div>

              <span className="hidden border border-white/60 px-4 py-3 text-[10px] uppercase tracking-[0.2em] sm:block">
                Pokhara, Nepal
              </span>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Our Story */}
      <section className="bg-[#FFF7E6] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1500px]">

          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[1fr_auto] md:items-end"
          >
            <div>
              <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A66C17] md:text-xs">
                <span className="h-px w-9 bg-[#F5A623]" />
                Our Story
              </p>

              <h2
                className="max-w-4xl text-4xl leading-[1.1] text-[#38362F] sm:text-5xl md:text-6xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                More than interiors.
                <br />
                <span className="text-[#D99520]">A way of living.</span>
              </h2>
            </div>

            <p className="max-w-xs text-xs leading-7 text-[#716D63] md:pb-2 md:text-sm">
              Every meaningful space begins with a story.
              Ours is about bringing people, ideas and
              thoughtful design together.
            </p>
          </motion.div>

          {/* Story Content */}
          <div className="grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-16">

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative h-[300px] overflow-hidden sm:h-[420px] md:h-[540px]">
                <img
                  src="/images/luxury-living-room.png"
                  alt="Beautifully designed living space"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="absolute bottom-0 right-0 bg-[#F5A623] px-6 py-5 md:px-9 md:py-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#38362F]">
                  Our Philosophy
                </p>
                <p
                  className="mt-2 text-xl text-[#38362F] md:text-2xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Designed around you.
                </p>
              </div>
            </motion.div>

            {/* Story Text */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex flex-col justify-center md:py-8"
            >
              <p className="mb-7 text-sm leading-8 text-[#716D63] md:text-base">
                Founded with a passion for creating beautiful, functional spaces,
                Sajawat Interiors has grown from a small design studio to a leading
                interior design company in Nepal. Our journey began with a simple
                belief: that every space has the potential to inspire and transform lives.
              </p>

              <p className="text-sm leading-8 text-[#716D63] md:text-base">
                Today, we continue to push the boundaries of interior design,
                blending traditional Nepali aesthetics with modern contemporary
                elements to create spaces that are both timeless and innovative.
              </p>

              <div className="mt-10 border-t border-[#D8D1C4] pt-7">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A66C17]">
                  What We Stand For
                </p>

                <p
                  className="max-w-md text-2xl leading-snug text-[#38362F] md:text-3xl"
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
      <section className="bg-[#FFF7E6] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1400px]">

          {/* Mission Feature */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden bg-[#38362F] px-7 py-10 md:px-14 md:py-16"
          >
            {/* Decorative detail */}
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#F5A623]/20 md:h-96 md:w-96" />
            <div className="pointer-events-none absolute -right-6 -top-10 h-44 w-44 rounded-full border border-[#F5A623]/20 md:h-72 md:w-72" />

            <div className="relative grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end md:gap-16">
              <div>
                <p className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#F5A623] md:text-xs">
                  <span className="h-px w-9 bg-[#F5A623]" />
                  Our Mission
                </p>

                <h2
                  className="max-w-3xl text-4xl leading-[1.12] text-[#FFF7E6] sm:text-5xl md:text-6xl lg:text-7xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Creating spaces that
                  <span className="text-[#F5A623]"> make life better.</span>
                </h2>
              </div>

              <div className="md:pb-2">
                <div className="mb-6 h-[3px] w-12 bg-[#F5A623]" />

                <p className="max-w-md text-sm leading-8 text-[#FFF7E6]/75 md:text-base">
                  To transform every space we touch into a reflection of our clients'
                  dreams, while creating environments that inspire, connect and endure.
                  We believe good design should make everyday living more meaningful.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Values Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10 mt-20 flex flex-col justify-between gap-5 md:mb-14 md:mt-28 md:flex-row md:items-end"
          >
            <div>
              <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A66C17] md:text-xs">
                <span className="h-px w-9 bg-[#F5A623]" />
                What Matters to Us
              </p>

              <h3
                className="max-w-2xl text-4xl leading-tight text-[#38362F] sm:text-5xl md:text-6xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                The values behind
                <span className="text-[#D99520]"> every detail.</span>
              </h3>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#716D63] md:pb-2">
              Good design is built on more than ideas. These are the principles
              that guide the way we think, create and work.
            </p>
          </motion.div>
          
          {/* Values Panels */}
          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value, index) => (
              <motion.div
                key={value.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className="group relative flex min-h-[260px] flex-col justify-center overflow-hidden border border-[#E9DFC9] bg-[#FFFCF4] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#F5A623] hover:shadow-[0_18px_45px_rgba(91,68,30,0.09)] md:min-h-[300px] md:p-10"
              >
                <div className="absolute left-0 top-0 h-1 w-0 bg-[#F5A623] transition-all duration-500 group-hover:w-full" />

                <h4
                  className="mb-5 text-2xl text-[#38362F] transition-colors duration-300 group-hover:text-[#A66C17] md:text-3xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {value.title}
                </h4>

                <p className="max-w-sm text-sm leading-7 text-[#716D63]">
                  {value.description}
                </p>

                <div className="mt-8 h-px w-12 bg-[#F5A623] transition-all duration-500 group-hover:w-20" />
              </motion.div>
            ))}
          </div>

        </div>
      </section>
      
      {/* Team */}
      <section className="bg-[#FFF7E6] px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-[1400px]">

          {/* Heading */}
          <div className="mb-9 grid gap-5 md:mb-12 md:grid-cols-[1fr_0.65fr] md:items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A66C17] md:text-xs">
                <span className="h-px w-9 bg-[#F5A623]" />
                The People Behind the Work
              </p>

              <h2
                className="max-w-3xl text-4xl leading-[1.1] text-[#38362F] sm:text-5xl md:text-6xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Good spaces start
                <br />
                with <span className="text-[#D99520]">good people.</span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="max-w-sm text-sm leading-7 text-[#716D63] md:pb-1"
            >
              Behind every thoughtfully designed space is a team of passionate
              people who bring ideas to life through creativity, collaboration
              and attention to detail.
            </motion.p>
          </div>

          {/* Team Members */}
          <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                {/* Portrait */}
                <div className="relative mb-4 overflow-hidden bg-[#E9DFC9]">
                  <div className="h-[280px] overflow-hidden sm:h-[300px] md:h-[280px] lg:h-[300px]">
                    <img
                      src={member.image}
                      alt={member.name}
                      className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                        index === 0 || index === 1
                          ? "object-[center_20%]"
                          : "object-center"
                      }`}
                    />
                  </div>

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#F5A623] transition-all duration-500 group-hover:w-full" />
                </div>

                {/* Member Details */}
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A66C17]">
                    {member.role}
                  </p>

                  <h3
                    className="text-xl text-[#38362F] transition-colors duration-300 group-hover:text-[#A66C17] md:text-2xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {member.name}
                  </h3>

                  <p className="mt-3 max-w-sm text-xs leading-6 text-[#716D63]">
                    {member.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>


      {/* Stats */}
      <section className="bg-[#F5A623] px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1400px]">

          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#38362F] md:text-xs">
                <span className="h-px w-9 bg-[#38362F]" />
                A Track Record of Creativity
              </p>

              <h2
                className="max-w-2xl text-4xl leading-tight text-[#38362F] sm:text-5xl md:text-6xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Our work,
                <br />
                <span className="text-[#FFF7E6]">in numbers.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#38362F]/80 md:pb-2">
              Every number represents a project, a partnership and a space
              brought to life through thoughtful design.
            </p>
          </motion.div>

          {/* Statistics */}
          <div className="grid grid-cols-2 border-t border-[#38362F]/30 md:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col justify-between py-8 md:py-10 ${
                  index % 2 === 1 ? "border-l border-[#38362F]/30 pl-6 md:pl-10" : "pr-6 md:pr-10"
                } ${
                  index >= 2 ? "border-t border-[#38362F]/30 md:border-t-0" : ""
                } ${
                  index === 2 ? "md:border-l md:pl-10" : ""
                }`}
              >
                <p
                  className="mb-5 text-5xl leading-none text-[#38362F] sm:text-6xl md:text-7xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {stat.number}
                </p>

                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38362F]/75 sm:text-xs">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
      

      {/* Our Approach */}
      <section className="bg-[#FFF7E6] px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A66C17] md:text-xs">
              <span className="h-px w-9 bg-[#F5A623]" />
              How We Think
            </p>

            <h2
              className="mb-7 text-4xl leading-[1.12] text-[#38362F] sm:text-5xl md:text-6xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              More than
              <br />
              just beautiful
              <br />
              <span className="text-[#D99520]">interiors.</span>
            </h2>

            <p className="max-w-md text-sm leading-8 text-[#716D63] md:text-base">
              Great design is about understanding how people live, work and
              connect. We bring creativity and practicality together to create
              spaces that feel considered, comfortable and made to last.
            </p>

            <div className="mt-9 flex items-center gap-4">
              <div className="h-[3px] w-12 bg-[#F5A623]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A806E]">
                Designed with intention
              </span>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#38362F] px-6 py-8 sm:px-9 md:px-12 md:py-10"
          >
            <div className="mb-8 flex items-end justify-between gap-4 border-b border-white/20 pb-6">
              <h3
                className="text-2xl text-[#FFF7E6] md:text-3xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                What guides us
              </h3>

              <span className="text-[10px] uppercase tracking-[0.2em] text-[#F5A623]">
                Our principles
              </span>
            </div>

            <div>
              {[
                "Client-Centric Design Process",
                "Collaborative Approach with Open Communication",
                "Attention to Detail in Every Project",
                "Sustainable and Eco-Friendly Practices",
                "Blend of Traditional and Modern Aesthetics",
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="group flex items-start gap-5 border-b border-white/15 py-5 last:border-b-0"
                >
                  <span className="pt-1 text-sm font-medium text-[#F5A623]">
                    0{index + 1}
                  </span>

                  <p className="text-sm leading-7 text-[#FFF7E6]/80 transition-colors duration-300 group-hover:text-white md:text-base">
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </section>
        
      
      {/* CTA */}
      <section className="relative overflow-hidden bg-[#38362F] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1400px]">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end"
          >
            <div>
              <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#F5A623] md:text-xs">
                <span className="h-px w-9 bg-[#F5A623]" />
                Have a Space in Mind?
              </p>

              <h2
                className="max-w-3xl text-4xl leading-[1.12] text-[#FFF7E6] sm:text-5xl md:text-7xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Let's make room
                <br />
                for <span className="text-[#F5A623]">something beautiful.</span>
              </h2>

              <p className="mt-7 max-w-lg text-sm leading-7 text-[#FFF7E6]/65 md:text-base">
                Tell us what you're imagining. We'd love to help turn your
                ideas into a space that feels like yours.
              </p>
            </div>

            <div className="md:pb-2">
              <Link
                href="/contact"
                className="group inline-flex w-fit items-center gap-5 bg-[#F5A623] px-7 py-4 text-xs font-semibold uppercase tracking-widest text-[#38362F] transition-colors duration-300 hover:bg-[#FFF7E6]"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          <div className="mt-16 border-t border-white/20 pt-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#FFF7E6]/45">
              Thoughtfully designed. Made to feel like home.
            </p>
          </div>

        </div>
      </section>

      </main>

      <FooterSection />
    </div>
  )
}
