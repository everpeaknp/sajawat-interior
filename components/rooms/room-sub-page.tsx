"use client"

import { PhotoButton, PhotoViewer } from "@/components/photo-viewer"
import { useState } from "react"
import { InteriorImage } from "@/components/interior-image"
import Link from "next/link"
import { FooterSection } from "@/components/sections/footer-section"
import { rooms } from "@/lib/rooms-data-custom"
import { getRoomStyles, locationsByRoom } from "@/components/rooms/room-style-data"

interface RoomSubPageProps {
  roomType: string
  roomName: string
  description?: string
  basePath: string
}

export function RoomSubPage({ roomType, roomName, description, basePath }: RoomSubPageProps) {
  const room = rooms.find((item) => item.id === roomType)
  const [selected, setSelected] = useState<number | null>(null)
  const photos = room?.galleryImages.map((image, i) => ({ image, alt: roomName + " design " + (i + 1) })) ?? []
  const styleCards = getRoomStyles(roomType)
  const locationCards = locationsByRoom[roomType] ?? [
    { title: "Kathmandu City", slug: "kathmandu-city", detail: "Compact floor plans and built-in storage." },
    { title: "Lalitpur Residence", slug: "lalitpur-residence", detail: "Carved timber and patterned textiles." },
    { title: "Pokhara Lakeside", slug: "pokhara-lakeside", detail: "Low seating with a view outdoors." },
    { title: "Chitwan Jungle", slug: "chitwan-jungle", detail: "Woven shades and shaded terraces." },
  ]
  const locationImages = [
    "/design-ideas/nepali-minimalist.jpg", "/design-ideas/newari-fusion.jpg",
    "/design-ideas/mongolian-modern.jpg", "/design-ideas/nepali-biophilic.jpg",
  ]
  const hasLocationGallery = Boolean(locationsByRoom[roomType])

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">
        <section className="bg-(--paper) pt-36 pb-16 md:pt-44 md:pb-20">
          <div className="mx-auto max-w-7xl px-6 text-center md:px-10">
            <h1 className="mb-6 page-title">{roomName} Designs</h1>
            <p className="mx-auto max-w-2xl text-lg font-normal text-muted-foreground">{room?.description ?? description}</p>
          </div>
        </section>

        {room && (
          <section className="bg-white py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <div className="mb-10 text-center md:mb-14">
                <h2 className="mb-4 section-title">
                  {roomName} Gallery
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {photos.map((photo, i) => (
                  <PhotoButton key={photo.image} photo={photo} className="aspect-[4/3]" onOpen={() => setSelected(i)} />
                ))}
                {selected !== null && <PhotoViewer photos={photos} initial={selected} onClose={() => setSelected(null)} />}
              </div>
            </div>
          </section>
        )}

        <section id="by-style" className="bg-(--paper) py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="mb-10 text-center md:mb-16">
              <h2 className="mb-4 section-title">By Style</h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {styleCards.map((card, index) => (
                <Link data-arrive="frame"
                  key={card.slug}
                  href={`${basePath}/style/${card.slug}`}
                  className="group relative aspect-[4/5] overflow-hidden"
                >
                  <InteriorImage loading="lazy" fallback={locationImages[index % locationImages.length]} src={card.image} alt={card.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-5 text-white">
                    <h3 className="text-xl font-normal">{card.title}</h3>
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
              <h2 className="mb-4 section-title">By Location</h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {locationCards.map((card, index) => (
                <Link data-arrive="frame"
                  key={card.slug}
                  href={hasLocationGallery ? `${basePath}/location/${card.slug}` : "/design-ideas/location/" + card.slug.split("-")[0]}
                  className="group relative aspect-[4/5] overflow-hidden"
                >
                  <img loading="lazy" src={locationImages[index % locationImages.length]} alt={card.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-5 text-white">
                    <h3 className="text-xl font-normal">{card.title}</h3>
                    <p className="mt-2 max-w-xs text-sm text-white/80">{card.detail}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <div className="pb-20 text-center">
          <Link href={"/contact?room=" + roomType} className="inline-flex button-primary">Discuss your {roomName.toLowerCase()}</Link>
        </div>
      </main>
      <FooterSection />
    </div>
  )
}
