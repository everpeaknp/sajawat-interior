import { notFound } from "next/navigation"
import { RoomSubPage } from "@/components/rooms/room-sub-page"
import { rooms } from "@/lib/rooms-data-custom"

const existingRoomRoutes = new Set([
  "bathroom",
  "bedroom",
  "cafe",
  "dining-room",
  "family-room",
  "home-office",
  "kitchen",
  "kids-room",
  "laundry-room",
  "living-room",
  "master-suite",
  "office-space",
  "restaurant",
])

export function generateStaticParams() {
  return rooms
    .filter((room) => !existingRoomRoutes.has(room.id))
    .map((room) => ({ room: room.id }))
}

export default async function RoomPage({
  params,
}: {
  params: Promise<{ room: string }>
}) {
  const { room: roomId } = await params
  const room = rooms.find((item) => item.id === roomId)

  if (!room) notFound()

  return (
    <RoomSubPage
      roomType={room.id}
      roomName={room.title}
      description={room.description}
      basePath={`/rooms/${room.id}`}
    />
  )
}
