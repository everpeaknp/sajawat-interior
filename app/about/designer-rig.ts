import { Matrix4, Quaternion, Vector3, type Object3D } from "three"

export const moods = ["laugh", "talk", "smile", "oh"] as const
export type Mood = (typeof moods)[number]

const v = (x: number, y: number, z: number) => new Vector3(x, y, z)
type Hand = { orient: Quaternion; upper: Vector3; fore: Vector3; long: number; short: number }

// Moves the joints of public/models/designer.glb (made by scripts/build-designer.mjs).
export function rigDesigner(scene: Object3D, hands: Record<"L" | "R", number[]>) {
  const part = (name: string) => scene.getObjectByName(name)!
  const spine = part("spine"), head = part("head"), tablet = part("tablet")
  const rest = new Map([...["hips", "tablet", "browL", "browR"]].map(name => [name, part(name).position.clone()]))
  const arms = Object.fromEntries((["L", "R"] as const).map(side => {
    const upper = part("fore" + side).position.clone(), fore = part("hand" + side).position.clone()
    return [side, { orient: new Quaternion().fromArray(hands[side]).invert(), long: upper.length(), short: fore.length(), upper: upper.normalize(), fore: fore.normalize() }]
  })) as Record<"L" | "R", Hand>

  const basis = new Matrix4(), across = v(0, 0, 0), elbow = v(0, 0, 0), line = v(0, 0, 0), bend = v(0, 0, 0)
  // A hand drawn fingers up, palm forward, turned to point and face as asked.
  const facing = (point: Vector3, palm: Vector3) => {
    const y = point.clone().normalize(), x = across.crossVectors(y, palm).normalize()
    return new Quaternion().setFromRotationMatrix(basis.makeBasis(x, y, new Vector3().crossVectors(x, y)))
  }
  // Two-bone reach, in the space of the chest: the wrist goes to `to`, the elbow leans toward `hint`.
  function reach(side: "L" | "R", to: Vector3, hint: Vector3, point: Vector3, palm: Vector3) {
    const arm = arms[side], shoulder = part("arm" + side), fore = part("fore" + side), hand = part("hand" + side)
    line.copy(to).sub(shoulder.position)
    const length = Math.min(line.length(), (arm.long + arm.short) * .999)
    line.normalize()
    const along = (arm.long ** 2 - arm.short ** 2 + length ** 2) / (2 * length)
    bend.copy(hint).addScaledVector(line, -hint.dot(line)).normalize()
    elbow.copy(line).multiplyScalar(along).addScaledVector(bend, Math.sqrt(Math.max(0, arm.long ** 2 - along ** 2)))
    const down = line.clone().multiplyScalar(length).sub(elbow).normalize()
    shoulder.quaternion.setFromUnitVectors(arm.upper, elbow.clone().normalize())
    // The forearm turns with the palm, so the wrist never wrings; the cuff hides the twist.
    const world = facing(down, palm).multiply(arm.orient)
    fore.quaternion.copy(shoulder.quaternion).invert().multiply(world)
    hand.quaternion.copy(world).invert().multiply(facing(point, palm).multiply(arm.orient))
  }

  scene.traverse(child => { child.frustumCulled = false })

  return {
    spine, head, tablet, hips: part("hips"), rest, reach,
    // -1..1 each way.
    look(x: number, y: number) {
      for (const side of ["L", "R"]) part("look" + side).rotation.set(y * .3, x * .38, 0)
    },
    // 0 open, 1 shut.
    lids(shut: number) {
      for (const side of ["L", "R"]) part("lid" + side).rotation.x = -.8 + shut * 1.75
    },
    brows(left: number, right: number, slant = 0) {
      part("browL").position.y = rest.get("browL")!.y + left
      part("browR").position.y = rest.get("browR")!.y + right
      part("browL").rotation.z = slant
      part("browR").rotation.z = -slant
    },
    mouth(mood: Mood) {
      for (const name of moods) part("mouth" + name[0].toUpperCase() + name.slice(1)).visible = name === mood
    },
    // Swings each leg from the hip and folds the knee as it comes forward.
    step(phase: number, pace: number) {
      for (const [side, offset] of [["L", 0], ["R", Math.PI]] as const) {
        const swing = Math.sin(phase + offset)
        part("leg" + side).rotation.x = -swing * .55 * pace
        part("shin" + side).rotation.x = Math.max(0, Math.cos(phase + offset)) * .8 * pace
        part("foot" + side).rotation.x = -.15 * swing * pace
      }
    },
  }
}
export type Rig = ReturnType<typeof rigDesigner>

// The tablet rides on the chest and the right hand follows its edge.
export function holdTablet(rig: Rig, lift: number) {
  const home = rig.rest.get("tablet")!
  rig.tablet.position.set(home.x, home.y + lift * .12, home.z + .06)
  rig.tablet.rotation.set(-.2 - lift * .15, .1, .08)
  rig.reach("R", v(home.x - .36, home.y - .09 + lift * .12, home.z - .08), v(-.6, -.7, -.2), v(.18, .05, 1), v(1, 0, -.15))
}

// 0 hangs at the side (swinging by `swing`), 1 raised in a wave.
export function raiseHand(rig: Rig, up: number, sway: number, swing: number) {
  const side = Math.sin(up * Math.PI) * .25
  const to = v(.62 + up * .2 + side - sway * .12 * up, -.26 + up * 1.02, .02 + up * .12 + swing * .3 * (1 - up))
  const point = v(.18 * (1 - up) - sway * .45 * up, -1 + up * 2 + (1 - Math.abs(up * 2 - 1)) * .01, .12 + swing * .25 * (1 - up))
  const palm = v(-1 + up, .15, up + .05)
  rig.reach("L", to, v(.7, -.6, -.25), point, palm)
}
