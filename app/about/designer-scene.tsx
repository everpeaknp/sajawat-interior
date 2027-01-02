"use client"

import { Suspense, useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber"
import { ContactShadows, RoundedBox } from "@react-three/drei"
import { NeutralToneMapping, PMREMGenerator, type Group } from "three"
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js"
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"
import { holdTablet, raiseHand, rigDesigner, type Mood } from "./designer-rig"

const ink = "#25251f", orange = "#e99816", cream = "#efe6d8", wood = "#9a7350"
const white = "#fffdf8", leaf = "#8ba583", stone = "#d9d4cb"
type Vec = [number, number, number]

// Shared by the hero and the designer so both are seen from the same camera.
const lens = { position: [0, 0, 8.4] as Vec, fov: 31 }

const floor = 1.85
const look = { toneMapping: NeutralToneMapping }, soft = { environmentIntensity: .42 }
const heroPointer = { current: { x: 0, y: 0 } }

const Paint = ({ color, rough = .65 }: { color: string; rough?: number }) => <meshStandardMaterial color={color} roughness={rough} />

const Box = ({ size, at, color, radius = .05, turn }: { size: Vec; at: Vec; color: string; radius?: number; turn?: Vec }) => (
  <RoundedBox args={size} radius={radius} smoothness={3} position={at} rotation={turn}><Paint color={color} /></RoundedBox>
)

const Ball = ({ r, at, color, scale }: { r: number; at: Vec; color: string; scale?: Vec }) => (
  <mesh position={at} scale={scale}><sphereGeometry args={[r, 32, 24]} /><Paint color={color} /></mesh>
)

const Post = ({ at, r, length, color }: { at: Vec; r: number; length: number; color: string }) => (
  <mesh position={at}><capsuleGeometry args={[r, length, 6, 16]} /><Paint color={color} /></mesh>
)

// A piece springs into place when its turn comes.
function Pop({ order, drop = .8, moving, children }: { order: number; drop?: number; moving: boolean; children: React.ReactNode }) {
  const ref = useRef<Group>(null)
  const age = useRef(0)
  useFrame((_, delta) => {
    if (!moving) return
    age.current += Math.min(delta, .1) // paused frames do not count, so nothing is missed off screen
    const t = Math.min(1, Math.max(0, (age.current - order * .14) / .85))
    const back = 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2) // overshoots, then settles
    ref.current!.scale.setScalar(Math.max(.001, back))
    ref.current!.position.y = (1 - t) * drop
  })
  return <group ref={ref} scale={moving ? .001 : 1}>{children}</group>
}

// Soft studio light from all around, with the key from the top right like the card shadows.
function Studio() {
  const gl = useThree(state => state.gl)
  const room = useMemo(() => new PMREMGenerator(gl).fromScene(new RoomEnvironment(), .04), [gl])
  useEffect(() => () => room.dispose(), [room])
  return (
    <>
      <primitive attach="environment" object={room.texture} />
      <hemisphereLight args={["#ffffff", "#e6dccb", .45]} />
      <directionalLight position={[5, 6, 4]} color="#fff6e8" intensity={1.5} />
    </>
  )
}

const withMeshopt = (loader: GLTFLoader) => { loader.setMeshoptDecoder(MeshoptDecoder) }
const blend = (from: number, to: number, ease: number) => from + (to - from) * ease

// What the designer does beside each step: [mouth, brow lift, head tilt, tablet lift, raised hand].
const acts: [Mood, number, number, number, number][] = [
  ["smile", .005, .12, 0, 0],
  ["oh", .03, -.06, .3, 0],
  ["talk", .01, .03, 1, 0],
  ["laugh", .025, .08, 0, 1],
]

