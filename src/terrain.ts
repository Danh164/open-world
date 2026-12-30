import { villageY } from './village.ts'

// Một đơn vị trong cảnh là một mét chơi. Đây là địa hình hư cấu, không phải bản đồ đo đạc.
export const bounds = { west: -320, east: 320, north: -344, south: 296 }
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

function camHeight(x: number, z: number) {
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
  const platform = Math.max(Math.abs(x - tower.x - 3.2) / 11.3, Math.abs(z - tower.z) / 6.4)
  y += (tower.y - y) * smooth(2.7, 1, platform)
  y += (statue.y - y) * smooth(18, 7, Math.hypot(x - statue.x, z - statue.z))
  const plaza = Math.max(Math.abs(x + 23) / 11, Math.abs(z + 54) / 5)
  y += (24.25 + 0.055 * (x+23) - y) * smooth(2,0.85,plaza) * smooth(-59,-53,z)
  const pass = Math.abs(z + 39 + (x-5)*0.75)
  const slope = 18.15 - 0.29 * (x-5)
  y += (slope-y)*smooth(2,12,x)*smooth(35,20,x)*smooth(15,2,pass)
  return y
}

export const statue = { x: -32, y: 23, z: -58 }
export const khmer = { x: -39, y: 4.5, z: 136 }
export const taPa = { x: -102, z: 138, rx: 34, rz: 23 }
export const tram = { x: 203, z: -4, rx: 62, rz: 61 }
export const channelX = (z: number) => tram.x + 5.5 * Math.sin((z + 4) * 0.059) - 2 * Math.sin((z + 4) * 0.096)
export const bridgeX = (z: number) => channelX(z) + 5
export const onDeck = (x: number, z: number) => z >= -76 && z <= 68 && Math.abs(x - bridgeX(z)) <= 1.52
export function tramDistance(x: number, z: number) {
  return Math.hypot((x - tram.x + 2.5 * Math.sin(z * 0.17)) / tram.rx, (z - tram.z) / tram.rz)
}
export function quarryDistance(x: number, z: number) {
  const dx = (x - taPa.x + 2.5 * Math.sin(z * 0.25)) / taPa.rx
  const dz = (z - taPa.z + 2.4 * Math.cos(x * 0.12)) / taPa.rz
  return Math.hypot(dx, dz)
}
export const inField = (x: number, z: number) => x >= 20 && x <= 152 && z >= 116 && z <= 178

export const peaks = [
  { id:'cam', name:'Thiên Cấm Sơn', alias:'Núi Cấm', x:-9, z:-55, y:25, rx:36, rz:33 },
  { id:'dai', name:'Ngọa Long Sơn', alias:'Núi Dài', x:-209, z:-60, y:24, rx:37, rz:93 },
  { id:'coto', name:'Phụng Hoàng Sơn', alias:'Núi Cô Tô', x:-151, z:201, y:23, rx:57, rz:48 },
  { id:'tuong', name:'Liên Hoa Sơn', alias:'Núi Tượng', x:-238, z:76, y:17, rx:42, rz:42 },
  { id:'nuoc', name:'Thủy Đài Sơn', alias:'Núi Nước', x:20, z:226, y:11, rx:31, rz:29 },
  { id:'nguho', name:'Ngũ Hồ Sơn', alias:'Núi Dài Năm Giếng', x:218, z:146, y:21, rx:51, rz:58 },
  { id:'ket', name:'Anh Vũ Sơn', alias:'Núi Két', x:193, z:-155, y:22, rx:45, rz:50 },
] as const

function lowlands(x: number, z: number) {
  const rough = Math.sin(0.077*x + 0.101*z) + 0.54 * Math.cos(0.19*x - 0.16*z) + 0.2 * Math.sin(0.48*x + 0.2*z)
  let y = 2.5 + 0.54 * rough + 0.64 * Math.sin(0.037*x) * Math.sin(0.055*z)
  for (let i = 1; i < peaks.length; i++) {
    const p = peaks[i]
    const dx = x - p.x, dz = z - p.z
    if (Math.abs(dx) > p.rx * 2.5 || Math.abs(dz) > p.rz * 2.5) continue
    const u = dx + (i === 1 ? 0.19 * dz : 0) + rough * 1.3
    const t = (u / p.rx) ** 2 + (dz / p.rz) ** 2
    y += (p.y - 2.5 + rough * 0.7) * Math.exp(-t)
    if (dx*dx + dz*dz < 324) y += (p.y - y) * smooth(18, 7, Math.hypot(dx, dz))
  }
  return y + 10 * mound(x,z,-171,-130,31,48) + 9 * mound(x,z,252,194,30,42)
    + 13 * mound(x,z,105,-209,48,37) + 13 * mound(x,z,-74,-213,58,50)
}

export function heightAt(x: number, z: number) {
  const dist = Math.max(Math.abs(x), Math.abs(z + 12))
  const w = smooth(74, 122, dist)
  let y = (w < 1 ? camHeight(x,z) * (1-w) : 0) + (w > 0 ? lowlands(x,z) * w : 0)
  if (z > 75 && x < -8) {
    const q = quarryDistance(x,z)
    const rim = smooth(0.96,1.24,q) * smooth(2.1,1.36,q) * smooth(-62,-100,x)
    const walls = 4 + 4 * smooth(155,120,z) + Math.sin(x * 0.28 + z * 0.17)
    y = -2 + smooth(0.86,1.18,q) * (y + 2) + rim * walls
    const terrace = Math.max(Math.abs(x - khmer.x)/11, Math.abs(z - khmer.z)/8)
    y += (khmer.y - y) * smooth(2.2, 1, terrace)
  }
  if (x > 112 && Math.abs(z + 4) < 100) {
    const t = tramDistance(x,z)
    y = -1.1 + (y + 1.1) * smooth(0.88,1.17,t)
    const landing = Math.min(Math.abs(z + 76), Math.abs(z - 68))
    const edge = Math.abs(x-bridgeX(z))
    y += (1.4 - y) * smooth(15, 6, landing) * smooth(12, 4, edge)
    if (z >= -76 && z <= 68 && y > 1.38) y += (1.38-y)*smooth(8,4,edge)
  }
  if (z > 92 && x > 0) {
    const d = Math.max(20-x, x-152, 116-z, z-178)
    y += (2.2-y) * smooth(16, 2.3, d)
  }
  // Nền xóm nối êm với sườn đồi. Nhà, đường làng và sân chợ chung một cao độ.
  if (x>27 && x<146 && z>8 && z<96) {
    const edge=Math.max(46-x,x-130,26-z,z-80)
    y+=(villageY-y)*smooth(16,0,edge)
  }
  // Sân nhà nối đường làng phía nam, chừa một khoảng dốc êm trước đồng lúa.
  if (x>60 && x<118 && z>66 && z<114) {
    const edge=Math.max(71-x,x-107,77-z,z-103)
    y+=(villageY-y)*smooth(11,0,edge)
  }
  // Dãy đồi thấp bao quanh rìa ngoài của vùng chơi.
  return y + smooth(286, 319, Math.max(Math.abs(x), Math.abs(z+24))) * (12 + 2.6 * Math.cos(x*0.07 + z*0.06))
}

export const floorAt = (x: number,z: number) => onDeck(x,z) ? 1.4 : heightAt(x,z)
export const spawnY = heightAt(start.x, start.z)
