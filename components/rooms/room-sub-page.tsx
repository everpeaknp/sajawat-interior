"use client"

import Link from "next/link"
import { FooterSection } from "@/components/sections/footer-section"
import { rooms } from "@/lib/rooms-data-custom"

interface RoomSubPageProps {
  roomType: string
  roomName: string
  description: string
  basePath: string
}

export function RoomSubPage({ roomType, roomName, description, basePath }: RoomSubPageProps) {
  const room = rooms.find((item) => item.id === roomType)
  const styleCards = [
    { title: "Nepali Traditional", slug: "nepali-traditional", detail: "Warm materials and handcrafted cultural details." },
    { title: "Himalayan Minimalist", slug: "himalayan-minimalist", detail: "Calm, uncluttered lines with natural textures." },
    { title: "Newari Heritage", slug: "newari-heritage", detail: "Rich heritage motifs and traditional craftsmanship." },
    { title: "Kathmandu Contemporary", slug: "kathmandu-contemporary", detail: "Modern comfort shaped by local character." },
  ]
  const locationCards = [
    { title: "Kathmandu City", slug: "kathmandu-city", detail: "Smart, space-efficient urban interiors." },
    { title: "Lalitpur Residence", slug: "lalitpur-residence", detail: "Family-friendly comfort with local heritage." },
    { title: "Pokhara Lakeside", slug: "pokhara-lakeside", detail: "Airy spaces inspired by calm lakeside living." },
    { title: "Chitwan Jungle", slug: "chitwan-jungle", detail: "Earthy textures and a grounded natural feel." },
  ]
  const styleImages = [
    "/images/luxury-living-room.png",
    "/images/luxury-living-room-white-wall.png",
    "/images/hero-side-1.png",
    "/images/hero-side-2.png",
  ]
  const locationImages = [
    "/images/hero-side-3.png",
    "/images/hero-side-4.png",
    "/images/interior-view.png",
    "/images/hero-living-room.jpg",
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">
        <section className="bg-gradient-to-br from-gray-50 via-white to-gray-100 py-32">
          <div className="mx-auto max-w-7xl px-6 text-center md:px-10">
            <h1 className="mb-6 text-5xl font-light text-foreground md:text-6xl">{roomName} Designs</h1>
            <p className="mx-auto max-w-2xl text-lg font-light text-muted-foreground">{description}</p>
          </div>
        </section>

        {room && (
          <section className="bg-white py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <div className="mb-10 text-center md:mb-14">
                <h2 className="mb-4 text-3xl font-light text-foreground md:text-4xl">
                  {roomName} Gallery
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {room.galleryImages.map((image, index) => (
                  <img
                    key={image}
                    src={image}
                    alt={`${roomName} design ${index + 1}`}
                    loading="lazy"
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="by-style" className="bg-gray-50 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="mb-10 text-center md:mb-16">
              <h2 className="mb-4 text-3xl font-light text-foreground md:text-4xl">By Style</h2>
              <p className="mx-auto max-w-2xl text-base font-light text-muted-foreground">
                Explore different design styles to find the perfect aesthetic for your space.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {styleCards.map((card, index) => (
                <Link
                  key={card.slug}
                  href={`${basePath}/style/${card.slug}`}
                  className={`group relative overflow-hidden ${index === 0 ? "sm:col-span-2 aspect-[16/10]" : "aspect-[4/5]"}`}
                >
                  <img src={styleImages[index]} alt={card.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-5 text-white">
                    <h3 className="text-xl font-light">{card.title}</h3>
                    <p className="mt-2 max-w-xs text-sm text-white/80">{card.detail}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="by-location" className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="mb-10 text-center md:mb-16">
              <h2 className="mb-4 text-3xl font-light text-foreground md:text-4xl">By Location</h2>
              <p className="mx-auto max-w-2xl text-base font-light text-muted-foreground">
                Discover designs inspired by different regions and cultural influences.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {locationCards.map((card, index) => (
                <Link
                  key={card.slug}
                  href={`${basePath}/location/${card.slug}`}
                  className={`group relative overflow-hidden ${index === 1 ? "sm:col-span-2 aspect-[16/10]" : "aspect-[4/5]"}`}
                >
                  <img src={locationImages[index]} alt={card.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-5 text-white">
                    <h3 className="text-xl font-light">{card.title}</h3>
                    <p className="mt-2 max-w-xs text-sm text-white/80">{card.detail}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
    </div>
  )
}
