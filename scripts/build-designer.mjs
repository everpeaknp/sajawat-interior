// Sculpts the About page's designer and writes public/models/designer.glb.
// Run: node scripts/build-designer.mjs
// Shapes are distance fields blended together, meshed, shaded and bound to a small skeleton.
import fs from "node:fs"
import * as THREE from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"
import { MeshoptEncoder, MeshoptSimplifier } from "meshoptimizer"

await MeshoptEncoder.ready
await MeshoptSimplifier.ready
const started = Date.now()

// ---------- distance fields ----------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const mix = (a, b, t) => a + (b - a) * t
const step = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t) }
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k / 4 }
const smax = (a, b, k) => -smin(-a, -b, k)
const ball = (x, y, z, c, r) => Math.hypot(x - c[0], y - c[1], z - c[2]) - r
function egg(x, y, z, c, r) {
  const a = x - c[0], b = y - c[1], d = z - c[2]
  const k0 = Math.hypot(a / r[0], b / r[1], d / r[2])
  const k1 = Math.hypot(a / r[0] ** 2, b / r[1] ** 2, d / r[2] ** 2)
  return k1 < 1e-9 ? -Math.min(...r) : k0 * (k0 - 1) / k1
}
function rod(x, y, z, a, b, ra, rb = ra) {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2]
  const px = x - a[0], py = y - a[1], pz = z - a[2]
  const h = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz))
  return Math.hypot(px - bx * h, py - by * h, pz - bz * h) - mix(ra, rb, h)
}
function slab(x, y, z, c, half, r) {
  const a = Math.abs(x - c[0]) - half[0] + r, b = Math.abs(y - c[1]) - half[1] + r, d = Math.abs(z - c[2]) - half[2] + r
  return Math.hypot(Math.max(a, 0), Math.max(b, 0), Math.max(d, 0)) + Math.min(Math.max(a, b, d), 0) - r
}
// An upright disc with an oval outline and rounded edges.
function puck(x, y, z, c, rx, rz, half, r) {
  const a = x - c[0], d = z - c[2]
  const k0 = Math.hypot(a / rx, d / rz), k1 = Math.hypot(a / rx ** 2, d / rz ** 2)
  const e = (k1 < 1e-9 ? -Math.min(rx, rz) : k0 * (k0 - 1) / k1) + r, f = Math.abs(y - c[1]) - half + r
  return Math.hypot(Math.max(e, 0), Math.max(f, 0)) + Math.min(Math.max(e, f), 0) - r
}
const vec = a => new THREE.Vector3(...a)
const along = (a, b, t) => a.map((v, i) => mix(v, b[i], t))

// ---------- skeleton (every bone rests unrotated) ----------
const J = {
  hips: [0, 1.2, 0], spine: [0, 1.45, 0], head: [0, 2.42, -.02],
  armL: [.34, 2.11, 0], foreL: [.755, 1.755, 0], handL: [1.06, 1.49, .02],
  armR: [-.34, 2.11, 0], foreR: [-.755, 1.755, 0], handR: [-1.06, 1.49, .02],
  legL: [.195, 1.12, 0], shinL: [.2, .72, 0], footL: [.205, .26, 0],
  legR: [-.195, 1.12, 0], shinR: [-.2, .72, 0], footR: [-.205, .26, 0],
}
const parent = { spine: "hips", head: "spine", armL: "spine", foreL: "armL", handL: "foreL", armR: "spine", foreR: "armR", handR: "foreR", legL: "hips", shinL: "legL", footL: "shinL", legR: "hips", shinR: "legR", footR: "shinR" }
const bones = Object.keys(J)
const sides = [["L", 1], ["R", -1]]

// ---------- materials ----------
const paint = {
  sweater: ["#eea41c", .66], skin: ["#dd9a6c", .58], hair: ["#3d2820", .55], trousers: ["#33342f", .78],
  white: ["#f4f1ec", .55], belt: ["#8b5a3b", .5], gold: ["#e9b43a", .32], ink: ["#232320", .42],
  sole: ["#f0a623", .5], sage: ["#8ba583", .6], pencil: ["#4a6b45", .5], wood: ["#c99364", .6], grey: ["#a8a69f", .5],
  eye: ["#ffffff", .25], iris: ["#6a3c22", .2], pupil: ["#120b08", .12], glint: ["#ffffff", .1],
  mouth: ["#6b1c1b", .6], lip: ["#b25a45", .6], tongue: ["#dd6a62", .5], teeth: ["#ffffff", .3], brow: ["#33201a", .6],
}

// ---------- meshing ----------
const fields = [] // everything solid, for contact shading
const skinned = {} // material -> pieces
const nodes = {} // name -> { bone, pivot, pieces }

function normalAt(f, x, y, z, e = .0025) {
  const n = [f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)]
  const l = Math.hypot(...n) || 1
  return n.map(v => v / l)
}

