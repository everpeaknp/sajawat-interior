"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { ContactShadows, RoundedBox } from "@react-three/drei"
import { Quaternion, Vector3, type Group } from "three"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

const ink = "#25251f", orange = "#e99816", cream = "#efe6d8", wood = "#9a7350", sage = "#87977c"
const skin = "#d59a73", hair = "#2c1d16", white = "#fffdf8"
type Vec = [number, number, number]

// Shared by the hero and the designer so both are seen from the same camera.
const lens = { position: [0, 0, 8.4] as Vec, fov: 31 }

const floor = 1.85
const heroPointer = { current: { x: 0, y: 0 } }

const Paint = ({ color, rough = .65 }: { color: string; rough?: number }) => <meshStandardMaterial color={color} roughness={rough} />

const Box = ({ size, at, color, radius = .05, turn }: { size: Vec; at: Vec; color: string; radius?: number; turn?: Vec }) => (
  <RoundedBox args={size} radius={radius} smoothness={3} position={at} rotation={turn}><Paint color={color} /></RoundedBox>
)

const Ball = ({ r, at, color, scale }: { r: number; at: Vec; color: string; scale?: Vec }) => (
  <mesh position={at} scale={scale}><sphereGeometry args={[r, 32, 24]} /><Paint color={color} /></mesh>
)

// A rounded limb running from one joint to the next.
function Limb({ from, to, r, color }: { from: Vec; to: Vec; r: number; color: string }) {
  const { at, turn, length } = useMemo(() => {
    const a = new Vector3(...from), b = new Vector3(...to), line = b.clone().sub(a)
    return {
      at: a.add(b).multiplyScalar(.5),
      turn: new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), line.clone().normalize()),
      length: line.length(),
    }
  }, [from, to])
  return <mesh position={at} quaternion={turn}><capsuleGeometry args={[r, length, 8, 20]} /><Paint color={color} /></mesh>
}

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

function Hand({ at, turn }: { at: Vec; turn?: Vec }) {
  return (
    <group position={at} rotation={turn}>
      <Ball r={.1} at={[0, 0, 0]} color={skin} scale={[1, 1.1, .6]} />
      {[-.066, -.022, .022, .066].map((x, i) => <Limb key={x} from={[x, .07, 0]} to={[x * 1.35, i === 0 || i === 3 ? .17 : .2, 0]} r={.026} color={skin} />)}
      <Limb from={[-.07, -.03, .01]} to={[-.15, .06, .03]} r={.03} color={skin} />
    </group>
  )
}

