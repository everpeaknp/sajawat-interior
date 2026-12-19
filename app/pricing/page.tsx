import { QuoteOptions } from "@/components/services/quote-options"
import { FooterSection } from "@/components/sections/footer-section"

export default function PricingPage() {
  return (
    <>
      <main className="min-h-[75svh] pt-(--header-height)">
        <QuoteOptions />
      </main>
      <FooterSection />
    </>
  )
}
