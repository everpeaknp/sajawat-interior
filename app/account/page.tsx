import Image from "next/image"
import Link from "next/link"
import { redirect } from "next/navigation"
import { ArrowRight, LogOut } from "lucide-react"
import { customerAccount } from "@/lib/customers"
import { FooterSection } from "@/components/sections/footer-section"
import { logout } from "./actions"

export const metadata = { title: "My account | Sajawat Interiors", robots: { index: false } }

const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" })

export default async function AccountPage() {
  const account = await customerAccount()
  if (!account) redirect("/login")
  const { customer, requests } = account

  return (
    <>
      <main className="pt-(--header-height)">
        <section className="bg-(--paper)">
          <div className="site-width flex flex-wrap items-end justify-between gap-6 py-12 md:py-16">
            <div className="min-w-0 [overflow-wrap:anywhere]">
              <h1 className="eyebrow text-muted-foreground">My account</h1>
              <p className="section-title mt-4 leading-tight tracking-tight">{customer.name}</p>
              <p className="mt-2 text-muted-foreground">{customer.email}</p>
            </div>
            <form action={logout}>
              <button className="text-link" type="submit">Log out <LogOut size={18} /></button>
            </form>
          </div>
        </section>
        <section className="site-width grid items-start gap-12 py-14 md:py-20 lg:grid-cols-[1fr_.65fr] lg:gap-20">
          <div>
            <h2 className="mb-6 text-3xl">Consultation requests</h2>
            {requests.length ? (
              <>
                <p className="mb-7 text-sm leading-6 text-muted-foreground">These are your preferred dates. The studio will confirm your appointment directly.</p>
                <ul className="divide-y border-y" data-arrive="list">
                  {requests.map(request => (
                    <li key={request.id} className="flex flex-wrap items-baseline justify-between gap-4 py-6">
                      <div className="min-w-0 [overflow-wrap:anywhere]">
                        <p className="eyebrow mb-2 text-muted-foreground">{request.meeting}</p>
                        <h3 className="text-xl">{request.project}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{request.location}</p>
                      </div>
                      <time dateTime={request.preferred} className="text-sm">{date.format(new Date(request.preferred))}</time>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="max-w-md leading-7 text-muted-foreground">
                You haven’t requested a consultation yet. Requests you make while logged in will appear here.
              </p>
            )}
            <Link href="/contact" className="button-primary mt-8">Book a consultation <ArrowRight size={17} /></Link>
          </div>
          <Link href="/design-ideas" className="group block">
            <div data-arrive="frame" className="relative aspect-[4/3] overflow-hidden">
              <Image src="/design-ideas/nepali-minimalist.jpg" fill sizes="(min-width: 1024px) 38vw, 90vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105" alt="" />
            </div>
            <span className="mt-4 flex items-center justify-between">Browse design ideas <ArrowRight size={18} /></span>
          </Link>
        </section>
      </main>
      <FooterSection />
    </>
  )
}
