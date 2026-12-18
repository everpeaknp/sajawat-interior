"use client"

import { useState } from "react"
import { PhotoTransition } from "@/components/photo-transition"
import { FilterGrid } from "@/components/filter-grid"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, SlidersHorizontal } from "lucide-react"
import { designIdeasCategories, designIdeasItems } from "@/lib/design-ideas-data"
import { rooms } from "@/lib/rooms-data-custom"

const slides = designIdeasItems.filter(item => ["1", "3", "8"].includes(item.id))
const options = rooms.filter(room => designIdeasItems.some(item => item.room === room.id))
const order = ["3", "14", "10", "4", "8", "6", "16", "9", "2", "15", "11"]
const priority = (id: string) => order.includes(id) ? order.indexOf(id) : order.length
const ideas = [...designIdeasItems].sort((a, b) => priority(a.id) - priority(b.id))

export function IdeasGallery() {
  const [slide, setSlide] = useState(0)
  const [filter, setFilter] = useState("all")
  const [room, setRoom] = useState("")
  const current = slides[slide]
  const filtered = ideas.filter(item =>
    (filter === "all" || item.category === filter) && (!room || item.room === room)
  )

  return (
    <div className="bg-(--paper)">
      <section data-hero="photo" className="relative isolate overflow-hidden bg-stone-800 text-white" aria-label="Design highlights">
        <div className="absolute inset-0 -z-20 overflow-hidden" data-depth="hero">
          <PhotoTransition src={current.src!} alt={current.title} sizes="100vw" priority />
        </div>
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/75 via-black/35 to-black/5"/>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/45 to-transparent to-45%"/>
        <div className="site-width flex min-h-[465px] flex-col justify-center pt-32 pb-12 md:min-h-[clamp(480px,58svh,660px)] md:pt-36 md:pb-16">
          <p className="eyebrow text-white/90">
            Interior inspiration
          </p>
          <h1 className="mt-5 page-title">
            Design Ideas
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-white/95">
            Browse by room or start with a colour, a material or a place in Nepal.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-between gap-6">
            <Link href={"/design-ideas/" + current.id} aria-live="polite"
              className="inline-flex items-center gap-4 border-b border-white/70 py-2 text-sm font-medium hover:text-stone-200">
              {current.title} <ArrowRight size={17}/>
            </Link>
            <div className="flex items-center gap-2">
              <span className="mr-4 hidden text-xs tracking-widest tabular-nums sm:block">0{slide + 1} / 0{slides.length}</span>
              {[-1, 1].map(step => (
                <button key={step} aria-label={step < 0 ? "Previous design" : "Next design"}
                  onClick={() => setSlide((slide + step + slides.length) % slides.length)}
                  className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/70 bg-black/15 transition-colors hover:bg-white hover:text-black">
                  {step < 0 ? <ArrowLeft size={19}/> : <ArrowRight size={19}/>}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="site-width pb-24" aria-label="Inspiration gallery">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-stone-300 py-5 md:py-7">
          <div className="flex w-full flex-wrap justify-between gap-x-2 gap-y-1 sm:w-auto sm:gap-x-5 md:gap-x-8" role="group" aria-label="Idea type">
            {designIdeasCategories.map(({ id, label }) => (
              <button key={id} aria-label={label} aria-pressed={filter === id} onClick={() => setFilter(id)}
                className="min-h-11 cursor-pointer border-b-2 border-transparent py-3 text-xs font-medium text-stone-600 sm:text-sm hover:text-black aria-pressed:border-foreground aria-pressed:text-black">
                <span className="hidden sm:inline">{label}</span>
                <span className="sm:hidden">{id === "all" ? "All" : label.replace("By ", "")}</span>
              </button>
            ))}
          </div>
          <div className="flex w-full min-w-0 items-center justify-between gap-2 sm:w-auto sm:gap-5">
            <span aria-live="polite" className="text-sm text-stone-600">{filtered.length} {filtered.length === 1 ? "idea" : "ideas"}</span>
            <label className="flex min-w-0 items-center gap-2 border border-stone-300 bg-white pl-3 sm:gap-3 sm:pl-4">
              <SlidersHorizontal size={16}/>
              <select value={room} onChange={event => setRoom(event.target.value)} aria-label="Filter by room"
                className="cursor-pointer bg-transparent py-3 pr-2 text-sm">
                <option value="">All rooms</option>
                {options.map(option => <option key={option.id} value={option.id}>{option.title}</option>)}
              </select>
            </label>
          </div>
        </div>
        <FilterGrid className="gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(item => (
            <Link key={item.id} href={"/design-ideas/" + item.id} className="group block">
              <div className="relative flex aspect-[5/4] flex-col overflow-hidden bg-stone-200">
                <div className="relative flex-1 overflow-hidden">
                  <Image src={item.src!} alt={item.title} fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 385px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"/>
                </div>
                {item.palette && <div className="flex h-[17%]">
                  {item.palette.map(([name, color]) => <span key={name} title={name} style={{ backgroundColor: color }} className="flex-1"/>)}
                </div>}
              </div>
              <p className="mt-5 eyebrow text-muted-foreground">
                {item.category === "mood" ? "Mood board" : item.category} · {options.find(r => r.id === item.room)?.title}
              </p>
              <h2 className="mt-2 flex items-center justify-between text-xl font-medium tracking-tight md:text-2xl">
                {item.title}<ArrowRight className="transition-transform group-hover:translate-x-1" size={20}/>
              </h2>
            </Link>
          ))}
        </FilterGrid>
        {!filtered.length && (
          <div className="py-14 text-center">
            <p>No ideas match both filters.</p>
            <button className="mt-4 cursor-pointer border-b border-foreground py-2"
              onClick={() => { setRoom(""); setFilter("all") }}>Show all ideas</button>
          </div>
        )}
      </section>
    </div>
  )
}
