"use client"
import { RoomSubPage } from "@/components/rooms/room-sub-page"

export default function KidsRoomPage() {
  return (
    <RoomSubPage
      roomType="kids-room"
      roomName="Kids Bedroom"
      description="Create playful and inspiring spaces for children to learn, play, and grow."
      basePath="/rooms/kids-room"
    />
  )
}
