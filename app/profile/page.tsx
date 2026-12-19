import Image from "next/image"
import Link from "next/link"
import { redirect } from "next/navigation"
import { ArrowRight, CalendarDays, Heart, LogOut, MapPin, UserRound } from "lucide-react"
import { FooterSection } from "@/components/sections/footer-section"
import { customerAccount } from "@/lib/customers"
import { designIdeasItems, designStyles } from "@/lib/design-ideas-data"
import { logout } from "@/app/account/actions"
import { ProfileDetails } from "./profile-details"
import { SaveDesign } from "./save-design"

export const metadata = { title: "My profile | Sajawat Interiors", robots: { index: false } }

const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" })
const memberDate = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "Asia/Kathmandu" })
const letters = new Intl.Segmenter(undefined, { granularity: "grapheme" })

function initialsFor(name: string) {
  const parts = name.trim().split(/\s+/)
  return (parts.length > 1 ? [parts[0], parts[parts.length - 1]] : parts)
    .map(part => letters.segment(part).containing(0)?.segment).join("").toUpperCase()
}

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const account = await customerAccount()
  if (!account) redirect("/login")
  const { customer, requests, saved } = account
  const { tab } = await searchParams
  const active = tab === "saved" || tab === "consultations" ? tab : "details"
  const style = designStyles.find(idea => idea.style === customer.style)
  const designs = saved.flatMap(id => designIdeasItems.filter(idea => idea.id === id))
  const tabs = [
    { id: "details", label: "My details", icon: UserRound },
    { id: "saved", label: "Saved designs", icon: Heart, count: designs.length },
    { id: "consultations", label: "Consultations", icon: CalendarDays, count: requests.length },
  ]

  return (
    <>
      <main className="site-width min-h-[85svh] pb-20 pt-[calc(var(--header-height)+1.5rem)] md:pb-28 md:pt-[calc(var(--header-height)+2.5rem)]">
        <section className="relative isolate flex min-h-52 items-center gap-4 overflow-hidden rounded-2xl bg-stone-800 px-5 py-10 text-white sm:gap-7 sm:px-10 md:min-h-64 lg:px-14">
          <Image src="/images/hero-interior-left-1.png" alt="" fill sizes="(max-width: 1376px) 90vw, 1240px"
            className="absolute inset-0 -z-20 object-cover object-[center_59%]" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#241d16]/90 via-[#241d16]/60 to-black/10 max-sm:to-black/40" />
          <span aria-hidden className="grid size-16 shrink-0 place-items-center rounded-full bg-[#faf5ed] text-2xl tracking-tight text-[#6d5034] sm:size-24 sm:text-4xl">
            {initialsFor(customer.name)}
          </span>
          <div className="min-w-0 [overflow-wrap:anywhere]">
            <p className="eyebrow mb-2 text-white/85">My profile</p>
            <h1 className="section-title">{customer.name}</h1>
            <p className="mt-3 text-sm text-white/90">Member since {memberDate.format(new Date(customer.created.replace(" ", "T") + "Z"))}</p>
          </div>
        </section>
        <div className="mb-8 flex items-center justify-between gap-2 border-b pt-3 sm:mb-10 sm:pt-5">
          <nav aria-label="Profile" className="flex flex-1 items-stretch justify-between gap-2 sm:justify-start sm:gap-9">
            {tabs.map(({ id, label, icon: Icon, count }) => (
              <Link key={id} href={id === "details" ? "/profile" : "/profile?tab=" + id} scroll={false}
                aria-current={active === id ? "page" : undefined}
                className={`flex flex-col items-center justify-center gap-1 border-b-2 py-4 text-center text-xs font-medium hover:text-foreground sm:flex-row sm:gap-2.5 sm:py-5 sm:text-sm ${active === id ? "border-foreground text-foreground" : "border-transparent text-muted-foreground"}`}>
                <Icon size={17} aria-hidden />{label}
                {count !== undefined && <span className="hidden rounded-full bg-(--paper) px-2 py-0.5 text-xs md:inline">{count}</span>}
              </Link>
            ))}
          </nav>
          <form action={logout}>
            <button className="flex min-h-11 min-w-11 flex-col items-center justify-center gap-1 text-xs text-muted-foreground hover:text-foreground sm:flex-row sm:gap-2 sm:text-sm">
              <LogOut size={17} aria-hidden />Log out
            </button>
          </form>
        </div>

        {active === "details" && (
          <div className="grid gap-7 lg:grid-cols-[1.65fr_1fr]">
            <ProfileDetails key={customer.id} customer={customer} />
            <Link href={style ? "/design-ideas/style/" + style.style : "/design-ideas"}
              className="group relative isolate flex min-h-72 items-end justify-between gap-3 overflow-hidden rounded-2xl bg-stone-800 p-7 text-white sm:p-9">
              <Image src={style?.src ?? "/design-ideas/nepali-minimalist.jpg"} alt="" fill sizes="(min-width: 1024px) 440px, 90vw"
                className="-z-20 object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/20 to-transparent" />
              <div>
                <p className="eyebrow mb-2 text-white/85">{style ? "Your preferred style" : "Inspiration"}</p>
                <h2 className="text-3xl">{style?.title ?? "Explore design ideas"}</h2>
              </div>
              <ArrowRight aria-hidden className="mb-1" />
            </Link>
          </div>
        )}
        {active === "saved" && (
          <section>
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-3xl">Saved designs</h2>
              <Link className="text-link" href="/design-ideas">Browse design ideas <ArrowRight size={17} /></Link>
            </div>
            {designs.length ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {designs.map(idea => (
                  <article key={idea.id} className="relative">
                    <Link href={"/design-ideas/" + idea.id} className="group block">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-(--paper)">
                        <Image src={idea.src!} alt={idea.alt ?? ""} fill sizes="(min-width:1024px) 400px, (min-width:640px) 45vw, 90vw"
                          className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" />
                      </div>
                      <h3 className="mt-4 flex items-center justify-between text-xl">{idea.title} <ArrowRight size={18} /></h3>
                    </Link>
                    <SaveDesign id={idea.id} title={idea.title} saved placement="card" />
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-(--paper) px-6 py-14 text-center">
                <Heart size={28} className="mx-auto mb-5 text-(--accent)" aria-hidden />
                <h3 className="text-xl">No saved designs yet</h3>
                <p className="mt-2 text-muted-foreground">Select the heart on a design you like to keep it here.</p>
              </div>
            )}
          </section>
        )}
        {active === "consultations" && (
          <section>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-3xl">Consultation requests</h2>
              <Link href="/contact" className="button-primary rounded-lg">Book a consultation <ArrowRight size={17} /></Link>
            </div>
            {requests.length ? (
              <>
                <p className="mb-6 text-muted-foreground">These are your preferred dates. The studio will confirm your appointment directly.</p>
                <ul className="divide-y rounded-2xl border px-6 sm:px-8">
                  {requests.map(request => (
                    <li key={request.id} className="flex flex-wrap items-center justify-between gap-4 py-6">
                      <div className="min-w-0 [overflow-wrap:anywhere]">
                        <p className="eyebrow mb-2 text-(--accent)">{request.meeting}</p>
                        <h3 className="text-xl">{request.project}</h3>
                        <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground"><MapPin size={15} />{request.location}</p>
                      </div>
                      <time dateTime={request.preferred} className="flex items-center gap-2 text-sm">
                        <CalendarDays size={17} />{date.format(new Date(request.preferred))}
                      </time>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="rounded-2xl bg-(--paper) px-6 py-14 text-center">
                <CalendarDays size={28} className="mx-auto mb-5 text-(--accent)" aria-hidden />
                <h3 className="text-xl">No consultation requests yet</h3>
                <p className="mt-2 text-muted-foreground">Requests you make while signed in will appear here.</p>
              </div>
            )}
          </section>
        )}
      </main>
      <FooterSection />
    </>
  )
}
