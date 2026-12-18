"use client"

import { InteriorImage } from "@/components/interior-image"
import Link from "next/link"
import { FooterSection } from "@/components/sections/footer-section"
import { rooms } from "@/lib/rooms-data-custom"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { PhotoButton, PhotoViewer } from "@/components/photo-viewer"
import { useState } from "react"

type GalleryImage = {
  image: string
  alt: string
  category?: string
  location?: string
  aspect?: string
}

// Supported gallery grid layouts.
type GalleryLayout = "4-col" | "3-col" | "2-col" | "masonry"

// Grid classes per layout — same as gallery.tsx
const layoutGrid: Record<GalleryLayout, string> = {
  "4-col":   "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4",
  "3-col":   "grid-cols-2 sm:grid-cols-3 gap-4",
  "2-col":   "grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6",
  "masonry": "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4",
}

// Aspect ratio per layout (default card shape when no per-image aspect set)
const layoutAspect: Record<GalleryLayout, string> = {
  "4-col":   "aspect-[3/4]",
  "3-col":   "aspect-[4/3]",
  "2-col":   "aspect-[4/3]",
  "masonry": "aspect-[3/4]",
}

// Per-image aspect override map
const aspectMap: Record<string, string> = {
  portrait:  "aspect-[3/4]",
  square:    "aspect-square",
  landscape: "aspect-[4/3]",
  wide:      "aspect-video",
  tall:      "aspect-[2/3]",
}

type RoomGalleryProps = {
  title: string
  description: string
  gallery: readonly GalleryImage[]
  backHref: string
  backLabel: string
  collectionLabel: string
  galleryTitle: string
  showFilters?: boolean
  relatedStyles?: readonly {
    slug: string
    title: string
    image: string
  }[]
  /** Layout is now always masonry as per simplified admin */
  layout?: GalleryLayout
}

