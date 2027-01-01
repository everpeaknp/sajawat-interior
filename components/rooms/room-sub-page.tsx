"use client"

import { BentoGallery } from "@/components/rooms/bento-gallery"
import { RoomActions } from "@/components/rooms/room-actions"
import { projectNotes } from "@/lib/project-notes"
import { FooterSection } from "@/components/sections/footer-section"
import { rooms } from "@/lib/rooms-data-custom"
import { roomFolders } from "@/lib/room-folders"

interface RoomSubPageProps {
  roomType: string
  roomName: string
  description?: string
  basePath: string
}

export function RoomSubPage({ roomType, roomName, description, basePath }: RoomSubPageProps) {
  const room = rooms.find((item) => item.id === roomType)
  const folder = roomFolders.find(item => item.id === roomType)
  const title = folder?.title ?? roomName
  const photos = room?.galleryImages.map((src, i) => {
    const known = folder?.photos.find(photo => photo.src === src)
    return { src, name: known?.name ?? title + " design " + (i + 1), alt: projectNotes[roomType]?.[src] || known?.alt || title + " design" }
  }) ?? []
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">
        <section className="bg-(--paper) pt-32 pb-12 md:pt-40 md:pb-16">
          <div className="site-width">
            <h1 className="mb-5 page-title">{title} Designs</h1>
            <p className="mb-8 max-w-2xl text-lg font-normal text-muted-foreground">{room?.description ?? description}</p>
            <RoomActions room={roomType} />
          </div>
        </section>

        {room && (
          <section aria-label={title + " gallery"} className="bg-white py-12 md:py-20">
            <div className="site-width">
              <BentoGallery photos={photos} room={roomType} title={title} />
            </div>
          </section>
        )}

      </main>
      <FooterSection />
    </div>
  )
}
