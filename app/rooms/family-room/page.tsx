"use client"
import { RoomSubPage } from "@/components/rooms/room-sub-page"

export default function FamilyRoomPage() {
  return (
    <RoomSubPage
      roomType="family-room"
      roomName="Family Room"
      basePath="/rooms/family-room"
    />
  )
}
