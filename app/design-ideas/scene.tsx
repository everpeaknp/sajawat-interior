"use client"

import { useEffect, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { ContactShadows, RoundedBox } from "@react-three/drei"
import type { Group } from "three"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

const ink = "#25251f", orange = "#e99816", cream = "#efe6d8", wood = "#9a7350", sage = "#87977c"
type Vec = [number, number, number]

const Box = ({ size, at, color, radius = .08, turn }: { size: Vec; at: Vec; color: string; radius?: number; turn?: Vec }) => (
  <RoundedBox args={size} radius={radius} smoothness={4} position={at} rotation={turn}>
    <meshStandardMaterial color={color} roughness={.7} />
  </RoundedBox>
)

const Round = ({ args, at, color, shine = .6 }: { args: [number, number, number]; at: Vec; color: string; shine?: number }) => (
  <mesh position={at}>
    <cylinderGeometry args={[...args, 40]} />
    <meshStandardMaterial color={color} roughness={shine} />
  </mesh>
)

// A lounge chair, side table, vase and pendant: the studio's furniture in its own colours.
function Lounge() {
  return (
    <>
      <group position={[-.55, 0, 0]}>
        <Box size={[1.7, .38, 1.4]} at={[0, .62, 0]} color={orange} radius={.16} />
        <Box size={[1.7, 1.2, .36]} at={[0, 1.24, -.6]} color={orange} radius={.17} turn={[-.12, 0, 0]} />
        {[-.98, .98].map(x => <Box key={x} size={[.3, .68, 1.45]} at={[x, .82, 0]} color={cream} radius={.14} />)}
        {[-.8, .8].flatMap(x => [-.52, .52].map(z => <Round key={x + ":" + z} args={[.07, .045, .44]} at={[x, .22, z]} color={wood} />))}
        <Box size={[.62, .55, .2]} at={[.34, 1.1, -.3]} color={cream} radius={.1} turn={[-.2, -.15, .1]} />
      </group>
      <group position={[1.35, 0, .35]}>
        <Round args={[.52, .52, .09]} at={[0, .86, 0]} color={wood} />
        <Round args={[.07, .07, .82]} at={[0, .43, 0]} color={ink} />
        <Round args={[.32, .36, .06]} at={[0, .03, 0]} color={ink} />
        <Round args={[.11, .19, .42]} at={[.08, 1.12, 0]} color={cream} shine={.35} />
        {[[-.04, 1.55, 0], [.2, 1.65, .04], [.08, 1.78, -.08]].map((at, i) => (
          <mesh key={i} position={at as Vec} scale={[1, 1.5, .6]}>
            <sphereGeometry args={[.14, 24, 24]} />
            <meshStandardMaterial color={sage} roughness={.8} />
          </mesh>
        ))}
      </group>
    </>
  )
}

function Pendant() {
  return (
    <group>
      <Round args={[.012, .012, 1.4]} at={[0, .95, 0]} color={ink} />
      <mesh>
        <sphereGeometry args={[.46, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={ink} roughness={.35} side={2} />
      </mesh>
      <mesh position={[0, -.02, 0]}>
        <sphereGeometry args={[.17, 24, 24]} />
        <meshStandardMaterial color="#ffe2b0" emissive="#ffb65c" emissiveIntensity={1.6} />
      </mesh>
      <pointLight position={[0, -.25, 0]} color="#ffc37a" intensity={3} distance={4} />
    </group>
  )
}

// A piece springs into place after its turn comes, then keeps bobbing and turning a little.
function Pop({ order, float = 0, spin = 0, moving, children }: { order: number; float?: number; spin?: number; moving: boolean; children: React.ReactNode }) {
  const ref = useRef<Group>(null)
  const age = useRef(0)
  useFrame((_, delta) => {
    if (!moving) return
    age.current += Math.min(delta, .12) // paused frames do not count, so nothing is missed off screen
    const t = Math.min(1, Math.max(0, (age.current - order * .18) / .9))
    const back = 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2) // overshoots, then settles
    const group = ref.current!
    group.scale.setScalar(Math.max(.001, back))
    group.position.y = (1 - t) * 1.6 + Math.sin(age.current * 1.4 + order) * float * t
    group.rotation.y = Math.sin(age.current * .9 + order) * spin + (1 - t) * 1.2
  })
  return <group ref={ref} scale={moving ? .001 : 1}>{children}</group>
}

// Each layer answers scroll and pointer by a different amount, which is what gives the depth.
function Layers({ moving, host }: { moving: boolean; host: React.RefObject<HTMLDivElement | null> }) {
  const room = useRef<Group>(null), lamp = useRef<Group>(null), near = useRef<Group>(null), far = useRef<Group>(null)
  const pointer = useRef(0)
  const width = useThree(state => state.viewport.width)
  const fit = Math.min(1, width / 5.6) // narrow frames shrink the whole set rather than crop it
  useEffect(() => {
    const move = (event: PointerEvent) => { pointer.current = event.clientX / window.innerWidth - .5 }
    window.addEventListener("pointermove", move)
    return () => window.removeEventListener("pointermove", move)
  }, [])

  useFrame(({ clock }, delta) => {
    if (!moving) return
    const box = host.current!.getBoundingClientRect()
    // -1 as the object enters from below, 1 as it leaves at the top.
    const travel = Math.max(-1, Math.min(1, 1 - 2 * (box.top + box.height / 2) / window.innerHeight))
    const ease = Math.min(1, delta * 5), t = clock.elapsedTime
    room.current!.rotation.y += (-.35 + travel * .7 + pointer.current * .5 - room.current!.rotation.y) * ease
    lamp.current!.position.y += (2.9 - travel * .7 - lamp.current!.position.y) * ease
    lamp.current!.rotation.z = Math.sin(t * .8) * .05
    near.current!.position.y += (travel * 1.1 + Math.sin(t) * .08 - near.current!.position.y) * ease
    far.current!.position.y += (travel * -.6 + Math.cos(t * .7) * .06 - far.current!.position.y) * ease
  })

  return (
    <group position={[0, -1.25 * fit, 0]} scale={fit}>
      <group ref={far}>
        <Pop order={0} float={.04} moving={moving}>
        <mesh position={[-.5, 1.5, -1.9]}>
          <torusGeometry args={[1.25, .09, 20, 80, Math.PI]} />
          <meshStandardMaterial color={cream} />
        </mesh>
        <Box size={[.75, .95, .07]} at={[1.6, 2.15, -1.4]} color={ink} radius={.03} />
        <Box size={[.6, .8, .03]} at={[1.6, 2.15, -1.35]} color={cream} radius={.02} />
        </Pop>
      </group>
      <group ref={room} rotation={[0, -.35, 0]}><Pop order={1} moving={moving}><Lounge /></Pop></group>
      <group ref={lamp} position={[.75, 2.9, -.2]}><Pop order={3} moving={moving}><Pendant /></Pop></group>
      <group ref={near}>
        <Pop order={4} float={.16} moving={moving}>
          <mesh position={[-2.1, 2.3, .9]}><sphereGeometry args={[.2, 32, 32]} /><meshStandardMaterial color={orange} roughness={.3} /></mesh>
        </Pop>
        <Pop order={5} float={.12} spin={.25} moving={moving}>
          <mesh position={[2.2, .9, 1]} rotation={[.8, .4, 0]}><torusGeometry args={[.22, .07, 20, 48]} /><meshStandardMaterial color={ink} roughness={.4} /></mesh>
        </Pop>
      </group>
      <ContactShadows position={[-.1, 0, 0]} opacity={.45} scale={8} blur={2.6} far={2.5} />
    </group>
  )
}

export default function Scene() {
  const host = useRef<HTMLDivElement>(null)
  const moving = useMotionEnabled()
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    watch.observe(host.current!)
    return () => watch.disconnect()
  }, [])

  return (
    <div ref={host} aria-hidden style={{ width: "100%", height: "100%" }}>
      <Canvas dpr={[1, 1.75]} frameloop={visible && moving ? "always" : "demand"} camera={{ position: [0, 1, 7], fov: 35 }}
        style={{ touchAction: "pan-y" }}>
        <hemisphereLight args={["#ffffff", "#d8cbb8", 1.6]} />
        {/* Same key light as the card shadows: from the top right. */}
        <directionalLight position={[5, 6, 4]} intensity={2} />
        <Layers moving={moving} host={host} />
      </Canvas>
    </div>
  )
}