// Surface nets, then each point is pulled exactly onto the surface.
function sculpt(f, lo, hi, cell) {
  const n = lo.map((v, i) => Math.ceil((hi[i] - v) / cell) + 1)
  const at = (i, j, k) => i + n[0] * (j + n[1] * k)
  const grid = new Float32Array(n[0] * n[1] * n[2])
  // Blocks far from the surface are filled from a single sample.
  const B = 6, reach = cell * B * .5 * Math.sqrt(3) * 1.9
  for (let c = 0; c < n[2]; c += B) for (let b = 0; b < n[1]; b += B) for (let a = 0; a < n[0]; a += B) {
    const centre = f(lo[0] + (a + B / 2) * cell, lo[1] + (b + B / 2) * cell, lo[2] + (c + B / 2) * cell), far = Math.abs(centre) > reach
    for (let k = c; k < Math.min(c + B, n[2]); k++) for (let j = b; j < Math.min(b + B, n[1]); j++) for (let i = a; i < Math.min(a + B, n[0]); i++)
      grid[at(i, j, k)] = far ? centre : f(lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell)
  }
  const where = new Int32Array(grid.length).fill(-1), position = [], index = []
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    let sx = 0, sy = 0, sz = 0, hits = 0
    for (let e = 0; e < 12; e++) {
      const axis = e >> 2, u = e & 1, v = (e >> 1) & 1
      const a = axis === 0 ? [0, u, v] : axis === 1 ? [u, 0, v] : [u, v, 0], b = [...a]
      b[axis] = 1
      const d0 = grid[at(i + a[0], j + a[1], k + a[2])], d1 = grid[at(i + b[0], j + b[1], k + b[2])]
      if (d0 < 0 === d1 < 0) continue
      const t = d0 / (d0 - d1)
      sx += mix(a[0], b[0], t); sy += mix(a[1], b[1], t); sz += mix(a[2], b[2], t); hits++
    }
    if (!hits) continue
    where[at(i, j, k)] = position.length / 3
    position.push(lo[0] + (i + sx / hits) * cell, lo[1] + (j + sy / hits) * cell, lo[2] + (k + sz / hits) * cell)
  }
  const quad = (a, b, c, d, flip) => { if (flip) index.push(a, c, b, a, d, c); else index.push(a, b, c, a, c, d) }
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const d = grid[at(i, j, k)] < 0
    if (d !== grid[at(i + 1, j, k)] < 0) quad(where[at(i, j - 1, k - 1)], where[at(i, j, k - 1)], where[at(i, j, k)], where[at(i, j - 1, k)], !d)
    if (d !== grid[at(i, j + 1, k)] < 0) quad(where[at(i - 1, j, k - 1)], where[at(i - 1, j, k)], where[at(i, j, k)], where[at(i, j, k - 1)], !d)
    if (d !== grid[at(i, j, k + 1)] < 0) quad(where[at(i - 1, j - 1, k)], where[at(i, j - 1, k)], where[at(i, j, k)], where[at(i - 1, j, k)], !d)
  }
  const normal = new Float32Array(position.length)
  for (let v = 0; v < position.length; v += 3) {
    for (let pass = 0; pass < 3; pass++) {
      const g = normalAt(f, position[v], position[v + 1], position[v + 2])
      const d = clamp(f(position[v], position[v + 1], position[v + 2]), -cell * .6, cell * .6)
      for (let a = 0; a < 3; a++) position[v + a] -= g[a] * d
    }
    normal.set(normalAt(f, position[v], position[v + 1], position[v + 2]), v)
  }
  const points = new Float32Array(position)
  const [less] = MeshoptSimplifier.simplify(new Uint32Array(index), points, 3, Math.floor(index.length * .16 / 3) * 3, .004)
  return { position: points, normal, index: less }
}

function fromGeometry(g, matrix) {
  if (matrix) g.applyMatrix4(matrix)
  const count = g.attributes.position.count
  return { position: new Float32Array(g.attributes.position.array), normal: new Float32Array(g.attributes.normal.array),
    index: g.index ? new Uint32Array(g.index.array) : Uint32Array.from({ length: count }, (_, i) => i) }
}
const place = (at, turn = [0, 0, 0], scale = [1, 1, 1]) => new THREE.Matrix4().compose(vec(at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...turn)), vec(scale))

const put = (material, mesh, bind, tint) => (skinned[material] ??= []).push({ ...mesh, bind, tint })
const part = (name, bone, pivot, material, mesh, centred) => (nodes[name] ??= { bone, pivot, pieces: [], centred }).pieces.push({ ...mesh, material })
function solid(material, f, lo, hi, cell, bind, tint) {
  fields.push({ f, lo, hi })
  put(material, sculpt(f, lo, hi, cell), bind, tint)
}
function tube(points, r, closed = false, sides = 10) {
  const curve = new THREE.CatmullRomCurve3(points.map(vec), closed)
  const pieces = [fromGeometry(new THREE.TubeGeometry(curve, points.length * 8, r, sides, closed))]
  if (!closed) for (const end of [points[0], points.at(-1)]) pieces.push(fromGeometry(new THREE.SphereGeometry(r, sides, 8), place(end)))
  return join(pieces)
}
function join(pieces) {
  const total = pieces.reduce((n, p) => n + p.position.length, 0)
  const position = new Float32Array(total), normal = new Float32Array(total), index = []
  let at = 0
  for (const p of pieces) {
    position.set(p.position, at); normal.set(p.normal, at)
    for (const i of p.index) index.push(i + at / 3)
    at += p.position.length
  }
  return { position, normal, index: new Uint32Array(index) }
}
const box = (size, r, at, turn) => fromGeometry(new RoundedBoxGeometry(...size, 4, r), place(at, turn))

