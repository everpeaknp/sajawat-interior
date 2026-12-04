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
        <div className="mx-auto grid h-[calc(100svh-74px)] max-w-[1500px] grid-rows-[auto_minmax(0,1fr)] overflow-hidden md:h-auto md:min-h-[560px] md:grid-cols-2 md:grid-rows-1">

          {/* Hero Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col justify-center px-6 py-6 sm:px-8 sm:py-8 md:px-14 md:py-20 lg:px-20"
          >
            <div className="mb-4 flex items-center gap-3 md:mb-6">
              <span className="h-[3px] w-9 shrink-0 bg-[#F5A623]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9A6717] sm:text-xs sm:tracking-[0.22em]">
                Thoughtful spaces. Beautiful living.
              </p>
            </div>

            <h1
              className="mb-4 text-4xl font-semibold leading-tight tracking-tight text-[#292929] sm:text-5xl md:mb-6 md:text-6xl lg:text-7xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {page.hero_title}
            </h1>

            <p className="mb-6 max-w-md text-sm leading-7 text-[#69645C] sm:text-base md:mb-9 md:text-lg md:leading-8">
              {page.hero_description}
            </p>

            <Link
              href="/contact"
              className="group inline-flex w-fit items-center gap-5 bg-[#F5A623] px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#292929] transition-all duration-300 hover:bg-[#E99A13] hover:shadow-lg sm:px-8"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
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


        {/* Service Navigation Cards */}
        <section className="bg-[#FFF4DF] py-14">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:px-10">
            {(page.service_cards || DEFAULTS.service_cards).map((card, i) => {
              const Icon = fieldVisitIcons[i % fieldVisitIcons.length]

              return (
                <motion.div
                  key={`${card.href}-${i}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="h-full lg:border-r lg:border-[#E5DED1] lg:last:border-r-0"
                >
                  <Link
                    href={card.href}
                    className="group flex h-full items-start gap-4 p-6 transition-colors duration-300 hover:bg-[#FFFAF1]"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FFE7B5] text-[#B8790C] transition-colors duration-300 group-hover:bg-[#F5A623] group-hover:text-[#292929]">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </div>

                    <div className="min-w-0">
                      <div className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-[#D18A13]">
                        {card.number}
                      </div>

                      <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#292929] transition-colors group-hover:text-[#C4820D]">
                        {card.title}
                      </h3>

                      <p className="text-xs leading-relaxed text-[#777168]">
                        {card.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </section>

          {/* Timing */}
          <motion.section
            id="timing"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="overflow-hidden bg-[#FFF9EB] py-24 md:py-28"
          >
            <div className="mx-auto max-w-7xl px-6 md:px-10">

              {/* Heading */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-20 max-w-2xl"
              >
                <span className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#D88B12]">
                  <span className="h-px w-8 bg-[#F5A623]" />
                  Your Project Journey
                </span>

                <h2
                  className="mb-5 text-4xl font-semibold leading-tight text-[#252525] md:text-5xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {page.timing_title}
                </h2>

                <p className="max-w-xl text-base leading-7 text-[#66615A]">
                  {page.timing_description}
                </p>
              </motion.div>

              {/* Horizontal Timeline */}
              <div className="relative overflow-x-auto pb-6">
                <div className="relative min-w-[1100px]">

                  {/* Connecting Line */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    style={{ transformOrigin: "left" }}
                    className="absolute left-0 right-0 top-6 h-[2px] bg-[#F5A623]"
                  />

                  {/* Timeline Items */}
                  <div className="grid grid-cols-5 gap-4">
                    {page.timing_steps.map((step: any, index: number) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.6,
                          delay: index * 0.2,
                        }}
                        className="relative pt-0"
                      >

                        {/* Number Circle */}
                        <div className="relative z-10 mb-8 flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#FFF9EB] bg-[#F5A623] text-sm font-bold text-[#252525] shadow-sm">
                          {String(index + 1).padStart(2, "0")}
                        </div>

                        {/* Step Card */}
                        <div className="group min-h-[220px] border border-[#E9E0CF] bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#F5A623] hover:shadow-lg">

                          <span className="mb-4 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D88B12]">
                            Phase {String(index + 1).padStart(2, "0")}
                          </span>

                          <h3
                            className="mb-3 text-xl font-semibold text-[#252525]"
                            style={{ fontFamily: "var(--font-display)" }}
                          >
                            {typeof step === "string" ? step : step.title}
                          </h3>

                          <p className="text-sm leading-6 text-[#77716A]">
                            {typeof step === "string" ? "" : step.description}
                          </p>

                          <div className="mt-6 h-1 w-8 bg-[#F5A623] transition-all duration-300 group-hover:w-16" />
                        </div>

                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Detail */}
              <div className="mt-10 flex items-center justify-between border-t border-[#E9E0CF] pt-6">
                <p className="text-xs uppercase tracking-[0.15em] text-[#77716A]">
                  From first consultation to final details
                </p>
                <span className="text-xs font-semibold text-[#D88B12]">
                  {page.timing_steps.length} Steps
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
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden bg-[#FFF9EB] py-24 md:py-28"
        >
          <div className="mx-auto max-w-7xl px-6 md:px-10">

            {/* Section Heading */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end"
            >
              <div className="max-w-2xl">
                <span className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#D88B12]">
                  <span className="h-px w-8 bg-[#F5A623]" />
                  The Experience
                </span>

                <h2
                  className="text-4xl font-semibold leading-tight text-[#252525] md:text-5xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {page.field_visit_title}
                </h2>
              </div>

              <p className="max-w-sm text-sm leading-7 text-[#6F6A60] md:text-base">
                {page.field_visit_description}
              </p>
            </motion.div>

            {/* Field Visit Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {page.field_visit_steps.map((step: any, index: number) => {
                const Icon = fieldVisitIcons[index % fieldVisitIcons.length]

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    whileHover={{ y: -6 }}
                    className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden border border-[#E9E0CF] bg-white p-7 transition-all duration-300 hover:border-[#F5A623] hover:shadow-lg md:p-8"
                  >

                    {/* Card Top */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D88B12]">
                        STEP {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF1D1] text-[#C17C0A] transition-colors duration-300 group-hover:bg-[#F5A623] group-hover:text-[#252525]">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="relative z-10 mt-12">
                      <div className="mb-5 h-1 w-10 bg-[#F5A623] transition-all duration-300 group-hover:w-16" />

                      <h3
                        className="mb-3 text-xl font-semibold text-[#252525] md:text-2xl"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {typeof step === "string" ? step : step.title}
                      </h3>

                      <p className="max-w-sm text-sm leading-7 text-[#77716A]">
                        {typeof step === "string" ? "" : step.description}
                      </p>
                    </div>

                    {/* Decorative Number */}
                    <span className="pointer-events-none absolute -bottom-8 -right-2 text-[130px] font-bold leading-none text-[#F5A623]/[0.08]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                  </motion.div>
                )
              })}
            </div>

            {/* Bottom Detail */}
            <div className="mt-12 flex items-center gap-4 border-t border-[#E9E0CF] pt-6">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D88B12]">
                Sajawat Interiors
              </span>

              <span className="h-px flex-1 bg-[#E9E0CF]" />

              <span className="text-[10px] uppercase tracking-[0.15em] text-[#77716A]">
                Every detail matters
              </span>
            </div>

          </div>
        </motion.section>
        {/* Payment */}
        <motion.section
          id="payment"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#FFF9EB] py-24 md:py-28"
        >
          <div className="mx-auto max-w-7xl px-6 md:px-10">

            {/* Section Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-16 max-w-2xl"
            >
              <span className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#D88B12]">
                <span className="h-px w-8 bg-[#F5A623]" />
                Simple & Secure
              </span>

              <h2
                className="mb-5 text-4xl font-semibold leading-tight text-[#252525] md:text-5xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {page.payment_title}
              </h2>

              <p className="max-w-xl text-sm leading-7 text-[#6F6A60] md:text-base">
                {page.payment_description}
              </p>

              <div className="mt-7 h-1 w-16 bg-[#F5A623]" />
            </motion.div>

            {/* Vertical Payment Timeline */}
            <div className="relative mx-auto max-w-4xl">

              {/* Animated Connecting Line */}
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                style={{ transformOrigin: "top" }}
                className="absolute left-5 top-5 h-[calc(100%-40px)] w-[2px] bg-[#F5A623]"
              />

              <div className="space-y-8">
                {page.payment_steps.map((step: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.1,
                      ease: "easeOut",
                    }}
                    className="relative grid grid-cols-[40px_1fr] gap-5 md:gap-8"
                  >

                    {/* Number Circle */}
                    <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#FFF9EB] bg-[#F5A623] text-sm font-bold text-[#252525] shadow-sm">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    {/* Payment Step Card */}
                    <div className="group border border-[#E9E0CF] bg-white p-6 transition-all duration-300 hover:border-[#F5A623] hover:shadow-md md:p-8">

                      <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D88B12]">
                        PAYMENT STEP {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3
                        className="mb-3 text-xl font-semibold text-[#252525] md:text-2xl"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {typeof step === "string" ? step : step.title}
                      </h3>

                      <p className="text-sm leading-7 text-[#77716A]">
                        {typeof step === "string" ? "" : step.description}
                      </p>

                      <div className="mt-6 h-1 w-10 bg-[#F5A623] transition-all duration-300 group-hover:w-16" />
                    </div>

                  </motion.div>
                ))}
              </div>
            </div>

            {/* Bottom Detail */}
            <div className="mt-14 flex items-center gap-4 border-t border-[#E9E0CF] pt-6">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D88B12]">
                Sajawat Interiors
              </span>

              <span className="h-px flex-1 bg-[#E9E0CF]" />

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
  transition={{ duration: 0.6 }}
  className="bg-[#FFF9EB] py-24 md:py-28"
>
  <div className="mx-auto max-w-7xl px-6 md:px-10">

    {/* Section Heading */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end"
    >
      <div className="max-w-2xl">
        <span className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#D88B12]">
          <span className="h-px w-8 bg-[#F5A623]" />
          Thoughtful Investments
        </span>

        <h2
          className="mb-5 text-4xl font-semibold leading-tight text-[#252525] md:text-5xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Pricing & Packages
        </h2>

        <p className="max-w-xl text-sm leading-7 text-[#6F6A60] md:text-base">
          Transparent NPR pricing — packages, room rates, materials, and an estimate calculator.
        </p>
      </div>

      <div className="flex items-center gap-3 border-l border-[#E9E0CF] py-1 pl-5">
        <span
          className="text-3xl font-semibold text-[#D88B12]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          01
        </span>
        <span className="max-w-28 text-[10px] uppercase leading-relaxed tracking-[0.2em] text-[#77716A]">
          Find the right package for your space
        </span>
      </div>
    </motion.div>

    {/* Pricing Cards */}
    {pricing && pricing.pricing.packages && pricing.pricing.packages.length > 0 ? (
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">

        {pricing.pricing.packages.map((pkg, i) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className="h-full"
          >
            <div
              className={`relative flex h-full flex-col overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                pkg.popular
                  ? "border-[#F5A623] bg-[#FFF1D1] shadow-md"
                  : "border-[#E9E0CF] bg-white hover:border-[#F5A623]"
              }`}
            >

              {/* Top Accent */}
              <div
                className={`h-1.5 w-full ${
                  pkg.popular ? "bg-[#F5A623]" : "bg-[#E9E0CF]"
                }`}
              />

              <div className="flex flex-1 flex-col p-7 md:p-8">

                {/* Package Header */}
                <div className="mb-8">

                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D88B12]">
                      Package {String(i + 1).padStart(2, "0")}
                    </span>

                    {pkg.popular && (
                      <span className="bg-[#F5A623] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#252525]">
                        Popular Choice
                      </span>
                    )}
                  </div>

                  <h3
                    className="mb-3 text-2xl font-semibold text-[#252525]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {pkg.name}
                  </h3>

                  <p className="min-h-10 text-sm leading-6 text-[#77716A]">
                    {pkg.tagline}
                  </p>

                  {/* Price */}
                  <div className="mt-6 border-b border-[#E9E0CF] pb-6">
                    <div
                      className="text-4xl font-semibold tracking-tight text-[#252525] md:text-5xl"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {pkg.price_display}
                    </div>

                    <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-[#D88B12]">
                      {pkg.pricing_type === "startingFrom" ? "Starting from" : ""}
                    </p>
                  </div>
                </div>

                {/* Ideal For */}
                <div className="mb-7">
                  <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D88B12]">
                    Ideal For
                  </h4>

                  <ul className="space-y-3">
                    {pkg.ideal_for.map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="flex items-start gap-3 text-sm leading-6 text-[#625D55]"
                      >
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#D88B12]" strokeWidth={2} />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* What's Included */}
                <div className="mb-7">
                  <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D88B12]">
                    What's Included
                  </h4>

                  <ul className="space-y-3">
                    {pkg.includes.slice(0, 5).map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="flex items-start gap-3 text-sm leading-6 text-[#625D55]"
                      >
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#D88B12]" strokeWidth={2} />
                        {item}
                      </motion.li>
                    ))}

                    {pkg.includes.length > 5 && (
                      <li className="pl-7 text-xs text-[#9A7950]">
                        + {pkg.includes.length - 5} more included
                      </li>
                    )}
                  </ul>
                </div>

                {/* Not Included */}
                <div className="mb-8">
                  <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D88B12]">
                    Not Included
                  </h4>

                  <ul className="space-y-3">
                    {pkg.not_included.slice(0, 3).map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm leading-6 text-[#77716A]"
                      >
                        <X className="mt-1 h-4 w-4 shrink-0 text-[#A58A72]" strokeWidth={1.8} />
                        {item}
                      </li>
                    ))}

                    {pkg.not_included.length > 3 && (
                      <li className="pl-7 text-xs text-[#928B7F]">
                        + {pkg.not_included.length - 3} more
                      </li>
                    )}
                  </ul>
                </div>

                {/* Bottom CTA */}
                <div className="mt-auto pt-5">

                  <div className="mb-5 border-t border-[#E9E0CF] pt-5 text-xs text-[#77716A]">
                    Estimated duration: {pkg.estimated_duration}
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      href="/contact"
                      className="group/btn flex w-full items-center justify-between bg-[#F5A623] px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#252525] transition-colors duration-300 hover:bg-[#E89A13]"
                    >
                      Get Started
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </Link>
                  </motion.div>

                </div>
              </div>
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
    <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#E9E0CF] pt-6 text-xs text-[#77716A] md:flex-row md:items-center">
      <p>Every space is different. Let's find the right approach for yours.</p>

      <Link
        href="/contact"
        className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.15em] text-[#D88B12] transition-colors hover:text-[#252525]"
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

