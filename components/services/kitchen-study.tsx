"use client"

import { useEffect, useId, useRef, type ReactNode } from "react"
import { motion } from "framer-motion"
import { animate, inView, stagger } from "motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

// All three planes share a projection. The rear corner stays fixed as the kitchen is fitted out.
const point = (x: number, y: number, z = 0) => [340 + x - y, 226 + (x + y) * .38 - z].join(" ")
const floor = "matrix(1 .38 -1 .38 " + point(0, 0) + ")"
const wall = "matrix(1 .38 0 -1 " + point(0, 0) + ")"
const windowWall = "matrix(-1 .38 0 -1 " + point(0, 0) + ")"

type BlockProps = {
  x: number; y: number; z?: number
  width: number; depth: number; height: number
  fill: string; children?: ReactNode
}

function Block({ x, y, z = 0, width: w, depth: d, height: h, fill, children }: BlockProps) {
  const side = "M0 0v-" + h + "l" + d + " " + -d * .38 + "v" + h + "Z"
  return (
    <g transform={"translate(" + point(x, y + d, z) + ")"} fill={fill}>
      <g transform="matrix(1 .38 0 -1 0 0)">
        <rect width={w} height={h} />
        <g fill="none">{children}</g>
      </g>
      <g transform={"translate(" + w + " " + w * .38 + ")"}>
        <path d={side} />
        <path d={side} fill="#51331b" stroke="none" opacity=".12" />
      </g>
      <g transform={"matrix(1 .38 1 -.38 0 " + -h + ")"}>
        <rect width={w} height={d} />
        <rect width={w} height={d} fill="white" stroke="none" opacity=".27" />
      </g>
    </g>
  )
}

function Layer({ visible, children, delay = 0 }: { visible: boolean; children: ReactNode; delay?: number }) {
  const enabled = useMotionEnabled()
  return (
    <motion.g initial={false} animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -12 }}
      transition={{ duration: enabled ? .48 : 0, delay: enabled && visible ? delay : 0, ease: [.22, 1, .36, 1] }}>
      {children}
    </motion.g>
  )
}

function Stool({ x }: { x: number }) {
  return (
    <g transform={"translate(" + point(x, 213) + ")"} fill="none" stroke="#473a2f" strokeWidth="3">
      <path d="M-13 -41 -17 0M13 -41 17 0M0 -38V4M-14 -17 0 -12 14 -17" />
      <ellipse cy="-42" rx="20" ry="8" fill="#875f44" strokeWidth="1.5" />
      <ellipse cy="-45" rx="20" ry="8" fill="#cca576" strokeWidth="1.5" />
    </g>
  )
}

