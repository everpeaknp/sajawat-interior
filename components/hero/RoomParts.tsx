"use client"

import { useLayoutEffect, useRef, useSyncExternalStore, type RefObject } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrthographicCamera } from "@react-three/drei"
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js"
import * as T from "three"
import { gsap } from "gsap"
import { roomTurn, phase, roomConfig, type RoomProgress } from "@/hooks/useScrollProgress"

const { colors: c, time } = roomConfig
type Point = [number, number, number]
type Props = { progress: RefObject<RoomProgress>; onFailure: () => void; pins: RefObject<HTMLDivElement | null> }
// What each service points at. Kitchens and bedrooms aren't in this room, so they have no point.
const spots: Record<string, Point> = {
  "custom-furniture": [0.7, 0.45, -1.4], // the timber TV console
  "space-planning": [1.7, 0.02, 0.9], // the open floor
  "furniture-styling": [-2.1, 0.8, 0.4], // the sofa
  "turnkey-interiors": [-0.5, 1.75, -1.75], // the finished TV wall
  "renovation": [-1.5, 0.03, 1.5], // the flooring
}
type Surface = "stone" | "wood" | "linen" | "rug" | "plaster"
const pi = Math.PI
const spot = new T.Vector3()
const back = gsap.parseEase("back.out(1.25)")
const smooth = gsap.parseEase("power2.inOut")
const noise = `
  float hash(vec2 p) {
    vec3 v = fract(p.xyx * vec3(.1031,.1030,.0973));
    v += dot(v, v.yzx + 33.33);
    return fract((v.x + v.y) * v.z);
  }
  float grain(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
               mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
`
const patterns = {
  wood: `
    vec2 uv = vec2(vPart.x+vPart.z,vPart.y+vPart.z);
    float wave = grain(uv * vec2(2.,11.));
    diffuseColor.rgb *= .77 + .39 * grain(vec2(uv.x*4.,uv.y*155.+wave*4.)) + .12*wave;
  `,
  stone: `
    vec2 uv = vPart.xz * 3. + vPart.y;
    float n = grain(uv*2.)+.29*grain(uv*6.)+.08*grain(uv*19.);
    float vein = 1.-smoothstep(.0,.056,abs(sin(uv.x*1.85+uv.y+n*3.4)));
    diffuseColor.rgb *= .89+.14*n - vein*.45*grain(uv*4.);
    if (vPart.y < .01) {
      float edge = min(vPart.x+2.66,vPart.z+1.86);
      diffuseColor.rgb *= .62+.38*smoothstep(0.,.39,edge);
    }
  `,
  linen: `
    diffuseColor.rgb *= .91 + .17*hash(floor((vPart.xy+vPart.z)*470.));
  `,
  plaster: `
    float corner = max(vPart.x+2.66,vPart.z+1.86);
    float edge = min(vPart.y,corner*.8);
    diffuseColor.rgb *= .68+.32*smoothstep(-.04,.64,edge);
  `,
  rug: `
    vec2 uv = vPart.xz;
    float yarn = grain(uv*vec2(70.,15.))+.5*grain(uv*vec2(10.,100.));
    diffuseColor.rgb *= .65 + .9*yarn + .56*hash(floor(uv*350.));
  `,
}

