import { Mail, MapPin, Phone } from "lucide-react"
import { FooterSection } from "@/components/sections/footer-section"

import { ChatNow } from "@/components/chat-now"
import { coreServices, studioAddress, studioEmail, todayInNepal, whatsappNumber } from "@/lib/consultation"
import { designIdeasItems } from "@/lib/design-ideas-data"
import { rooms } from "@/lib/rooms-data-custom"
import { currentCustomer } from "@/lib/customers"
import { ConsultationForm } from "./consultation-form"

export const metadata = { title: "Book a consultation | Sajawat Interiors" }

// Keep previously shared numeric consultation links working as cards move.
const legacyServices = ["space-planning", "custom-furniture", "turnkey-interiors"]

export default async function ContactPage({ searchParams }: {
  searchParams: Promise<{ visit?: string, idea?: string, room?: string, service?: string }>
}) {
  const [query, customer] = await Promise.all([searchParams, currentCustomer()])
  const serviceId = legacyServices.find((_, index) => String(index) === query.service) ?? query.service
  const selection = designIdeasItems.find(idea => idea.id === query.idea)?.title
    || rooms.find(room => room.id === query.room)?.title
    || coreServices.find(service => service.id === serviceId)?.title
  const note = selection ? "I’m interested in " + selection + ". " : ""

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="site-width grid grid-cols-1 gap-8 md:gap-12 pb-20 pt-32 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:pb-28 md:pt-40">
        <div data-arrive="list" className="flex flex-col gap-7 md:gap-14">
          <div>
            <p className="mb-6 eyebrow text-muted-foreground">Book a consultation</p>
            <h1 className="max-w-xl page-title">Tell us about your project.</h1>
            <p className="mt-8 max-w-md text-base leading-7 text-muted-foreground">Choose a date that works for you. We’ll get in touch to confirm a time and any fees.</p>
          </div>
          <div className="grid gap-6 border-t border-border pt-6 text-sm sm:grid-cols-2">
            <div>
              <p className="mb-3 eyebrow text-muted-foreground">Visit</p>
              <p className="flex items-start gap-2 leading-6">
                <MapPin size={16} className="mt-1 shrink-0" /> {studioAddress}
              </p>
            </div>
            <div>
              <p className="mb-3 eyebrow text-muted-foreground">Reach us</p>
              {whatsappNumber && <a href={"tel:+" + whatsappNumber} className="flex min-h-11 items-center gap-2 hover:underline md:mb-2 md:min-h-0">
                <Phone size={15} /> +{whatsappNumber}
              </a>}
              <a href={`mailto:${studioEmail}`} className="flex min-h-11 items-center gap-2 break-all hover:underline md:min-h-0">
                <Mail size={15} /> {studioEmail}
              </a>
              <div className="mt-4"><ChatNow /></div>
            </div>
          </div>
        </div>

        <div className="min-w-0 border border-border bg-card p-5 sm:p-6 md:p-10">
          <ConsultationForm key={note + query.visit + customer?.id}
            customer={customer && { name: customer.name, email: customer.email, phone: customer.phone,
              location: customer.location, project: customer.project }} visit={query.visit === "1"} note={note} today={todayInNepal()}/>
        </div>
      </section>
      <FooterSection />
    </main>
  );
}
