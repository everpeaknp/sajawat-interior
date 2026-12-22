"use client"

import { useState } from "react"
import Link from "next/link"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// SAMPLE RATES in NPR per sq ft. Replace with the studio's real rates.
const spaces = { "Living room": 1800, Bedroom: 1600, Kitchen: 2800, Bathroom: 2500, Office: 1700, "Café or restaurant": 2200 }
const finishes = { Essential: 1, Premium: 1.45, Luxury: 2.1 }
function Choice({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <div className="text-sm font-medium">
      <span aria-hidden>{label}</span>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger aria-label={label} className="mt-2 !h-12 w-full rounded-none border-stone-300 bg-white px-3 text-base focus-visible:border-[#e99816] focus-visible:ring-[#e99816]/30 data-[state=open]:border-[#e99816]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper" data-lenis-prevent="" className="rounded-none border-stone-300 bg-white text-foreground">
          {options.map(o => (
            <SelectItem key={o} value={o} className="rounded-none py-3 text-base focus:bg-stone-100 focus:text-foreground data-[state=checked]:bg-[#e99816] data-[state=checked]:text-white">{o}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

const money = (n: number) => "NPR " + (Math.round(n / 1000) * 1000).toLocaleString("en-IN")

export function PriceEstimate() {
  const [space, setSpace] = useState<keyof typeof spaces>("Living room")
  const [finish, setFinish] = useState<keyof typeof finishes>("Essential")
  const [area, setArea] = useState("150")
  const size = Number(area)
  const valid = size >= 20 && size <= 20000
  const base = size * spaces[space] * finishes[finish]
  const field = "mt-2 h-12 w-full border border-stone-300 bg-white px-3 py-3 text-base"

  return (
    <section id="price-estimate" className="bg-white section-space">
      <div className="site-width">
        <h2 className="section-title mb-4">Estimate your price</h2>
        <p className="mb-10 max-w-xl text-muted-foreground">Choose a space, its size and a finish to see a likely budget range.</p>
        <div className="grid gap-5 sm:grid-cols-3">
          <Choice label="Space" value={space} options={Object.keys(spaces)} onChange={v => setSpace(v as keyof typeof spaces)} />
          <label className="text-sm font-medium">Area (sq ft)
            <input className={field} type="number" inputMode="numeric" min={20} max={20000} value={area} onChange={e => setArea(e.target.value)} />
          </label>
          <Choice label="Finish" value={finish} options={Object.keys(finishes)} onChange={v => setFinish(v as keyof typeof finishes)} />
        </div>
        <div aria-live="polite" className="mt-10 border-t border-stone-300 pt-6">
          <p className="text-3xl font-medium tabular-nums md:text-4xl">
            {valid ? `${money(base * 0.9)} to ${money(base * 1.15)}` : "Enter an area from 20 to 20,000 sq ft"}
          </p>
          <p className="mt-3 text-sm text-muted-foreground">This is a rough guide, not a quotation. The final price depends on a site visit and material choices.</p>
          <Link href="/contact" className="text-link mt-6 inline-flex">Request a site visit</Link>
        </div>
      </div>
    </section>
  )
}