export function KitchenStudy({ stage }: { stage: number }) {
  const grain = useId()
  const diagram = useRef<SVGSVGElement>(null)
  const enabled = useMotionEnabled()

  // SVG fallback for browsers without WebGL.
  useEffect(() => {
    if (!enabled) return
    const svg = diagram.current!
    const parts = Array.from(svg.querySelectorAll<SVGGElement>("[data-drawing]"))
    let entrance: ReturnType<typeof animate> | undefined
    const unsubscribe = inView(svg, () => {
      entrance = animate(parts, { opacity: [0, 1], y: [12, 0] },
        { delay: stagger(.14), duration: .62, ease: [.22, 1, .36, 1] })
    }, { amount: .2 })
    return () => {
      unsubscribe()
      entrance?.cancel()
    }
  }, [enabled])

  const built = stage >= 3
  const finished = stage === 4
  const oak = built ? "url(#" + grain + ")" : stage === 1 ? "#e3cfb5" : "#fcfaf6"
  const stone = built ? "#f2e9d8" : "#fffdf9"

  return (
    <svg ref={diagram} aria-hidden viewBox="0 0 720 510" fill="none" stroke="#594e40" strokeWidth="1.55"
      strokeLinejoin="round" strokeLinecap="round" className="w-full max-w-[34rem]">
      <defs>
        <pattern id={grain} width="13" height="70" patternUnits="userSpaceOnUse">
          <rect width="13" height="70" fill="#c6a178" stroke="none" />
          <path d="M2 0V70M8 0V70M11 10V49" stroke="#895f39" opacity=".27" strokeWidth=".9" />
        </pattern>
      </defs>

      {/* Window, walls and floor */}
      <g data-drawing="walls">
        <path d="M60 333 340 227 666 349 666 371 383 476 60 351Z" stroke="none" fill="#ddd6ca" opacity=".65" />
        <path d="M60 332.4V342L380 464 660 357V347L380 453Z" fill="#ddd5c8" />
        <path d="M60 332V145L340 38 660 160V347" />
        <path d="M60 332 52 329V141L340 31 668 156V344L660 347V160L340 38 60 145ZM52 141 60 145M660 160 668 156" fill="#fffdf8" />
        <g transform={wall}>
          <rect width="320" height="188" fill={built ? "#e7dece" : "#f3efe7"} />
        </g>
        <g transform={windowWall}>
          <rect width="280" height="188" fill="#fffcf6" />
          <rect x="61" y="50" width="188" height="112" fill="#ece8df" />
          <rect x="66" y="55" width="178" height="102" fill="#fff" />
          <path d="M66 76 87 87 114 82 159 95 176 90 207 106 244 88V55H66Z" fill="#e7e9dc" stroke="none" />
          <path d="M66 64Q120 92 157 70T244 66V55H66Z" fill="#d2d7c2" stroke="none" />
          <path d="M125 55V157M185 55V157M66 130H244" strokeWidth="3" />
          <path d="M56 50H254V46H56Z" fill="#d1c4ae" />
        </g>
      </g>
      <g data-drawing="floor">
        <g transform={floor}>
          <rect width="320" height="280" fill={built ? "#dac4a6" : "#fbfaf6"} />
          <g stroke="#86735d" strokeWidth="1.2" opacity={built ? .6 : .35}>
            {Array.from({ length: 13 }, (_, i) => (
              <path key={i} d={"M0 " + (i + 1) * 20 + "h320 M" + (i % 3 * 85 + 56) + " " + i * 20 + "v20"} />
            ))}
          </g>
          <Layer visible={finished}>
            <path d="M2 70H214V248H2Z" fill="#fff6cc" opacity=".62" stroke="none" />
            <path d="M0 125H214 M0 185H214" stroke="#967d5b" strokeWidth="4" opacity=".32" />
          </Layer>
          <path d="M2 50H318V66H2ZM80 127H257V201H80Z" fill="#67553b" opacity={built ? .17 : 0} stroke="none" />
        </g>
      </g>

      {/* The counter and island begin as outlines on the measured floor. */}
      <g data-drawing="dimensions">
        <motion.g initial={false} animate={{ opacity: stage === 0 ? 1 : 0 }} transition={{ duration: enabled ? .25 : 0 }}>
          <g transform={floor} strokeDasharray="6 6" strokeWidth="2" stroke="#95806b">
            <path d="M0 51H318M80 127H247V187H80ZM242 0V51" />
          </g>
          <path d="M55 346 34 367M376 469 358 490M46 357 365 479M44 351 48 363M363 473 367 485M390 469 404 486M667 362 683 383M398 478 677 372M393 475 403 481M673 368 681 376" />
          <g fill="#675947" stroke="none" fontSize="17" textAnchor="middle">
            <text transform="translate(196 441) rotate(20.8)">4.80 m</text>
            <text transform="translate(545 449) rotate(-20.8)">4.20 m</text>
          </g>
        </motion.g>
      </g>

      <Layer visible={stage >= 1}>
        <Block x={0} y={0} width={242} depth={46} height={59} fill={oak}>
          <path d="M0 5H242M60 5V59M120 5V59M180 5V59M120 31H242" />
        </Block>
        <Block x={0} y={0} z={59} width={242} depth={49} height={4} fill={stone} />
        <Block x={92} y={0} z={113} width={150} depth={28} height={55} fill={oak}>
          <path d="M50 0V55M100 0V55" />
        </Block>
        <Block x={242} y={0} width={76} depth={51} height={168} fill={oak}>
          <path d="M0 6H76M0 52H76M0 99H76M38 99V168" />
          <rect x="4" y="56" width="68" height="39" fill={built ? "#453d35" : stone} />
          <path d="M10 87H66" stroke={built ? "#eadfce" : "#675947"} strokeWidth="2.5" />
        </Block>
        {[106, 137].map(z => <Block key={z} x={7} y={0} z={z} width={80} depth={17} height={3} fill={oak} />)}
      </Layer>

      <Layer visible={stage >= 2} delay={.09}>
        <path d="M469 223 518 242 492 252 443 233Z" fill={built ? "#4d4339" : stone} />
        <path d="M361 186 397 200 376 208 340 194Z" fill="#c6beb2" />
        <path d="M382 192V170Q382 159 375 162L366 165V172" strokeWidth="3" />
      </Layer>

      <Layer visible={stage >= 1} delay={.09}>
        <Block x={88} y={133} width={151} depth={45} height={61} fill={oak}>
          <path d="M0 4H151M50 4V61M101 4V61" />
        </Block>
        <Block x={80} y={127} z={61} width={167} depth={60} height={5} fill={stone} />
      </Layer>

      <Layer visible={stage === 2}>
        <path d="M140 380 115 406M307 443 282 469M125 395 292 458M120 390 130 400M287 453 297 463M533 410 556 432M473 433 496 455M489 447 549 424M484 442 494 452M544 419 554 429" stroke="#a05c31" />
        <g fill="#a05c31" stroke="none" fontSize="16" textAnchor="middle">
          <text transform="translate(197 450) rotate(20.8)">2.50 m</text>
          <text transform="translate(528 459) rotate(-20.8)">0.90 m</text>
        </g>
      </Layer>

      <Layer visible={finished}>
        <Stool x={131} />
        <Stool x={208} />
        <path d="M139 300H184L178 339Q162 348 146 339Z" fill="#b38a69" />
        <path d="M163 300Q149 263 170 215M161 290Q169 258 197 243M160 279Q148 251 118 235" />
        <g stroke="none" fill="#76805b">
          <path d="M169 233Q147 210 183 187Q192 216 169 233M175 261Q188 230 222 239Q203 263 175 261M149 261Q119 263 107 220Q137 225 149 261" />
          <path d="M160 284Q130 288 122 270Q144 262 160 284M158 252Q135 239 139 208Q162 220 158 252M163 281Q193 250 209 274Q186 287 163 281" fill="#495f45" />
        </g>
        <path d="M338 282Q359 311 380 282Z" fill="#94613d" />
        <ellipse cx="359" cy="282" rx="21" ry="5" fill="#c4946c" />
        <path d="M347 142Q335 126 344 121V115H351V121Q360 126 349 142Z" fill="#ae8465" />
        <path d="M379 151V131H389V155Z" fill="#fffcf6" />
      </Layer>
      <Layer visible={built} delay={.16}>
        {[122, 204].map(x => (
          <g key={x} transform={"translate(" + point(x, 155, 188) + ")"}>
            <path d="M0 0V53" />
            <path d="M-20 72Q-18 52 0 52T20 72Z" fill="#494336" />
            <ellipse cy="72" rx="20" ry="4" fill={finished ? "#ffecad" : "#d2c8b6"} />
          </g>
        ))}
      </Layer>
    </svg>
  )
}