// ---------- head ----------
const skull = (x, y, z) => smin(egg(x, y, z, [0, 2.795, .015], [.425, .4, .405]), egg(x, y, z, [0, 2.88, -.03], [.42, .39, .42]), .12)
// Where the face is, looking straight at it.
function front(f, x, y) {
  let z = 1
  for (let i = 0; i < 80; i++) { const d = f(x, y, z); if (d < 1e-5) break; z -= d * .9 }
  return z
}
const face = (x, y) => front(skull, x, y)
const headSkin = (x, y, z) => {
  const s = Math.abs(x)
  let d = smin(skull(x, y, z), egg(x, y, z, [0, 2.685, face(0, 2.685) + .012], [.052, .05, .05]), .045)
  const ear = smax(egg(s, y, z, [.445, 2.775, -.015], [.065, .105, .07]), -egg(s, y, z, [.5, 2.785, .02], [.035, .062, .04]), .025)
  return smin(d, ear, .03)
}
const blush = (x, y, z) => {
  if (z < .05) return [1, 1, 1]
  const cheek = Math.exp(-(((Math.abs(x) - .275) / .07) ** 2 + ((y - 2.655) / .055) ** 2))
  const nose = Math.exp(-((x / .05) ** 2 + ((y - 2.685) / .045) ** 2)) * .45
  const w = clamp(cheek * .8 + nose)
  return [mix(1, 1.08, w), mix(1, .6, w), mix(1, .66, w)]
}
solid("skin", headSkin, [-.56, 2.34, -.5], [.56, 3.34, .52], .016, "head", blush)

const lobes = [[-.37, 2.985, .185, .8], [-.245, 3.085, .32, .42], [-.07, 3.125, .395, .1], [.115, 3.12, .385, -.15], [.275, 3.07, .295, -.48], [.38, 2.975, .175, -.82]]
const bun = [0, 3.335, -.43], band = [0, 3.225, -.352], lean = Math.atan2(-.385, .48)
const hair = (x, y, z) => {
  const s = Math.abs(x)
  let d = smin(egg(x, y, z, [0, 2.875, -.045], [.465, .43, .465]), egg(x, y, z, [0, 2.76, -.1], [.452, .36, .4]), .1)
  d = smax(d, -egg(x, y, z, [0, 2.68, .46], [.445, .385, .5]), .035) // the face
  d = smax(d, -egg(s, y, z, [.5, 2.74, .03], [.12, .16, .12]), .03) // room for the ears
  let roll = 1
  for (const [a, b, c, tilt] of lobes) {
    const u = (x - a) * Math.cos(tilt) + (y - b) * Math.sin(tilt), v = -(x - a) * Math.sin(tilt) + (y - b) * Math.cos(tilt)
    roll = smin(roll, egg(u, v, z - c, [0, 0, 0], [.135, .074, .085]), .03)
  }
  d = smin(d, roll, .03)
  d = smin(d, rod(s, y, z, [.4, 2.94, .135], [.418, 2.6, .125], .06, .043), .03)
  return smin(d, ball(x, y, z, bun, .215), .02)
}
solid("hair", hair, [-.56, 2.34, -.7], [.56, 3.6, .54], .0155, "head")

put("gold", fromGeometry(new THREE.TorusGeometry(.178, .034, 14, 56).rotateX(Math.PI / 2), place(band, [lean, 0, 0])), "head")
for (const [, s] of sides) {
  put("gold", fromGeometry(new THREE.TorusGeometry(.05, .0125, 12, 36), place([s * .478, 2.645, .0], [0, s * .5, 0])), "head")
  const tail = [s * .168, 2.8, face(.168, 2.8) + .055]
  put("ink", fromGeometry(new THREE.TorusGeometry(.13, .0145, 14, 64), place(tail, [0, s * .12, 0])), "head")
  put("ink", tube([[s * .296, 2.815, tail[2] - .012], [s * .4, 2.815, .3], [s * .478, 2.81, .14], [s * .485, 2.8, -.03]], .0115), "head")
}
const rim = face(.168, 2.8) + .055
put("ink", tube([[-.046, 2.815, rim + .008], [0, 2.832, rim + .018], [.046, 2.815, rim + .008]], .0125), "head")
// Pencil tucked behind the ear
put("pencil", fromGeometry(new THREE.CylinderGeometry(.026, .026, .3, 6), place([.515, 2.9, -.06], [-.12, 0, -.06])), "head")
put("wood", fromGeometry(new THREE.CylinderGeometry(.008, .026, .07, 6), place([.526, 3.083, -.082], [-.12, 0, -.06])), "head")
put("ink", fromGeometry(new THREE.ConeGeometry(.009, .026, 6), place([.529, 3.128, -.087], [-.12, 0, -.06])), "head")

