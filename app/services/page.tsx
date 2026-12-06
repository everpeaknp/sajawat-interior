"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { FooterSection } from "@/components/sections/footer-section"
import { ArrowRight, Check, X, Calendar, ClipboardCheck, Ruler, MessageSquare, Lightbulb } from "lucide-react"
import HowItWorks from "@/components/ui/how-it-works"
import { motion } from "motion/react"

const API = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api"

type ServicePageData = {
  hero_title: string
  hero_description: string
  service_cards: Array<{ number: string; title: string; description: string; href: string }>
  timing_title: string
  timing_description: string
  timing_steps: Array<{ title: string; description: string } | string>
  field_visit_title: string
  field_visit_description: string
  field_visit_steps: Array<{ title: string; description: string } | string>
  payment_title: string
  payment_description: string
  payment_steps: Array<{ title: string; description: string } | string>
  cta_title: string
  cta_description: string
  cta_button_text: string
  cta_button_link: string
}

type PricingPackage = {
  id: string
  name: string
  tagline: string
  price: string | number
  price_display: string
  pricing_type: string
  ideal_for: string[]
  includes: string[]
  not_included: string[]
  estimated_duration: string
  popular: boolean
}

type PricingData = {
  currency: string
  currencySymbol: string
  pricing: {
    packages: PricingPackage[]
  }
}

type StepColorTheme = "gold" | "gold-dark" | "gold-light"

const fieldVisitIcons = [Calendar, ClipboardCheck, Ruler, MessageSquare, Lightbulb]

const DEFAULTS: ServicePageData = {
  hero_title: "Our Services",
  hero_description: "Learn about our timing, field visit process, and payment options for your interior design project.",
  service_cards: [
    { number: "01", title: "Timing", description: "Learn about our project timelines and scheduling process.", href: "#timing" },
    { number: "02", title: "Field Visit", description: "Understand our on-site consultation and assessment process.", href: "#field-visit" },
    { number: "03", title: "Payment Options", description: "Explore our flexible payment plans and pricing structure.", href: "#payment" },
    { number: "04", title: "Pricing & Packages", description: "Transparent NPR pricing — packages, room rates, and materials.", href: "#pricing" },
  ],
  timing_title: "Project Timing",
  timing_description: "We work with you to establish realistic timelines for your project.",
  timing_steps: [
    { title: "Initial consultation", description: "1–2 days to understand your vision" },
    { title: "Design concept", description: "1–2 weeks for creative development" },
    { title: "Final design", description: "2–4 weeks for detailed planning" },
    { title: "Implementation", description: "4–12 weeks for execution" },
    { title: "Completion", description: "Final walkthrough and handover" }
  ],
  field_visit_title: "Field Visit",
  field_visit_description: "Our designers visit your space to understand its full potential.",
  field_visit_steps: [
    { title: "Site measurement", description: "Precise measurements for accurate planning" },
    { title: "Photography", description: "Documentation of existing conditions" },
    { title: "Client brief", description: "Discussion of your preferences and requirements" },
    { title: "Material assessment", description: "Evaluation of finishes and materials" },
    { title: "Recommendations", description: "Expert suggestions based on assessment" }
  ],
  payment_title: "Payment Options",
  payment_description: "Flexible payment plans to suit every budget.",
  payment_steps: [
    { title: "Initial deposit", description: "30% advance on project start" },
    { title: "Design phase", description: "40% on design approval" },
    { title: "Material procurement", description: "25% for material purchases" },
    { title: "Final payment", description: "5% on project completion" }
  ],
  cta_title: "Ready to Transform Your Space?",
  cta_description: "Let's discuss your project and create something beautiful together.",
  cta_button_text: "Get Started Today",
  cta_button_link: "/contact",
}

