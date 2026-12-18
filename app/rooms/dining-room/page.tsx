"use client"
import { RoomSubPage } from "@/components/rooms/room-sub-page"

export default function DiningRoomPage() {
  return (
    <RoomSubPage
      roomType="dining-room"
      roomName="Dining Room"
      basePath="/rooms/dining-room"
    />
  )
}
