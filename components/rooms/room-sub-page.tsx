"use client"

import { PhotoButton, PhotoViewer } from "@/components/photo-viewer"
import { useState } from "react"
import { projectNotes } from "@/lib/project-notes"
import { FooterSection } from "@/components/sections/footer-section"
import { rooms } from "@/lib/rooms-data-custom"

interface RoomSubPageProps {
  roomType: string
  roomName: string
  description?: string
  basePath: string
}

export function RoomSubPage({ roomType, roomName, description, basePath }: RoomSubPageProps) {
  const room = rooms.find((item) => item.id === roomType)
  const [selected, setSelected] = useState<number | null>(null)
  const photos = room?.galleryImages.map((image, i) => ({ image, alt: roomName + " design " + (i + 1),
    description: projectNotes[roomType]?.[image] || "Project description coming soon." })) ?? []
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

      </main>
      <FooterSection />
    </div>
  )
}