function makeRoom(root: T.Group, mobile: boolean, invalidate: () => void) {
  const steps: ((p: number) => void)[] = []
  const cube = new T.BoxGeometry()
  const plane = new T.PlaneGeometry()
  const ball = new T.SphereGeometry(1, 14, 10)
  const rod = new T.CylinderGeometry(1, 1, 1, 24)
  const dummy = new T.Object3D()
  const materials = new Map<string, T.MeshStandardMaterial>()
  const curves = new Map<string, RoundedBoxGeometry>()
  const instances: T.InstancedMesh[] = []

  function group(parent: T.Group, name: string, at: Point = [0, 0, 0]) {
    const part = new T.Group()
    part.name = name
    part.position.set(...at)
    parent.add(part)
    return part
  }

  function finish(color: string, surface?: Surface, roughness = 0.76, metalness = 0) {
    const key = [color, surface, roughness, metalness].join()
    const existing = materials.get(key)
    if (existing) return existing
    const mat = new T.MeshStandardMaterial({ color, roughness, metalness })
    if (surface) {
      mat.customProgramCacheKey = () => surface
      mat.onBeforeCompile = (shader) => {
        shader.vertexShader =
          "varying vec3 vPart;\n" +
          shader.vertexShader.replace(
            "#include <project_vertex>",
            `
            #include <project_vertex>
            vec4 localPoint = vec4(transformed,1.);
            #ifdef USE_INSTANCING
              localPoint = instanceMatrix * localPoint;
            #endif
            vPart = (modelMatrix * localPoint).xyz;
          `,
          )
        shader.fragmentShader =
          "varying vec3 vPart;\n" +
          noise +
          shader.fragmentShader.replace(
            "#include <color_fragment>",
            "#include <color_fragment>\n" + patterns[surface],
          )
      }
    }
    materials.set(key, mat)
    return mat
  }

  function mesh(parent: T.Group, shape: T.BufferGeometry, mat: T.Material, at: Point, size: Point) {
    const obj = new T.Mesh(shape, mat)
    obj.position.set(...at)
    obj.scale.set(...size)
    obj.castShadow = obj.receiveShadow = !mobile && shape !== plane
    parent.add(obj)
    return obj
  }

  function box(parent: T.Group, mat: T.Material, at: Point, size: Point, radius = 0) {
    if (!radius) return mesh(parent, cube, mat, at, size)
    const key = size.join() + "/" + radius
    if (!curves.has(key)) curves.set(key, new RoundedBoxGeometry(...size, 3, radius))
    return mesh(parent, curves.get(key)!, mat, at, [1, 1, 1])
  }

  function batch(parent: T.Group, shape: T.BufferGeometry, mat: T.Material, count: number) {
    const obj = new T.InstancedMesh(shape, mat, count)
    obj.frustumCulled = false
    obj.castShadow = obj.receiveShadow = !mobile
    parent.add(obj)
    instances.push(obj)
    return obj
  }

  function stamp(obj: T.InstancedMesh, i: number, at: Point, size: Point, rotation: Point = [0, 0, 0]) {
    dummy.position.set(...at)
    dummy.rotation.set(...rotation)
    dummy.scale.set(...size)
    dummy.updateMatrix()
    obj.setMatrixAt(i, dummy.matrix)
  }

  function stagger(
    obj: T.InstancedMesh,
    range: readonly [number, number],
    span: number,
    place: (i: number, t: number) => void,
  ) {
    const count = obj.count
    obj.instanceMatrix.setUsage(T.DynamicDrawUsage)
    let previous = -1
    steps.push((p) => {
      const t = phase(p, range)
      if (t === previous) return
      previous = t
      obj.count = 0
      for (let i = 0; i < count; i++) {
        const u = (t - (i / (count - 1)) * (1 - span)) / span
        if (u <= 0) break
        place(i, smooth(Math.min(1, u)))
        obj.count++
      }
      obj.instanceMatrix.needsUpdate = true
    })
  }

  function drop(obj: T.Group, range: readonly [number, number], height: number) {
    const y = obj.position.y
    steps.push((p) => {
      const t = phase(p, range)
      obj.visible = t > 0
      obj.position.y = y + height * (1 - back(t))
    })
  }

  function pop(obj: T.Group, range: readonly [number, number]) {
    steps.push((p) => {
      const t = phase(p, range)
      obj.visible = t > 0
      obj.scale.setScalar(back(t))
    })
  }

  const walnut = finish(c.walnut, "wood", 0.48)
  const oak = finish(c.wood, "wood", 0.45)
  const dark = finish(c.darkWood)
  const charcoal = finish(c.charcoal, "linen")
  const black = finish(c.ink, undefined, 0.4, 0.24)
  const gold = finish(c.gold, undefined, 0.32, 0.52)
  const linen = finish(c.linen, "linen")
  const plaster = finish(c.plaster, "plaster")
  const cream = finish(c.cream)
  const white = finish(c.white)
  const light = new T.MeshStandardMaterial({ color: c.led, emissive: c.led, toneMapped: false })
  const glow = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: { tint: { value: new T.Color(c.glow) }, strength: { value: 0 } },
    vertexShader: `varying vec2 vUv;
      void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 vUv; uniform vec3 tint; uniform float strength;
      void main(){
        float m = smoothstep(0.,.05,min(vUv.x,1.-vUv.x));
        gl_FragColor=vec4(tint, strength*m*pow(1.-vUv.y,3.));
        #include <colorspace_fragment>
      }`,
  })
  function strip(parent: T.Group, at: Point, width: number, height: number) {
    const led = group(parent, "LED strip", at)
    box(led, light, [0, 0, 0], [width, 0.014, 0.015]).castShadow = false
    const halo = mesh(led, plane, glow, [0, height / 2, 0.009], [width, Math.abs(height), 1])
    if (height < 0) halo.rotation.z = pi
    return led
  }
  steps.push((p) => {
    const k = phase(p, time.leds)
    light.emissiveIntensity = k * 2
    glow.uniforms.strength.value = k * 0.58
  })

  const shadow = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { tint: { value: new T.Color(c.shade) } },
    vertexShader: glow.vertexShader,
    fragmentShader: `varying vec2 vUv; uniform vec3 tint;
      void main(){
        vec2 d = max(abs(vUv-.5)-vec2(.391,.363),0.);
        float a = exp(-dot(d,d)*340.);
        gl_FragColor = vec4(tint,.38*a);
        #include <colorspace_fragment>
      }`,
  })
  function contact(parent: T.Group, at: Point, w: number, d: number) {
    mesh(parent, plane, shadow, at, [w, d, 1]).rotation.x = -pi / 2
  }
  const slab = group(root, "Steel edged slab")
  contact(slab, [0, -0.165, 0], 7.2, 5.55)
  box(slab, finish(c.steel, undefined, 0.44, 0.28), [0, -0.093, 0], [5.6, 0.126, 4], 0.008)
  box(slab, finish(c.grout), [0, -0.031, 0], [5.59, 0.012, 3.99])
  const tiles = batch(group(root, "Cream marble tiles"), cube, finish(c.marble, "stone", 0.24), 35)
  for (let i = 0; i < tiles.count; i++) {
    stamp(tiles, i, [((i % 7) - 3) * 0.8, -0.013, (Math.floor(i / 7) - 2) * 0.8], [0.795, 0.026, 0.795])
  }

  const plan = group(root, "Furniture plan")
  const pencil = new T.LineDashedMaterial({
    color: c.walnut,
    dashSize: 0.075,
    gapSize: 0.045,
    transparent: true,
    depthWrite: false,
  })
  function footprint(name: string, points: [number, number][]) {
    const path = [...points, points[0]].map(([x, z]) => new T.Vector3(x, 0.004, z))
    const line = new T.Line(new T.BufferGeometry().setFromPoints(path), pencil)
    line.name = name
    plan.add(line.computeLineDistances())
  }
  footprint("Cabinet", [
    [-2.58, -1.85],
    [2.58, -1.85],
    [2.58, -1.4],
    [-2.58, -1.4],
  ])
  footprint("Sofa", [
    [-2.58, -1.23],
    [-0.65, -1.23],
    [-0.65, -0.23],
    [-1.47, -0.23],
    [-1.47, 1.48],
    [-2.58, 1.48],
  ])
  footprint("Coffee table", [
    [-0.4, 0.15],
    [1.04, 0.15],
    [1.04, 0.97],
    [-0.4, 0.97],
  ])
  steps.push((p) => {
    plan.visible = p < time.plan[1]
    pencil.opacity = 0.85 * (1 - phase(p, time.plan))
  })

  // A fixed view in window-local coordinates keeps the foliage within the frame.
  const windowFrame = group(root, "Six pane window", [-2.71, 1.645, 0.16])
  windowFrame.rotation.y = pi / 2
  const view = new T.ShaderMaterial({
    vertexShader: glow.vertexShader,
    uniforms: Object.fromEntries(
      ["sky", "distant", "leaves", "pine"].map((k) => [k, { value: new T.Color(c[k as keyof typeof c]) }]),
    ),
    fragmentShader:
      noise +
      `
      varying vec2 vUv;
      uniform vec3 sky, distant, leaves, pine;
      void main(){
        vec2 p=vUv*vec2(7.,4.);
        float foliage=grain(p*7.)*.5+grain(p*23.)*.31+grain(p*62.)*.19;
        float depth=grain(p)*.46+grain(p*2.)*.14+foliage*.31-vUv.y;
        vec3 far=mix(sky, distant*1.38,smoothstep(-.22,-.18,depth));
        vec3 near=mix(pine,leaves*1.65,foliage)*(.65+.65*vUv.y);
        vec3 color=mix(far,near,smoothstep(-.03,.025,depth));
        color=mix(color,sky,.065+vUv.y*.13);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`,
  })
  mesh(windowFrame, plane, view, [0, 0, -0.045], [2.4, 1.53, 1])
  for (const x of [-1.18, -0.395, 0.395, 1.18]) box(windowFrame, black, [x, 0, 0], [0.047, 1.53, 0.115])
  for (const y of [-0.745, 0.42, 0.745]) box(windowFrame, black, [0, y, 0], [2.4, 0.044, 0.115])
  box(windowFrame, black, [0, -0.758, 0.014], [2.44, 0.025, 0.158])
  const walls = group(root, "Cream plaster walls")
  function wall(name: string, x: number, z: number, w: number, d: number, bottom = 0, top = 2.72) {
    const segment = box(group(walls, name), plaster, [x, (bottom + top) / 2, z], [w, top - bottom, d])
    segment.castShadow = false
  }
  wall("Back wall", 0.07, -1.93, 5.46, 0.14)
  wall("Left rear pier", -2.73, -1.52, 0.14, 0.96)
  wall("Left front pier", -2.73, 1.68, 0.14, 0.64)
  wall("Under window", -2.73, 0.16, 0.14, 2.4, 0, 0.88)
  wall("Window lintel", -2.73, 0.16, 0.14, 2.4, 2.41)

  const cabinet = group(root, "Floating walnut cabinet", [0, 0.18, -1.63])
  if (!mobile) contact(cabinet, [0, -0.178, 0], 5.92, 0.75)
  box(cabinet, walnut, [0, 0.025, 0], [5.14, 0.05, 0.45])
  box(cabinet, oak, [0, 0.388, 0], [5.16, 0.04, 0.47], 0.006)
  box(cabinet, dark, [0, 0.2, -0.118], [5.13, 0.34, 0.045])
  for (const x of [-2.55, 1.46, 2.55]) box(cabinet, walnut, [x, 0.2, 0], [0.04, 0.35, 0.45])
  const drawers = batch(group(cabinet, "Four cream drawers"), cube, cream, 4)
  for (let i = 0; i < 4; i++) stamp(drawers, i, [-2.035 + i * 0.995, 0.204, 0.018], [0.985, 0.322, 0.414])
  const niche = group(cabinet, "Open niche", [2, 0.05, 0])
  box(niche, black, [0, 0.023, 0.04], [0.65, 0.046, 0.29], 0.01)
  box(niche, gold, [0.26, 0.028, 0.19], [0.024, 0.006, 0.005])
  strip(cabinet, [0, 0.002, -0.09], 5.04, -0.18)
  steps.push((p) => {
    const t = smooth(phase(p, time.cabinet))
    cabinet.visible = t > 0
    cabinet.position.z = -1.63 + (1 - t) * 1.15
    cabinet.scale.x = 0.1 + 0.9 * t
  })

  const panel = group(root, "Backlit TV panel", [-0.55, 0.6, -1.816])
  for (let i = 0; i < 4; i++) box(panel, cream, [(i - 1.5) * 0.99, 0.635, 0], [0.987, 1.27, 0.078], 0.003)
  strip(panel, [0, 1.27, -0.03], 3.95, 0.35)
  strip(panel, [0, 0.008, 0.042], 3.95, 0.27)
  strip(panel, [1.98, 0.635, -0.03], 1.27, 0.18).rotation.z = -pi / 2
  steps.push((p) => {
    const t = smooth(phase(p, time.panel))
    panel.visible = t > 0
    panel.scale.y = t
  })

  const tv = group(root, '65" television', [0.11, 1.25, -1.724])
  box(tv, black, [0, 0, 0], [1.47, 0.832, 0.072], 0.012)
  const logo = document.createElement("canvas")
  logo.width = 1024
  logo.height = 576
  const ctx = logo.getContext("2d")!
  ctx.fillStyle = c.screen
  ctx.fillRect(0, 0, 1024, 576)
  ctx.fillStyle = c.white
  ctx.textAlign = "center"
  ctx.font = "68px Arial"
  ctx.fillText("Sajawat Interior", 512, 378)
  ctx.font = "32px Arial"
  ctx.fillText("Designing Better Living", 512, 431)
  const texture = new T.CanvasTexture(logo)
  texture.anisotropy = 4
  texture.colorSpace = T.SRGBColorSpace
  const brand = new Image()
  brand.onload = () => {
    ctx.drawImage(brand, 402, 75, 220, 204)
    texture.needsUpdate = true
    invalidate()
  }
  brand.src = "/logo-sajawat.png"
  const display = new T.MeshBasicMaterial({ map: texture, toneMapped: false })
  mesh(tv, plane, display, [0, 0, 0.037], [1.44, 0.81, 1])
  drop(tv, time.tv, 0.94)
  steps.push((p) => display.color.setScalar(phase(p, time.screen)))

  const slats = group(root, "Fluted walnut panel", [2.02, 0, -1.8])
  const slatShape = new T.BoxGeometry()
  const faceTint = []
  for (let i = 0; i < slatShape.attributes.normal.count; i++) {
    const n = Math.abs(slatShape.attributes.normal.getX(i)) > 0.5 ? 0.13 : 1
    faceTint.push(n, n, n)
  }
  slatShape.setAttribute("color", new T.Float32BufferAttribute(faceTint, 3))
  const slatFinish = finish(c.wood, "wood", 0.54)
  slatFinish.vertexColors = true
  const battens = batch(slats, slatShape, slatFinish, 19)
  stagger(battens, time.slats, 0.25, (i, t) => {
    stamp(battens, i, [(i - 9) * 0.06, 1.36 * t, 0], [0.041, 2.72 * t, 0.117])
  })

  function books(parent: T.Group, at: Point) {
    const row = group(parent, "Books", at)
    let x = 0
    const covers = [black, cream, dark, white, cream]
    covers.forEach((mat, i) => {
      const w = 0.037 + 0.007 * (i % 3),
        h = 0.246 + 0.032 * Math.sin(5 * i)
      const book = group(row, "Volume " + (i + 1), [x, h / 2, 0])
      box(book, mat, [0, 0, 0], [w, h, 0.18], 0.003)
      box(book, gold, [0, h * 0.29, 0.091], [w * 0.86, 0.005, 0.002])
      x += w + 0.003
    })
  }

  function vessel(parent: T.Group, at: Point, width: number, height: number, mat: T.Material) {
    const pot = group(parent, "Ceramic vase", at)
    const shape = new T.LatheGeometry(
      [
        [0, 0],
        [0.68, 0],
        [0.92, 0.07],
        [1, 0.32],
        [0.95, 0.65],
        [0.82, 0.78],
        [0.5, 0.87],
        [0.48, 1],
        [0.38, 1],
        [0.38, 0.93],
        [0, 0.93],
      ].map(([r, h]) => new T.Vector2(width * r, height * h)),
      24,
    )
    mesh(pot, shape, mat, [0, 0, 0], [1, 1, 1])
  }

  const shelves = group(root, "Walnut shelves", [2.02, 0, -1.58])
  for (let i = 0; i < 2; i++) {
    const shelf = group(shelves, "Lit shelf " + (i + 1), [0, 1.18 + 0.72 * i, 0])
    box(shelf, oak, [0, -0.024, 0], [1.14, 0.048, 0.326], 0.006)
    strip(shelf, [0, -0.055, -0.147], 1.1, -0.65)
    box(shelf, light, [0, -0.048, 0.155], [1.12, 0.009, 0.01]).castShadow = false
    if (!i) books(shelf, [-0.43, 0, 0])
    else vessel(shelf, [-0.28, 0, 0], 0.074, 0.18, cream)
    pop(shelf, time.shelves)
  }
  const ivy = group(shelves, "Trailing plant", [0.22, 1.9, 0.055])
  mesh(ivy, rod, cream, [0, 0.085, 0], [0.134, 0.17, 0.134])
  const vines = batch(ivy, ball, finish(c.moss), 100)
  for (let i = 0; i < 100; i++) {
    const strand = Math.floor(i / 10),
      j = i % 10
    const angle = strand * 2.4
    const radius = 0.035 + Math.min(0.14, j * 0.048)
    const y = 0.195 + Math.sin(Math.min(j, 4) * 0.78) * 0.08 - Math.max(0, j - 3) * (0.045 + 0.013 * (strand % 5))
    stamp(
      vines,
      i,
      [Math.cos(angle) * radius + Math.sin(i * 3) * 0.026, y, Math.sin(angle) * radius * 0.54 + 0.1],
      [0.036, 0.061, 0.019],
      [0.35, angle, -0.74 * (i % 2 ? 1 : -1)],
    )
    vines.setColorAt(i, new T.Color().setScalar(0.35 + (i % 7) * 0.12))
  }
  pop(ivy, time.plant)

  const carpet = group(root, "Rolling charcoal rug", [0.22, 0.017, -0.82])
  const unrolled = box(carpet, finish(c.charcoal, "rug"), [0, 0, 0], [1, 1, 1])
  const roll = mesh(carpet, rod, charcoal, [0, 0, 0], [1, 1, 1])
  roll.rotation.z = pi / 2
  steps.push((p) => {
    const t = smooth(phase(p, time.rug))
    carpet.visible = t > 0
    unrolled.position.z = 1.155 * t
    unrolled.scale.set(3.34, 0.032, 2.31 * t)
    const r = 0.117 * Math.sqrt(1 - t)
    roll.visible = t < 1
    roll.scale.set(r, 3.34, r)
    roll.position.set(0, r, 2.31 * t)
  })

  const sofa = group(root, "L-shaped sofa", [-2.024, 0, 0.125])
  if (!mobile) contact(sofa, [0, 0.003, 0], 1.52, 3.42)
  const couch = group(sofa, "Upholstered base")
  box(couch, dark, [0, 0.067, 0], [1.035, 0.09, 2.56], 0.024)
  box(couch, linen, [0, 0.199, 0], [1.115, 0.277, 2.72], 0.063)
  box(couch, linen, [-0.465, 0.535, 0], [0.19, 0.73, 2.61], 0.055)
  for (const side of [-1, 1]) box(couch, linen, [0, 0.38, side * 1.27], [1.1, 0.65, 0.194], 0.045)
  const chaise = group(sofa, "Chaise", [0.953, 0, -0.765])
  box(chaise, linen, [0, 0.196, 0], [0.856, 0.274, 0.815], 0.062)
  for (let i = -1; i <= 1; i++) {
    const seat = group(sofa, "Seat " + (i + 2), [0, 0, i * 0.777])
    box(seat, linen, [i === -1 ? 0.5 : 0.09, 0.415, 0], [i === -1 ? 1.77 : 0.95, 0.21, 0.774], 0.057)
    box(seat, linen, [-0.275, 0.715, 0], [0.225, 0.555, 0.768], 0.076).rotation.z = 0.17
  }
  const pillows = group(sofa, "Scatter cushions")
  for (const [i, z] of [-0.915, -0.54, 0.49, 0.885].entries()) {
    const cushion = box(
      pillows,
      i % 2 ? charcoal : finish(c.tan, "linen"),
      [-0.058 + 0.046 * (i % 2), 0.716, z],
      [0.243, 0.433, 0.428],
      0.095,
    )
    cushion.rotation.set(i % 2 ? -0.17 : 0.14, 0.125 * Math.sin(i * 4), 0.34)
  }
  const throwShape = new T.PlaneGeometry(1, 1, 24, 44)
  const vertices = throwShape.attributes.position
  for (let i = 0; i < vertices.count; i++) {
    const u = vertices.getX(i),
      v = vertices.getY(i) + 0.5
    const f = Math.sin(27 * u + v * 2) * 0.013 + Math.cos(55 * u) * 0.006
    const bend = Math.min(pi / 2, Math.max(0, (v - 0.53) * 12))
    const edge = Math.max(0, v - 0.661)
    vertices.setXYZ(
      i,
      0.02 + 0.475 * Math.min(1, v / 0.53) + (0.11 + f) * Math.sin(bend) + edge ** 5 * 22,
      0.436 + (0.11 + f) * Math.cos(bend) - edge * 1.17,
      0.61 + u * 0.476 + 0.02 * Math.sin(6 * v),
    )
  }
  throwShape.computeVertexNormals()
  const throwMat = finish(c.throw, "linen")
  throwMat.side = T.DoubleSide
  mesh(group(sofa, "Draped throw"), throwShape, throwMat, [0, 0, 0], [1, 1, 1])
  drop(sofa, time.sofa, 1.24)

  const table = group(root, "Coffee table", [0.32, 0.034, 0.56])
  if (!mobile) contact(table, [0, 0.002, 0], 1.51, 0.94)
  box(table, walnut, [0, 0.143, 0], [1.08, 0.286, 0.597], 0.034)
  box(table, finish(c.white, "stone", 0.23), [0, 0.307, 0], [1.44, 0.061, 0.823], 0.03)
  drop(table, time.table, 0.97)

  const decor = group(root, "Decor")
  const prints = group(decor, "Two framed prints", [-1.63, 0.589, -1.682])
  for (let i = 0; i < 2; i++) {
    const frame = group(prints, "Framed art " + (i + 1), [-0.253 * i, 0, 0.108 * i])
    frame.rotation.x = -0.106
    frame.scale.setScalar(i ? 0.6 : 1)
    box(frame, oak, [0, 0.265, 0], [0.38, 0.53, 0.028], 0.009)
    box(frame, white, [0, 0.265, 0.015], [0.346, 0.496, 0.01])
    box(frame, finish(c.tan), [0, 0.265, 0.021], [0.28, 0.405, 0.005])
    mesh(frame, ball, charcoal, [0.027, 0.295, 0.024], [0.09, 0.147, 0.002]).rotation.z = -0.39
    mesh(frame, ball, cream, [-0.057, 0.171, 0.027], [0.078, 0.093, 0.002])
  }
  const tableBooks = group(decor, "Coffee table books", [0.57, 0.375, 0.56])
  box(tableBooks, cream, [0, 0.025, 0], [0.34, 0.05, 0.25], 0.007)
  box(tableBooks, black, [0, 0.071, 0], [0.32, 0.042, 0.24], 0.005).rotation.y = -0.12
  mesh(tableBooks, ball, gold, [0, 0.16, 0], [0.07, 0.07, 0.07])

  function bouquet(at: Point, scale: number, mat: T.Material) {
    const arrangement = group(decor, "Vase and foliage", at)
    arrangement.scale.setScalar(scale)
    vessel(arrangement, [0, 0, 0], 0.104, 0.286, mat)
    const sprigs = batch(arrangement, ball, finish(c.leaves), 72)
    for (let i = 0; i < 8; i++) {
      const branch = group(arrangement, "Sprig", [0, 0.26, 0])
      const angle = i * 2.4,
        tilt = 0.18 + i * 0.097
      branch.rotation.order = "YXZ"
      branch.rotation.set(tilt, angle, 0)
      mesh(branch, rod, finish(c.pine), [0, 0.194, 0], [0.004, 0.39, 0.004])
      for (let j = 0; j < 9; j++) {
        const d = 0.145 + 0.029 * j
        stamp(
          sprigs,
          i * 9 + j,
          [
            Math.sin(angle) * Math.sin(tilt) * d + 0.023 * (j % 2 ? 1 : -1),
            0.26 + Math.cos(tilt) * d,
            Math.cos(angle) * Math.sin(tilt) * d,
          ],
          [0.017, 0.049, 0.014],
          [tilt, angle, j % 2 ? 0.86 : -0.86],
        )
      }
    }
  }
  bouquet([-2.186, 0.589, -1.58], 1, white)
  bouquet([0.033, 0.375, 0.58], 0.82, black)
  drop(decor, time.decor, 0.72)

  const palm = group(root, "Potted palm", [-2.227, 0, 1.715])
  mesh(palm, new T.CylinderGeometry(0.196, 0.165, 0.416, 32), cream, [0, 0.211, 0], [1, 1, 1])
  mesh(palm, rod, dark, [0, 0.416, 0], [0.181, 0.014, 0.181])
  const green = finish(c.leaves)
  const leafCount = mobile ? 12 : 19
  const leaves = batch(palm, ball, green, leafCount * 20)
  const stems = batch(palm, rod, green, leafCount * 8)
  const up = new T.Vector3(0, 1, 0)
  function segment(obj: T.InstancedMesh, i: number, a: T.Vector3, b: T.Vector3, r: number) {
    const dir = b.clone().sub(a)
    dummy.position.lerpVectors(a, b, 0.5)
    dummy.scale.set(r, dir.length() * (obj === leaves ? 0.55 : 1.015), r * 0.46)
    dummy.quaternion.setFromUnitVectors(up, dir.normalize())
    dummy.updateMatrix()
    obj.setMatrixAt(i, dummy.matrix)
  }
  for (let i = 0; i < leafCount; i++) {
    const angle = i * 2.4,
      height = 0.66 + (0.8 * i) / leafCount
    const reach = 0.64 - (0.34 * i) / leafCount
    const point = (t: number) =>
      new T.Vector3(
        Math.sin(angle) * (0.055 + reach * t * t),
        0.41 + height * (1.65 * t - 0.65 * t * t) - 0.115 * t ** 6,
        Math.cos(angle) * (0.055 + reach * t * t),
      )
    for (let j = 0; j < 8; j++) segment(stems, i * 8 + j, point(j / 8), point((j + 1) / 8), 0.005)
    for (let j = 0; j < 20; j++) {
      const t = 0.5 + Math.floor(j / 2) * 0.05,
        side = j % 2 ? 1 : -1
      const w = Math.sin((t - 0.4) * 5) * 0.135 * side
      const end = point(t + 0.135)
      end.x += Math.cos(angle) * w
      end.z -= Math.sin(angle) * w
      end.y -= 0.066
      segment(leaves, i * 20 + j, point(t), end, 0.019)
      leaves.setColorAt(i * 20 + j, new T.Color().setScalar(0.61 + (i % 6) * 0.19))
    }
  }
  pop(palm, time.plant)

  const lamps = group(root, "Studio lighting")
  const key = new T.DirectionalLight(c.key, 2.04)
  key.position.set(2.5, 6, 3.5)
  if (!mobile) {
    key.castShadow = true
    key.shadow.mapSize.set(1536, 1536)
    Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.2, far: 16 })
    key.shadow.normalBias = 0.009
    key.shadow.bias = -0.0002
    key.shadow.radius = 5
  }
  const fill = new T.DirectionalLight(c.fill, 0.86)
  fill.position.set(-4, 4, -1)
  lamps.add(key, fill, new T.HemisphereLight(c.white, c.marble, 1.48))

  return {
    update(p: number) {
      for (const step of steps) step(p)
    },
    dispose() {
      brand.onload = null
      texture.dispose()
      key.shadow.dispose()
      const shapes = new Set<T.BufferGeometry>()
      const finishes = new Set<T.Material>()
      root.traverse((obj) => {
        if (obj instanceof T.Mesh || obj instanceof T.Line) {
          shapes.add(obj.geometry)
          finishes.add(obj.material)
        }
      })
      instances.forEach((obj) => obj.dispose())
      shapes.forEach((shape) => shape.dispose())
      finishes.forEach((mat) => mat.dispose())
      root.clear()
    },
  }
}

