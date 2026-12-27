import Image from "next/image"
import { ArrowRight, Instagram, Music2 } from "lucide-react"
import { instagramUrl, studioPosts } from "@/lib/instagram"
import { tiktokUrl } from "@/lib/social"

const socials = [
  { name: "Instagram", url: instagramUrl, Icon: Instagram },
  { name: "TikTok", url: tiktokUrl, Icon: Music2 },
]

export function InstagramSection() {
  return (
    <section aria-labelledby="studio-posts" className="bg-white">
      <div className="site-width section-space grid gap-10 lg:grid-cols-[1.15fr_3fr] lg:gap-12">
        <div className="flex flex-col items-start lg:pt-2">
          <p className="eyebrow mb-4 text-muted-foreground">From the studio</p>
          <h2 id="studio-posts" className="section-title text-balance">You dream. We create.</h2>
          <p className="mt-5 max-w-xs text-muted-foreground">Recent rooms, shared from our studio.</p>
          <ul className="mt-8 flex w-full gap-3 lg:mt-auto lg:flex-col lg:gap-0">
            {socials.map(({ name, url, Icon }) => (
              <li key={name} className="max-lg:flex-1 sm:max-lg:flex-none">
                <a href={url} target="_blank" rel="noopener noreferrer"
                  aria-label={`Follow Sajawat Interiors on ${name}`}
                  className="group flex min-h-12 items-center gap-3 text-sm font-medium transition-colors hover:text-[#b86e05] max-lg:justify-center max-lg:border max-lg:border-black/15 max-lg:px-6 lg:border-t lg:border-black/10 lg:py-4">
                  <Icon size={18} aria-hidden />
                  {name}
                  <ArrowRight size={17} aria-hidden className="ml-auto max-lg:hidden motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Swipeable row on phones; three staggered columns from tablet up. */}
        <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:items-start sm:overflow-visible sm:pb-0 lg:gap-5">
          {studioPosts.map((post, index) => (
            <li key={post.url} className={`w-[72%] shrink-0 snap-start sm:w-auto ${index === 1 ? "sm:mt-14" : ""}`}>
              <a href={post.url} target="_blank" rel="noopener noreferrer"
                aria-label={`View ${post.title} on Instagram`} className="group block">
                <span className="relative block aspect-[9/14] overflow-hidden bg-stone-100">
                  <Image src={post.image} alt={post.alt} fill sizes="(max-width: 639px) 72vw, (max-width: 1023px) 30vw, 300px"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
                </span>
                <span className="mt-4 flex items-center justify-between gap-3 text-sm font-medium">
                  {post.title}
                  <span className="grid size-9 shrink-0 place-items-center border border-black/15 transition-colors group-hover:border-[#e99816] group-hover:bg-[#e99816] group-hover:text-white">
                    <ArrowRight size={16} aria-hidden />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
