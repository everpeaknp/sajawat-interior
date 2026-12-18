"use client"
import { RoomSubPage } from "@/components/rooms/room-sub-page"

export default function MasterSuitePage() {
  return (
    <RoomSubPage
      roomType="master-suite"
      roomName="Master Bedroom"
      basePath="/rooms/master-suite"
    />
  )
}