function Studio({ progress, onFailure, pins, mobile }: Props & { mobile: boolean }) {
  const root = useRef<T.Group>(null)
  const camera = useRef<T.OrthographicCamera>(null)
  const room = useRef<ReturnType<typeof makeRoom> | null>(null)
  const { invalidate, gl } = useThree()
  // Where the mouse is and where the camera has eased to, from -0.5 to 0.5, and the way the room faces.
  const look = useRef({ x: 0, y: 0, toX: 0, toY: 0, turn: 1 })

  useLayoutEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      look.current.toX = event.clientX / window.innerWidth - .5
      look.current.toY = event.clientY / window.innerHeight - .5
      invalidate()
    }
    window.addEventListener("pointermove", move)
    return () => window.removeEventListener("pointermove", move)
  }, [invalidate])

  useLayoutEffect(() => {
    const cursor = progress.current
    const scene = makeRoom(root.current!, mobile, invalidate)
    room.current = scene
    cursor.render = invalidate
    gl.domElement.addEventListener("webglcontextlost", onFailure)
    invalidate()
    return () => {
      gl.domElement.removeEventListener("webglcontextlost", onFailure)
      cursor.render = undefined
      room.current = null
      scene.dispose()
    }
  }, [progress, mobile, invalidate, gl, onFailure])

  useFrame(({ size }, delta) => {
    const cam = camera.current
    if (!cam || !room.current) return
    const p = progress.current.value
    room.current.update(p)
    const t = smooth(phase(p, time.camera))
    const narrow = window.matchMedia("(orientation: portrait)").matches
    // The room stays put. It turns with some weight behind the scroll and leans with the mouse,
    // and both calm down at the end so the points are easy to hit.
    const eye = look.current
    const step = Math.min(delta, 0.05)
    const turn = roomTurn(p)
    eye.x += (eye.toX - eye.x) * (1 - Math.exp(-step * 5))
    eye.y += (eye.toY - eye.y) * (1 - Math.exp(-step * 5))
    eye.turn += (turn - eye.turn) * (1 - Math.exp(-step * 7))
    if (Math.abs(eye.toX - eye.x) + Math.abs(eye.toY - eye.y) + Math.abs(turn - eye.turn) > 0.002) invalidate()
    const strength = 1 - 0.65 * t
    const angle = ((45 - 15 * t + eye.turn * 8 + eye.x * 14 * strength) * pi) / 180,
      elevation = ((34 - 7 * t + eye.y * 7 * strength) * pi) / 180
    const radius = 12 * Math.cos(elevation)
    cam.position.set(radius * Math.sin(angle), 1.24 + 12 * Math.sin(elevation), radius * Math.cos(angle))
    cam.lookAt(0, 1.24, 0)
    // As large as the stage allows: wide screens keep a column on the left for the words, upright ones the space below.
    const start = narrow
      ? Math.min(size.width / 7.2, (size.height * 0.58) / 6.35)
      : Math.min((size.width * 0.63) / 6.9, (size.height * 0.9) / 6.35)
    const end = narrow
      ? Math.min(size.width / 7.15, (size.height * 0.65) / 5.52)
      : Math.min((size.width * 0.63) / 6.92, (size.height * 0.88) / 5.52)
    cam.zoom = T.MathUtils.lerp(start, end, t)
    const lift = narrow ? -T.MathUtils.lerp(0.21, 0.155, t) : T.MathUtils.lerp(-0.03, -0.01, t)
    // On wide screens it stands on the right, close to the edge but never far from the words.
    if (!narrow) cam.translateX(-Math.min(size.width * 0.2, size.width * 0.48 - cam.zoom * 3.45) / cam.zoom)
    cam.translateY((size.height * lift) / cam.zoom)
    cam.updateProjectionMatrix()

    const layer = pins.current
    if (!layer) return
    layer.dataset.ready = String(p > 0.975)
    cam.updateMatrixWorld()
    layer.querySelectorAll<HTMLElement>("[data-pin]").forEach(pin => {
      spot.set(...spots[pin.dataset.pin!]).project(cam)
      pin.style.left = (spot.x + 1) * 50 + "%"
      pin.style.top = (1 - spot.y) * 50 + "%"
    })
  })

  return (
    <>
      <OrthographicCamera ref={camera} makeDefault near={0.1} far={32} />
      <group ref={root} name="Sajawat Interior" />
    </>
  )
}

function subscribeMobile(update: () => void) {
  const query = window.matchMedia(roomConfig.mobile)
  query.addEventListener("change", update)
  return () => query.removeEventListener("change", update)
}

export default function RoomParts(props: Props) {
  const mobile = useSyncExternalStore(subscribeMobile, () => window.matchMedia(roomConfig.mobile).matches)
  return (
    <Canvas
      flat
      frameloop="demand"
      dpr={mobile ? 1 : [1, 1.5]}
      shadows={mobile ? false : "percentage"}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: "none" }}
    >
      <Studio {...props} mobile={mobile} />
    </Canvas>
  )
}