// Eyes: a ball set into the face, an iris that slides over it and a lid that closes.
const eyeR = .115, sunk = .083
for (const [side, s] of sides) {
  const at = [s * .165, 2.797, face(.165, 2.797) - sunk]
  const cap = (r, angle) => fromGeometry(new THREE.SphereGeometry(r, 40, 12, 0, Math.PI * 2, 0, angle).rotateX(Math.PI / 2))
  part("eye" + side, "head", at, "eye", cap(eyeR, 1.1), true)
  part("look" + side, "head", at, "iris", cap(eyeR + .0022, .5), true)
  part("look" + side, "head", at, "pupil", cap(eyeR + .0038, .3), true)
  const glint = cap(eyeR + .0055, .1)
  const turn = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(-.2, .2, 0))
  for (const key of ["position", "normal"]) for (let i = 0; i < glint[key].length; i += 3) {
    const p = new THREE.Vector3().fromArray(glint[key], i).applyMatrix4(turn); p.toArray(glint[key], i)
  }
  part("look" + side, "head", at, "glint", glint, true)
  part("lid" + side, "head", at, "skin", fromGeometry(new THREE.SphereGeometry(eyeR + .006, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2)), true)
  part("lid" + side, "head", at, "hair", fromGeometry(new THREE.TorusGeometry(eyeR + .006, .0068, 8, 60).rotateX(Math.PI / 2)), true)
  const arc = [[.075, 2.972], [.13, 3.0], [.195, 2.998], [.258, 2.962]].map(([x, y]) => [s * x, y, face(x, y) + .012])
  const mid = [s * .165, 2.985, face(.165, 2.985)]
  part("brow" + side, "head", mid, "brow", tube(arc, .0215))
}

// Mouths, laid over the curve of the face.
function patch(top, bottom, width, cy, lift, rows = 10, columns = 28) {
  const position = [], normal = [], index = []
  for (let c = 0; c <= columns; c++) for (let r = 0; r <= rows; r++) {
    const u = -Math.cos(Math.PI * c / columns), x = u * width, y = cy + mix(top(u), bottom(u), r / rows)
    const z = face(x, y)
    const n = normalAt(skull, x, y, z)
    position.push(x + n[0] * lift, y + n[1] * lift, z + n[2] * lift); normal.push(...n)
    if (c < columns && r < rows) { const a = c * (rows + 1) + r, b = a + rows + 1; index.push(a, a + 1, b, b, a + 1, b + 1) }
  }
  return { position: new Float32Array(position), normal: new Float32Array(normal), index: new Uint32Array(index) }
}
const bow = (up, curve) => u => up + curve * u * u
const bowl = (edge, deep) => u => edge - deep * Math.sqrt(Math.max(0, 1 - u * u))
const mouthAt = [0, 2.555, face(0, 2.555)]
function open(name, width, deep, curve) {
  const edge = curve, cy = 2.585
  part(name, "head", mouthAt, "lip", patch(u => bow(.012, curve)(u), u => bowl(edge, deep + .018)(u), width + .014, cy, .0025))
  part(name, "head", mouthAt, "mouth", patch(bow(0, curve), bowl(edge, deep), width, cy, .005))
  part(name, "head", mouthAt, "teeth", patch(u => bow(0, curve)(u * .86) - .001, u => bow(0, curve)(u * .86) - .024 * Math.sqrt(1 - u * u * .8), width * .86, cy, .0075, 4))
  part(name, "head", mouthAt, "tongue", patch(u => edge - deep * .62 - .012 * u * u, u => bowl(edge, deep)(u * .6) + .004, width * .6, cy, .0075, 5))
}
open("mouthLaugh", .112, .1, .014)
open("mouthTalk", .078, .052, .016)
part("mouthSmile", "head", mouthAt, "mouth", tube([-1, -.5, 0, .5, 1].map(u => [u * .082, 2.56 + .03 * u * u, face(u * .082, 2.56 + .03 * u * u) + .002]), .0085))
part("mouthOh", "head", mouthAt, "lip", patch(u => .052 * Math.sqrt(1 - u * u), u => -.052 * Math.sqrt(1 - u * u), .04, 2.555, .0025))
part("mouthOh", "head", mouthAt, "mouth", patch(u => .041 * Math.sqrt(1 - u * u), u => -.041 * Math.sqrt(1 - u * u), .03, 2.555, .005))

// ---------- sweater ----------
const torso = (x, y, z) => {
  const s = Math.abs(x)
  let d = smin(egg(x, y, z, [0, 1.95, -.005], [.385, .4, .285]), egg(x, y, z, [0, 1.62, .005], [.435, .46, .33]), .22)
  return smin(d, rod(s, y, z, [0, 2.235, -.01], [.3, 2.1, 0], .15, .15), .12)
}
const sleeve = (x, y, z) => rod(Math.abs(x), y, z, J.armL, along(J.armL, J.foreL, .95), .152, .124)
const sweater = (x, y, z) => {
  let d = smin(torso(x, y, z), sleeve(x, y, z), .075)
  d = smax(d, 1.412 - y, .035)
  d = smax(d, -rod(x, y, z, [0, 2.38, -.015], [0, 2.8, -.03], .15), .02)
  const ring = Math.hypot(Math.hypot(x, (z + .018) * 1.02) - .172, y - 2.318 + z * .12) - .024 // collar
  return smin(d, ring, .012)
}
const armWeights = (x, y, z) => {
  const side = x > 0 ? "L" : "R", s = Math.abs(x)
  const axis = vec(J.foreL).sub(vec(J.armL)), t = new THREE.Vector3(s, y, z).sub(vec(J.armL)).dot(axis) / axis.lengthSq()
  const w = step(-.07, .05, torso(x, y, z) - sleeve(x, y, z)) * step(-.28, .3, t)
  return { spine: 1 - w, ["arm" + side]: w }
}
solid("sweater", sweater, [-.94, 1.38, -.42], [.94, 2.42, .42], .0165, armWeights)

