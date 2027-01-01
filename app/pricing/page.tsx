import { QuoteOptions } from "@/components/services/quote-options"
import { RoomEstimator } from "@/components/services/room-estimator"
import { FooterSection } from "@/components/sections/footer-section"

export default async function PricingPage({ searchParams }: { searchParams: Promise<{ room?: string }> }) {
  const { room } = await searchParams
  return (
    <>
      <main className="min-h-[75svh] pt-(--header-height)">
        <RoomEstimator key={room} room={room} />
        <QuoteOptions />
      </main>
      <FooterSection />
    </>
  )
}
