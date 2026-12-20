"use client"

import { useCallback, useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from "react"
import Image from "next/image"
import Link from "next/link"
import { Check, ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react"

export interface CarouselCard {
  id: string
  title: string
  subtitle: string
  image: string
  ctaText: string
  href: string
  details?: string[]
}

interface CenteredCardCarouselProps {
  cards: CarouselCard[]
  autoSlideInterval?: number
}

const slideDuration = 750

export function CenteredCardCarousel({
  cards,
  autoSlideInterval = 4000,
}: CenteredCardCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const activeIndexRef = useRef(0)
  const cardsRef = useRef(cards)
  const isAnimatingRef = useRef(false)
  const animationTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isPaused = isHovered || isFocused
  const interval = Number.isFinite(autoSlideInterval) && autoSlideInterval > 0
    ? autoSlideInterval
    : 4000

  cardsRef.current = cards

  const goTo = useCallback((requestedIndex: number) => {
    const currentCards = cardsRef.current
    if (currentCards.length < 2 || isAnimatingRef.current) return

    const nextIndex = (requestedIndex + currentCards.length) % currentCards.length
    if (nextIndex === activeIndexRef.current) return

    isAnimatingRef.current = true
    activeIndexRef.current = nextIndex
    setActiveIndex(nextIndex)

    animationTimeoutRef.current = setTimeout(() => {
      isAnimatingRef.current = false
      animationTimeoutRef.current = null
    }, slideDuration)
  }, [])

  useEffect(() => {
    if (cards.length < 2 || isPaused) return

    const intervalId = setInterval(() => {
      goTo(activeIndexRef.current + 1)
    }, interval)

    return () => clearInterval(intervalId)
  }, [cards.length, goTo, interval, isPaused])

  useEffect(() => () => {
    if (animationTimeoutRef.current) clearTimeout(animationTimeoutRef.current)
  }, [])

  useEffect(() => {
    activeIndexRef.current = cards.length ? activeIndexRef.current % cards.length : 0
    setActiveIndex(activeIndexRef.current)
  }, [cards.length])

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>, index: number) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      goTo(index)
    }
  }

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsFocused(false)
    }
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Interior design services"
      className="relative h-[31rem] sm:h-[33rem] lg:h-[34rem]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={handleBlur}
    >
      <div className="absolute inset-x-0 top-0 h-[calc(100%-3rem)] overflow-hidden">
      {cards.map((card, index) => {
        const position = (index - activeIndex + cards.length) % cards.length
        const isActive = position === 0
        const isNext = position === 1
        const isPrevious = position === cards.length - 1
        const isVisible = isActive || isNext || isPrevious
        const placement = isActive
          ? "left-1/2 top-1/2 z-20 h-full w-[70%] -translate-x-1/2 -translate-y-1/2 scale-100 opacity-100 lg:w-[36%]"
          : isNext
            ? "left-[82%] top-1/2 z-10 h-[86%] w-[48%] -translate-x-1/2 -translate-y-1/2 scale-[0.88] opacity-75 lg:left-[86%] lg:w-[28%] lg:scale-[0.86]"
            : isPrevious
              ? "left-[18%] top-1/2 z-10 h-[86%] w-[48%] -translate-x-1/2 -translate-y-1/2 scale-[0.88] opacity-75 lg:left-[14%] lg:w-[28%] lg:scale-[0.86]"
              : "left-1/2 top-1/2 z-0 h-[86%] w-[48%] -translate-x-1/2 -translate-y-1/2 scale-75 opacity-0 pointer-events-none"

        return (
          <article
            key={card.id}
            role={isActive ? undefined : "button"}
            tabIndex={isVisible && !isActive ? 0 : -1}
            aria-label={isActive ? undefined : `Show ${card.title} as the featured service`}
            aria-hidden={!isVisible}
            onClick={() => {
              if (!isActive) goTo(index)
            }}
            onKeyDown={event => {
              if (!isActive) handleKeyDown(event, index)
            }}
            className={`group absolute grid grid-rows-[70%_30%] overflow-hidden rounded-none border border-black/10 bg-white shadow-xl transition-[left,width,height,opacity,transform] duration-[750ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${placement} ${isActive ? "" : isVisible ? "cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)" : ""}`}
          >
            <div className="relative min-h-0 overflow-hidden bg-neutral-100">
              <Image
                src={card.image}
                alt=""
                fill
                sizes={isActive ? "(max-width: 1023px) 70vw, 36vw" : "(max-width: 1023px) 48vw, 28vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className={`flex min-h-0 flex-col justify-center bg-white ${isActive ? "px-4 py-3 sm:px-6 sm:py-4 lg:px-8" : "px-3 py-2 sm:px-4"}`}>
              <div className="min-w-0">
                <h3 className={`truncate font-medium leading-tight text-neutral-950 ${isActive ? "text-xl sm:text-2xl lg:text-3xl" : "text-base sm:text-lg"}`}>
                  {card.title}
                </h3>
                <p className={`mt-1 leading-5 text-neutral-600 ${isActive ? "line-clamp-2 text-xs sm:text-sm" : "line-clamp-2 text-[11px] sm:text-xs"}`}>
                  {card.subtitle}
                </p>
              </div>
              {isActive && (
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <Link
                    href={card.href}
                    className="inline-flex min-h-9 items-center text-xs font-medium text-(--accent) hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) sm:text-sm"
                  >
                    {card.ctaText}
                  </Link>
                  {card.details && card.details.length > 0 && (
                    <details className="group/details relative text-xs sm:text-sm">
                      <summary className="flex min-h-9 cursor-pointer list-none items-center gap-1 font-medium text-neutral-700 [&::-webkit-details-marker]:hidden">
                        Design options
                        <Plus size={15} aria-hidden className="group-open/details:hidden" />
                        <Minus size={15} aria-hidden className="hidden group-open/details:block" />
                      </summary>
                      <ul className="absolute bottom-full left-0 z-30 mb-2 w-64 space-y-2 rounded-none border border-black/10 bg-white p-4 text-neutral-800 shadow-lg">
                        {card.details.map(detail => (
                          <li key={detail} className="flex gap-2">
                            <Check size={16} aria-hidden className="shrink-0 text-(--accent)" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              )}
            </div>
          </article>
        )
      })}

      {cards.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous service"
            onClick={() => goTo(activeIndexRef.current - 1)}
            className="absolute left-2 top-1/2 z-30 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-black/35 text-white shadow-lg backdrop-blur transition-colors hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) sm:left-4"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            aria-label="Next service"
            onClick={() => goTo(activeIndexRef.current + 1)}
            className="absolute right-2 top-1/2 z-30 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-black/35 text-white shadow-lg backdrop-blur transition-colors hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) sm:right-4"
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}
      </div>

      {cards.length > 1 && (
        <div role="group" aria-label="Choose a service" className="absolute inset-x-0 bottom-0 flex h-12 items-center justify-center">
          {cards.map((card, index) => (
            <button
              key={card.id}
              type="button"
              aria-label={`Show ${card.title}`}
              aria-current={index === activeIndex}
              onClick={() => goTo(index)}
              className="grid size-11 place-items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--accent)"
            >
              <span className={`block h-2 rounded-full transition-all ${index === activeIndex ? "w-6 bg-(--accent)" : "w-2 bg-neutral-400"}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
