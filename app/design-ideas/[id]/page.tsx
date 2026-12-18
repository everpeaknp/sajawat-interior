"use client"

import { useEffect, useState } from "react"
import { notFound, useParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowRight, Heart, Share2 } from "lucide-react"
import { PhotoButton, PhotoViewer } from "@/components/photo-viewer"
import { FooterSection } from "@/components/sections/footer-section"
import { designIdeasItems } from "@/lib/design-ideas-data"

export default function DesignIdeaDetailPage() {
  const { id } = useParams<{ id: string }>()
  const idea = designIdeasItems.find(item => item.id === id)
  const [likes, setLikes] = useState<Set<string>>(new Set())
  const [shareStatus, setShareStatus] = useState("")
  const [selected, setSelected] = useState<number | null>(null)

  useEffect(() => {
    try {
      const keys = JSON.parse(localStorage.getItem("idea-" + id) || "[]")
      setLikes(new Set(keys))
    } catch { setLikes(new Set()) }
    setSelected(null)
    setShareStatus("")
  }, [id])

  if (!idea) notFound()

  function toggleLike(key: string) {
    const next = new Set(likes)
    if (next.has(key)) next.delete(key)
    else next.add(key)
    setLikes(next)
    try { localStorage.setItem("idea-" + id, JSON.stringify([...next])) } catch { /* Private browsing */ }
  }

  async function share() {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: idea?.title, url })
      else {
        await navigator.clipboard.writeText(url)
        setShareStatus("Link copied")
      }
    } catch (error) {
      if (!(error instanceof Error && error.name === "AbortError")) window.prompt("Copy this link", url)
    }
  }

  const related = designIdeasItems.filter(other => other.id !== id &&
    (other.room === idea.room || (idea.style && other.style === idea.style) ||
    (idea.location && other.location === idea.location)))
  const photos = related.map(item => ({ image: item.src!, alt: item.alt || item.title }))

  return (
    <>
      <main className="bg-(--paper)">
        <section data-hero="photo" className="relative isolate flex min-h-[70svh] items-end overflow-hidden bg-stone-900 text-white">
          <div data-depth="hero" className="absolute inset-0 -z-20">
            <Image src={idea.src!} alt={idea.alt ?? idea.title} fill priority sizes="100vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/40 to-black/10" />
          <div className="site-width pb-14 pt-36 md:pb-20">
            <Link href="/design-ideas" className="mb-9 inline-flex items-center gap-2 text-sm hover:underline">
              <ArrowLeft size={17} /> Design Ideas
            </Link>
            <h1 className="page-title mb-5">{idea.title}</h1>
            <p className="max-w-xl leading-7 text-white/95">{idea.description}</p>
            <div className="mt-5 flex flex-wrap gap-5 text-sm capitalize">
              {idea.style && <Link className="underline underline-offset-4" href={"/design-ideas/style/" + idea.style}>{idea.style.replaceAll("-", " ")}</Link>}
              {idea.location && <Link className="underline underline-offset-4" href={"/design-ideas/location/" + idea.location}>{idea.location}</Link>}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm">
              <Link href={"/rooms/" + idea.room} className="inline-flex items-center gap-4 bg-white px-5 py-3 font-medium text-foreground">
                Room designs <ArrowRight size={17} />
              </Link>
              <button type="button" onClick={() => toggleLike("hero")} aria-pressed={likes.has("hero")} className="flex items-center gap-2 py-3">
                <Heart size={17} className={likes.has("hero") ? "fill-current" : ""} />
                {likes.has("hero") ? "Saved" : "Save"}
              </button>
              <button type="button" onClick={share} className="flex items-center gap-2 py-3">
                <Share2 size={17} /> {shareStatus || "Share"}
              </button>
            </div>
          </div>
        </section>

        <div className="site-width section-space space-y-16">
          {idea.palette && (
            <section>
              <h2 className="section-title mb-8">Materials and colours</h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4" data-arrive="list">
                {idea.palette.map(([name, colour]) => (
                  <div key={name}>
                    <div className="h-32 border border-black/5 md:h-44" style={{ backgroundColor: colour }} />
                    <p className="mt-3 font-medium">{name}</p>
                    <p className="mt-1 text-xs uppercase text-stone-600">{colour}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          {related.length > 0 && (
            <section>
              <h2 className="section-title mb-8">Related design ideas</h2>
              <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item, i) => {
                  const key = "g-" + item.id
                  return (
                    <div key={item.id}>
                      <PhotoButton photo={photos[i]} onOpen={() => setSelected(i)} className="aspect-[4/3]" />
                      <div className="mt-3 flex items-center justify-between">
                        <Link href={"/design-ideas/" + item.id} className="inline-flex items-center gap-4 text-lg hover:underline">
                          {item.title} <ArrowRight size={17} />
                        </Link>
                        <button type="button" aria-label={"Like " + item.title} aria-pressed={likes.has(key)}
                          className="grid size-11 place-items-center" onClick={() => toggleLike(key)}>
                          <Heart size={18} className={likes.has(key) ? "fill-current" : ""} />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          )}
          <Link href={"/contact?idea=" + id} className="text-link">Discuss this design <ArrowRight size={17} /></Link>
        </div>
        {selected !== null && photos[selected] && <PhotoViewer photos={photos} initial={selected} onClose={() => setSelected(null)} />}
      </main>
      <FooterSection />
    </>
  )
}
