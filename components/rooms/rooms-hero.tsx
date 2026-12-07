"use client"

import { useEffect, useState } from "react"

interface RoomsHeroProps {
  subtitle?: string
  title?: string
  titleHighlight?: string
  description?: string
  ctaText?: string
  secondaryCtaText?: string
  badgeText?: string
  badgeSubtext?: string
}

export function RoomsHero({
  subtitle = "Room Designs",
  title = "Discover Your",
  titleHighlight = "Perfect Space",
  description = "Explore stunning interior designs organized by room type. From living rooms to home offices, find inspiration for every space in your home.",
  ctaText = "Browse Designs",
  secondaryCtaText = "Get Consultation",
  badgeText = "50+",
  badgeSubtext = "Room Designs",
}: RoomsHeroProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative isolate overflow-hidden bg-neutral-950">
      <div className="absolute inset-0">
        <video autoPlay loop muted playsInline className="h-full w-full object-cover">
          <source src="/videos/rooms-hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />
      </div>

      <div
        className={`relative mx-auto flex min-h-[620px] max-w-7xl flex-col justify-end px-6 pb-10 pt-32 transition-all duration-1000 md:min-h-[700px] md:px-10 md:pb-16 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex border-b border-[#e99816] pb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#f2b34d]">
            {subtitle}
          </p>
          <h1 className="mb-5 text-4xl font-light leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            {title}
            <span className="mt-1 block text-[#f2b34d]">{titleHighlight}</span>
          </h1>
          <p className="max-w-xl text-base leading-7 text-white/80 md:text-lg md:leading-8">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              className="button-hover bg-[#e99816] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#c9790b] md:px-7"
            >
              {ctaText}
            </button>
            <button
              type="button"
              className="button-hover border border-white/60 bg-black/10 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10 md:px-7"
            >
              {secondaryCtaText}
            </button>
          </div>
        </div>

        <div className="mt-10 flex items-center gap-4 border-t border-white/30 pt-5 text-white md:mt-12 lg:absolute lg:bottom-16 lg:right-10 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <span className="text-4xl font-light tracking-tight text-[#f2b34d] md:text-5xl">
            {badgeText}
          </span>
          <span className="max-w-24 text-xs uppercase leading-5 tracking-[0.16em] text-white/75">
            {badgeSubtext}
          </span>
        </div>
      </div>
    </section>
  )
}