function Face({ eyes, irises, brows }: { eyes: React.RefObject<Group | null>; irises: React.RefObject<Group | null>; brows: React.RefObject<Group | null> }) {
  return (
    <>
      <group ref={eyes} position={[0, .02, 0]}>
        {[-.15, .15].map(x => <Ball key={x} r={.072} at={[x, 0, .375]} color={white} scale={[1, .95, .45]} />)}
        <group ref={irises}>
          {[-.15, .15].map(x => (
            <group key={x} position={[x, 0, 0]}>
              <Ball r={.043} at={[0, 0, .404]} color="#6b3f24" scale={[1, 1, .4]} />
              <Ball r={.023} at={[0, 0, .418]} color="#120c09" scale={[1, 1, .4]} />
              <Ball r={.01} at={[.016, .016, .429]} color="#ffffff" />
            </group>
          ))}
        </group>
        {[-.15, .15].map(x => <Limb key={x} from={[x - .07, .055, .405]} to={[x + .07, .055, .405]} r={.01} color={hair} />)}
      </group>
      <group ref={brows}>
        {[-1, 1].map(side => <Limb key={side} from={[side * .07, .17, .4]} to={[side * .22, .185, .355]} r={.019} color={hair} />)}
      </group>
      {/* Glasses */}
      {[-.15, .15].map(x => (
        <mesh key={x} position={[x, .02, .47]}><torusGeometry args={[.115, .012, 12, 48]} /><Paint color={ink} rough={.25} /></mesh>
      ))}
      <Box size={[.08, .016, .016]} at={[0, .045, .47]} color={ink} radius={.006} />
      {[-1, 1].map(side => <Limb key={side} from={[side * .262, .04, .465]} to={[side * .42, .03, .03]} r={.009} color={ink} />)}
      {/* Nose, cheeks and an open smile */}
      <Ball r={.05} at={[0, -.07, .425]} color="#c98a63" scale={[.85, .95, .8]} />
      <group position={[0, -.165, .392]} rotation={[.42, 0, 0]}>
        <mesh><circleGeometry args={[.095, 32, Math.PI, Math.PI]} /><Paint color="#5c2320" /></mesh>
        <Box size={[.13, .028, .008]} at={[0, -.016, .003]} color="#ffffff" radius={.003} />
        <Ball r={.04} at={[0, -.066, -.004]} color="#d46a62" scale={[1.2, .55, .25]} />
        <mesh position={[0, 0, .004]} rotation={[0, 0, Math.PI]}><torusGeometry args={[.095, .012, 10, 32, Math.PI]} /><Paint color="#a8493f" /></mesh>
        <Limb from={[-.095, 0, .004]} to={[.095, 0, .004]} r={.011} color="#a8493f" />
      </group>
      {[-.26, .26].map(x => <Ball key={x} r={.065} at={[x, -.11, .318]} color="#dd7f6b" scale={[1, .6, .3]} />)}
      {/* Fringe, side locks, ears and earrings */}
      {([[-.2, .3, .27, .35], [-.04, .345, .3, .15], [.13, .335, .29, -.2], [.27, .27, .22, -.5]] as const).map(([x, y, z, roll]) => (
        <mesh key={x} position={[x, y, z]} rotation={[0, 0, roll]} scale={[1.45, .6, .6]}><sphereGeometry args={[.1, 24, 16]} /><Paint color={hair} rough={.85} /></mesh>
      ))}
      {[-1, 1].map(side => (
        <group key={side}>
          <Limb from={[side * .39, .14, .1]} to={[side * .4, -.2, .09]} r={.038} color={hair} />
          <Ball r={.085} at={[side * .42, -.02, 0]} color={skin} scale={[.7, 1, .8]} />
          <mesh position={[side * .44, -.14, .03]}><torusGeometry args={[.045, .012, 10, 24]} /><Paint color={orange} rough={.25} /></mesh>
        </group>
      ))}
    </>
  )
}