// Lanyard and badge follow the chest.
const chest = (x, y) => front(sweater, x, y)
const drop = [[.158, 2.335, .05], ...[[.118, 2.25], [.072, 2.155], [.018, 2.055]].map(([x, y]) => [x, y, chest(x, y) + .01])]
put("ink", tube([...drop.map(([x, y, z]) => [-x, y, z]).reverse(), [-.14, 2.37, -.09], [0, 2.385, -.165], [.14, 2.37, -.09], ...drop], .0145), "spine")
const slope = -Math.atan((chest(0, 1.865) - chest(0, 2.02)) / .155), badgeZ = chest(0, 1.94) + .016
const onBadge = (y, lift) => [0, 1.94 + y * Math.cos(slope) - lift * Math.sin(slope), badgeZ + y * Math.sin(slope) + lift * Math.cos(slope)]
put("grey", box([.034, .05, .026], .008, onBadge(.1, .004), [slope, 0, 0]), "spine")
put("white", box([.145, .175, .018], .008, [0, 1.94, badgeZ], [slope, 0, 0]), "spine")
put("grey", box([.07, .07, .006], .002, onBadge(.023, .009), [slope, 0, 0]), "spine")
put("ink", box([.085, .011, .006], .002, onBadge(-.033, .009), [slope, 0, 0]), "spine")
put("ink", box([.06, .011, .006], .002, onBadge(-.057, .009), [slope, 0, 0]), "spine")

const neck = (x, y, z) => rod(x, y, z, [0, 2.2, -.02], [0, 2.52, -.02], .135, .13)
solid("skin", neck, [-.2, 2.1, -.2], [.2, 2.6, .2], .016, (x, y) => { const w = step(2.32, 2.5, y); return { spine: 1 - w, head: w } })

// ---------- arms ----------
// Hands are modelled pointing up (+y) with the palm forward (+z), then hung from the wrist.
function handFrame(side) {
  const d = vec(J["hand" + side]).sub(vec(J["fore" + side])).normalize()
  const s = side === "L" ? 1 : -1
  // Thumb forward, palm toward the leg.
  const X = new THREE.Vector3(0, 0, -s).addScaledVector(d, -new THREE.Vector3(0, 0, -s).dot(d)).normalize()
  return new THREE.Matrix4().makeBasis(X, d, new THREE.Vector3().crossVectors(X, d))
}
const openHand = (x, y, z) => { // left hand: thumb on -x
  let d = slab(x, y, z, [0, .105, 0], [.088, .09, .04], .036)
  const fingers = [[-.063, .165, -.092, .292], [-.021, .18, -.03, .325], [.022, .178, .034, .318], [.063, .16, .094, .275]]
  let f = 1
  for (const [a, b, c, e] of fingers) f = smin(f, rod(x, y, z, [a, b, 0], [c, e, .012], .0315, .0275), .008)
  d = smin(d, f, .028)
  return smin(d, rod(x, y, z, [-.06, .055, .01], [-.165, .15, .03], .038, .031), .035)
}
const holdHand = (x, y, z) => { // right hand: thumb on +x, fingers curled toward the palm
  let d = slab(x, y, z, [0, .095, 0], [.083, .085, .042], .036), f = 1
  for (const [a, e] of [[-.06, .2], [-.02, .222], [.021, .218], [.06, .2]])
    f = smin(f, Math.min(rod(x, y, z, [a, .15, 0], [a, e, .018], .0335), rod(x, y, z, [a, e, .018], [a, e + .012, .062], .0325, .029)), .008)
  d = smin(d, f, .024)
  return smin(d, rod(x, y, z, [.055, .05, .02], [.1, .135, .085], .037, .031), .035)
}
const hung = {}
for (const [side, s] of sides) {
  const fore = J["fore" + side], wrist = J["hand" + side], frame = handFrame(side)
  hung[side] = new THREE.Quaternion().setFromRotationMatrix(frame).toArray()
  const e = frame.elements, shape = side === "L" ? openHand : holdHand
  const inHand = (x, y, z) => {
    const a = x - wrist[0], b = y - wrist[1], c = z - wrist[2]
    return shape((a * e[0] + b * e[1] + c * e[2]) / 1.14, (a * e[4] + b * e[5] + c * e[6]) / 1.14, (a * e[8] + b * e[9] + c * e[10]) / 1.14) * 1.14
  }
  const arm = (x, y, z) => smin(rod(x, y, z, fore, along(fore, wrist, 1.08), .088, .062), inHand(x, y, z), .05)
  const axis = vec(wrist).sub(vec(fore)), length = axis.length()
  const tip = along(fore, wrist, 2.15), around = (a, b, r) => [a.map((v, i) => Math.min(v, b[i]) - r), a.map((v, i) => Math.max(v, b[i]) + r)]
  solid("skin", arm, ...around(fore, tip, .29), .0095, (x, y, z) => {
    const t = new THREE.Vector3(x, y, z).sub(vec(fore)).dot(axis) / length
    const w = step(length - .05, length + .045, t)
    return { ["fore" + side]: 1 - w, ["hand" + side]: w }
  })
  // Rolled cuff over the elbow
  const a = along(fore, wrist, -.06), b = along(fore, wrist, .21)
  const cuff = (x, y, z) => smin(rod(x, y, z, a, b, .146, .136), rod(x, y, z, along(fore, wrist, .2), b, .15), .02)
  solid("white", (x, y, z) => smax(cuff(x, y, z), -rod(x, y, z, along(fore, wrist, .3), along(fore, wrist, .9), .098), .018),
    ...around(a, b, .19), .014, "fore" + side)
  if (side === "R") {
    const at = along(fore, wrist, .8), turn = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis.clone().normalize())
    const ring = [[.06, -.024], [.078, -.024], [.083, -.018], [.083, .018], [.078, .024], [.06, .024]].map(p => new THREE.Vector2(...p))
    put("ink", fromGeometry(new THREE.LatheGeometry(ring, 40), new THREE.Matrix4().compose(vec(at), turn, vec([1, 1, 1]))), "foreR")
    const on = (size, r, lift) => fromGeometry(new RoundedBoxGeometry(...size, 4, r), new THREE.Matrix4().setPosition(...at).multiply(frame).multiply(new THREE.Matrix4().makeTranslation(0, 0, -lift)))
    put("ink", on([.08, .085, .03], .012, .085), "foreR")
    put("grey", on([.054, .058, .006], .002, .101), "foreR")
  }
}

