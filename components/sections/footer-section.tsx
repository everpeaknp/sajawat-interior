import Link from "next/link"
import { ArrowRight, Instagram, Music2 } from "lucide-react"
import { instagramHandle, instagramUrl } from "@/lib/instagram"
import { studioAddress, studioEmail, whatsappNumber } from "@/lib/consultation"
import { tiktokHandle, tiktokUrl } from "@/lib/social"

export function FooterSection() {
  return (
    <footer className="border-t border-border bg-white text-foreground">
      <div className="site-width">
        <div data-arrive="list" className="grid grid-cols-[auto_minmax(0,1fr)] gap-10 py-14 md:grid-cols-[1.2fr_.6fr_1fr] md:py-20">
          <div className="max-md:col-span-2">
            <h2 className="section-title max-w-sm">Planning a renovation?</h2>
            <Link href="/contact" className="text-link mt-5">Book a consultation <ArrowRight size={18} /></Link>
          </div>
          <nav aria-label="Footer" className="flex flex-col items-start gap-3 text-sm max-md:gap-0 max-md:[&_a]:py-2">
            <h3 className="eyebrow mb-2 text-muted-foreground">Explore</h3>
            <Link className="hover:underline" href="/rooms">Rooms</Link>
            <Link className="hover:underline" href="/services">Services</Link>
            <Link className="hover:underline" href="/design-ideas">Design Ideas</Link>
            <Link className="hover:underline" href="/about">About</Link>
          </nav>
          <div className="flex flex-col items-start gap-3 text-sm max-md:gap-0 max-md:[&>:is(a,p)]:py-2">
            <h3 className="eyebrow mb-2 text-muted-foreground">Studio</h3>
            <p>{studioAddress}</p>
            <a className="hover:underline" href={"mailto:" + studioEmail}>{studioEmail}</a>
            {whatsappNumber && <a href={"tel:+" + whatsappNumber}>+{whatsappNumber}</a>}
            <a className="inline-flex items-center gap-2 hover:underline" href={instagramUrl} target="_blank" rel="noopener noreferrer">
              <Instagram size={16} aria-hidden /> {instagramHandle}
            </a>
            <a className="inline-flex items-center gap-2 hover:underline" href={tiktokUrl} target="_blank" rel="noopener noreferrer">
              <Music2 size={16} aria-hidden /> TikTok {tiktokHandle}
            </a>
          </div>
        </div>
        <p aria-hidden data-arrive="frame" className="select-none text-center text-[min(18vw,15.5rem)] font-medium leading-none tracking-[-.065em] text-[#ebeae5]">SAJAWAT</p>
        <div className="flex flex-wrap justify-between gap-4 border-t border-border pt-7 pb-24 text-xs text-muted-foreground md:pb-10 md:pr-16">
          <span>© 2026 Sajawat Interiors</span>
          <Link href="/admin/leads" className="hover:underline">Staff sign in</Link>
        </div>
      </div>
    </footer>
  )
}
