"use client"

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import Link from "next/link"
import { ArrowRight, Download, Trash2, Upload } from "lucide-react"
import { pricingData } from "@/lib/pricing-data"
import { PromptBuilder } from "./prompt-builder"
import { Drift, Furniture3D } from "./parallax"
import styles from "./design.module.css"

// Flat drawings mark where a piece would go. viewBox width is always 100.
const art: Record<string, [number, string]> = {
  "sofa": [50, '<rect x="4" y="8" width="92" height="24" fill="#b9a58c"/><rect y="18" width="12" height="24" fill="#a38e74"/><rect x="88" y="18" width="12" height="24" fill="#a38e74"/><rect x="12" y="28" width="76" height="14" fill="#cbb89e"/><path d="M8 42h5v8H8zM87 42h5v8h-5z" fill="#4a3424"/>'],
  "bed": [60, '<rect x="6" width="88" height="30" fill="#8a6a4d"/><rect x="14" y="20" width="32" height="12" fill="#fff"/><rect x="54" y="20" width="32" height="12" fill="#fff"/><rect y="30" width="100" height="22" fill="#e6ddd0"/><path d="M2 52h6v8H2zM92 52h6v8h-6z" fill="#4a3424"/>'],
  "wardrobe": [130, '<rect width="100" height="126" fill="#9a7350"/><path d="M50 4v118" stroke="#5c3f28" stroke-width="2"/><path d="M43 55v18M57 55v18" stroke="#e0a526" stroke-width="3"/><path d="M4 126h6v4H4zM90 126h6v4h-6z" fill="#4a3424"/>'],
  "dining-table": [55, '<rect width="100" height="7" fill="#7b5638"/><path d="M8 7h6v48H8zM86 7h6v48h-6z" fill="#5c3f28"/><path d="M22 18h18v4H22zm0 4h3v33h-3zm15 0h3v33h-3zM60 18h18v4H60zm0 4h3v33h-3zm15 0h3v33h-3z" fill="#3b3836"/>'],
  "tv-unit": [62, '<rect x="14" width="72" height="34" fill="#191718"/><rect y="42" width="100" height="16" fill="#7b5638"/><path d="M33 42v16M66 42v16" stroke="#4a3424"/><path d="M5 58h5v4H5zM90 58h5v4h-5z" fill="#4a3424"/>'],
  "study-table": [60, '<rect y="14" width="100" height="6" fill="#925d36"/><rect x="66" y="20" width="28" height="22" fill="#7b5638"/><path d="M5 20h5v40H5zM90 20h5v40h-5z" fill="#4a3424"/><path d="M36 0h28v12H36zM48 12h4v2h-4z" fill="#3b3836"/>'],
  "coffee-table": [40, '<rect width="100" height="8" fill="#f3e9dd"/><rect x="12" y="8" width="76" height="22" fill="#7b5638"/><path d="M16 30h5v10h-5zM79 30h5v10h-5z" fill="#4a3424"/>'],
  "pendant": [90, '<path d="M50 0v50" stroke="#3b3836" stroke-width="3"/><path d="M15 85Q18 50 50 50t35 35z" fill="#c9962b"/><ellipse cx="50" cy="85" rx="22" ry="5" fill="#ffd197"/>'],
  "chandelier": [80, '<path d="M50 0v30" stroke="#c9962b" stroke-width="3"/><path d="M8 35Q50 75 92 35" fill="none" stroke="#c9962b" stroke-width="4"/><g fill="#ffe2b0"><circle cx="8" cy="30" r="7"/><circle cx="29" cy="47" r="7"/><circle cx="50" cy="55" r="7"/><circle cx="71" cy="47" r="7"/><circle cx="92" cy="30" r="7"/></g>'],
}
const artUrl = (id: string) => {
  const [height, body] = art[id]
  return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="${height * 10}" viewBox="0 0 100 ${height}">${body}</svg>`)
}

const catalog = [...pricingData.furniture, ...pricingData.lighting.filter(light => light.id in art)]
const moods = [["None", ""], ["Warm sand", "#e8c9a0"], ["Sage", "#b7c4a8"], ["Sky", "#bcd0e0"], ["Terracotta", "#dba488"]]

type Piece = { key: number; id: string; x: number; y: number; width: number; flip: boolean }

const money = (value: number) => "NPR " + Math.round(value).toLocaleString("en-IN")
const clamp = (value: number) => Math.min(100, Math.max(0, value))

export function RoomStudio() {
  const [photo, setPhoto] = useState("")
  const [pieces, setPieces] = useState<Piece[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [mood, setMood] = useState("")
  const [strength, setStrength] = useState(35)
  const [wall, setWall] = useState("")
  const [wallArea, setWallArea] = useState("")
  const [floor, setFloor] = useState("")
  const [floorArea, setFloorArea] = useState("")
  const stage = useRef<HTMLDivElement>(null)
  const nextKey = useRef(1)
  const current = pieces.find(piece => piece.key === selected)

  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo) }, [photo])

  function change(key: number, values: Partial<Piece>) {
    setPieces(list => list.map(piece => piece.key === key ? { ...piece, ...values } : piece))
  }

  function add(id: string) {
    const key = nextKey.current++
    setPieces(list => [...list, { key, id, x: 50, y: 65, width: 30, flip: false }])
    setSelected(key)
  }

  function remove(key: number) {
    setPieces(list => list.filter(piece => piece.key !== key))
    setSelected(null)
  }

  function drag(event: PointerEvent<HTMLButtonElement>, piece: Piece) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
    const box = stage.current!.getBoundingClientRect()
    change(piece.key, {
      x: clamp(piece.x + event.movementX / box.width * 100),
      y: clamp(piece.y + event.movementY / box.height * 100),
    })
  }

  function nudge(event: KeyboardEvent, piece: Piece) {
    const moves: Record<string, Partial<Piece>> = {
      ArrowLeft: { x: clamp(piece.x - 2) }, ArrowRight: { x: clamp(piece.x + 2) },
      ArrowUp: { y: clamp(piece.y - 2) }, ArrowDown: { y: clamp(piece.y + 2) },
    }
    if (moves[event.key]) { event.preventDefault(); change(piece.key, moves[event.key]) }
    if (event.key === "Delete" || event.key === "Backspace") { event.preventDefault(); remove(piece.key) }
  }

  async function download() {
    const load = (src: string) => new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image()
      image.onload = () => resolve(image)
      image.onerror = reject
      image.src = src
    })
    const room = await load(photo)
    const canvas = document.createElement("canvas")
    canvas.width = room.naturalWidth
    canvas.height = room.naturalHeight
    const paint = canvas.getContext("2d")!
    paint.drawImage(room, 0, 0)
    if (mood) {
      paint.globalCompositeOperation = "multiply"
      paint.globalAlpha = strength / 100
      paint.fillStyle = mood
      paint.fillRect(0, 0, canvas.width, canvas.height)
      paint.globalCompositeOperation = "source-over"
      paint.globalAlpha = 1
    }
    for (const piece of pieces) {
      const image = await load(artUrl(piece.id))
      const width = piece.width / 100 * canvas.width
      const height = width * art[piece.id][0] / 100
      paint.save()
      paint.translate(piece.x / 100 * canvas.width, piece.y / 100 * canvas.height)
      paint.scale(piece.flip ? -1 : 1, 1)
      paint.drawImage(image, -width / 2, -height / 2, width, height)
      paint.restore()
    }
    const link = document.createElement("a")
    link.download = "my-sajawat-room.jpg"
    link.href = canvas.toDataURL("image/jpeg", 0.92)
    link.click()
  }

  const lines: { key: string; name: string; min: number; max: number }[] = pieces.map(piece => {
    const item = catalog.find(entry => entry.id === piece.id)!
    return { key: String(piece.key), name: item.name, min: item.minPrice, max: item.maxPrice }
  })
  for (const [id, area, list] of [[wall, wallArea, pricingData.materials.walls], [floor, floorArea, pricingData.materials.flooring]] as const) {
    const material = list.find(entry => entry.id === id)
    const size = Math.max(0, Number(area) || 0)
    if (material && size) lines.push({ key: material.id, name: `${material.name}, ${size} sq ft`, min: material.minPrice * size, max: material.maxPrice * size })
  }
  const total = lines.reduce((sum, line) => ({ min: sum.min + line.min, max: sum.max + line.max }), { min: 0, max: 0 })

  return (
    <section id="studio" aria-labelledby="studio-title" className={styles.studio}>
      <div className="site-width section-space">
        <div className={styles.studioHead}>
          <Drift distance={40}>
            <h2 id="studio-title" className="section-title">Room studio</h2>
            <p className={styles.intro}>Upload a photo of your room, place furniture on it and see a likely price. Your photo stays on your device.</p>
          </Drift>
          <Drift distance={-60} className={styles.studioScene}><Furniture3D /></Drift>
        </div>
        <div className={styles.workspace}>
          <div>
            {photo ? (
              <div ref={stage} className={styles.stage} onPointerDown={event => { if (event.target instanceof HTMLImageElement) setSelected(null) }}>
                {/* A local object URL: next/image cannot optimise it. */}
                <img src={photo} alt="Your room" draggable={false} />
                {mood && <div className={styles.tint} style={{ background: mood, opacity: strength / 100 }} />}
                {pieces.map(piece => (
                  <button key={piece.key} type="button" className={styles.piece} aria-pressed={piece.key === selected}
                    aria-label={`${catalog.find(item => item.id === piece.id)!.name}. Arrow keys move it, Delete removes it.`}
                    style={{ left: piece.x + "%", top: piece.y + "%", width: piece.width + "%" }}
                    onFocus={() => setSelected(piece.key)} onKeyDown={event => nudge(event, piece)}
                    onPointerDown={event => { setSelected(piece.key); event.currentTarget.setPointerCapture(event.pointerId) }}
                    onPointerMove={event => drag(event, piece)}>
                    <img src={artUrl(piece.id)} alt="" draggable={false} style={{ scale: piece.flip ? "-1 1" : "1" }} />
                  </button>
                ))}
              </div>
            ) : (
              <label className={styles.drop}>
                <Upload size={28} aria-hidden />
                <strong>Upload your room photo</strong>
                <span>JPG or PNG</span>
                <input type="file" accept="image/*" className="sr-only"
                  onChange={event => { const file = event.target.files?.[0]; if (file) setPhoto(URL.createObjectURL(file)) }} />
              </label>
            )}

            {photo && (
              <div className={styles.toolbar}>
                <button type="button" onClick={download}><Download size={16} aria-hidden /> Download</button>
                <button type="button" onClick={() => { setPhoto(""); setPieces([]); setSelected(null) }}>Change photo</button>
                {current && (
                  <>
                    <label>Size
                      <input type="range" min={8} max={90} value={current.width} onChange={event => change(current.key, { width: Number(event.target.value) })} />
                    </label>
                    <button type="button" onClick={() => change(current.key, { flip: !current.flip })}>Flip</button>
                    <button type="button" onClick={() => remove(current.key)}><Trash2 size={16} aria-hidden /> Remove</button>
                  </>
                )}
              </div>
            )}
          </div>

          <div className={styles.controls}>
            <fieldset disabled={!photo}>
              <legend>Add furniture</legend>
              <div className={styles.catalog}>
                {catalog.map(item => (
                  <button key={item.id} type="button" onClick={() => add(item.id)}>
                    <img src={artUrl(item.id)} alt="" />
                    {item.name}
                  </button>
                ))}
              </div>
              {!photo && <p>Upload a photo first.</p>}
            </fieldset>

            <fieldset disabled={!photo}>
              <legend>Colour mood</legend>
              <div className={styles.moods}>
                {moods.map(([name, color]) => (
                  <button key={name} type="button" aria-pressed={mood === color} onClick={() => setMood(color)}>
                    <i style={{ background: color || "white" }} />{name}
                  </button>
                ))}
              </div>
              {mood && <label>Strength <input type="range" min={10} max={70} value={strength} onChange={event => setStrength(Number(event.target.value))} /></label>}
            </fieldset>

          </div>
        </div>

        <PromptBuilder />

        <div id="price-estimate" className={styles.estimate}>
          <div>
            <h3>Estimate your price</h3>
            <p>Furniture you place is added automatically. Add wall or floor work below.</p>
            {([["Wall finish", wall, setWall, pricingData.materials.walls, wallArea, setWallArea],
              ["Flooring", floor, setFloor, pricingData.materials.flooring, floorArea, setFloorArea]] as const).map(
              ([label, value, setValue, list, area, setArea]) => (
                <div key={label} className={styles.material}>
                  <label>{label}
                    <select value={value} onChange={event => setValue(event.target.value)}>
                      <option value="">No change</option>
                      {list.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
                    </select>
                  </label>
                  <label>Area (sq ft)
                    <input type="number" inputMode="numeric" min={0} value={area} onChange={event => setArea(event.target.value)} />
                  </label>
                </div>
              ))}
          </div>
          <div aria-live="polite">
            <ul>
              {lines.map(line => <li key={line.key}><span>{line.name}</span><span>{money(line.min)} to {money(line.max)}</span></li>)}
            </ul>
            <p className={styles.total}>{lines.length ? `${money(total.min)} to ${money(total.max)}` : "Add furniture or a finish to see a price."}</p>
            <p>{pricingData.pricingNote}</p>
            <Link href="/contact" className="button-primary mt-5">Get an exact quote <ArrowRight size={16} aria-hidden /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}