// The studio's designer, sculpted from the character sheet.
function Designer({ moving, pointer, stride, trip }: { moving: boolean; pointer: React.RefObject<{ x: number; y: number }>; stride: React.RefObject<number>; trip: React.RefObject<Trip> }) {
  const model = useLoader(GLTFLoader, "/models/designer.glb", withMeshopt)
  const rig = useMemo(() => {
    const made = rigDesigner(model.scene, model.parser.json.asset.extras.hands)
    made.mouth("laugh")
    made.brows(.02, .02)
    made.lids(0)
    holdTablet(made, 0)
    raiseHand(made, 1, 0, 0)
    return made
  }, [model])
  const now = useRef({ age: 0, walk: 0, up: 1, lift: 0, brow: .02, x: 0, y: 0 })

  useFrame((_, delta) => {
    if (!moving) return
    const s = now.current, ease = Math.min(1, delta * 6), pace = stride.current
    const t = s.age += Math.min(delta, .1), { step, away } = trip.current
    s.walk += delta * 9 * pace
    const beat = t % 6, hello = beat < 2.6
    // On the platform: wave, then chat. On the path: whatever the step calls for.
    const [mood, brow, tilt, lift, up] = pace > .25 ? ["smile", 0, 0, 0, 0] as const
      : away < .2 || step < 0 ? [hello ? "laugh" : Math.sin(t * 9) > 0 ? "talk" : "smile", hello ? .025 : .005, hello ? .08 : 0, 0, 1] as const
        : acts[step]
    s.up = blend(s.up, up, ease * .7)
    s.lift = blend(s.lift, lift, ease * .7)
    s.brow = blend(s.brow, brow, ease)
    s.x = blend(s.x, pointer.current.x, ease)
    s.y = blend(s.y, lift > .5 ? .5 : pointer.current.y, ease)

    rig.step(s.walk, pace)
    rig.hips.position.y = rig.rest.get("hips")!.y + Math.abs(Math.cos(s.walk)) * .05 * pace
    rig.spine.rotation.set(Math.sin(t * 1.8) * .012 + pace * .05, Math.sin(s.walk) * .1 * pace, Math.sin(t * .9) * .018)
    rig.spine.scale.setScalar(1 + Math.sin(t * 1.8) * .006)
    rig.head.rotation.set(s.y * .35, s.x * .9 - rig.spine.rotation.y, blend(rig.head.rotation.z, tilt + Math.sin(t * .7) * .025, ease))
    rig.look(s.x * 1.1, s.y)
    rig.lids(t % 3.4 < .14 ? 1 : 0)
    rig.brows(s.brow, s.brow + (mood === "oh" ? .015 : 0))
    rig.mouth(mood)
    holdTablet(rig, s.lift)
    raiseHand(rig, s.up, hello || step === 3 ? Math.sin(t * 8) * s.up : Math.sin(t * 1.5) * .15, Math.sin(s.walk) * pace)
  })

  return <primitive object={model.scene} />
}

// Things on the designer's desk, floating at different depths.
function Plan() {
  return (
    <group rotation={[0, .3, -.06]}>
      <Box size={[1.15, .86, .05]} at={[0, 0, 0]} color={white} radius={.03} />
      {([[0, .3, .92, .02], [0, -.3, .92, .02], [-.45, 0, .02, .62], [.45, 0, .02, .62], [.05, .05, .02, .5], [-.2, -.06, .48, .02]] as const).map(([x, y, w, h], i) => (
        <Box key={i} size={[w, h, .012]} at={[x, y, .03]} color={ink} radius={.004} />
      ))}
      <Box size={[.26, .18, .012]} at={[.24, -.14, .03]} color={orange} radius={.004} />
    </group>
  )
}

function Swatches() {
  return (
    <group>
      {[orange, leaf, wood, white, ink].map((color, i) => (
        <group key={color} rotation={[0, 0, .7 - i * .35]} position={[0, 0, i * .025]}>
          <Box size={[.22, .7, .02]} at={[0, .34, 0]} color={color} radius={.008} />
        </group>
      ))}
      <Ball r={.05} at={[0, 0, .16]} color={ink} />
    </group>
  )
}

