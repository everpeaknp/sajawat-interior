import { FooterSection } from "@/components/sections/footer-section"
import { RoomsHero } from "@/components/rooms/rooms-hero"
import RoomsClient from "./rooms-client"

export default function RoomsPage() {
  return (
    <div className="sajawat-rooms-page flex min-h-screen flex-col">
      <main className="flex-grow">
        <RoomsHero />

        <div id="room-collection">
          <RoomsClient />
        </div>
      </main>

      <FooterSection />
    </div>
  )
}