// The studio's designer: an original cartoon figure who drops in, waves and keeps moving.
function Designer({ moving, pointer, stride }: { moving: boolean; pointer: React.RefObject<{ x: number; y: number }>; stride?: React.RefObject<number> }) {
  const legs = useRef<(Group | null)[]>([])
  const body = useRef<Group>(null), head = useRef<Group>(null), wave = useRef<Group>(null), tablet = useRef<Group>(null)
  const eyes = useRef<Group>(null), irises = useRef<Group>(null), brows = useRef<Group>(null)
  const age = useRef(0)

  useFrame((_, delta) => {
    if (!moving) return
    const t = age.current += Math.min(delta, .1), ease = Math.min(1, delta * 6)
    const beat = t % 6, hello = beat < 2.4
    const pace = stride?.current ?? 0
    legs.current.forEach((leg, i) => { leg!.rotation.x = Math.sin(t * 11 + i * Math.PI) * .55 * pace })
    body.current!.position.y = Math.sin(t * 1.8) * .025
    body.current!.rotation.z = Math.sin(t * .9) * .025
    head.current!.rotation.y += (pointer.current.x * .9 - head.current!.rotation.y) * ease
    head.current!.rotation.x += (pointer.current.y * .35 - head.current!.rotation.x) * ease
    head.current!.rotation.z += ((hello ? .09 : Math.sin(t * .7) * .04) - head.current!.rotation.z) * ease
    irises.current!.position.x += (pointer.current.x * .035 - irises.current!.position.x) * ease
    irises.current!.position.y += (-pointer.current.y * .025 - irises.current!.position.y) * ease
    eyes.current!.scale.y = t % 3.4 < .13 ? .1 : 1
    brows.current!.position.y += ((hello ? .03 : 0) - brows.current!.position.y) * ease
    wave.current!.rotation.z += ((hello ? Math.sin(t * 9) * .38 - .12 : .25) - wave.current!.rotation.z) * ease
    // Between waves the tablet comes up to be read.
    const reading = beat > 3.2 && beat < 5.2
    tablet.current!.position.y += ((reading ? .12 : 0) - tablet.current!.position.y) * ease * .6
    tablet.current!.rotation.x += ((reading ? -.06 : 0) - tablet.current!.rotation.x) * ease * .6
  })

  return (
    <group>
      {[-.22, .22].map((x, i) => (
        <group key={x} position={[0, 1.25, 0]} ref={leg => { legs.current[i] = leg }}><group position={[0, -1.25, 0]}>
          <Limb from={[x, 1.25, 0]} to={[x * 1.1, .3, 0]} r={.15} color={ink} />
          <mesh position={[x * 1.1, .29, 0]}><cylinderGeometry args={[.162, .162, .09, 24]} /><Paint color="#3a3a33" /></mesh>
          <Box size={[.33, .17, .5]} at={[x * 1.12, .12, .1]} color={white} radius={.08} />
          <Box size={[.35, .06, .53]} at={[x * 1.12, .035, .1]} color={orange} radius={.025} />
          {[.16, .22, .28].map(z => <Box key={z} size={[.14, .014, .022]} at={[x * 1.12, .205, z]} color={ink} radius={.005} />)}
        </group></group>
      ))}
      <group ref={body}>
        {/* Sweater, hips and belt */}
        <mesh position={[0, 1.78, 0]} scale={[1, 1, .74]}><capsuleGeometry args={[.42, .5, 12, 40]} /><Paint color={orange} /></mesh>
        <Ball r={.375} at={[0, 1.3, 0]} color={ink} scale={[1.02, .62, .76]} />
        <mesh position={[0, 1.37, 0]} scale={[1, 1, .76]}><cylinderGeometry args={[.403, .4, .09, 48]} /><Paint color={wood} rough={.4} /></mesh>
        <Box size={[.13, .1, .04]} at={[0, 1.37, .31]} color="#d9b36a" radius={.015} />
        <Box size={[.07, .05, .02]} at={[0, 1.37, .335]} color={wood} radius={.008} />
        <mesh position={[.4, 1.28, .14]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[.09, .09, .07, 32]} /><Paint color="#f2c230" rough={.35} /></mesh>
        <Box size={[.05, .16, .012]} at={[.4, 1.17, .22]} color="#f7e7a6" radius={.004} />

        {/* Collar, lanyard and name badge */}
        <mesh position={[0, 2.34, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, .82, 1]}><torusGeometry args={[.19, .045, 14, 40]} /><Paint color={cream} /></mesh>
        {[-1, 1].map(side => <Box key={side} size={[.15, .09, .03]} at={[side * .1, 2.28, .22]} turn={[-.5, 0, side * .6]} color={white} radius={.012} />)}
        {[-1, 1].map(side => <Limb key={side} from={[side * .16, 2.3, .22]} to={[side * .02, 2.08, .33]} r={.012} color={ink} />)}
        <Box size={[.17, .14, .02]} at={[0, 2.01, .34]} color={white} radius={.012} />
        <Box size={[.12, .025, .006]} at={[0, 2.035, .353]} color={orange} radius={.002} />
        <Box size={[.09, .012, .006]} at={[0, 1.99, .353]} color={ink} radius={.002} />

        <mesh position={[0, 2.42, 0]}><cylinderGeometry args={[.13, .15, .24, 24]} /><Paint color={skin} /></mesh>
        <group ref={head} position={[0, 2.86, 0]}>
          <Ball r={.42} at={[0, 0, 0]} color={skin} />
          <mesh position={[0, .04, -.03]} rotation={[-.45, 0, 0]}>
            <sphereGeometry args={[.45, 40, 24, 0, Math.PI * 2, 0, Math.PI * .47]} /><Paint color={hair} rough={.85} />
          </mesh>
          <Ball r={.42} at={[0, -.02, -.12]} color={hair} scale={[1.03, 1, .85]} />
          <Ball r={.2} at={[0, .46, -.2]} color={hair} />
          <mesh position={[0, .42, -.18]} rotation={[1.2, 0, 0]}><torusGeometry args={[.17, .028, 12, 36]} /><Paint color={orange} /></mesh>
          <Face eyes={eyes} irises={irises} brows={brows} />
          <group position={[.47, .1, -.04]} rotation={[.7, 0, 0]}>
            <mesh><cylinderGeometry args={[.025, .025, .42, 12]} /><Paint color={sage} /></mesh>
            <mesh position={[0, .25, 0]}><coneGeometry args={[.025, .08, 12]} /><Paint color={wood} /></mesh>
          </group>
        </group>

        {/* Arm holding the tablet, with a watch */}
        <group ref={tablet}>
          <Limb from={[-.4, 2.12, 0]} to={[-.68, 1.62, .08]} r={.12} color={orange} />
          <Limb from={[-.67, 1.63, .09]} to={[-.62, 1.625, .15]} r={.125} color={cream} />
          <Limb from={[-.68, 1.62, .08]} to={[-.34, 1.6, .46]} r={.09} color={skin} />
          <Limb from={[-.45, 1.607, .336]} to={[-.42, 1.605, .37]} r={.103} color={ink} />
          <group position={[-.12, 1.72, .52]} rotation={[-.22, .12, .1]}>
            <Box size={[.62, .46, .05]} at={[0, 0, 0]} color={ink} radius={.03} />
            <Box size={[.54, .38, .012]} at={[0, 0, .028]} color={white} radius={.005} />
            <Box size={[.26, .11, .006]} at={[-.08, -.08, .037]} color={orange} radius={.002} />
            <Box size={[.12, .18, .006]} at={[.15, .04, .037]} color={sage} radius={.002} />
            <Box size={[.2, .015, .006]} at={[-.1, .09, .037]} color={ink} radius={.002} />
          </group>
          <Hand at={[-.38, 1.58, .52]} turn={[0, 0, -1.25]} />
        </group>

        {/* Waving arm */}
        <Limb from={[.4, 2.12, 0]} to={[.82, 1.96, .04]} r={.12} color={orange} />
        <group ref={wave} position={[.82, 1.96, .04]} rotation={[0, 0, -.12]}>
          <Limb from={[0, 0, 0]} to={[.03, .13, .016]} r={.125} color={cream} />
          <Limb from={[0, 0, 0]} to={[.1, .5, .06]} r={.09} color={skin} />
          <Hand at={[.12, .64, .07]} turn={[0, 0, -.18]} />
        </group>
      </group>
    </group>
  )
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
      {[orange, sage, wood, cream, ink].map((color, i) => (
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
        <Pop order={3} moving={moving}>
        <group position={[-1.9, 2.65, -1.8]} scale={1.2}><Plan /></group>
        <group position={[1.95, 2.7, -1.8]} scale={1.2}><Swatches /></group>
        <mesh position={[0, 2.1, -2.6]} scale={1.25}><torusGeometry args={[1.45, .06, 16, 80, Math.PI]} /><Paint color={cream} /></mesh>
        </Pop>
      </group>
      <group ref={stage}>
        <mesh position={[0, -.08, 0]}><cylinderGeometry args={[1.5, 1.6, .14, 64]} /><Paint color={cream} /></mesh>
        <Pop order={4} moving={moving}>
        <group position={[1.05, 0, -.2]}>
          <mesh position={[0, .2, 0]}><cylinderGeometry args={[.22, .16, .4, 32]} /><Paint color={wood} /></mesh>
          {([[0, .62, 0], [-.14, .82, .02], [.14, .88, -.04], [0, 1.05, 0]] as Vec[]).map((at, i) => (
            <Ball key={i} r={.17} at={at} color={sage} scale={[.8, 1.35, .6]} />
          ))}
        </group>
        </Pop>
      </group>
      <group ref={near}>
        <Pop order={6} moving={moving}>
        <mesh position={[-1.55, 1.15, 1.7]} rotation={[.5, .4, 0]}><torusGeometry args={[.22, .09, 20, 48]} /><Paint color={orange} rough={.35} /></mesh>
        <Box size={[.28, .28, .28]} at={[1.5, 1.5, 1.6]} color={ink} turn={[.5, .7, 0]} />
        <Ball r={.12} at={[-1.1, 3.25, 1.3]} color={sage} />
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
      <Canvas dpr={[1, 1.75]} frameloop={visible && moving ? "always" : "demand"} camera={lens}
        style={{ touchAction: "pan-y" }}>
        <hemisphereLight args={["#ffffff", "#d8cbb8", 1.7]} />
        {/* Same key light as the card shadows: from the top right. */}
        <directionalLight position={[5, 6, 4]} intensity={1.9} />
        <Layers moving={moving} host={host} />
      </Canvas>
    </div>
  )
}

export type Trip = { heading: number; away: number }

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
      <Pop order={1} drop={2.4} moving={moving}>
        <group ref={turn}><Designer moving={moving} pointer={pointer} stride={stride} /></group>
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

export function DesignerWalker({ trip, fit }: { trip: React.RefObject<Trip>; fit: number }) {
  const host = useRef<HTMLDivElement>(null)
  const moving = useMotionEnabled()
  const visible = useVisible(host)
  return (
    <div ref={host} aria-hidden className="size-full !rounded-none">
      {/* offsetSize: the layer is scaled with CSS, which must not resize the drawing. */}
      <Canvas dpr={[1, 1.75]} resize={{ offsetSize: true }} frameloop={visible && moving ? "always" : "demand"} camera={lens}
        style={{ pointerEvents: "none" }}>
        <hemisphereLight args={["#ffffff", "#d8cbb8", 1.7]} />
        <directionalLight position={[5, 6, 4]} intensity={1.9} />
        <Walking moving={moving} trip={trip} fit={fit} host={host} />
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
      {[-.75, .75].flatMap(x => [-.5, .5].map(z => <Limb key={x + ":" + z} from={[x, .4, z]} to={[x, .06, z]} r={.05} color={wood} />))}
      <Box size={[.6, .52, .2]} at={[.3, 1.08, -.28]} color={sage} radius={.1} turn={[-.2, -.15, .1]} />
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
      <Limb from={[0, .5, 0]} to={[0, 1.5, 0]} r={.014} color={ink} />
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
      <Canvas dpr={[1, 1.5]} frameloop={visible && moving ? "always" : "demand"} camera={lens} style={{ pointerEvents: "none" }}>
        <hemisphereLight args={["#ffffff", "#d8cbb8", 1.7]} />
        <directionalLight position={[5, 6, 4]} intensity={1.9} />
        <Item area={area} x={.83} y={.16} z={.6}><Armchair /></Item>
        <Item area={area} x={.15} y={.38} z={1}><group scale={.8}><Tape /></group></Item>
        <Item area={area} x={.83} y={.63} z={.4}><Plan /></Item>
        <Item area={area} x={.17} y={.88} z={.8}><Lamp /></Item>
        <Item area={area} x={.68} y={.05} z={-5}><Ring color={sage} size={.5} /></Item>
        <Item area={area} x={.3} y={.3} z={2.6}><Ball r={.11} at={[0, 0, 0]} color={orange} /></Item>
        <Item area={area} x={.06} y={.5} z={-4}><Box size={[.7, .7, .7]} at={[0, 0, 0]} color={cream} radius={.1} turn={[.5, .6, 0]} /></Item>
        <Item area={area} x={.69} y={.7} z={2.4}><Ring color={orange} size={.13} /></Item>
        <Item area={area} x={.95} y={.52} z={-4.5}><Ball r={.4} at={[0, 0, 0]} color={wood} /></Item>
        <Item area={area} x={.32} y={.8} z={-3}><Swatches /></Item>
      </Canvas>
    </div>
  )
}
