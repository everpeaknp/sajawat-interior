// A single wave along a sheet's leading edge: flat at rest, deepest halfway through the change.
export function wave(progress: number) {
  const height = Math.sin(progress * Math.PI) * 7
  const edge = Array.from({ length: 41 }, (_, i) => `${i * 2.5}% ${(height * (1 - Math.sin(i / 40 * Math.PI * 2))).toFixed(2)}%`)
  return `polygon(${edge.join(",")},100% 100%,0% 100%)`
}
