"use client"
import { RoomSubPage } from "@/components/rooms/room-sub-page"

export default function KitchenPage() {
  return (
    <RoomSubPage
      roomType="kitchen"
      roomName="Modular Kitchen"
      basePath="/rooms/kitchen"
    />
  )
}