function Layers({ moving, host }: { moving: boolean; host: React.RefObject<HTMLDivElement | null> }) {
  const stage = useRef<Group>(null), far = useRef<Group>(null), near = useRef<Group>(null)
  const pointer = heroPointer
  const fit = Math.min(1, useThree(state => state.viewport.width) / 4.9)
  useEffect(() => {
    const move = (event: PointerEvent) => {
      const box = host.current!.getBoundingClientRect()
      pointer.current = {
        x: Math.max(-.6, Math.min(.6, (event.clientX - box.left - box.width / 2) / window.innerWidth)),
        y: Math.max(-.5, Math.min(.5, (event.clientY - box.top - box.height * .3) / window.innerHeight)),
      }
    }
    window.addEventListener("pointermove", move)
    return () => window.removeEventListener("pointermove", move)
  }, [host])

  useFrame(({ clock, camera }, delta) => {
    if (!moving) return
    // 0 at the top of the page, 1 once the opening section has scrolled most of the way out.
    const gone = Math.max(0, Math.min(1, window.scrollY / (host.current!.offsetHeight || 1)))
    const ease = Math.min(1, delta * 5), t = clock.elapsedTime, { x, y } = pointer.current
    // The camera leans with the pointer, so near and far things slide past each other.
    camera.position.x += (x * 3.2 - camera.position.x) * ease
    camera.position.y += (-y * 1.8 - camera.position.y) * ease
    camera.lookAt(0, 0, 0)
    stage.current!.rotation.y += (gone * .9 - stage.current!.rotation.y) * ease
    // Scrolling pulls the layers apart: the back one lags behind, the front one races ahead.
    far.current!.position.y += (gone * -1.5 + Math.sin(t * .7) * .07 - far.current!.position.y) * ease
    far.current!.position.x += (x * -.6 - far.current!.position.x) * ease
    near.current!.position.y += (gone * 2.1 + Math.cos(t) * .09 - near.current!.position.y) * ease
    near.current!.position.x += (x * 1.1 - near.current!.position.x) * ease
  })

  return (
    <group position={[0, -1.85 * fit, 0]} scale={fit}>
      <group ref={far}>
        <Pop order={1} moving={moving}>
        <group position={[-1.9, 2.65, -1.8]} scale={1.2}><Plan /></group>
        <group position={[1.95, 2.7, -1.8]} scale={1.2}><Swatches /></group>
        </Pop>
      </group>
      <group ref={stage}>
        <mesh position={[0, -.08, 0]}><cylinderGeometry args={[1.5, 1.62, .15, 96]} /><Paint color={stone} /></mesh>
        <Pop order={0} moving={moving}>
        <group position={[1.05, 0, -.2]}>
          <mesh position={[0, .2, 0]}><cylinderGeometry args={[.22, .16, .4, 32]} /><Paint color={wood} /></mesh>
          {([[0, .62, 0], [-.14, .82, .02], [.14, .88, -.04], [0, 1.05, 0]] as Vec[]).map((at, i) => (
            <Ball key={i} r={.17} at={at} color={leaf} scale={[.8, 1.35, .6]} />
          ))}
        </group>
        </Pop>
      </group>
      <group ref={near}>
        <Pop order={2} moving={moving}>
        <mesh position={[-1.55, 1.15, 1.7]} rotation={[.5, .4, 0]}><torusGeometry args={[.22, .09, 20, 48]} /><Paint color={orange} rough={.35} /></mesh>
        <Box size={[.28, .28, .28]} at={[1.5, 1.5, 1.6]} color={ink} turn={[.5, .7, 0]} />
        <Ball r={.12} at={[-1.1, 3.25, 1.3]} color={leaf} />
        <Ball r={.09} at={[1, 3.4, 1]} color={orange} />
        </Pop>
      </group>
      <ContactShadows position={[0, .001, 0]} opacity={.4} scale={5} blur={2.2} far={2} />
    </group>
  )
}

export default function DesignerScene() {
  const host = useRef<HTMLDivElement>(null)
  const moving = useMotionEnabled()
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    watch.observe(host.current!)
    return () => watch.disconnect()
  }, [])

  return (
    <div ref={host} aria-hidden className="size-full !rounded-none">
      <Canvas dpr={[1, 1.75]} frameloop={visible && moving ? "always" : "demand"} camera={lens} gl={look} scene={soft}
        style={{ touchAction: "pan-y" }}>
        <Studio />
        <Layers moving={moving} host={host} />
      </Canvas>
    </div>
  )
}

export type Trip = { heading: number; away: number; step: number }

