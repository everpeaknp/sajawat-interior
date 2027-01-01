"use client"

import Link from "next/link"
import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { pricingData } from "@/lib/pricing-data"

// Site room ids that are named differently in the price table.
const priceIds: Record<string, string> = { "dining-room": "dining", "master-suite": "master-bedroom" }
const roomIds: Record<string, string> = { dining: "dining-room", "master-bedroom": "master-suite" }
const money = (value: number) => "NPR " + value.toLocaleString("en-IN")

export function RoomEstimator({ room }: { room?: string }) {
  const [selected, setSelected] = useState(() => {
    const id = priceIds[room ?? ""] ?? room
    if (!room) return "living-room"
    return pricingData.roomPricing.some(item => item.id === id) ? id! : ""
  })
  const [quality, setQuality] = useState<"basic" | "standard" | "premium" | "luxury">("standard")
  const current = pricingData.roomPricing.find(item => item.id === selected)
  const wardrobe = pricingData.furniture.find(item => item.id === "wardrobe")
  const pill = (on: boolean) => "rounded-full border px-4 py-2.5 text-sm font-medium transition-colors " +
    (on ? "border-foreground bg-foreground text-white" : "border-foreground/20 bg-white hover:border-foreground")

  return (
    <section aria-labelledby="estimate-title" className="site-width pt-14 md:pt-20">
      <h1 id="estimate-title" className="page-title">Price list &amp; estimate</h1>
      <p className="mt-5 max-w-xl leading-7 text-muted-foreground">{pricingData.pricingNote}</p>
      <div className="mt-9 grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="rounded-3xl bg-(--paper) p-5 !shadow-none sm:p-8">
          <h2 className="mb-4 text-lg font-semibold">Room</h2>
          <div className="flex flex-wrap gap-2">
            {pricingData.roomPricing.map(item => (
              <button key={item.id} type="button" aria-pressed={selected === item.id} className={pill(selected === item.id)} onClick={() => setSelected(item.id)}>
                {item.name}
              </button>
            ))}
          </div>
          <h2 className="mb-4 mt-8 text-lg font-semibold">Finish level</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {pricingData.calculator.qualityLevels.map(level => {
              const id = level.id as typeof quality
              return (
                <button key={id} type="button" aria-pressed={quality === id} onClick={() => setQuality(id)}
                  className={"flex items-center justify-between rounded-2xl border bg-white p-4 text-left transition-colors " + (quality === id ? "border-(--accent) ring-2 ring-(--accent)" : "border-foreground/10 hover:border-foreground/40")}>
                  <span className="font-medium">{level.name}</span>
                  <span className="text-sm tabular-nums text-muted-foreground">{current ? money(current.pricing[id]) : ""}</span>
                </button>
              )
            })}
          </div>
        </div>
        <div className="flex flex-col rounded-3xl bg-stone-900 p-7 text-white sm:p-9">
          <p className="text-sm text-white/70">{current ? current.name + ", " + quality + " finish" : room === "wardrobe-dressing" ? "Fitted wardrobe" : "This space"}</p>
          <p aria-live="polite" className="mt-3 text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
            {current ? money(current.pricing[quality]) : room === "wardrobe-dressing" && wardrobe ? money(wardrobe.minPrice) + " to " + money(wardrobe.maxPrice) : "Quoted after a visit"}
          </p>
          <p className="mt-3 text-sm leading-6 text-white/70">{current ? "Estimated starting price. " : ""}The final quotation follows a site visit.</p>
          <Link href={"/contact?room=" + (selected ? roomIds[selected] ?? selected : room)} className="button-primary mt-8 !rounded-full !bg-(--accent) !text-white lg:mt-auto">
            Book consultation <ArrowRight size={17} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
