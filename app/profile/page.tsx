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
      <main className="min-h-[85svh] bg-(--paper) pb-20 pt-[calc(var(--header-height)+1.5rem)] md:pb-28 md:pt-[calc(var(--header-height)+2.5rem)]">
        <div className="site-width grid items-start gap-6 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-8">
          <aside className="overflow-hidden rounded-3xl bg-white shadow-(--lift) lg:sticky lg:top-28">
            <div className="relative h-28">
              <Image src="/images/work/living-01.jpg" alt="" fill sizes="(min-width: 1024px) 304px, 92vw" className="!rounded-none object-cover" />
            </div>
            <div className="px-6 pb-6 text-center [overflow-wrap:anywhere]">
              <span aria-hidden className="relative mx-auto -mt-11 grid size-22 place-items-center rounded-full border-4 border-white bg-(--accent) text-2xl font-semibold text-white">
                {initialsFor(customer.name)}
              </span>
              <h1 className="mt-4 text-2xl font-semibold tracking-tight">{customer.name}</h1>
              <p className="mt-1 text-sm text-muted-foreground">{customer.email}</p>
              <p className="mt-1 text-xs text-muted-foreground">Member since {memberDate.format(new Date(customer.created.replace(" ", "T") + "Z"))}</p>
              <nav aria-label="Profile" className="mt-6 flex flex-col gap-1.5 text-left">
                {tabs.map(({ id, label, icon: Icon, count }) => (
                  <Link key={id} href={id === "details" ? "/profile" : "/profile?tab=" + id} scroll={false}
                    aria-current={active === id ? "page" : undefined}
                    className={`flex min-h-12 items-center gap-3 rounded-full px-4 text-sm font-medium transition-colors ${active === id ? "bg-foreground text-white" : "hover:bg-(--paper)"}`}>
                    <Icon size={17} aria-hidden />{label}
                    {count !== undefined && <span className={`ml-auto min-w-6 rounded-full px-2 py-0.5 text-center text-xs ${active === id ? "bg-white/20" : "bg-(--paper)"}`}>{count}</span>}
                  </Link>
                ))}
              </nav>
              <form action={logout} className="mt-4 border-t pt-4">
                <button className="flex min-h-11 w-full items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                  <LogOut size={16} aria-hidden />Log out
                </button>
              </form>
            </div>
          </aside>

          <div className="min-w-0">
        {active === "details" && (
          <div className="grid gap-6">
            <ProfileDetails key={customer.id} customer={customer} />
            <Link href={style ? "/design-ideas/style/" + style.style : "/design-ideas"}
              className="group relative isolate flex min-h-64 items-end justify-between gap-3 overflow-hidden !rounded-3xl bg-stone-800 p-7 text-white shadow-(--lift) sm:p-9">
              <Image src={style?.src ?? "/images/work/living-02.jpg"} alt="" fill sizes="(min-width: 1024px) 900px, 92vw"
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
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {designs.map(idea => (
                  <article key={idea.id} className="relative">
                    <Link href={"/design-ideas/" + idea.id} className="group block">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white">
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
              <div className="rounded-3xl bg-white px-6 py-14 text-center">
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
                <ul className="divide-y rounded-3xl bg-white px-6 sm:px-8">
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
              <div className="rounded-3xl bg-white px-6 py-14 text-center">
                <CalendarDays size={28} className="mx-auto mb-5 text-(--accent)" aria-hidden />
                <h3 className="text-xl">No consultation requests yet</h3>
                <p className="mt-2 text-muted-foreground">Requests you make while signed in will appear here.</p>
              </div>
            )}
          </section>
        )}
          </div>
        </div>
      </main>
      <FooterSection />
    </>
  )
}