// Faces where the path is going and steps while the page is scrolling.
function Walking({ moving, trip, fit, host }: { moving: boolean; trip: React.RefObject<Trip>; fit: number; host: React.RefObject<HTMLDivElement | null> }) {
  const turn = useRef<Group>(null)
  const stride = useRef(0), last = useRef<number | null>(null)
  const pointer = useRef({ x: 0, y: 0 })
  useEffect(() => {
    const move = (event: PointerEvent) => {
      const box = host.current!.getBoundingClientRect()
      pointer.current = {
        x: Math.max(-.6, Math.min(.6, (event.clientX - box.left - box.width / 2) / window.innerWidth)),
        y: Math.max(-.5, Math.min(.5, (event.clientY - box.top - box.height * .3) / window.innerHeight)),
      }
    }
    window.addEventListener("pointermove", move)
    return () => window.removeEventListener("pointermove", move)
  }, [host])

  useFrame(({ camera }, delta) => {
    if (!moving) return
    const ease = Math.min(1, delta * 5), home = 1 - trip.current.away
    camera.position.x += (heroPointer.current.x * 3.2 * home - camera.position.x) * ease
    camera.position.y += (-heroPointer.current.y * 1.8 * home - camera.position.y) * ease
    camera.lookAt(0, 0, 0)
    const speed = last.current === null ? 0 : Math.abs(window.scrollY - last.current) / Math.max(delta, .001)
    last.current = window.scrollY
    stride.current += (Math.min(1, speed / 250) - stride.current) * Math.min(1, delta * 8)
    const face = stride.current > .08 ? trip.current.heading * .9 : 0
    turn.current!.rotation.y += (face - turn.current!.rotation.y) * Math.min(1, delta * 6)
  })
  return (
    <group position={[0, -floor * fit, 0]} scale={fit}>
      <Pop order={0} drop={2.4} moving={moving}>
        <group ref={turn}><Designer moving={moving} pointer={pointer} stride={stride} trip={trip} /></group>
      </Pop>
      <mesh position={[0, .004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[.62, 40]} /><meshBasicMaterial color={ink} transparent opacity={.13} />
      </mesh>
    </group>
  )
}

function useVisible(host: React.RefObject<HTMLDivElement | null>) {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    watch.observe(host.current!)
    return () => watch.disconnect()
  }, [host])
  return visible
}

// Tells the page once the designer has been on screen for a frame or two.
function Drawn({ onReady }: { onReady: () => void }) {
  const frames = useRef(0)
  useFrame(({ invalidate }) => {
    if (++frames.current === 3) onReady()
    else if (frames.current < 3) invalidate()
  })
  return null
}

export function DesignerWalker({ trip, fit, onReady }: { trip: React.RefObject<Trip>; fit: number; onReady: () => void }) {
  const host = useRef<HTMLDivElement>(null)
  const moving = useMotionEnabled()
  const visible = useVisible(host)
  return (
    <div ref={host} aria-hidden className="size-full !rounded-none">
      {/* offsetSize: the layer is scaled with CSS, which must not resize the drawing. */}
      <Canvas dpr={[1, 1.75]} resize={{ offsetSize: true }} frameloop={visible && moving ? "always" : "demand"} camera={lens} gl={look} scene={soft}
        style={{ pointerEvents: "none" }}>
        <Studio />
        <Suspense><Walking moving={moving} trip={trip} fit={fit} host={host} /><Drawn onReady={onReady} /></Suspense>
      </Canvas>
    </div>
  )
}

// Pinned to a spot in the steps (fractions of their box). Depth does the rest: pieces
// nearer than the page rush past it, pieces behind it lag.
function Item({ x, y, z, spin = .6, area, children }: { x: number; y: number; z: number; spin?: number; area: React.RefObject<HTMLElement | null>; children: React.ReactNode }) {
  const ref = useRef<Group>(null)
  useFrame(({ clock, gl, size, viewport }) => {
    const box = area.current!.getBoundingClientRect(), frame = gl.domElement.getBoundingClientRect()
    const unit = viewport.height / size.height
    const off = frame.top + frame.height / 2 - (box.top + box.height * y)
    const t = clock.elapsedTime, group = ref.current!
    group.position.set((x - .5) * viewport.width * (8.4 - z) / 8.4, off * unit + Math.sin(t + y * 9) * .06, z)
    group.rotation.set(off * .0006, off * .0016 * spin + heroPointer.current.x * .8, Math.sin(t * .6 + x * 9) * .05)
  })
  return <group ref={ref}>{children}</group>
}

