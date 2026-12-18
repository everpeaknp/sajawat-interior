"use client"
import { RoomSubPage } from "@/components/rooms/room-sub-page"

export default function HomeOfficePage() {
  return (
    <RoomSubPage
      roomType="home-office"
      roomName="Home Office"
      basePath="/rooms/home-office"
    />
  )
}
