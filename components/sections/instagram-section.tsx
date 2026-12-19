import Image from "next/image"
import { ArrowUpRight, Instagram } from "lucide-react"
import { instagramHandle, instagramUrl, studioPosts } from "@/lib/instagram"

export function InstagramSection() {
  return (
    <section aria-labelledby="studio-posts" className="bg-(--paper)">
      <div className="site-width section-space grid items-center gap-8 lg:grid-cols-[1fr_3fr]">
        <div>
          <p className="eyebrow mb-4 text-muted-foreground">From the studio</p>
          <h2 id="studio-posts" className="section-title">You dream. We create.</h2>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="text-link mt-4 gap-2">
            <Instagram size={17} aria-hidden /> {instagramHandle}
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5">
          {studioPosts.map(post => (
            <a key={post.url} href={post.url} target="_blank" rel="noopener noreferrer"
              aria-label={`View ${post.title} on Instagram`}
              className="group relative aspect-[4/5] overflow-hidden bg-stone-200 max-sm:first:col-span-2 max-sm:first:aspect-[5/4]">
              <Image src={post.image} alt={post.alt} fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 30vw, 310px"
                className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-linear-to-t from-black/80 to-transparent p-3 pt-14 text-sm font-medium text-white md:p-5 md:pt-16">
                {post.title} <ArrowUpRight size={17} aria-hidden />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
