"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { pricingData } from "@/lib/pricing-data"
import styles from "./design.module.css"

const names = (list: readonly { name: string }[]) => list.map(item => item.name)
const groups: { label: string; many?: boolean; options: string[] }[] = [
  { label: "Room", options: ["Living room", "Bedroom", "Kitchen", "Dining room", "Bathroom", "Home office", "Balcony"] },
  { label: "Style", options: names(pricingData.styles) },
  { label: "Furniture", many: true, options: names(pricingData.furniture) },
  { label: "Lighting", many: true, options: names(pricingData.lighting) },
  { label: "Wall finish", many: true, options: names(pricingData.materials.walls) },
  { label: "Flooring", options: names(pricingData.materials.flooring) },
  { label: "Colours", many: true, options: ["Warm white", "Beige", "Terracotta", "Sage green", "Soft blue", "Charcoal", "Natural wood"] },
]

function buildPrompt(picked: Record<string, string[]>, attached: boolean, extra: string) {
  const list = (label: string) => (picked[label] ?? []).join(", ").toLowerCase()
  const room = list("Room") || "room"
  const style = picked.Style?.[0]
  return [
    attached
      ? `Redesign the ${room} in the attached photo. Keep the same walls, windows, doors and camera angle.`
      : `A photorealistic interior photograph of a ${room} in a home in Nepal.`,
    style && `Style: ${style}.`,
    list("Furniture") && `Add this furniture: ${list("Furniture")}.`,
    list("Lighting") && `Lighting: ${list("Lighting")}.`,
    list("Wall finish") && `Walls: ${list("Wall finish")}.`,
    list("Flooring") && `Flooring: ${list("Flooring")}.`,
    list("Colours") && `Colour palette: ${list("Colours")}.`,
    extra.trim(),
    "Realistic materials, natural daylight, true-to-life proportions. No people, text or watermarks.",
  ].filter(Boolean).join(" ")
}

export function PromptBuilder() {
  const [picked, setPicked] = useState<Record<string, string[]>>({ Room: ["Living room"] })
  const [attached, setAttached] = useState(true)
  const [extra, setExtra] = useState("")
  const [copied, setCopied] = useState("")
  const prompt = buildPrompt(picked, attached, extra)

  function toggle(label: string, option: string, many?: boolean) {
    setPicked(all => {
      const now = all[label] ?? []
      const next = now.includes(option) ? now.filter(item => item !== option) : many ? [...now, option] : [option]
      return { ...all, [label]: next }
    })
  }

  async function copy() {
    await navigator.clipboard.writeText(prompt)
    setCopied(prompt)
  }

  return (
    <div className={styles.builder}>
      <div>
        <h3>Build your AI prompt</h3>
        <p>Click what you want in the room. The prompt writes itself.</p>
        {groups.map(group => (
          <div key={group.label} role="group" aria-label={group.label} className={styles.group}>
            <h4>{group.label}</h4>
            <div>
              {group.options.map(option => (
                <button key={option} type="button" aria-pressed={picked[group.label]?.includes(option) ?? false}
                  onClick={() => toggle(group.label, option, group.many)}>{option}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={styles.output}>
        <label className={styles.check}>
          <input type="checkbox" checked={attached} onChange={event => setAttached(event.target.checked)} />
          I will attach my room photo
        </label>
        <label>Anything else
          <input type="text" value={extra} onChange={event => setExtra(event.target.value)} placeholder="Keep my brown sofa" />
        </label>
        <textarea aria-label="Your prompt" readOnly rows={10} value={prompt} />
        <button type="button" onClick={copy}>
          {copied === prompt ? <><Check size={16} aria-hidden /> Copied</> : <><Copy size={16} aria-hidden /> Copy prompt</>}
        </button>
        <p>Paste it into an AI image tool{attached ? " and attach your photo" : ""}.</p>
      </div>
    </div>
  )
}
