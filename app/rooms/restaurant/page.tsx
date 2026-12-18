"use client"
import { RoomSubPage } from "@/components/rooms/room-sub-page"

export default function RestaurantPage() {
  return (
    <RoomSubPage
      roomType="restaurant"
      roomName="Restaurant"
      basePath="/rooms/restaurant"
    />
  )
}
