import Link from "next/link"
import { FooterSection } from "@/components/sections/footer-section"
import { RoomsHero } from "@/components/rooms/rooms-hero"
import { rooms } from "@/lib/rooms-data-custom"
import { getRoomStyles } from "@/components/rooms/room-style-data"
import RoomsClient from "./rooms-client"

export default function RoomsPage() {
  const roomStyles = getRoomStyles("living-room")
  const designStylesTitle = "Design Styles"
  const designStylesDescription = "See how different styles change a living room."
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

        {/* Style Categories Section */}
        <section className="py-24 bg-white">
          <div className="site-width">
            <div className="mb-16 text-center">
              <h2 className="mb-4 section-title">
                {designStylesTitle}
              </h2>
              <p className="mx-auto max-w-2xl text-base text-muted-foreground">
                {designStylesDescription}
              </p>
            </div>

            <div data-arrive="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {roomStyles.map((style) => (
                <Link href={"/rooms/living-room/style/" + style.slug} key={style.slug}
                  className="border-t border-stone-300 py-6 hover:border-foreground"
                >
                  <h3 className="mb-3 text-lg font-medium text-foreground">
                    {style.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {style.detail}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}