export function RoomGallery({
  title,
  description,
  gallery,
  backHref,
  backLabel,
  collectionLabel,
  galleryTitle,
  showFilters = false,
  relatedStyles,
  layout = "masonry",
}: RoomGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [activeFilter, setActiveFilter] = useState("all")
  const baseRoomHref = backHref.split("#")[0]
  const isStyleDetail = relatedStyles !== undefined
  const styleRecommendations = relatedStyles ?? []
  const relatedStyleLinks = relatedStyles ?? [
    { title: "Nepali Traditional", slug: "nepali-traditional" },
    { title: "Himalayan Minimalist", slug: "himalayan-minimalist" },
    { title: "Newari Heritage", slug: "newari-heritage" },
  ]
  const roomType = baseRoomHref.replace("/rooms/", "")
  const roomGalleryImages = rooms.find((room) => room.id === roomType)?.galleryImages ?? []
  const fallbackImages = [...roomGalleryImages, "/design-ideas/nepali-minimalist.jpg", "/design-ideas/mongolian-modern.jpg",
    "/design-ideas/newari-fusion.jpg", "/design-ideas/nepali-biophilic.jpg"]
  const fallbackFor = (index: number) => fallbackImages[index % fallbackImages.length]
  const estimatedPriceRanges: Record<string, readonly [number, number]> = {
    "living-room": [350000, 1200000],
    bedroom: [250000, 800000],
    kitchen: [450000, 1500000],
    bathroom: [180000, 650000],
    "home-office": [180000, 600000],
    cafe: [800000, 3000000],
    "dining-room": [250000, 750000],
    "family-room": [300000, 950000],
    "laundry-room": [150000, 450000],
    "master-suite": [450000, 1500000],
    "office-space": [1500000, 5000000],
    restaurant: [1500000, 6000000],
    "kids-room": [200000, 600000],
    lounge: [300000, 900000],
    "entertainment-room": [400000, 1200000],
    "guest-bedroom": [200000, 650000],
    "single-bedroom": [150000, 450000],
    "open-kitchen": [500000, 1600000],
    "kitchen-dining-area": [550000, 1800000],
    "master-bathroom": [300000, 900000],
    "guest-bathroom": [150000, 450000],
    "powder-room": [100000, 300000],
    "study-room": [150000, 450000],
    "creative-workspace": [300000, 1000000],
    "hotel-lobby": [3000000, 12000000],
    "office-reception": [1000000, 4000000],
  }
  const stylePriceMultipliers: Record<string, number> = {
    "Nepali Traditional": 1.15,
    "Himalayan Minimalist": 0.9,
    "Himalayan Spa": 1.1,
    "Newari Heritage": 1.25,
    "Kathmandu Contemporary": 1.05,
  }
  const getEstimatedPrice = (room: string, style: string) => {
    const range = estimatedPriceRanges[room]
    if (!range) throw new Error(`Missing estimated price range for room: ${room}`)

    const multiplier = stylePriceMultipliers[style] ?? 1
    const formatNpr = (amount: number) =>
      new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(
        Math.round((amount * multiplier) / 10000) * 10000,
      )

    return `Rs. ${formatNpr(range[0])} – Rs. ${formatNpr(range[1])}`
  }
  const distinctGallery: GalleryImage[] = []
  if (isStyleDetail) {
    const candidates: GalleryImage[] = [
      ...gallery,
      ...styleRecommendations.map((style) => ({
        image: style.image,
        alt: `${style.title} interior`,
      })),
      ...roomGalleryImages.map((image, index) => ({
        image,
        alt: `${title} inspiration ${index + 1}`,
      })),
    ]
    const galleryImageSources = new Set<string>()
    for (const item of candidates) {
      const source = item.image.split(/[?#]/, 1)[0]
      if (galleryImageSources.has(source)) continue
      galleryImageSources.add(source)
      distinctGallery.push(item)
      if (distinctGallery.length === 4) break
    }
    if (distinctGallery.length !== 4) {
      throw new Error(`Style gallery "${title}" must include four unique images; found ${distinctGallery.length}.`)
    }
  }
  const visibleGallery = isStyleDetail ? distinctGallery : gallery
  const estimatedPrice = isStyleDetail ? getEstimatedPrice(roomType, title) : null

  const categories = ["all", ...new Set(visibleGallery.map(i => i.category).filter(Boolean))]

  const filteredGallery = activeFilter === "all"
    ? visibleGallery
    : visibleGallery.filter(i => i.category === activeFilter || i.location === activeFilter)

  const photos = filteredGallery.map((item, i) => ({ ...item, fallback: fallbackFor(i) }))
  const gridClass = photos.length === 1 ? "grid-cols-1" : layoutGrid[photos.length === 4 ? "2-col" : layout]
  const defaultAspect = photos.length === 1 ? "aspect-[4/3] md:aspect-[2/1]" : photos.length === 4 ? "aspect-[4/3]" : layoutAspect[layout]

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">

        {/* ── Hero ── */}
        <section data-hero="photo" className="relative isolate flex min-h-[520px] items-end overflow-hidden bg-stone-900 md:min-h-[620px]">
          <div data-depth="hero" className="absolute inset-0 -z-20 h-full w-full">
            <InteriorImage fallback={fallbackFor(0)}
              src={visibleGallery[0]?.image || "/images/luxury-living-room.png"}
              alt={visibleGallery[0]?.alt || title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/25 to-black/10" />

          <div className="mx-auto w-full max-w-7xl px-6 pb-14 pt-36 md:px-10 md:pb-20" data-arrive="list">
            <Link
              href={backHref}
              className="mb-10 inline-flex items-center gap-2 text-sm text-white/80 transition hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              {backLabel}
            </Link>
            <p className="mb-4 text-xs font-medium uppercase tracking-[.14em] text-white/75">
              {collectionLabel}
            </p>
            <h1 className="mb-5 max-w-3xl text-4xl font-normal tracking-tight text-white md:text-6xl">
              {title}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-white/85 font-normal md:text-lg">
              {description}
            </p>
          </div>
        </section>

        {/* ── Gallery ── */}
        <section className="bg-(--paper) px-6 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-7xl">

            <div className="mb-9 flex flex-wrap items-end justify-between gap-3">
              <h2 className="section-title">{galleryTitle}</h2>
              <p aria-live="polite" className="text-sm text-muted-foreground">{photos.length} {photos.length === 1 ? "photo" : "photos"}</p>
            </div>

            {/* Filters */}
            {showFilters && categories.length > 2 && (
              <div className="mb-8 flex flex-wrap gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    aria-pressed={activeFilter === cat}
                    onClick={() => setActiveFilter(cat!)}
                    className={`px-4 py-2 text-sm font-medium transition-all ${
                      activeFilter === cat
                        ? "bg-foreground text-white"
                        : "bg-white text-stone-700 hover:bg-stone-100"
                    }`}
                  >
                    {cat === "all" ? "All" : cat}
                  </button>
                ))}
              </div>
            )}

            {/* ── Grid — layout driven by admin ── */}
            <div className={`grid items-start ${gridClass}`}>
              {filteredGallery.map((item, index) => {
                // Per-image aspect override or layout default
                const aspect = item.aspect && aspectMap[item.aspect]
                  ? aspectMap[item.aspect]
                  : defaultAspect

                // Masonry: first card spans 2 cols
                const spanClass = layout === "masonry" && photos.length > 4 && index === 0
                  ? "sm:col-span-2"
                  : ""

                return (
                  <PhotoButton key={item.image + index} photo={photos[index]} className={aspect + " " + spanClass}
                    onOpen={() => setSelectedImage(index)} />
                )
              })}
            </div>

            {isStyleDetail && (
              <>
                <section className="mt-14 border-t border-stone-200 pt-8" aria-labelledby="estimated-price-heading">
                  <h2 id="estimated-price-heading" className="mb-3 text-xs font-medium uppercase tracking-[.14em] text-stone-500">
                    Estimated Price
                  </h2>
                  <p className="text-2xl font-normal text-stone-900">
                    {estimatedPrice}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600">
                    Estimated project cost. Final pricing depends on room dimensions, materials, furniture, and customization.
                  </p>
                </section>

                <section className="mt-14 border-t border-stone-200 pt-8" aria-labelledby="you-may-also-like-heading">
                  <p className="mb-4 text-xs font-medium uppercase tracking-[.14em] text-stone-500">
                    You May Also Like
                  </p>
                  <h2 id="you-may-also-like-heading" className="sr-only">
                    Related styles
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {styleRecommendations.slice(0, 3).map((style, index) => (
                      <Link
                        key={style.slug}
                        href={`${baseRoomHref}/style/${style.slug}`}
                        className="group relative aspect-[4/3] overflow-hidden"
                      >
                        <InteriorImage fallback={fallbackFor(index + 1)}
                          src={style.image}
                          alt={style.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                        <span className="absolute bottom-0 left-0 p-4 text-sm text-white">
                          {style.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              </>
            )}

            {/* CTA */}
            <div className="mt-14 flex flex-col items-start justify-between gap-6
              border-t border-stone-200 pt-8 sm:flex-row sm:items-center">
              <p className="max-w-xl text-sm leading-6 text-stone-600 font-normal">
                Bring a photo of your room and its measurements to your consultation.
              </p>
              <Link
                href={baseRoomHref.startsWith("/rooms/") ? "/contact?room=" + roomType : "/contact"}
                className="inline-flex items-center gap-3 bg-stone-900 px-6 py-3 text-sm text-white
                  transition hover:bg-stone-700"
              >
                Book Consultation <ArrowRight size={17} aria-hidden />
              </Link>
            </div>

            {!isStyleDetail && (
              <div className="mt-8 border-t border-stone-200 pt-8">
                <p className="mb-4 text-xs font-medium uppercase tracking-[.14em] text-stone-500">
                  Related interior styles
                </p>
                <div className="flex flex-wrap gap-3">
                  {relatedStyleLinks.map((style) => (
                    <Link
                      key={style.slug}
                      href={`${baseRoomHref}/style/${style.slug}`}
                      className="border border-stone-300 px-4 py-2 text-sm text-stone-700 transition hover:border-stone-900 hover:text-stone-900"
                    >
                      {style.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ── Lightbox ── */}
        {selectedImage !== null && <PhotoViewer photos={photos} initial={selectedImage} onClose={() => setSelectedImage(null)} />}
      </main>
      <FooterSection />
    </div>
  )
}