// ---------- trousers, belt ----------
const legs = (x, y, z) => {
  const s = Math.abs(x)
  let d = smin(egg(x, y, z, [0, 1.255, 0], [.418, .27, .322]), rod(s, y, z, [.2, 1.1, 0], [.205, .36, .0], .178, .156), .07)
  d = smax(d, y - 1.385, .03)
  d = smax(d, .3 - y, .02)
  d = smin(d, puck(s, y, z, [.205, .345, 0], .178, .178, .066, .03), .008) // turn-ups
  return d
}
solid("trousers", legs, [-.48, .25, -.4], [.48, 1.43, .4], .0165, (x, y) => {
  const leg = step(1.24, .98, y), shin = step(.83, .62, y), left = step(-.05, .05, x), w = {}
  w.hips = 1 - leg
  for (const [side, part] of [["L", left], ["R", 1 - left]]) { w["leg" + side] = leg * part * (1 - shin); w["shin" + side] = leg * part * shin }
  return w
})
const beltAt = 1.388
solid("belt", (x, y, z) => puck(x, y, z, [0, beltAt, .002], .424, .332, .05, .014), [-.47, 1.31, -.38], [.47, 1.47, .38], .0145, "hips")
for (const angle of [.42, -.42, 1.15, -1.15, 2.2, -2.2, Math.PI]) {
  const x = Math.sin(angle) * .43, z = Math.cos(angle) * .338
  put("trousers", box([.034, .135, .022], .008, [x, beltAt, z], [0, Math.atan2(x / .43 ** 2, z / .338 ** 2), 0]), "hips")
}
const loop = [[-.062, -.044], [0, -.046], [.062, -.044], [.065, 0], [.062, .044], [0, .046], [-.062, .044], [-.065, 0]]
put("gold", tube(loop.map(([x, y]) => [x, beltAt + y, .352 - Math.abs(x) * .1]), .0155, true), "hips")
put("gold", box([.055, .014, .014], .005, [.018, beltAt, .358]), "hips")
// Tape and pens clipped to the belt
put("gold", box([.06, .15, .085], .014, [.428, beltAt - .035, .12], [0, .9, 0]), "hips")
put("white", box([.022, .2, .05], .006, [.452, beltAt - .09, .135], [0, .9, 0]), "hips")
put("grey", tube([[.418, beltAt + .03, .1], [.418, beltAt + .085, .1]], .011), "hips")

// ---------- shoes ----------
for (const [side, s] of sides) {
  const cx = s * .205
  const shoe = (x, y, z) => smin(smin(egg(x, y, z, [cx, .125, .215], [.168, .125, .2]), egg(x, y, z, [cx, .15, .0], [.15, .135, .185]), .1), rod(x, y, z, [cx, .18, -.03], [cx, .285, -.03], .118, .112), .08)
  const upper = (x, y, z) => smax(shoe(x, y, z), .055 - y, .012)
  solid("white", upper, [cx - .22, .03, -.25], [cx + .22, .43, .46], .0145, "foot" + side)
  const outline = (x, y, z) => smax(shoe(x, .1, z) - .014, Math.abs(y - .036) - .036, .022)
  solid("sole", outline, [cx - .24, -.02, -.27], [cx + .24, .1, .48], .0125, "foot" + side)
  const onTop = (x, z) => { let y = .6; for (let i = 0; i < 80; i++) { const d = upper(x, y, z); if (d < 1e-5) break; y -= d * .9 } return y }
  for (const z of [.1, .145, .19]) put("ink", tube([-.075, -.04, 0, .04, .075].map(x => [cx + x, onTop(cx + x, z) + .006, z]), .0135), "foot" + side)
}

