import { notFound } from "next/navigation"
import { RoomGallery } from "@/components/rooms/room-gallery"
import { getRoomStyles } from "@/components/rooms/room-style-data"
import { rooms } from "@/lib/rooms-data-custom"

const existingStyleRoutes = new Set([
  "bathroom",
  "bedroom",
  "cafe",
  "dining-room",
  "family-room",
  "home-office",
  "kitchen",
  "laundry-room",
  "living-room",
  "master-suite",
  "office-space",
  "restaurant",
])

export function generateStaticParams() {
  return rooms
    .filter((room) => !existingStyleRoutes.has(room.id))
    .flatMap((room) =>
      getRoomStyles(room.id).map((style) => ({
        room: room.id,
        slug: style.slug,
      })),
    )
}

export default async function RoomStyleGallery({
  params,
}: {
  params: Promise<{ room: string; slug: string }>
}) {
  const { room: roomId, slug } = await params
  const room = rooms.find((item) => item.id === roomId)

  if (!room) notFound()

  const styles = getRoomStyles(room.id)
  const style = styles.find((item) => item.slug === slug)

  if (!style) notFound()

  return (
    <RoomGallery
      title={style.title}
      description={style.description}
      gallery={style.gallery}
      backHref={`/rooms/${room.id}#by-style`}
      backLabel={`All ${room.title.toLowerCase()} styles`}
      collectionLabel={`${room.title} style collection`}
      galleryTitle="Spaces in this style"
      galleryDescription={`Explore the textures, tones, and thoughtful details that bring ${style.title.toLowerCase()} to life.`}
      relatedStyles={styles.filter((item) => item.slug !== slug).slice(0, 3)}
      layout="3-col"
    />
  )
}