export default function ServicesPage() {
  const [page, setPage] = useState<ServicePageData>(DEFAULTS)
  const [pricing, setPricing] = useState<PricingData | null>(null)

  useEffect(() => {
    fetch(`${API}/services/page/`)
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (data) setPage({ ...DEFAULTS, ...data }) })
      .catch(() => {})
    
    fetch(`${API}/pricing/page/`)
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (data) setPricing(data) })
      .catch(() => {})
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">

      {/* Hero */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="bg-[#FFF8EB] pt-[74px] md:pt-0"
      >
        <div className="mx-auto grid h-[calc(100svh-74px)] max-w-[1500px] grid-rows-[auto_minmax(0,1fr)] overflow-hidden md:h-[calc(100svh-74px)] md:min-h-0 md:grid-cols-[0.9fr_1.1fr] md:grid-rows-1">

          {/* Hero Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative flex flex-col justify-center px-6 py-7 sm:px-10 md:px-12 md:py-20 lg:px-20"
          >
            <div className="mb-5 flex items-center gap-3 md:mb-8">
              <span className="h-[3px] w-10 shrink-0 bg-[#F5A623]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C641F] sm:text-xs">
                Thoughtful spaces. Beautiful living.
              </p>
            </div>

            <h1
              className="mb-4 max-w-xl text-[clamp(2.5rem,5vw,5.5rem)] font-medium leading-[1.04] tracking-[-0.045em] text-[#292929] sm:mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {page.hero_title}
              <span className="text-[#E9A020]">.</span>
            </h1>

            <p className="mb-6 max-w-md text-sm leading-7 text-[#69645C] sm:text-base sm:leading-8 md:mb-9">
              {page.hero_description}
            </p>

            <Link
              href="/contact"
              className="group inline-flex w-fit items-center gap-7 bg-[#F5A623] px-6 py-4 text-[11px] font-bold uppercase tracking-[0.13em] text-[#292929] transition-all duration-300 hover:bg-[#E99A13] hover:shadow-lg sm:px-8"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <span className="pointer-events-none absolute bottom-4 right-6 hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B8AA91] md:block lg:right-10">
              Sajawat Interiors
            </span>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="relative min-h-0 overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=1400&auto=format&fit=crop"
              alt="Elegant modern living room interior"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </motion.div>

        </div>
      </motion.section>

        
        {/* Service Navigation */}
        <section className="bg-[#FFF8EB] px-6 py-16 md:px-10 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

            {/* Introduction Panel */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative flex min-h-[340px] flex-col justify-between overflow-hidden bg-[#F5A623] p-8 md:p-10 lg:min-h-[500px]"
            >
              <div className="relative z-10">
                <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.25em] text-[#292929]/70">
                  The Sajawat approach
                </p>

                <h2
                  className="max-w-md text-4xl font-medium leading-[1.12] text-[#292929] md:text-5xl lg:text-6xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Good design starts with a good process.
                </h2>
              </div>

              <div className="relative z-10 mt-12 flex items-end justify-between">
                <p className="max-w-[220px] text-sm leading-6 text-[#292929]/75">
                  From the first conversation to the final details, here's how we bring your space to life.
                </p>

                <span className="text-5xl font-medium tracking-tighter text-[#292929]/20 md:text-7xl">
                  01—04
                </span>
              </div>

              <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full border-[35px] border-[#292929]/[0.06]" />
            </motion.div>

            {/* Service List */}
            <div className="flex flex-col justify-center">
              <div className="mb-8 flex items-center justify-between">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A87518]">
                  Explore the process
                </p>
                <span className="text-xs text-[#77716A]">01 — 04</span>
              </div>

              <div className="border-t border-[#DCD3C3]">
                {(page.service_cards || DEFAULTS.service_cards).map((card, i) => (
                  <motion.div
                    key={`${card.href}-${i}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.1 }}
                  >
                    <Link
                      href={card.href}
                      className="group relative flex items-center gap-5 overflow-hidden border-b border-[#DCD3C3] py-7 transition-all duration-300 md:gap-8 md:py-9"
                    >
                      <span className="relative z-10 text-sm font-medium text-[#B18B4C] transition-colors duration-300 group-hover:text-[#292929]">
                        {card.number}
                      </span>

                      <div className="relative z-10 min-w-0 flex-1">
                        <h3
                          className="text-xl font-medium text-[#292929] transition-transform duration-300 group-hover:translate-x-2 md:text-2xl lg:text-3xl"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {card.title}
                        </h3>
                        <p className="mt-2 max-w-md text-xs leading-5 text-[#77716A] md:text-sm">
                          {card.description}
                        </p>
                      </div>

                      <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFE7D9] text-[#292929] transition-all duration-300 group-hover:bg-[#F5A623] group-hover:translate-x-1">
                        <ArrowRight className="h-4 w-4" />
                      </span>

                      <span className="absolute inset-0 translate-y-full bg-[#F5A623]/10 transition-transform duration-300 group-hover:translate-y-0" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </section>


        
          {/* Timing */}
          <motion.section
            id="timing"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="overflow-hidden bg-[#FFF9EB] py-24 md:py-32"
          >
            <div className="mx-auto max-w-7xl px-6 md:px-10">

              {/* Heading */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-16 grid gap-8 md:mb-24 md:grid-cols-[1fr_0.7fr] md:items-end"
              >
                <div>
                  <span className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#C4820D]">
                    <span className="h-px w-8 bg-[#F5A623]" />
                    Your Project Journey
                  </span>

                  <h2
                    className="max-w-xl text-5xl font-medium leading-[1.08] tracking-tight text-[#252525] md:text-7xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {page.timing_title}
                    <span className="text-[#F5A623]">.</span>
                  </h2>
                </div>

                <p className="max-w-sm text-sm leading-7 text-[#77716A] md:justify-self-end md:pb-2 md:text-base">
                  {page.timing_description}
                </p>
              </motion.div>

              {/* Vertical Project Timeline */}
              <div className="relative">

                {/* Background Timeline Line */}
                <div className="absolute bottom-8 left-[29px] top-8 w-px bg-[#E5DCCB] md:left-[69px]" />

                {/* Animated Yellow Progress Line */}
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                  style={{ transformOrigin: "top" }}
                  className="absolute bottom-8 left-[29px] top-8 w-[2px] bg-[#F5A623] md:left-[69px]"
                />

                <div className="relative">
                  {page.timing_steps.map((step: any, index: number) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 35 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.65,
                        delay: index * 0.12,
                      }}
                      className="group relative grid grid-cols-[60px_1fr] gap-5 border-b border-[#E5DCCB] py-9 first:pt-0 last:border-b-0 md:grid-cols-[140px_1fr] md:gap-10 md:py-14"
                    >

                      {/* Phase Number */}
                      <div className="relative z-10 flex items-start justify-center">
                        <span
                          className="bg-[#FFF9EB] py-1 text-2xl font-medium tracking-tighter text-[#C5B99F] transition-colors duration-300 group-hover:text-[#F5A623] md:text-4xl"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Phase Content */}
                      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center md:gap-10">

                        <div className="max-w-xl">
                          <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#C4820D]">
                            Phase {String(index + 1).padStart(2, "0")}
                          </span>

                          <h3
                            className="text-2xl font-medium leading-tight text-[#292929] transition-transform duration-300 group-hover:translate-x-2 md:text-3xl lg:text-4xl"
                            style={{ fontFamily: "var(--font-display)" }}
                          >
                            {typeof step === "string" ? step : step.title}
                          </h3>

                          <p className="mt-3 max-w-md text-sm leading-7 text-[#77716A]">
                            {typeof step === "string" ? "" : step.description}
                          </p>
                        </div>

                        {/* Phase Marker */}
                        <div className="flex shrink-0 items-center gap-3 md:pr-4">
                          <span className="h-[3px] w-8 bg-[#F5A623] transition-all duration-500 group-hover:w-16" />
                          <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#A69A83]">
                            0{index + 1} / 05
                          </span>
                        </div>

                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Bottom Detail */}
              <div className="mt-12 flex flex-col gap-3 border-t border-[#E5DCCB] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#77716A]">
                  From first consultation to final details
                </p>
                <span className="text-xs font-semibold text-[#C4820D]">
                  {page.timing_steps.length} Stages
                </span>
              </div>

            </div>
          </motion.section>
            
        
        {/* Field Visit */}
        <motion.section
          id="field-visit"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="overflow-hidden bg-[#F5A623] py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl px-6 md:px-10">

            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

              {/* Featured Image */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative min-h-[480px] overflow-hidden bg-[#292929] md:min-h-[650px]"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=1200&auto=format&fit=crop')",
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <div className="absolute left-8 top-8">
                  <span className="border border-white/50 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                    Behind the design
                  </span>
                </div>

                <div className="absolute bottom-9 left-8 right-8 md:bottom-12 md:left-10">
                  <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.25em] text-[#F5A623]">
                    The experience
                  </span>

                  <h3
                    className="max-w-md text-4xl font-medium leading-tight text-white md:text-5xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Every space has a story.
                  </h3>
                </div>

                <span className="absolute bottom-10 right-8 text-6xl font-medium text-white/20 md:text-8xl">
                  02
                </span>
              </motion.div>

              {/* Content */}
              <div className="flex flex-col justify-center py-2">

                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="mb-12"
                >
                  <span className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#292929]/65">
                    <span className="h-px w-8 bg-[#292929]/60" />
                    Getting to know your space
                  </span>

                  <h2
                    className="mb-6 text-4xl font-medium leading-[1.1] text-[#292929] md:text-5xl lg:text-6xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {page.field_visit_title}
                    <span className="text-white">.</span>
                  </h2>

                  <p className="max-w-lg text-sm leading-7 text-[#292929]/75 md:text-base">
                    {page.field_visit_description}
                  </p>
                </motion.div>

                {/* Steps */}
                <div className="border-t border-[#292929]/20">
                  {page.field_visit_steps.map((step: any, index: number) => {
                    const Icon = fieldVisitIcons[index % fieldVisitIcons.length]

                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.5,
                          delay: index * 0.12,
                        }}
                        className="group flex items-start gap-5 border-b border-[#292929]/20 py-6 md:gap-7 md:py-7"
                      >
                        <span className="pt-1 text-xs font-semibold tracking-wider text-[#292929]/55">
                          0{index + 1}
                        </span>

                        <div className="min-w-0 flex-1">
                          <h3
                            className="text-lg font-semibold text-[#292929] transition-transform duration-300 group-hover:translate-x-1 md:text-xl"
                            style={{ fontFamily: "var(--font-display)" }}
                          >
                            {typeof step === "string" ? step : step.title}
                          </h3>

                          <p className="mt-2 text-sm leading-6 text-[#292929]/65">
                            {typeof step === "string" ? "" : step.description}
                          </p>
                        </div>

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#292929]/25 text-[#292929] transition-all duration-300 group-hover:border-[#292929] group-hover:bg-[#292929] group-hover:text-[#F5A623]">
                          <Icon className="h-4 w-4" strokeWidth={1.6} />
                        </div>
                      </motion.div>
                    )
                  })}
                </div>

                <div className="mt-8 flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#292929]/60">
                    Sajawat Interiors
                  </span>
                  <span className="text-xs font-semibold text-[#292929]">
                    {page.field_visit_steps.length} Steps
                  </span>
                </div>

              </div>
            </div>
          </div>
        </motion.section>

      
        {/* Payment */}
        <motion.section
          id="payment"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-[#FFF9EB] py-24 md:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 md:px-10">

            {/* Heading */}
            <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#C4820D]">
                  <span className="h-px w-8 bg-[#F5A623]" />
                  Simple & Secure
                </span>

                <h2
                  className="max-w-2xl text-4xl font-medium leading-[1.1] tracking-tight text-[#252525] md:text-5xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {page.payment_title}
                  <span className="text-[#F5A623]">.</span>
                </h2>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="max-w-md text-sm leading-7 text-[#77716A] lg:justify-self-end lg:pb-2 md:text-base"
              >
                {page.payment_description}
              </motion.p>
            </div>

            {/* Payment Options */}
            <div className="grid gap-4 md:grid-cols-2">
              {page.payment_steps.map((step: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.12 }}
                  className={`group relative flex min-h-[220px] flex-col justify-between overflow-hidden p-6 md:min-h-[250px] md:p-7 ${
                    index === 0
                      ? "bg-[#292929] text-white"
                      : "bg-[#F5A623] text-[#292929]"
                  }`}
                >
                  <div className="relative z-10 flex items-start justify-between">
                    <span className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${
                      index === 0 ? "text-[#F5A623]" : "text-[#292929]/60"
                    }`}>
                      OPTION {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className={`text-5xl font-medium tracking-tighter transition-transform duration-500 group-hover:rotate-12 ${
                      index === 0 ? "text-white/15" : "text-[#292929]/15"
                    }`}>
                      0{index + 1}
                    </span>
                  </div>

                  <div className="relative z-10 mt-10">
                    <div className={`mb-5 h-[3px] w-12 transition-all duration-300 group-hover:w-20 ${
                      index === 0 ? "bg-[#F5A623]" : "bg-[#292929]"
                    }`} />

                    <h3
                      className="mb-4 text-2xl font-medium leading-tight md:text-3xl"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {typeof step === "string" ? step : step.title}
                    </h3>

                    <p className={`max-w-md text-sm leading-7 ${
                      index === 0 ? "text-white/65" : "text-[#292929]/70"
                    }`}>
                      {typeof step === "string" ? "" : step.description}
                    </p>
                  </div>

                  <div className={`absolute -bottom-16 -right-8 h-40 w-40 rounded-full border-[25px] transition-transform duration-700 group-hover:scale-110 ${
                    index === 0 ? "border-white/[0.04]" : "border-[#292929]/[0.05]"
                  }`} />
                </motion.div>
              ))}
            </div>

            {/* Bottom Detail */}
            <div className="mt-10 flex items-center gap-4 border-t border-[#E5DCCB] pt-6">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C4820D]">
                Sajawat Interiors
              </span>

              <span className="h-px flex-1 bg-[#E5DCCB]" />

              <span className="text-[10px] uppercase tracking-[0.15em] text-[#77716A]">
                Clear and convenient payments
              </span>
            </div>

          </div>
        </motion.section>

        
        {/* Pricing & Packages */}
        <motion.section
          id="pricing"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-[#FFF9EB] py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl px-6 md:px-10">

            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-14 grid gap-8 md:grid-cols-[1fr_auto] md:items-end"
            >
              <div className="max-w-2xl">
                <span className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#C4820D]">
                  <span className="h-px w-8 bg-[#F5A623]" />
                  Thoughtful Investments
                </span>

                <h2
                  className="mb-4 text-4xl font-medium leading-tight text-[#252525] md:text-5xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Pricing & Packages
                  <span className="text-[#F5A623]">.</span>
                </h2>

                <p className="max-w-xl text-sm leading-7 text-[#77716A]">
                  Transparent NPR pricing — packages, room rates, materials, and an estimate calculator.
                </p>
              </div>

              <div className="flex items-center gap-3 md:border-l md:border-[#E9E0CF] md:py-2 md:pl-6">
                <span
                  className="text-4xl font-medium text-[#F5A623]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  01
                </span>
                <span className="max-w-28 text-[10px] uppercase leading-relaxed tracking-[0.16em] text-[#77716A]">
                  Find the right package for your space
                </span>
              </div>
            </motion.div>

            {/* Package Catalogue */}
            {pricing && pricing.pricing.packages && pricing.pricing.packages.length > 0 ? (
              <div className="border-t border-[#DCD3C3]">

                {pricing.pricing.packages.map((pkg, i) => (
                  <motion.div
                    key={pkg.id}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className={`group relative grid gap-8 border-b border-[#DCD3C3] p-6 transition-colors duration-300 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:p-9 ${
                      pkg.popular
                        ? "bg-[#F5A623] hover:bg-[#F3AC36]"
                        : "bg-transparent hover:bg-white/70"
                    }`}
                  >

                    {/* Package Overview */}
                    <div className="flex flex-col justify-between gap-8">
                      <div>
                        <div className="mb-5 flex items-center gap-3">
                          <span className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                            pkg.popular ? "text-[#292929]/60" : "text-[#B17B1D]"
                          }`}>
                            PACKAGE {String(i + 1).padStart(2, "0")}
                          </span>

                          {pkg.popular && (
                            <span className="bg-[#292929] px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-white">
                              Popular Choice
                            </span>
                          )}
                        </div>

                        <h3
                          className="mb-3 text-2xl font-medium text-[#292929] md:text-3xl"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {pkg.name}
                        </h3>

                        <p className={`max-w-sm text-sm leading-6 ${
                          pkg.popular ? "text-[#292929]/70" : "text-[#77716A]"
                        }`}>
                          {pkg.tagline}
                        </p>
                      </div>

                      <div>
                        <div
                          className="text-3xl font-medium tracking-tight text-[#292929] md:text-4xl"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {pkg.price_display}
                        </div>

                        {pkg.pricing_type === "startingFrom" && (
                          <p className={`mt-2 text-[10px] uppercase tracking-[0.16em] ${
                            pkg.popular ? "text-[#292929]/60" : "text-[#B17B1D]"
                          }`}>
                            Starting from
                          </p>
                        )}

                        <p className={`mt-3 text-xs ${
                          pkg.popular ? "text-[#292929]/70" : "text-[#77716A]"
                        }`}>
                          Estimated duration: {pkg.estimated_duration}
                        </p>
                      </div>
                    </div>

                    {/* Package Details */}
                    <div className="grid gap-7 sm:grid-cols-2">

                      {/* Ideal For */}
                      <div>
                        <h4 className={`mb-4 text-[10px] font-bold uppercase tracking-[0.18em] ${
                          pkg.popular ? "text-[#292929]/65" : "text-[#B17B1D]"
                        }`}>
                          Ideal For
                        </h4>

                        <ul className="space-y-2.5">
                          {pkg.ideal_for.map((item, index) => (
                            <li
                              key={index}
                              className="flex items-start gap-2.5 text-xs leading-5 text-[#625D55]"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#292929]" strokeWidth={2} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* What's Included */}
                      <div>
                        <h4 className={`mb-4 text-[10px] font-bold uppercase tracking-[0.18em] ${
                          pkg.popular ? "text-[#292929]/65" : "text-[#B17B1D]"
                        }`}>
                          What's Included
                        </h4>

                        <ul className="space-y-2.5">
                          {pkg.includes.slice(0, 5).map((item, index) => (
                            <li
                              key={index}
                              className="flex items-start gap-2.5 text-xs leading-5 text-[#625D55]"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#292929]" strokeWidth={2} />
                              {item}
                            </li>
                          ))}

                          {pkg.includes.length > 5 && (
                            <li className="pl-6 text-[11px] text-[#77716A]">
                              + {pkg.includes.length - 5} more included
                            </li>
                          )}
                        </ul>
                      </div>

                      {/* Not Included */}
                      {pkg.not_included.length > 0 && (
                        <div className="sm:col-span-2">
                          <div className={`border-t pt-5 ${
                            pkg.popular ? "border-[#292929]/20" : "border-[#E9E0CF]"
                          }`}>
                            <h4 className={`mb-3 text-[10px] font-bold uppercase tracking-[0.18em] ${
                              pkg.popular ? "text-[#292929]/65" : "text-[#B17B1D]"
                            }`}>
                              Not Included
                            </h4>

                            <div className="flex flex-wrap gap-x-6 gap-y-2">
                              {pkg.not_included.slice(0, 3).map((item, index) => (
                                <span
                                  key={index}
                                  className="flex items-start gap-2 text-xs leading-5 text-[#625D55]"
                                >
                                  <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8D7561]" />
                                  {item}
                                </span>
                              ))}

                              {pkg.not_included.length > 3 && (
                                <span className="text-xs text-[#77716A]">
                                  + {pkg.not_included.length - 3} more
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                    </div>

                    {/* Package CTA */}
                    <div className="flex justify-end md:col-span-2">
                      <Link
                        href="/contact"
                        className={`group/btn inline-flex items-center gap-5 border px-5 py-3 text-[10px] font-bold uppercase tracking-[0.15em] transition-all duration-300 ${
                          pkg.popular
                            ? "border-[#292929] bg-[#292929] text-white hover:bg-transparent hover:text-[#292929]"
                            : "border-[#DCD3C3] text-[#292929] hover:border-[#F5A623] hover:bg-[#F5A623]"
                        }`}
                      >
                        Get Started
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                      </Link>
                    </div>

                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="py-16 text-center text-sm text-[#817B70]">
                Loading pricing information...
              </div>
            )}

            {/* Bottom Detail */}
            <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[#E9E0CF] pt-6 text-xs text-[#77716A] md:flex-row md:items-center">
              <p>Every space is different. Let's find the right approach for yours.</p>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.15em] text-[#B17B1D] transition-colors hover:text-[#252525]"
              >
                Discuss your project
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

          </div>
        </motion.section>

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden bg-[#F5A623] py-24 md:py-28"
        >
          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-[#252525]/15" />
          <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border border-[#252525]/15" />
          <div className="pointer-events-none absolute -bottom-40 left-[-5rem] h-80 w-80 rounded-full border border-[#252525]/15" />

          <div className="relative mx-auto max-w-7xl px-6 md:px-10">
            <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1fr_auto] md:gap-16">

              {/* CTA Text */}
              <div className="max-w-3xl">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="mb-6 flex items-center gap-3"
                >
                  <span className="h-px w-8 bg-[#252525]" />
                  <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#252525]">
                    Your space, reimagined
                  </span>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="mb-6 text-4xl font-normal leading-tight text-[#252525] md:text-5xl lg:text-6xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {page.cta_title}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="max-w-2xl text-sm leading-7 text-[#252525]/80 md:text-base"
                >
                  {page.cta_description}
                </motion.p>
              </div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="md:justify-self-end"
              >
                <Link
                  href={page.cta_button_link}
                  className="group inline-flex min-w-52 items-center justify-between gap-8 bg-[#252525] px-7 py-5 text-xs font-medium uppercase tracking-[0.15em] text-white transition-colors duration-300 hover:bg-[#414141]"
                >
                  {page.cta_button_text}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>

            </div>

            {/* Bottom Detail */}
            <div className="mt-16 flex items-center gap-4 border-t border-[#252525]/20 pt-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#252525]">
                Sajawat Interiors
              </span>
              <span className="h-px flex-1 bg-[#252525]/20" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#252525]/70">
                Designed around you
              </span>
            </div>
          </div>
        </motion.section>
        </main>
        <FooterSection />
        </div>
        )
        }

