"use client"
import { RoomSubPage } from "@/components/rooms/room-sub-page"

export default function KidsRoomPage() {
  return (
    <RoomSubPage
      roomType="kids-room"
      roomName="Kids Bedroom"
      basePath="/rooms/kids-room"
    />
  )
}
