// Một đơn vị trong cảnh là một mét chơi. Đây là địa hình hư cấu, không phải bản đồ đo đạc.
export const bounds = { west: -128, east: 128, north: -152, south: 104 }
export const start = { x: 0, z: 38 }
export const tower = { x: -14, z: -65, y: 25 }
export const post = { x: 4.3, z: 33 }
export const goal = { x: 10, z: -30 }
export const lake = { x: -31, z: 3, rx: 23, rz: 29 }

export function randomSequence(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

export function smooth(a: number, b: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

type Knot = [number, number]
function spline(points: Knot[], z: number) {
  let i = 0
  while (i < points.length - 2 && points[i + 1][0] < z) ++i
  const [za, a] = points[i], [zb, b] = points[i + 1]
  const prev = points[Math.max(0, i - 1)], next = points[Math.min(i + 2, points.length - 1)]
  const t = Math.max(0, Math.min(1, (z - za) / (zb - za)))
  const ma = (b - prev[1]) / (zb - prev[0]) * (zb - za)
  const mb = (next[1] - a) / (next[0] - za) * (zb - za)
  return a + t * (ma + t * (3 * (b - a) - 2 * ma - mb + t * (ma + mb + 2 * (a - b))))
}

const bends: Knot[] = [
  [-68, -13], [-57, -10], [-48, 1], [-39, 5], [-30, 10], [-22, 11.8],
  [-11, 6], [0, 4], [11, -2], [19, 0], [27, 2.7], [33, 1], [38, 0],
  [45, -0.5], [62, 8], [78, 5], [104, -13],
]
const elevations: Knot[] = [
  [-66, 25], [-57, 24.6], [-46, 20], [-30, 15.4], [-20, 12], [-5, 8],
  [8, 6.6], [20, 6.3], [31, 7.1], [38, 7.6], [49, 7.1], [68, 4], [102, 2],
]
export const pathX = (z: number) => spline(bends, z)
export const pathWidth = (z: number) => 2.15 + 0.2 * Math.cos(z * 0.17) + 0.11 * Math.sin(z * 0.43)
export function waterDistance(x: number, z: number) {
  const u = (x - lake.x + 2.3 * Math.sin(z * 0.2)) / lake.rx
  const v = (z - lake.z + 1.8 * Math.sin(x * 0.21)) / lake.rz
  return Math.sqrt(u * u + v * v)
}

function mound(x: number, z: number, cx: number, cz: number, rx: number, rz: number) {
  return Math.exp(-(((x - cx) / rx) ** 2 + ((z - cz) / rz) ** 2))
}

export function heightAt(x: number, z: number) {
  const ridge = Math.sin(x * 0.22 + z * 0.08) + 0.7 * Math.sin(z * 0.32 - x * 0.11)
    + 0.36 * Math.cos(0.45 * x - z * 0.37) + 0.18 * Math.sin(1.1 * x + z * 0.83)
  let y = 2.8 + 1.4 * Math.sin(x * 0.083) * Math.cos(z * 0.12)
    + 22 * mound(x, z, -14, -65, 36, 33)
    + 11 * mound(x, z, -43, -49, 16, 18)
    + 21 * mound(x, z, 38, -46, 25, 24)
    + 15 * mound(x, z, 58, 26, 16, 25)
    + 18 * mound(x, z, 100, -90, 32, 34)
    + 13 * mound(x, z, -100, -80, 32, 40)
    + 7 * mound(x, z, 14, 26, 12, 36)
    + 5 * mound(x, z, -4, 49, 19, 20)
    + 13 * mound(x, z, -49, 74, 29, 22)
  y += ridge * (0.55 + y * 0.044)
  const water = waterDistance(x, z)
  y = -1.6 + smooth(0.82, 1.46, water) * (y + 1.6)
  const d = Math.abs(x - pathX(z))
  const shoulder = mound(x, z, 6, -22, 11, 10)
  const blend = smooth(11 + 4 * shoulder, pathWidth(z) - 0.3 + 2.3 * shoulder, d) * smooth(-74, -60, z)
  const trail = spline(elevations, z) + 0.022 * Math.sin(x + z * 0.8) + 0.055 * Math.cos(z * 0.43)
    + smooth(1.85, 6, d) * (ridge * 0.48 + 0.37) * (1 - shoulder)
  y += (trail - y) * blend
  const platform = Math.max(Math.abs(x - tower.x - 3.2) / 7.3, Math.abs(z - tower.z) / 5.1)
  y += (tower.y - y) * smooth(2.7, 1, platform)
  return y + smooth(105, 128, Math.max(Math.abs(x), Math.abs(z + 24))) * (11 + ridge)
}

export const spawnY = heightAt(start.x, start.z)