function Armchair() {
  return (
    <group scale={.62} position={[0, -.5, 0]} rotation={[.12, -.45, 0]}>
      <Box size={[1.6, .4, 1.35]} at={[0, .6, 0]} color={orange} radius={.16} />
      <Box size={[1.6, 1.2, .36]} at={[0, 1.2, -.58]} color={orange} radius={.17} turn={[-.12, 0, 0]} />
      {[-.84, .84].map(x => <Box key={x} size={[.34, .78, 1.45]} at={[x, .72, 0]} color={cream} radius={.14} />)}
      {[-.75, .75].flatMap(x => [-.5, .5].map(z => <Post key={x + ":" + z} at={[x, .23, z]} r={.05} length={.34} color={wood} />))}
      <Box size={[.6, .52, .2]} at={[.3, 1.08, -.28]} color={leaf} radius={.1} turn={[-.2, -.15, .1]} />
    </group>
  )
}

function Tape() {
  return (
    <group rotation={[.2, .5, .1]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.5, .5, .34, 48]} /><Paint color="#f2c230" rough={.35} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.3, .3, .37, 40]} /><Paint color={ink} rough={.4} /></mesh>
      <Box size={[1.5, .2, .02]} at={[.95, -.4, 0]} color="#f7e7a6" radius={.008} />
      {Array.from({ length: 11 }, (_, i) => <Box key={i} size={[.014, i % 5 ? .07 : .13, .006]} at={[.52 + i * .11, i % 5 ? -.335 : -.365, .014]} color={ink} radius={.002} />)}
      <Box size={[.04, .28, .1]} at={[1.7, -.43, 0]} color={ink} radius={.01} />
    </group>
  )
}

function Lamp() {
  return (
    <group>
      <Post at={[0, 1, 0]} r={.014} length={1} color={ink} />
      <mesh><sphereGeometry args={[.55, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={ink} roughness={.35} side={2} /></mesh>
      <mesh position={[0, -.02, 0]}><sphereGeometry args={[.2, 24, 24]} /><meshStandardMaterial color="#ffe2b0" emissive="#ffb65c" emissiveIntensity={1.5} /></mesh>
    </group>
  )
}

const Ring = ({ color, size = .3 }: { color: string; size?: number }) => (
  <mesh rotation={[.6, .4, 0]}><torusGeometry args={[size, size * .36, 20, 48]} /><Paint color={color} rough={.35} /></mesh>
)

// Floating pieces beside the four steps, in the half of each row the card leaves empty.
export function PathScenery({ area }: { area: React.RefObject<HTMLElement | null> }) {
  const host = useRef<HTMLDivElement>(null)
  const moving = useMotionEnabled()
  const visible = useVisible(host)
  return (
    <div ref={host} aria-hidden className="size-full !rounded-none">
      <Canvas dpr={[1, 1.5]} frameloop={visible && moving ? "always" : "demand"} camera={lens} gl={look} scene={soft} style={{ pointerEvents: "none" }}>
        <Studio />
        <Item area={area} x={.83} y={.16} z={.6}><Armchair /></Item>
        <Item area={area} x={.15} y={.38} z={1}><group scale={.8}><Tape /></group></Item>
        <Item area={area} x={.83} y={.63} z={.4}><Plan /></Item>
        <Item area={area} x={.17} y={.88} z={.8}><Lamp /></Item>
        <Item area={area} x={.68} y={.05} z={-5}><Ring color={leaf} size={.5} /></Item>
        <Item area={area} x={.3} y={.3} z={2.6}><Ball r={.11} at={[0, 0, 0]} color={orange} /></Item>
        <Item area={area} x={.06} y={.5} z={-4}><Box size={[.7, .7, .7]} at={[0, 0, 0]} color={cream} radius={.1} turn={[.5, .6, 0]} /></Item>
        <Item area={area} x={.69} y={.7} z={2.4}><Ring color={orange} size={.13} /></Item>
        <Item area={area} x={.95} y={.52} z={-4.5}><Ball r={.4} at={[0, 0, 0]} color={wood} /></Item>
        <Item area={area} x={.32} y={.8} z={-3}><Swatches /></Item>
      </Canvas>
    </div>
  )
}
