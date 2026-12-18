import * as THREE from "three"

const ink = "#594e40"
const ramp = THREE.MathUtils.smoothstep

// Plan coordinates match KitchenStudy. X runs along the cabinets, Z along the window.
export function createKitchen(canvas: HTMLCanvasElement, initial: number) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true })
  if (!context) return null
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 2000)
  const center = new THREE.Vector3(160, 68, 140)
  const cube = new THREE.BoxGeometry()
  const edges = new THREE.EdgesGeometry(cube)
  const outline = new THREE.LineBasicMaterial({ color: ink })
  const finishes = new Map<string, THREE.MeshLambertMaterial>()
  const materials = (color: string) => {
    if (!finishes.has(color)) finishes.set(color, new THREE.MeshLambertMaterial({ color, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }))
    return finishes.get(color)!
  }
  const sun = new THREE.DirectionalLight(0xfffdfa, 1.18)
  sun.position.set(4, 6, 2.9)
  scene.add(new THREE.AmbientLight(0xffffff, 2.36), sun)

  function group() {
    const part = new THREE.Group()
    scene.add(part)
    return part
  }
  function box(parent: THREE.Group, x: number, z: number, y: number, w: number, d: number, h: number, color: string, edge = true) {
    const mesh = new THREE.Mesh(cube, materials(color))
    mesh.scale.set(w, h, d)
    mesh.position.set(x + w / 2, y + h / 2, z + d / 2)
    if (edge) mesh.add(new THREE.LineSegments(edges, outline))
    parent.add(mesh)
    return mesh
  }
  function rod(parent: THREE.Group, a: number[], b: number[], radius: number, color: string, endRadius = radius) {
    const start = new THREE.Vector3(...a)
    const end = new THREE.Vector3(...b)
    const geometry = new THREE.CylinderGeometry(endRadius, radius, start.distanceTo(end), 24)
    const mesh = new THREE.Mesh(geometry, materials(color))
    mesh.position.lerpVectors(start, end, .5)
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), end.sub(start).normalize())
    parent.add(mesh)
    return mesh
  }
  function texture(width: number, height: number, paint: (ctx: CanvasRenderingContext2D) => void) {
    const source = document.createElement("canvas")
    source.width = width
    source.height = height
    paint(source.getContext("2d")!)
    const map = new THREE.CanvasTexture(source)
    map.colorSpace = THREE.SRGBColorSpace
    map.anisotropy = 4
    return map
  }

  const room = group()
  box(room, -6, -6, -7, 326, 286, 7, "#eae4da")
  box(room, -6, 0, 0, 6, 280, 144, "#fffcf7")
  box(room, -6, -6, 0, 326, 6, 144, "#fffdf7")
  const boards = texture(1280, 1120, ctx => {
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, 1280, 1120)
    ctx.strokeStyle = "#cabfb1"
    ctx.lineWidth = 2
    for (let i = 0; i < 14; i++) {
      ctx.strokeRect(0, i * 80, 1280, 80)
      ctx.strokeRect(0, i * 80, 224 + i % 3 * 340, 80)
    }
  })
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(320, 280), new THREE.MeshBasicMaterial({ map: boards }))
  floor.rotateX(-Math.PI / 2)
  floor.position.set(160, .1, 140)
  room.add(floor)

  // Paint the contact shadows on a single plane to avoid a per-frame shadow pass.
  const shade = texture(640, 560, ctx => {
    ctx.fillStyle = "#51331b"
    ctx.filter = "blur(7px)"
    ctx.fillRect(0, 0, 640, 112)
    ctx.fillRect(173, 267, 332, 107)
  })
  const shadows = new THREE.Mesh(floor.geometry, new THREE.MeshBasicMaterial({ map: shade, transparent: true }))
  shadows.rotation.copy(floor.rotation)
  shadows.position.set(160, .2, 140)
  room.add(shadows)

  box(room, 0, 61, 38, 2, 188, 86, "#ece8df")
  box(room, 0, 56, 35, 7, 198, 3, "#d1c4ae")
  const view = texture(712, 312, ctx => {
    ctx.fillStyle = "#fff"
    ctx.fillRect(0, 0, 712, 312)
    ctx.fillStyle = "#e7e9dc"
    ctx.fill(new Path2D("M0 226L146 179L210 188L332 128L452 178L520 132L623 122L712 100V312H0Z"))
    ctx.fillStyle = "#d2d7c2"
    ctx.fill(new Path2D("M0 279Q193 277 326 220T712 152V312H0Z"))
    ctx.strokeStyle = ink
    ctx.lineWidth = 6
    ctx.strokeRect(0, 0, 712, 312)
    ctx.fillStyle = ink
    for (const x of [234, 474]) ctx.fillRect(x, 0, 10, 312)
    ctx.fillRect(0, 81, 712, 8)
  })
  const windowPane = new THREE.Mesh(new THREE.PlaneGeometry(178, 78), new THREE.MeshBasicMaterial({ map: view }))
  windowPane.rotateY(Math.PI / 2)
  windowPane.position.set(2.2, 81, 155)
  room.add(windowPane)

  function dimension(x: number, z: number, length: number, vertical: boolean, label: string) {
    const part = group()
    part.position.set(x, -8, z)
    if (vertical) part.rotation.y = Math.PI / 2
    const points = [0,0,0, length,0,0]
    for (const i of [0, length]) points.push(i,0,-11, i,0,10, i-3,0,-4, i+3,0,4)
    const lines = new THREE.BufferGeometry()
    lines.setAttribute("position", new THREE.Float32BufferAttribute(points, 3))
    part.add(new THREE.LineSegments(lines, outline))
    const map = texture(256, 64, ctx => {
      ctx.font = "46px Arial"
      ctx.textAlign = "center"
      ctx.fillStyle = ink
      ctx.fillText(label, 128, 48)
    })
    const text = new THREE.Sprite(new THREE.SpriteMaterial({ map }))
    text.scale.set(61, 15.25, 1)
    text.position.set(length / 2, -10, 1)
    part.add(text)
    return { part, text }
  }
  const width = dimension(0, 296, 320, false, "4.80 m")
  const depth = dimension(336, 280, 280, true, "4.20 m")
  const islandWidth = dimension(80, 296, 167, false, "2.50 m")
  const islandDepth = dimension(336, 187, 60, true, "0.90 m")
  const plan = group()
  const dashes = new THREE.LineDashedMaterial({ color: "#987657", dashSize: 5, gapSize: 4 })
  for (const path of [[0,51,318,51,318,0], [242,0,242,51], [80,127,247,127,247,187,80,187,80,127]]) {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(path.flatMap((n,i) => i % 2 ? [n] : [n,.4]), 3))
    plan.add(new THREE.Line(geometry, dashes).computeLineDistances())
  }

  const base = group(), upper = group(), island = group(), fittings = group()
  const lights = group(), decor = group()
  const wood = "#e3cfb5", stone = "#fffaf2", metal = "#473f36"
  box(base, 0, 0, 0, 242, 44, 45, wood)
  for (const x of [0,60,120,180]) {
    const h = x < 120 ? 41 : 20.5
    for (let y = 4; y < 45; y += h) box(base, x, 44, y, x === 180 ? 62 : 60, 2, h, wood)
  }
  box(base, 0, 0, 45, 242, 49, 3, stone)
  box(upper, 242, 0, 0, 76, 49, 129, wood)
  for (const x of [242,280]) box(upper, x, 49, 76, 38, 2, 53, wood)
  box(upper, 242, 49, 4, 76, 2, 36, wood)
  box(upper, 246, 49, 43, 68, 2, 30, "#453d35")
  box(upper, 252, 51, 66, 56, 2, 1.6, "#f4e8da", false)
  for (const x of [92,142,192]) box(upper, x, 0, 87, 50, 28, 42, wood)
  for (const y of [81,105]) box(upper, 7, 0, y, 80, 17, 2.3, wood)
  box(island, 88, 133, 0, 151, 43, 47, wood)
  for (const x of [88,138,188]) box(island, x, 176, 3, 50, 2, 44, wood)
  box(island, 80, 127, 47, 167, 60, 4, stone)

  box(fittings, 140, 11, 48, 53, 28, 1, metal)
  box(fittings, 35, 11, 48, 38, 24, .6, "#c6beb2")
  rod(fittings, [54,48,7], [54,67,7], 1.3, metal)
  rod(fittings, [54,67,7], [54,67,22], 1.3, metal)
  rod(fittings, [54,67,22], [54,61,22], 1.3, metal)

  for (const x of [122,204]) {
    rod(lights, [x,100,155], [x,144,155], .6, metal)
    rod(lights, [x,89,155], [x,104,155], 15, metal, 5)
    rod(lights, [x,88,155], [x,89,155], 14, "#ffe5a3")
  }
  for (const x of [131,208]) {
    for (const dx of [-1,1]) for (const dz of [-1,1]) {
      rod(decor, [x+dx*10,0,213+dz*10], [x+dx*7,32,213+dz*7], 1.3, metal)
    }
    rod(decor, [x,31,213], [x,35,213], 15, "#ab7548")
  }
  rod(decor, [41,0,223], [41,32,223], 11, "#ab7956", 17)
  for (let i = 0; i < 9; i++) {
    const tip = [41+Math.sin(i*2.4)*23, 53+i*4, 223+Math.cos(i*2.4)*23]
    rod(decor, [41,26,223], tip, .7, "#52523b")
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), materials(i % 2 ? "#78865c" : "#445c42"))
    leaf.position.fromArray(tip)
    leaf.scale.set(8, 17, 4)
    leaf.rotation.set(.65, i*2.4, .85)
    decor.add(leaf)
  }
  rod(decor, [180,51,157], [180,59,157], 8, "#a67145", 16)
  rod(decor, [32,83,9], [32,97,9], 7, "#b88659", 3)
  rod(decor, [65,83,9], [65,95,9], 5, stone)

  const grain = texture(256, 256, ctx => {
    ctx.fillStyle = "white"
    ctx.fillRect(0, 0, 256, 256)
    ctx.fillStyle = "#89603830"
    for (let i = 0; i < 40; i++) ctx.fillRect(i*6.5, i*53%117, 1.5, 155+i*13%100)
  })
  const oak = materials(wood)
  const concept = new THREE.Color(wood), drafting = new THREE.Color("#fffcf6")
  const timber = new THREE.Color("#d5ad80"), boardsColor = new THREE.Color("#dfc6a7")
  const paper = new THREE.Color("#fbfaf6")

  function raise(part: THREE.Group, amount: number) {
    part.visible = amount > .001
    part.scale.y = Math.max(.001, amount)
  }
  let progress = initial
  function draw(p: number) {
    progress = p
    const angle = Math.PI / 4 - .24 * Math.sin(p * Math.PI / 2)
    const pitch = .34 + .09 * Math.sin(p * Math.PI / 4)
    const horizontal = Math.sqrt(1 - pitch ** 2)
    camera.position.set(Math.sin(angle)*horizontal, pitch, Math.cos(angle)*horizontal)
      .multiplyScalar(800).add(center)
    camera.lookAt(center)
    for (const dim of [width, islandWidth]) dim.text.material.rotation = -Math.atan(pitch * Math.tan(angle))
    for (const dim of [depth, islandDepth]) dim.text.material.rotation = Math.atan(pitch / Math.tan(angle))
    width.part.visible = depth.part.visible = plan.visible = p < .55
    islandWidth.part.visible = islandDepth.part.visible = p > 1.54 && p < 2.5
    raise(base, ramp(p, .04, .72))
    raise(upper, ramp(p, .24, .95))
    raise(island, ramp(p, .35, 1))
    shadows.material.opacity = .19 * ramp(p, .35, 1)
    const fixtures = ramp(p, 1.1, 1.95)
    raise(fittings, fixtures)
    fittings.position.y = 48 * (1 - fixtures)
    const built = ramp(p, 2.05, 2.95)
    oak.color.copy(concept).lerp(drafting, fixtures).lerp(timber, built)
    const map = built > .35 ? grain : null
    if (oak.map !== map) { oak.map = map; oak.needsUpdate = true }
    floor.material.color.copy(paper).lerp(boardsColor, built)
    const drop = ramp(p, 2.35, 3)
    raise(lights, drop)
    lights.position.y = (1 - drop) * 144
    raise(decor, ramp(p, 3.02, 3.94))
    renderer.render(scene, camera)
  }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    // Fit the room and dimension labels throughout the camera sweep.
    const scale = Math.max(472 / w, 348 / h)
    camera.left = -(camera.right = w * scale / 2)
    camera.bottom = -(camera.top = h * scale / 2)
    camera.updateProjectionMatrix()
    draw(progress)
  }
  resize()
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  return {
    draw,
    dispose() {
      observer.disconnect()
      scene.traverse(obj => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Sprite) {
          obj.geometry.dispose()
          obj.material.map?.dispose()
          obj.material.dispose()
        }
      })
      grain.dispose()
      renderer.dispose()
    },
  }
}
