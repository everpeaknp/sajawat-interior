"use client"
import { RoomSubPage } from "@/components/rooms/room-sub-page"

export default function LivingRoomPage() {
  return (
    <RoomSubPage
      roomType="living-room"
      roomName="Living Room"
      basePath="/rooms/living-room"
    />
  )
}
