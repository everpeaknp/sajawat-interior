import { FooterSection } from "@/components/sections/footer-section"
import { RoomsHero } from "@/components/rooms/rooms-hero"
import { rooms } from "@/lib/rooms-data-custom"
import RoomsClient from "./rooms-client"

export default function RoomsPage() {
  return (
    <div className="sajawat-rooms-page flex min-h-screen flex-col">
      <main className="flex-grow">
        <RoomsHero />

        {/* Rooms Section */}
        <section id="room-collection" className="bg-(--paper) section-space">
          <div className="site-width">
            <h2 className="section-title mb-8 md:mb-14">Browse by room</h2>
            <RoomsClient rooms={rooms} />
          </div>
        </section>

      </main>

      <FooterSection />
    </div>
  )
}