// ---------- the sketch tablet ----------
const slate = [-.15, 1.7, .5]
part("tablet", "spine", slate, "ink", box([.66, .49, .05], .024, slate))
const card = (material, w, h, x, y, lift = .0285) => part("tablet", "spine", slate, material, box([w, h, .006], .002, [slate[0] + x, slate[1] + y, slate[2] + lift]))
card("white", .575, .405, 0, 0, .0235)
card("sweater", .265, .115, -.105, -.1)
card("sage", .125, .185, .18, .065)
card("ink", .2, .016, -.13, .1)

// ---------- contact shading ----------
function shade(x, y, z, n) {
  let dark = 0, weight = 1
  for (const d of [.03, .075, .14, .23, .34]) {
    const a = x + n[0] * d, b = y + n[1] * d, c = z + n[2] * d
    let near = d
    for (const { f, lo, hi } of fields) {
      if (a < lo[0] - near || a > hi[0] + near || b < lo[1] - near || b > hi[1] + near || c < lo[2] - near || c > hi[2] + near) continue
      near = Math.min(near, f(a, b, c))
    }
    dark += weight * (d - Math.max(0, near)) / d
    weight *= .72
  }
  return clamp(1 - dark * .42, .12, 1)
}
function colours(piece, material) {
  const count = piece.position.length / 3, out = new Uint8Array(count * 4)
  const low = material === "skin" ? [.74, .5, .42] : material === "sweater" ? [.7, .46, .22] : [.45, .42, .4]
  for (let v = 0; v < count; v++) {
    const p = piece.position.subarray(v * 3, v * 3 + 3), light = shade(...p, piece.normal.subarray(v * 3, v * 3 + 3))
    const tint = piece.tint?.(...p) ?? [1, 1, 1]
    for (let a = 0; a < 3; a++) out[v * 4 + a] = Math.round(clamp(tint[a] * mix(low[a], 1, light)) * 255)
    out[v * 4 + 3] = 255
  }
  return out
}

// ---------- write the file ----------
const chunks = [], views = [], accessors = [], meshes = [], materials = [], tree = []
let size = 0, full = 0
function store(bytes, count, stride, mode, accessor, filter) {
  const packed = mode === "ATTRIBUTES" ? MeshoptEncoder.encodeVertexBuffer(bytes, count, stride) : MeshoptEncoder.encodeIndexBuffer(bytes, count, stride)
  const pad = new Uint8Array(Math.ceil(packed.length / 4) * 4); pad.set(packed)
  views.push({ buffer: 1, byteOffset: full, byteLength: count * stride, ...(mode === "ATTRIBUTES" ? { byteStride: stride, target: 34962 } : { target: 34963 }),
    extensions: { EXT_meshopt_compression: { buffer: 0, byteOffset: size, byteLength: packed.length, byteStride: stride, count, mode, ...(filter && { filter }) } } })
  chunks.push(pad); size += pad.length; full += Math.ceil(count * stride / 4) * 4
  return accessors.push({ bufferView: views.length - 1, count, ...accessor }) - 1
}
const bytesOf = a => new Uint8Array(a.buffer, a.byteOffset, a.byteLength)
const materialIndex = {}
function useMaterial(name) {
  if (materialIndex[name] === undefined) {
    const [hex, roughnessFactor] = paint[name], c = new THREE.Color(hex)
    materialIndex[name] = materials.push({ name, pbrMetallicRoughness: { baseColorFactor: [c.r, c.g, c.b, 1], metallicFactor: 0, roughnessFactor } }) - 1
  }
  return materialIndex[name]
}
let triangles = 0
function primitive(mesh, material, colour, joints, weights) {
  const order = new Uint32Array(mesh.index)
  const [remap, unique] = MeshoptEncoder.reorderMesh(order, true, true)
  const gather = (from, width, Type) => { const to = new Type(unique * width); for (let i = 0; i < remap.length; i++) if (remap[i] !== 0xffffffff) for (let a = 0; a < width; a++) to[remap[i] * width + a] = from[i * width + a]; return to }
  const position = gather(mesh.position, 3, Float32Array), flat = gather(mesh.normal, 3, Float32Array)
  const normal = new Float32Array(unique * 4)
  const min = [9, 9, 9], max = [-9, -9, -9]
  for (let i = 0; i < unique; i++) for (let a = 0; a < 3; a++) {
    normal[i * 4 + a] = flat[i * 3 + a]
    min[a] = Math.min(min[a], position[i * 3 + a]); max[a] = Math.max(max[a], position[i * 3 + a])
  }
  const attributes = {
    POSITION: store(MeshoptEncoder.encodeFilterExp(position, unique, 12, 14), unique, 12, "ATTRIBUTES", { componentType: 5126, type: "VEC3", min: min.map(v => v - .001), max: max.map(v => v + .001) }, "EXPONENTIAL"),
    NORMAL: store(MeshoptEncoder.encodeFilterOct(normal, unique, 4, 8), unique, 4, "ATTRIBUTES", { componentType: 5120, normalized: true, type: "VEC3" }, "OCTAHEDRAL"),
  }
  if (colour) attributes.COLOR_0 = store(gather(colour, 4, Uint8Array), unique, 4, "ATTRIBUTES", { componentType: 5121, normalized: true, type: "VEC4" })
  if (joints) {
    attributes.JOINTS_0 = store(gather(joints, 4, Uint8Array), unique, 4, "ATTRIBUTES", { componentType: 5121, type: "VEC4" })
    attributes.WEIGHTS_0 = store(gather(weights, 4, Uint8Array), unique, 4, "ATTRIBUTES", { componentType: 5121, normalized: true, type: "VEC4" })
  }
  triangles += order.length / 3
  return { attributes, indices: store(bytesOf(order), order.length, 4, "TRIANGLES", { componentType: 5125, type: "SCALAR" }), material: useMaterial(material) }
}

