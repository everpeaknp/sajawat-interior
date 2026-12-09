import { FooterSection } from "@/components/sections/footer-section"
import { RoomsHero } from "@/components/rooms/rooms-hero"
import { getRoomsPage, getPageBySlug, getHomePageData, getRoomStyles } from "@/lib/api-client"
import { rooms } from "@/lib/rooms-data-custom"
import RoomsClient from "./rooms-client"

export default async function RoomsPage() {
  // Fetch room styles from API
  const roomStyles = await getRoomStyles()
  
  // Fetch page data for dynamic content
  const pageData = await getRoomsPage() 
  await getPageBySlug('rooms')
  const homePageData = await getHomePageData()

  // Extract dynamic content from page data or use defaults
  const designStylesTitle = pageData?.widgets?.find((w: any) => w.content_type === 'text')?.data?.content?.replace(/<[^>]*>/g, '').substring(0, 50) || 'Design Styles'
  const designStylesDescription = pageData?.widgets?.find((w: any) => w.content_type === 'text')?.data?.content?.replace(/<[^>]*>/g, '').substring(50) || 'Find the perfect aesthetic that matches your personality'
  const ctaTitle = homePageData?.main_cta_title || 'Ready to Transform Your Space?'
  const ctaDescription = homePageData?.main_cta_description || "Let's discuss your project and create something beautiful together."
  const ctaButtonText = homePageData?.main_cta_button_text || 'Start Your Project'
  const ctaButtonLink = homePageData?.main_cta_button_link || '/contact'

  return (
    <div className="sajawat-rooms-page flex min-h-screen flex-col">
      <main className="flex-grow">
        <RoomsHero subtitle={pageData?.hero_subtitle} title={pageData?.hero_title} description={pageData?.hero_description} ctaText={pageData?.hero_cta_text} secondaryCtaText={pageData?.hero_secondary_cta_text} badgeText={pageData?.hero_badge_text} badgeSubtext={pageData?.hero_badge_subtext} />

        {/* Rooms Section */}
        <section className="bg-[#f7f5f1] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="mb-12 flex flex-col gap-5 border-b border-neutral-300 pb-8 md:mb-14 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#bd7410]">
                  The Sajawat collection
                </p>
                <h2 className="max-w-2xl text-3xl font-light tracking-tight text-neutral-900 md:text-5xl">
                  Thoughtful spaces, made for living.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-neutral-600 md:text-right">
                Explore considered interiors for every corner of your home and beyond.
                Find a room to begin.
              </p>
            </div>
            <RoomsClient
              rooms={rooms.filter((room) =>
                [
                  "living-room",
                  "family-room",
                  "lounge",
                  "entertainment-room",
                  "master-suite",
                  "guest-bedroom",
                  "kids-room",
                  "single-bedroom",
                  "kitchen",
                  "dining-room",
                  "open-kitchen",
                  "kitchen-dining-area",
                  "master-bathroom",
                  "guest-bathroom",
                  "powder-room",
                  "home-office",
                  "study-room",
                  "creative-workspace",
                  "cafe",
                  "restaurant",
                  "hotel-lobby",
                  "office-reception",
                ].includes(room.id)
              )}
            />
          </div>
        </section>

        {/* Style Categories Section */}
        <section className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="mb-16 text-center">
              <h2
                className="mb-4 text-3xl font-light text-foreground md:text-4xl"
                style={{
                  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", sans-serif',
                  WebkitFontSmoothing: 'antialiased',
                  MozOsxFontSmoothing: 'grayscale',
                  letterSpacing: '0.02em',
                }}
              >
                {designStylesTitle}
              </h2>
              <p
                className="mx-auto max-w-2xl text-base text-muted-foreground"
                style={{
                  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", sans-serif',
                  WebkitFontSmoothing: 'antialiased',
                  MozOsxFontSmoothing: 'grayscale',
                  fontWeight: 300,
                }}
              >
                {designStylesDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {roomStyles.map((style: any, index: number) => (
                <div
                  key={index}
                  className="process-step relative border border-gray-200 bg-white p-6 text-center shadow-sm hover:shadow-md transition-shadow"
                >
                  <h3
                    className="mb-3 text-lg font-medium text-foreground"
                    style={{
                      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", sans-serif',
                      WebkitFontSmoothing: 'antialiased',
                      MozOsxFontSmoothing: 'grayscale',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {style.name}
                  </h3>
                  <p
                    className="text-sm text-muted-foreground"
                    style={{
                      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", sans-serif',
                      WebkitFontSmoothing: 'antialiased',
                      MozOsxFontSmoothing: 'grayscale',
                      fontWeight: 300,
                    }}
                  >
                    {style.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gray-100">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2
              className="mb-6 text-3xl font-light text-foreground md:text-4xl"
              style={{
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", sans-serif',
                WebkitFontSmoothing: 'antialiased',
                MozOsxFontSmoothing: 'grayscale',
                letterSpacing: '0.02em',
              }}
            >
              {ctaTitle}
            </h2>
            <p
              className="mb-8 text-lg text-muted-foreground"
              style={{
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", sans-serif',
                WebkitFontSmoothing: 'antialiased',
                MozOsxFontSmoothing: 'grayscale',
                fontWeight: 300,
              }}
            >
              {ctaDescription}
            </p>
            <button
              className="button-hover bg-[#e99816] px-8 py-4 text-sm font-medium text-white transition-colors hover:bg-[#c9790b]"
              style={{
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", sans-serif',
                WebkitFontSmoothing: 'antialiased',
                MozOsxFontSmoothing: 'grayscale',
                letterSpacing: '0.02em',
              }}
            >
              {ctaButtonText}
            </button>
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}

