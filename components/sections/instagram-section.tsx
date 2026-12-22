import Image from "next/image"
import { ArrowRight, Instagram, Music2 } from "lucide-react"
import { instagramUrl, studioPosts } from "@/lib/instagram"
import { tiktokUrl } from "@/lib/social"

export function InstagramSection() {
  return (
    <section aria-labelledby="studio-posts" className="bg-(--paper)">
      <div className="site-width section-space">
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-4 text-muted-foreground">From the studio</p>
            <h2 id="studio-posts" className="section-title">You dream. We create.</h2>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 md:mt-0">
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer"
              aria-label="Follow Sajawat Interiors on Instagram" className="button-primary header-booking min-h-11 gap-2 text-sm">
              <Instagram size={17} aria-hidden /> Instagram
            </a>
            <a href={tiktokUrl} target="_blank" rel="noopener noreferrer"
              aria-label="Follow Sajawat Interiors on TikTok" className="button-primary header-booking min-h-11 gap-2 text-sm">
              <Music2 size={17} aria-hidden /> TikTok
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5">
          {studioPosts.map(post => (
            <a key={post.url} href={post.url} target="_blank" rel="noopener noreferrer"
              aria-label={`View ${post.title} on Instagram`}
              className="group relative aspect-[4/5] overflow-hidden bg-stone-200 max-sm:first:col-span-2 max-sm:first:aspect-[5/4]">
              <Image src={post.image} alt={post.alt} fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 30vw, 33vw"
                className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-linear-to-t from-black/80 to-transparent p-3 pt-14 text-sm font-medium text-white md:p-5 md:pt-16">
                {post.title} <ArrowRight size={17} aria-hidden />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