for (const name of bones) {
  const from = parent[name] ? J[parent[name]] : [0, 0, 0]
  tree.push({ name, translation: J[name].map((v, i) => +(v - from[i]).toFixed(5)), children: [] })
}
for (const name of bones) if (parent[name]) tree[bones.indexOf(parent[name])].children.push(bones.indexOf(name))

const body = { name: "designer", primitives: [] }
for (const [material, pieces] of Object.entries(skinned)) {
  const mesh = join(pieces), count = mesh.position.length / 3
  const colour = new Uint8Array(count * 4), joints = new Uint8Array(count * 4), weights = new Uint8Array(count * 4)
  let at = 0
  for (const piece of pieces) {
    colour.set(colours(piece, material), at * 4)
    for (let v = 0; v < piece.position.length / 3; v++) {
      const w = typeof piece.bind === "string" ? { [piece.bind]: 1 } : piece.bind(...piece.position.subarray(v * 3, v * 3 + 3))
      const top = Object.entries(w).filter(e => e[1] > .004).sort((a, b) => b[1] - a[1]).slice(0, 4)
      const sum = top.reduce((n, e) => n + e[1], 0)
      let left = 255
      top.forEach(([bone, value], i) => { const q = i ? Math.round(value / sum * 255) : 0; left -= q; joints[(at + v) * 4 + i] = bones.indexOf(bone); weights[(at + v) * 4 + i] = q })
      weights[(at + v) * 4] = left
    }
    at += piece.position.length / 3
  }
  body.primitives.push(primitive(mesh, material, colour, joints, weights))
}
meshes.push(body)
const bindings = new Float32Array(bones.flatMap(name => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ...J[name].map(v => -v), 1]))
const binding = store(bytesOf(bindings), bones.length, 64, "ATTRIBUTES", { componentType: 5126, type: "MAT4" })
delete views.at(-1).target; delete views.at(-1).byteStride
tree.push({ name: "designer", mesh: 0, skin: 0 })

for (const [name, { bone, pivot, pieces }] of Object.entries(nodes)) {
  const groups = {}, from = nodes[name].centred ? [0, 0, 0] : pivot
  for (const p of pieces) (groups[p.material] ??= []).push(p)
  const primitives = Object.entries(groups).map(([material, list]) => {
    const mesh = join(list)
    for (let i = 0; i < mesh.position.length; i++) mesh.position[i] -= from[i % 3]
    return primitive(mesh, material)
  })
  meshes.push({ name, primitives })
  tree[bones.indexOf(bone)].children.push(tree.push({ name, mesh: meshes.length - 1, translation: pivot.map((v, i) => +(v - J[bone][i]).toFixed(5)) }) - 1)
}
for (const node of tree) if (node.children && !node.children.length) delete node.children

const json = {
  asset: { version: "2.0", generator: "scripts/build-designer.mjs", extras: { hands: hung } },
  extensionsUsed: ["EXT_meshopt_compression", "KHR_mesh_quantization"], extensionsRequired: ["EXT_meshopt_compression", "KHR_mesh_quantization"],
  scene: 0, scenes: [{ nodes: [0, bones.length] }], nodes: tree, meshes, materials, accessors, bufferViews: views,
  skins: [{ joints: bones.map((_, i) => i), skeleton: 0, inverseBindMatrices: binding }],
  buffers: [{ byteLength: size }, { byteLength: full, extensions: { EXT_meshopt_compression: { fallback: true } } }],
}
const text = Buffer.from(JSON.stringify(json)), textPad = Buffer.concat([text, Buffer.alloc((4 - text.length % 4) % 4, 32)])
const bin = Buffer.concat(chunks)
const head = Buffer.alloc(20), mid = Buffer.alloc(8)
head.write("glTF", 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(28 + textPad.length + bin.length, 8); head.writeUInt32LE(textPad.length, 12); head.write("JSON", 16)
mid.writeUInt32LE(bin.length, 0); mid.write("BIN\0", 4, "latin1")
fs.mkdirSync("public/models", { recursive: true })
fs.writeFileSync("public/models/designer.glb", Buffer.concat([head, textPad, mid, bin]))
console.log(`designer.glb: ${Math.round((28 + textPad.length + bin.length) / 1024)} KB, ${triangles} triangles, ${((Date.now() - started) / 1000).toFixed(1)}s`)
console.log("hands", JSON.stringify(hung))
