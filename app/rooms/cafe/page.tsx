"use client"
import { RoomSubPage } from "@/components/rooms/room-sub-page"

export default function CafePage() {
  return (
    <RoomSubPage
      roomType="cafe"
      roomName="Cafe"
      basePath="/rooms/cafe"
    />
  )
}
