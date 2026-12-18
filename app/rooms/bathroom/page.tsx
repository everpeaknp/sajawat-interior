"use client"
import { RoomSubPage } from "@/components/rooms/room-sub-page"

export default function BathroomPage() {
  return (
    <RoomSubPage
      roomType="bathroom"
      roomName="Bathroom"
      basePath="/rooms/bathroom"
    />
  )
}
