"use client"
import { RoomSubPage } from "@/components/rooms/room-sub-page"

export default function LaundryRoomPage() {
  return (
    <RoomSubPage
      roomType="laundry-room"
      roomName="Laundry Room"
      description="Plan a place to sort, wash, dry and fold clothes without blocking the door."
      basePath="/rooms/laundry-room"
    />
  )
}
