# Thất Sơn Huyền Bí

## Thiết kế ngắn

Một người trẻ trở về An Giang với cuốn nhật ký thiếu trang của ông nội. Trong bản đầu, người chơi theo đường mòn hoặc tự tìm lối tới điểm ngắm cảnh trên Thiên Cấm Sơn. Từ đó có thể tiếp tục lên tháp chùa, đi vòng qua rừng hay quay về bờ hồ.

- Thế giới 3D liền mạch dùng góc nhìn thứ ba. Hình khối, màu, chữ trên biển gỗ, nhân vật và chuyển động được tạo bằng mã. Phông Lora và Be Vietnam Pro được đóng gói cùng game.
- Vite biên dịch React và TypeScript. React Three Fiber và drei dựng cảnh, Rapier xử lý va chạm, Zustand quản lý menu, đích đến và cài đặt.
- Bản đồ địa phương rộng 256 × 256 đơn vị. Một đơn vị tương ứng một mét trong trò chơi. Hướng Bắc là trục Z âm. Lưới địa hình hiển thị cũng là lưới va chạm.
- Nhân vật và lời kể là hư cấu. Đường đi, địa hình, hồ và tháp chùa đều được cách điệu. Bản đồ chỉ để chơi. Trò chơi không khẳng định tháp chùa mô phỏng một công trình có thật. Các nội dung văn hóa về sau sẽ ghi rõ đâu là lời kể dân gian, đâu là thông tin lịch sử có nguồn kiểm chứng.

## Các giai đoạn

| Giai đoạn | Phạm vi | Trạng thái |
| --- | --- | --- |
| 1 | Khung dự án, nhân vật, camera, leo dốc trên núi Cấm | Chạy được |
| 2 | Mở rộng bản đồ ra bảy núi, cảnh quan và bản đồ thu nhỏ toàn vùng | Chưa thực hiện |
| 3 | Nhiệm vụ, câu đố, vật phẩm, nhân vật phụ, sổ tay và lưu tiến trình | Chưa thực hiện |
| 4 | Xe máy, xuồng, đua bò, chu kỳ ngày đêm và hai mùa | Chưa thực hiện |
| 5 | Đo và tối ưu trên điện thoại, hướng dẫn triển khai Vercel | Chưa thực hiện |

Ở giai đoạn 1, bản đồ thu nhỏ, la bàn, dấu đích và ghế gỗ giúp thử đường đi. Chỉ mức đồ họa được lưu vào `localStorage` với khóa `that-son:settings:1`. Tải lại trang sẽ bắt đầu chuyến đi mới.

## Cây thư mục giai đoạn 1

```text
open-world/
├── .gitignore
├── README.md
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── public/
│   └── dinh-nui.svg
├── src/
│   ├── main.tsx
│   ├── game.ts
│   ├── terrain.ts
│   ├── World.tsx
│   ├── Ground.tsx
│   ├── Flora.tsx
│   ├── Sky.tsx
│   ├── Scenery.tsx
│   ├── Structures.tsx
│   ├── Player.tsx
│   ├── Traveler.tsx
│   ├── Hud.tsx
│   ├── Map.tsx
│   └── style.css
└── tests/
    ├── terrain.test.mjs
    └── browser.mjs
```

Cây trên liệt kê tệp đầu vào của dự án. npm tạo `node_modules/`, Vite tạo `dist/`. Thư mục `ban-giao/` ở bản làm việc chứa các bản sao phục vụ bàn giao và không tham gia quá trình chạy hoặc build.

## Chạy trên máy

Dùng Node.js 22.13 trở lên trong nhánh 22 hoặc Node.js 24 trở lên, npm và trình duyệt có WebGL 2. Chạy trong thư mục có `package.json`.

```sh
npm ci
npm run dev
```

Mở địa chỉ Vite in ra trong terminal. Chỉ cần kết nối kho npm khi cài các gói. Sau khi tải trang, game dùng phím và cảm ứng trực tiếp, không cần tài khoản hay máy chủ xử lý trò chơi.

## Điều khiển

| Thao tác | Máy tính | Cảm ứng |
| --- | --- | --- |
| Đi bộ, leo dốc | W A S D hoặc phím mũi tên | Kéo cần bên trái |
| Chạy | Giữ Shift khi di chuyển | Giữ Chạy khi kéo cần |
| Nhảy | Space | Chạm Nhảy |
| Nhìn xung quanh | Kéo chuột, hoặc dùng Q và E để xoay ngang | Vuốt vùng trống |
| Thu phóng | Lăn chuột | Góc rộng mặc định |
| Bản đồ | M hoặc nhấn bản đồ tròn | Chạm bản đồ tròn |
| Hướng dẫn | H hoặc biểu tượng sách | Chạm biểu tượng sách |
| Tạm dừng, tiếp tục | Esc hoặc nút tạm dừng | Chạm nút tạm dừng rồi chọn Tiếp tục |
| Đồ họa | Nút chỉnh hoặc menu tạm dừng | Menu tạm dừng → Cài đặt |
| Ẩn hoặc hiện gợi ý phím | K | Tự ẩn |
| Về điểm xuất phát | R | Menu tạm dừng → Về đầu đường mòn |

## Kiểm tra

```sh
npm test
npm run test:browser
npm run build
npm run preview
```

- `npm test` kiểm tra địa hình, mực hồ, vị trí các mốc, độ dốc của đường mòn và tính lặp lại của bộ tạo số giả ngẫu nhiên.
- `npm run test:browser` cần Google Chrome đã cài trên máy. Playwright Core mở Vite cục bộ, thử đi bộ, nhảy, tiếp đất, tạm dừng, trở về đầu đường và chạy đến điểm ngắm cảnh. Bài kiểm tra tự đóng trình duyệt và máy chủ thử.
- `npm run build` kiểm tra TypeScript trước khi đóng gói. `npm run preview` phục vụ thư mục tĩnh `dist/`. Mở đường dẫn do Vite cung cấp để xem bản build.
- Để thử trên điện thoại cùng mạng Wi-Fi tin cậy, dùng `npm run dev -- --host 0.0.0.0`, mở địa chỉ mạng mà Vite hiển thị rồi nhấn Ctrl+C khi thử xong.

### Kiểm tra bằng tay

1. Tại đầu đường, tìm biển gỗ “Núi Cấm” phía phải. Dấu hình thoi vàng cách khoảng 69 m theo đường thẳng trên mặt phẳng.
2. Xoay camera, đi tới và lùi lại. Mũi tên trắng trên bản đồ phải quay theo góc nhìn. Đi thử vào thân cây hoặc hàng rào, sau đó nhảy qua hàng rào.
3. Theo đường đất lên dốc. Dừng giữa dốc để kiểm tra nhân vật đứng vững. Trong bán kính 3 m quanh đích, trò chơi mở lời kể “Điểm ngắm cảnh”.
4. Tiếp tục khám phá, mở bản đồ và kiểm tra vị trí tháp. Tạm dừng, đổi mức đồ họa, tải lại trang rồi kiểm tra lựa chọn đã được lưu.
5. Trên màn hình cảm ứng, thử giữ cần và nút Chạy cùng lúc, chạm Nhảy, thả các ngón rồi vuốt để xoay. Khi rời tab, game phải tạm dừng.

## Bản tĩnh và hiệu năng

Thư mục gốc là dự án Vite. Khi đưa lên Vercel, dùng lệnh build `npm run build` và thư mục đầu ra `dist`. Không cần biến môi trường hay API. Bản làm việc này chưa được đăng lên Vercel.

Cây, cỏ, hoa và sỏi được gom lưới hoặc vẽ bằng instancing. Tháp dùng hai mức chi tiết theo khoảng cách. Cảnh có sương mù, giới hạn tầm vẽ và ba cấu hình đồ họa. Mức Thấp tắt bóng động và giảm số bụi cỏ được vẽ. Vite vẫn cảnh báo hai gói Three.js và vật lý vượt 500 kB trước khi nén. Cần đo trên điện thoại tầm trung để xác nhận mục tiêu 30 FPS.

---

## Toàn văn các tệp

Phần đầu là nội dung đầy đủ của tệp README.md. Dưới đây là từng tệp còn lại của dự án, bao gồm tệp khóa phiên bản npm ở cuối.

### .gitignore

````text
node_modules/
dist/
.vercel/
.DS_Store
*.local
*.tsbuildinfo
````

### index.html

````html
<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover" />
    <meta name="theme-color" content="#203d33" />
    <meta name="description" content="Khám phá Thiên Cấm Sơn trong chuyến về quê tìm lại những trang nhật ký của ông nội." />
    <title>Thất Sơn Huyền Bí · Thiên Cấm Sơn</title>
    <link rel="icon" href="/dinh-nui.svg" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
````

### package.json

````json
{
  "name": "that-son-huyen-bi",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview",
    "test": "node --experimental-strip-types --test tests/*.test.mjs",
    "test:browser": "node tests/browser.mjs"
  },
  "dependencies": {
    "@fontsource-variable/lora": "^5.2.5",
    "@fontsource/be-vietnam-pro": "^5.2.5",
    "@react-three/drei": "^10.7.5",
    "@react-three/fiber": "^9.4.0",
    "@react-three/rapier": "^2.2.0",
    "lucide-react": "^0.552.0",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "three": "~0.180.0",
    "zustand": "^5.0.8"
  },
  "devDependencies": {
    "@types/react": "^19.2.2",
    "@types/react-dom": "^19.2.2",
    "@types/three": "~0.180.0",
    "@vitejs/plugin-react": "^5.1.0",
    "playwright-core": "^1.66.1",
    "typescript": "~5.9.3",
    "vite": "^7.2.2"
  }
}
````

### tsconfig.json

````json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "types": ["vite/client"]
  },
  "include": ["src", "vite.config.ts"]
}
````

### vite.config.ts

````ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          physics: ['@react-three/rapier'],
          react: ['react', 'react-dom'],
        },
      },
    },
  },
})
````

### public/dinh-nui.svg

````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#173f35"/><circle cx="32" cy="15" r="7" fill="#ffc765"/><path d="M5 36 20 12l8 14 5-6 10 16-12-10-4 5-7-10z" fill="#fff3cd"/></svg>
````

### src/Flora.tsx

````tsx
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BufferGeometry, Color, DoubleSide, Float32BufferAttribute, IcosahedronGeometry,
  InstancedMesh, Matrix4, Vector3 as V,
} from 'three'
import { goal, heightAt, pathX, pathWidth, post, randomSequence, tower } from './terrain'
import type { Quality } from './game'

const turn = Math.PI * 2
const radial = (a: number, d = 1, h = 0) => new V(d * Math.cos(a), h, d * Math.sin(a))
const base = (x: number, z: number) => new V(x, heightAt(x, z) - 0.055, z)
const pick = <T,>(list: T[], rnd: () => number) => list[Math.floor(rnd() * list.length)]
const rockColors = [0x917d68, 0x817465, 0xa89879, 0x857d6c, 0x71675e]
const crownColors = [0x518843, 0x467738, 0x80a63f, 0x69973a, 0x337449, 0x609340]
const stone = new IcosahedronGeometry(1, 0).getAttribute('position')
const rounded = new IcosahedronGeometry(1, 1).getAttribute('position')

// Cây và đá dùng chung tọa độ với khối va chạm Rapier.
type Plant = { x: number; z: number; size: number; kind: 'palm' | 'tree' | 'rock' }
const layout: Plant[] = []
function place(x: number, z: number, size: number, kind: Plant['kind']) {
  if (heightAt(x, z) > 0.6) layout.push({ x, z, size, kind })
}
function clearing(x: number, z: number) {
  return Math.hypot(x, z + 54) < 7 || Math.hypot(x - tower.x - 3, z - tower.z) < 10
    || Math.hypot(x - post.x, z - post.z) < 1.5 || Math.hypot(x - goal.x, z - goal.z) < 3
}

place(-5.8, 29, 6.65, 'palm')
place(-10.55, 29, 7.55, 'palm')
place(-6.2, 12, 6.15, 'palm')
place(8.3, 33.5, 6.6, 'tree')
place(10.5, 27, 7.2, 'tree')
place(12.6, 19, 5.8, 'tree')
place(-4, 36, 1, 'rock')
place(5.8, 35.8, 1.25, 'rock')
place(7, 30, 0.9, 'rock')
place(-4, 26, 1.08, 'rock')

function populate() {
  const rnd = randomSequence(683)
  for (let i = 0; i < 2000 && layout.length < 145; i++) {
    const z = -143 + rnd() * 237
    const x = i % 3 ? pathX(z) + (rnd() < 0.5 ? -1 : 1) * (4 + rnd() * 18) : rnd() * 226 - 113
    if (clearing(x, z) || Math.abs(x - pathX(z)) < pathWidth(z) + 1.6) continue
    if (x > -25 && x < 12 && z > 8 && z < 45) continue
    if (layout.some(p => Math.hypot(p.x - x, p.z - z) < 5.6)) continue
    const kind = rnd() < 0.3 ? 'rock' : rnd() < 0.28 ? 'palm' : 'tree'
    place(x, z, kind === 'rock' ? 0.7 + rnd() * 1.2 : 3.4 + rnd() * 3.4, kind)
  }
}
populate()
export const trunks = layout.map(({ x, z, size, kind }) => ({
  x, z, r: size * (kind === 'rock' ? 0.78 : kind === 'palm' ? 0.035 : 0.057),
}))

// Mỗi cụm cây dùng một lưới. Pháp tuyến riêng trên từng mặt giữ nét gấp khúc.
class Batch {
  positions: number[] = []
  colors: number[] = []

  face(a: V, b: V, c: V, color: Color, light = 1) {
    this.positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z)
    for (let i = 0; i < 3; i++) this.colors.push(color.r * light, color.g * light, color.b * light)
  }

  stem(a: V, b: V, r1: number, r2: number, color: Color, sides = 6) {
    const axis = b.clone().sub(a).normalize()
    const u = axis.clone().cross(Math.abs(axis.z) < 0.92 ? new V(0, 0, 1) : new V(1, 0, 0)).normalize()
    const v = axis.clone().cross(u)
    const rim = (i: number) => u.clone().multiplyScalar(Math.cos(turn * i / sides))
      .addScaledVector(v, Math.sin(turn * i / sides))
    let start = rim(0)
    for (let i = 1; i <= sides; i++) {
      const end = rim(i)
      const p = a.clone().addScaledVector(start, r1), q = a.clone().addScaledVector(end, r1)
      const r = b.clone().addScaledVector(end, r2), s = b.clone().addScaledVector(start, r2)
      this.face(p, q, r, color)
      this.face(p, r, s, color)
      start = end
    }
  }

  clump(p: V, scale: V, color: Color, rnd: () => number, smooth = false) {
    const shape = smooth ? rounded : stone
    const yaw = rnd() * turn, cos = Math.cos(yaw), sin = Math.sin(yaw)
    const point = (i: number) => {
      const x = shape.getX(i), y = shape.getY(i), z = shape.getZ(i)
      return new V((x * cos + z * sin) * scale.x, y * scale.y, (z * cos - x * sin) * scale.z).add(p)
    }
    for (let i = 0; i < shape.count; i += 3) {
      const a = point(i), b = point(i + 1), c = point(i + 2)
      const lift = ((a.y + b.y + c.y) / 3 - p.y) / scale.y
      this.face(a, b, c, color, 0.82 + lift * 0.35 + rnd() * 0.22)
    }
  }

  geometry() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.positions, 3))
    g.setAttribute('color', new Float32BufferAttribute(this.colors, 3))
    g.computeVertexNormals()
    return g
  }
}

function palm(g: Batch, origin: V, h: number, rnd: () => number, detailed: boolean) {
  const lean = radial(rnd() * turn, h * 0.075)
  let tip = origin.clone().add(new V(0, -0.38, 0))
  const n = detailed ? 22 : 8
  for (let i = 1; i <= n; i++) {
    const t = i / n
    const next = origin.clone().addScaledVector(lean, t * (2 - t))
    next.y += t * h
    const width = h * (0.026 + 0.022 * (1 - t) ** 6 + 0.014 * t ** 8)
    g.stem(tip, next, width * 1.08, width, new Color(i > n * 0.8 ? 0x4e3928 : i % 3 ? 0x604534 : 0x725239))
    tip = next
  }
  // Lá thốt nốt dạng quạt, từng lá chét tỏa ra từ đầu cuống.
  const count = detailed ? 29 : 19
  const size = h / 6.6
  for (let i = 0; i < count; i++) {
    const yaw = i * 2.39996
    const angle = -1.13 + i * 2.6 / count + rnd() * 0.15
    const dir = radial(yaw, Math.cos(angle), Math.sin(angle))
    const side = radial(yaw + Math.PI / 2)
    const length = (1.1 + rnd() * 0.47) * size
    const hub = tip.clone().addScaledVector(dir, (0.52 + rnd() * 0.26) * size)
    g.stem(tip, hub, 0.055 * size, 0.029 * size, new Color(0x828437), 3)
    const color = new Color(pick([0x2b6b42, 0x467734, 0x548635, 0x688c2c], rnd))
      .multiplyScalar(0.72 + i / count * 0.67)
    const blades = detailed ? 11 : 7
    const edge = (k: number, ratio: number) => {
      const theta = (k / blades - 0.5) * 2.05
      const point = hub.clone().addScaledVector(side, Math.sin(theta) * ratio * length)
        .addScaledVector(dir, Math.cos(theta) * ratio * length)
      point.y -= (0.27 + Math.abs(theta) * 0.27) * size * ratio ** 2
      return point
    }
    for (let j = 0; j < blades; j++) {
      const a = edge(j, 0.66), b = edge(j + 1, 0.66)
      const end = edge(j + 0.5, 0.88 + rnd() * 0.22)
      g.face(hub, a, b, color, j % 2 ? 1.08 : 0.89)
      g.face(a, end, b, color, j % 2 ? 1 : 0.84)
    }
  }
}

function broadleaf(g: Batch, origin: V, h: number, rnd: () => number, detailed: boolean) {
  const bark = new Color(0x60402a)
  const trunk = origin.clone().add(radial(rnd() * turn, h * 0.07, h * 0.37))
  g.stem(origin.clone().add(new V(0, -0.6, 0)), trunk, h * 0.087, h * 0.05, bark, 8)
  const leaves = new Color(pick(crownColors, rnd))
  const count = detailed ? 8 : 5
  for (let i = 0; i < count; i++) {
    const angle = i * 2.39996
    const f = i / count
    const elbow = trunk.clone().add(radial(angle, h * (0.19 - f * 0.1), h * (0.12 + f * 0.22)))
    const end = trunk.clone().add(radial(angle + 0.24, h * (0.4 - f * f * 0.36), h * (0.26 + f * 0.37)))
    g.stem(trunk, elbow, h * 0.036, h * 0.022, bark, 5)
    g.stem(elbow, end, h * 0.022, h * 0.01, bark, 5)
    const color = leaves.clone().multiplyScalar(0.6 + f * 0.7 + rnd() * 0.22)
    const radius = h * (0.215 + rnd() * 0.09)
    g.clump(end, new V(1.18, 0.81, 1).multiplyScalar(radius), color, rnd, detailed)
    for (let j = 0; j < (detailed ? 6 : 2); j++) {
      const off = radial(j * 2.4, radius * 0.8, (rnd() - 0.48) * radius)
      g.clump(end.clone().add(off), new V(1, 0.77, 1).multiplyScalar(radius * (0.28 + 0.4 * rnd())),
        color.clone().multiplyScalar(0.76 + 0.54 * rnd()), rnd)
    }
  }
}

function groves() {
  const patches = new Map<string, Batch>()
  const rnd = randomSequence(441)
  for (const { x, z, size, kind } of layout) {
    const key = Math.floor(x / 48) + ',' + Math.floor(z / 48)
    const g = patches.get(key) ?? new Batch()
    patches.set(key, g)
    const p = base(x, z)
    const near = Math.abs(x) < 17 && z > 8 && z < 44
    if (kind === 'palm') palm(g, p, size, rnd, near)
    if (kind === 'tree') broadleaf(g, p, size, rnd, near)
    if (kind === 'rock') {
      g.clump(p, new V(1.07, 0.87, 0.9).multiplyScalar(size), new Color(pick(rockColors, rnd)), rnd)
    }
    for (let i = 0; i < 7; i++) {
      const a = rnd() * turn, d = 0.8 + rnd() * 1.45
      const q = base(x + Math.sin(a) * d, z + Math.cos(a) * d)
      if (clearing(q.x, q.z) || Math.abs(q.x - pathX(q.z)) < pathWidth(q.z) + 0.26 || q.y < 0.3) continue
      const rock = kind === 'rock' || rnd() < 0.28
      const scale = rock ? 0.2 + rnd() * 0.54 : 0.5 + rnd() * 0.88
      g.clump(q, new V(1.14, 0.84, 1).multiplyScalar(scale), new Color(pick(rock ? rockColors : crownColors, rnd)), rnd)
    }
  }
  return [...patches.values()].map(g => g.geometry())
}

type Cover = 'grass' | 'rosette' | 'flowers' | 'gravel'
type Instance = { matrix: Matrix4; color: Color }

function coverShape(type: Cover) {
  const g = new Batch()
  const rnd = randomSequence(876)
  const white = new Color(0xffffff)
  if (type === 'grass') {
    for (let i = 0; i < 13; i++) {
      const a = i * 2.4, offset = radial(a, rnd() * 0.46)
      const start = radial(a + 1.57, 0.05, -0.03).add(offset)
      const end = radial(a - 1.57, 0.05, -0.03).add(offset)
      const tip = radial(a, 0.08 + rnd() * 0.19, 0.1 + rnd() * 0.32).add(offset)
      g.face(start, end, tip, white, 0.67 + rnd() * 0.65)
    }
  } else if (type === 'rosette') {
    for (let i = 0; i < 11; i++) {
      const a = i * 2.39996, f = i / 11
      const edge = radial(a + 1.57, 0.15)
      const mid = radial(a, 0.39 - f * 0.27, 0.29 + f * 0.42)
      const end = radial(a, 0.98 - f * 0.67, 0.16 + f * 1.06)
      const ridge = mid.clone().add(new V(0, 0.09, 0))
      const l = mid.clone().add(edge), r = mid.clone().sub(edge)
      g.face(new V(), l, ridge, white, 0.52 + f * 0.51)
      g.face(new V(), ridge, r, white, 0.64 + f * 0.54)
      g.face(l, end, ridge, white, 0.84 + f * 0.4)
      g.face(ridge, end, r, white, 1.01 + f * 0.48)
    }
  } else if (type === 'flowers') {
    for (let i = 0; i < 5; i++) {
      const tip = radial(i * 2.4, rnd() * 0.35, 0.25 + rnd() * 0.36)
      const stalk = new V(tip.x * 0.64, -0.02, tip.z * 0.64)
      g.face(stalk, stalk.clone().add(new V(0.033, 0, 0.037)), tip, new Color(0x86a743))
      for (let j = 0; j < 5; j++) {
        const a = j * turn / 5
        const petal = (angle: number) => radial(angle, 0.067, 0.048).add(tip)
        g.face(tip, petal(a), petal(a + turn / 5), white, 1.32)
      }
      g.face(tip.clone().add(radial(0, 0.033, 0.037)), tip.clone().add(radial(2.1, 0.033, 0.037)),
        tip.clone().add(radial(4.2, 0.033, 0.037)), new Color(0xffbb26))
    }
  } else {
    g.clump(new V(0, 0.02, 0), new V(0.13, 0.08, 0.09), white, rnd)
  }
  return g.geometry()
}

function scatter() {
  const spots: Record<Cover, Instance[]> = { grass: [], rosette: [], flowers: [], gravel: [] }
  const rnd = randomSequence(2344)
  function add(type: Cover, x: number, z: number, size: number, colors: number[]) {
    const p = base(x, z)
    if (p.y < 0.48 || clearing(x, z)) return
    const matrix = new Matrix4().makeRotationY(rnd() * turn)
    matrix.scale(new V(size, size, size)).setPosition(p)
    spots[type].push({ matrix, color: new Color(pick(colors, rnd)) })
  }
  const grass = [0x9aae39, 0x70972d, 0xc2be4c, 0x80a538, 0x659640, 0xa4b947]
  const blooms = [0xfffaf0, 0xfffadd, 0xffc32e, 0xff8d1c, 0xff6324]
  function patch(x: number, z: number, s: number) {
    add('rosette', x, z, s, [0x538739, 0x80a429, 0x76a636, 0x308846])
    const color = pick(blooms, rnd)
    for (let k = 0; k < 4; k++) {
      add('flowers', x + rnd() - 0.5, z + rnd() - 0.5, 0.62 + rnd() * 0.66, [color])
    }
  }
  for (let i = 0; i < 13900; i++) {
    const z = i < 7200 ? -151 + rnd() * 254 : -63 + rnd() * 166
    const side = rnd() < 0.5 ? -1 : 1
    const x = i < 7200 ? rnd() * 254 - 127 : pathX(z) + side * (pathWidth(z) + rnd() ** 2 * 13)
    if (z > -65 && Math.abs(x - pathX(z)) < pathWidth(z) - 0.08) continue
    add('grass', x, z, 0.67 + rnd() * 0.96, grass)
    if (rnd() < 0.042) patch(x, z, 0.45 + rnd() * 0.62)
  }
  for (let i = 0; i < 1600; i++) {
    const z = -63 + rnd() * 166
    const x = pathX(z) + (rnd() < 0.5 ? -1 : 1) * pathWidth(z) * (0.18 + rnd() ** 0.46)
    add('gravel', x, z, 0.54 + rnd() * 0.84, [0xf0d496, 0xa48961, 0xd5b27c, 0xe6be85])
  }
  for (const [x, z] of [[-3.3, 37.1], [-3.6, 34.7], [-1.9, 33], [-1.7, 30], [3.8, 37.2], [5.2, 34.2], [6, 31.6]]) {
    patch(x, z, 1.2)
  }
  return spots
}

// Khi camera di chuyển, chỉ cập nhật bốn bộ đệm cho cây cỏ và sỏi ở gần.
function GroundCover({ type, spots, quality }: { type: Cover; spots: Instance[]; quality: Quality }) {
  const mesh = useRef<InstancedMesh>(null!)
  const last = useRef(new V(Infinity, 0, 0))
  const direction = useRef(new V())
  const previous = useRef(new V())
  const geometry = useMemo(() => coverShape(type), [type])
  useFrame(({ camera }) => {
    const p = camera.position
    const forward = camera.getWorldDirection(direction.current)
    if (last.current.distanceToSquared(p) < 4 && previous.current.dot(forward) > 0.995) return
    last.current.copy(p)
    previous.current.copy(forward)
    const m = mesh.current
    const distance = (type === 'rosette' ? 38 : 25) * (quality === 'low' ? 0.62 : quality === 'medium' ? 0.8 : 1)
    const step = quality === 'low' && type !== 'rosette' ? 2 : 1
    let count = 0
    for (let i = 0; i < spots.length; i += step) {
      const spot = spots[i]
      const pos = spot.matrix.elements
      const dx = pos[12] - p.x, dz = pos[14] - p.z
      if (dx * dx + dz * dz > distance ** 2) continue
      // Chừa khoảng đệm ở rìa màn hình cho lúc xoay camera giữa hai lần cập nhật.
      if (dx * forward.x + dz * forward.z + (pos[13] - p.y) * forward.y < -3 - distance * 0.1) continue
      m.setMatrixAt(count, spot.matrix)
      m.setColorAt(count++, spot.color)
    }
    m.count = count
    for (const attr of [m.instanceMatrix, m.instanceColor]) {
      if (!attr || !count) continue
      attr.clearUpdateRanges()
      attr.addUpdateRange(0, count * attr.itemSize)
      attr.needsUpdate = true
    }
  })
  return (
    <instancedMesh ref={mesh} args={[geometry, undefined, spots.length]} frustumCulled={false} receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </instancedMesh>
  )
}

export function Flora({ quality = 'high' }: { quality?: Quality } = {}) {
  const trees = useMemo(groves, [])
  const cover = useMemo(scatter, [])
  return (
    <group>
      {trees.map((geometry, i) => (
        <mesh key={i} geometry={geometry} castShadow receiveShadow>
          <meshLambertMaterial vertexColors side={DoubleSide} />
        </mesh>
      ))}
      {(Object.keys(cover) as Cover[]).map(type => (
        <GroundCover key={type + quality} type={type} spots={cover[type]} quality={quality} />
      ))}
    </group>
  )
}
````

### src/Ground.tsx

````tsx
import { useMemo } from 'react'
import { BufferAttribute, BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { RigidBody, TrimeshCollider } from '@react-three/rapier'
import { bounds, heightAt, pathWidth, pathX, randomSequence, smooth, waterDistance } from './terrain'

// Đường mòn và mặt đất dùng chung lưới hiển thị và va chạm.
function landscape() {
  const random = randomSequence(287)
  const positions: number[] = [], index: number[] = [], colors: number[] = []
  const grass = new Color('#9bb644'), moss = new Color('#567d3b')
  const light = new Color('#c6cb53'), stone = new Color('#888a70')
  const sand = new Color('#e3b074'), dust = new Color('#efc68e'), mud = new Color('#b78153')
  const shore = new Color('#e3ce86')
  const edge = new Color('#b6a450')
  const rows: number[] = []
  let stride = 0
  for (let z = bounds.north; z <= bounds.south; z += (z < -70 || z >= 70 ? 2 : 1)) {
    rows.push(z)
  }
  for (const z of rows) {
    const cx = pathX(z), w = pathWidth(z)
    const left = cx - w - random() * 0.32, right = cx + w + random() * 0.32
    const line: number[] = []
    for (let k = 56; k > 0; k--) line.push(left + (bounds.west - left) * (k / 56) ** 1.18)
    line.push(left, left + 0.38, left + 0.88, cx - 0.66, cx + 0.19, cx + 0.95, right - 0.74, right - 0.3, right)
    for (let k = 1; k <= 56; k++) line.push(right + (bounds.east - right) * (k / 56) ** 1.18)
    stride = line.length
    for (let k = 0; k < stride; k++) {
      const inside = k > 0 && k < stride - 1
      const x = line[k] + (inside ? (random() - 0.5) * (k >= 56 && k <= 64 ? 0.14 : 0.54) : 0)
      const pz = z + (inside && z > bounds.north && z < bounds.south ? (random() - 0.5) * 0.4 : 0)
      const h = heightAt(x, pz)
      positions.push(x, h, pz)
      const slope = Math.hypot(h - heightAt(x + 1, pz), h - heightAt(x, pz + 1))
      const c = grass.clone()
        .lerp(light, 0.28 + 0.25 * Math.cos(pz * 0.54 + x * 0.52))
        .lerp(moss, smooth(0.1, 1.25, slope) + Math.min(0.25, Math.abs(x) / 160))
        .lerp(stone, smooth(0.98, 1.75, slope))
      if (h < 1 && waterDistance(x, pz) < 1.6) c.lerp(shore, smooth(1.1, 0, h))
      if (k >= 56 && k <= 64 && z > -65) {
        const dist = Math.abs(k - 60)
        c.copy(sand).lerp(dust, random() * 0.72).lerp(mud, random() * 0.12 + 0.31 * smooth(1, 4, dist))
        if (dist === 4) c.lerp(edge, 0.57 + random() * 0.38)
        if (dist < 3) c.lerp(dust, 0.22)
      }
      c.multiplyScalar(0.91 + random() * 0.16)
      colors.push(c.r, c.g, c.b)
      const i = positions.length / 3 - 1
      if (z !== bounds.north && k > 0) {
        if (random() < 0.5) index.push(i - 1 - stride, i - 1, i, i - 1 - stride, i, i - stride)
        else index.push(i - 1 - stride, i - 1, i - stride, i - stride, i - 1, i)
      }
    }
  }
  const vertices = new Float32Array(positions), indices = new Uint32Array(index)
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(vertices, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  geometry.setIndex(new BufferAttribute(indices, 1))
  geometry.computeVertexNormals()
  return { geometry, vertices, indices }
}

export function Ground() {
  const { geometry, vertices, indices } = useMemo(landscape, [])
  return <>
    <mesh geometry={geometry} receiveShadow>
      <meshLambertMaterial vertexColors flatShading />
    </mesh>
    <RigidBody type="fixed" colliders={false}>
      <TrimeshCollider args={[vertices, indices]} />
    </RigidBody>
  </>
}
````

### src/Hud.tsx

````tsx
import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react'
import {
  ArrowUp, BookOpen, Check, ChevronLeft, Footprints, MapPin, Mouse, Pause, Play, RotateCcw,
  Settings2, X,
} from 'lucide-react'
import { TrailMap } from './Map'
import { handleKeys, input, location, turn, useGame, view } from './game'

function Emblem() {
  return <svg viewBox="0 0 76 76" className="emblem" fill="none" aria-hidden="true">
    <circle cx="38" cy="38" r="34.5" fill="#183d33" stroke="#ffe8a1" strokeWidth="1.5" />
    <circle cx="38" cy="38" r="30.5" stroke="#f2cb72" strokeWidth=".8" />
    <g fill="#ffd478">
      <path d="m38 0 4 5-4 5-4-5zM38 66l4 5-4 5-4-5zM0 38l5-4 5 4-5 4zm66 0 5-4 5 4-5 4z"/>
      <circle cx="45" cy="26" r="7"/>
      <path d="m12 47 13-15 3 3 8-13 11 18 5-6 12 14-12-9-4 7-12-16-9 13-3-6zm7 2 17-16-5 11 6-2-2 5zm20-3 1-8 7 9z"/>
      <path d="M17 51q10-4 22-1t20 0q-9 6-21 3t-21-2m6 4q7-2 13 0t15 1q-9 4-16 1t-12-2"/>
    </g>
  </svg>
}

function Diamond({ reached = false }) {
  return <svg className="diamond" viewBox="0 0 40 48" fill="none" aria-hidden="true">
    <path d="M20 1 38 23 20 46 2 23Z" stroke="#ffe6a0" strokeWidth="1.8" fill="#674723" fillOpacity=".55" />
    <path d="M20 6 33 23 20 40 7 23Z" fill="#ffb422" stroke="#fff1a3" strokeWidth="1.5" />
    {reached ? <path d="m13 23 5 5 9-11" stroke="white" strokeWidth="3" /> :
      <path d="m20 9 2 11 8 3-8 3-2 10-2-10-8-3 8-3z" fill="#fffee3" />}
  </svg>
}

const headings = ['B', 'ĐB', 'Đ', 'ĐN', 'N', 'TN', 'T', 'TB']
function Compass() {
  const strip = useRef<HTMLDivElement>(null!)
  useEffect(() => {
    let last = NaN, id = 0
    const update = () => {
      if (last !== location.yaw) {
        last = location.yaw
        const angle = (last * 180 / Math.PI % 360 + 360) % 360
        strip.current.style.transform = 'translateX(' + -(angle + 90) * 2.6 + 'px)'
      }
      id = requestAnimationFrame(update)
    }
    update()
    return () => cancelAnimationFrame(id)
  }, [])
  return <div className="compass" aria-label="La bàn">
    <div ref={strip} className="compass-strip">
      {Array.from({length:109}, (_, i) => <span key={i} className={i%9 === 0 ? 'cardinal' : i%3 === 0 ? 'middle' : ''}>
        {i % 9 === 0 && <b>{headings[(i / 9 + 6) % 8]}</b>}
      </span>)}
    </div>
    <i />
  </div>
}

function Look() {
  const drag = useRef<{id:number; x:number; y:number} | null>(null)
  return <div className="look" aria-label="Kéo để xoay góc nhìn"
    onPointerDown={e => {
      if (drag.current !== null) return
      e.currentTarget.setPointerCapture(e.pointerId)
      drag.current = { id:e.pointerId, x:e.clientX, y:e.clientY }
    }}
    onPointerMove={e => {
      const d = drag.current
      if (d && d.id === e.pointerId) {
        const factor = e.pointerType === 'touch' ? 1.4 : 1
        turn((e.clientX - d.x) * factor, (e.clientY - d.y) * factor)
        d.x = e.clientX
        d.y = e.clientY
      }
    }}
    onLostPointerCapture={e => { if (drag.current?.id === e.pointerId) drag.current = null }}
    onWheel={e => { view.distance = Math.min(8.2, Math.max(3.4, view.distance + e.deltaY * 0.005)) }}
    onContextMenu={e => e.preventDefault()} />
}

function TouchControls() {
  const thumb = useRef<HTMLSpanElement>(null!)
  const active = useRef<number | null>(null)
  function move(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerId !== active.current) return
    const { x, y, width } = e.currentTarget.getBoundingClientRect()
    const dx = e.clientX - x - width / 2, dy = e.clientY - y - width / 2
    const limit = width * 0.32
    const distance = Math.max(limit, Math.hypot(dx,dy))
    input.stickX = dx / distance
    input.stickY = dy / distance
    thumb.current.style.transform = 'translate(' + input.stickX * limit + 'px,' + input.stickY * limit + 'px)'
  }
  return <div className="touch">
    <div aria-label="Cần di chuyển" className="stick"
      onPointerDown={e => {
        if (active.current !== null) return
        active.current = e.pointerId
        e.currentTarget.setPointerCapture(e.pointerId)
        move(e)
      }}
      onPointerMove={move}
      onLostPointerCapture={e => {
        if (active.current !== e.pointerId) return
        active.current = null
        input.stickX = input.stickY = 0
        thumb.current.style.transform = ''
      }}>
      <span ref={thumb} />
    </div>
    <button className="run" onPointerDown={e => {
      e.currentTarget.setPointerCapture(e.pointerId)
      input.running = true
    }} onLostPointerCapture={() => { input.running = false }}><Footprints />Chạy</button>
    <button className="jump" onPointerDown={() => { input.jump = true }}><ArrowUp />Nhảy</button>
  </div>
}

function Keys({ children, name }: { children: ReactNode; name: string }) {
  return <span><span className="keys">{children}</span>{name}</span>
}

function Hints() {
  return <div className="hints">
    <Keys name="Di chuyển">{['W','A','S','D'].map(letter => <kbd key={letter}>{letter}</kbd>)}</Keys>
    <Keys name="Chạy"><kbd>Shift</kbd></Keys>
    <Keys name="Nhảy"><kbd>Space</kbd></Keys>
    <Keys name="Xoay góc nhìn"><Mouse size={20} strokeWidth={1.85} /></Keys>
  </div>
}

export function Hud() {
  const { ready, reached, panel, open, showKeys } = useGame()
  useEffect(handleKeys, [])
  if (!ready) return <main className="loader"><Emblem /><h1>Thất Sơn Huyền Bí</h1><p>Đang mở đường lên núi…</p></main>
  if (panel) return <Menu />
  return <main className="hud">
    <Look />
    <header>
      <Emblem />
      <div><h1>Thất Sơn Huyền Bí</h1>
        <div className="place"><MapPin size={16} strokeWidth={2.2} /> Thiên Cấm Sơn <em /> An Giang</div>
      </div>
    </header>
    <Compass />
    <nav aria-label="Trò chơi">
      <button className="icon" aria-label="Sổ hướng dẫn" title="Sổ hướng dẫn (H)" onClick={() => open('guide')}><BookOpen /></button>
      <button className="icon settings" aria-label="Cài đặt" title="Cài đặt" onClick={() => open('settings')}><Settings2 /></button>
      <button className="icon" aria-label="Tạm dừng" title="Tạm dừng (Esc)" onClick={() => open('pause')}><Pause fill="currentColor" size={20} /></button>
    </nav>
    <section className="objective">
      <Diamond reached={reached} />
      <div>
        <h2>Dấu chân ông nội</h2>
        <p>{reached ? 'Đã đến điểm ngắm cảnh' : 'Đến điểm ngắm cảnh'}</p>
      </div>
    </section>
    {!reached && <div id="destination"><Diamond /><span /></div>}
    <TrailMap />
    {showKeys && <Hints />}
    <TouchControls />
  </main>
}

const titles = {
  pause: 'Tạm dừng', guide: 'Sổ hướng dẫn', settings: 'Cài đặt', map: 'Bản đồ núi Cấm', arrived: 'Điểm ngắm cảnh',
}
function Menu() {
  const { panel, open, restart, quality, setQuality, showKeys } = useGame()
  const dialog = useRef<HTMLDialogElement>(null!)
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])
  if (!panel) return null
  return <dialog ref={dialog} className={'panel ' + panel} aria-labelledby="title" onCancel={e => e.preventDefault()}
    onClick={e => { if (e.target === e.currentTarget) open(null) }}>
    <div className="paper">
      {panel !== 'pause' && panel !== 'arrived' &&
        <button className="back" aria-label="Về menu tạm dừng" onClick={() => open('pause')}><ChevronLeft /></button>}
      <button className="close" aria-label="Đóng" onClick={() => open(null)}><X /></button>
      <div className="book-title">Thất Sơn Huyền Bí</div>
      <h2 id="title">{titles[panel]}</h2>
      <div className="divider"><em /></div>
      {panel === 'pause' && <div className="menu-items">
        <button className="primary" onClick={() => open(null)}><Play fill="currentColor" /> Tiếp tục</button>
        <button onClick={() => open('map')}><MapPin />Bản đồ núi Cấm</button>
        <button onClick={() => open('guide')}><BookOpen />Sổ hướng dẫn</button>
        <button onClick={() => open('settings')}><Settings2 />Cài đặt</button>
        <button onClick={restart}><RotateCcw />Về đầu đường mòn</button>
      </div>}
      {panel === 'guide' && <>
        <p>Tôi về An Giang với cuốn nhật ký thiếu trang của ông nội. Theo lời ông dặn, tôi tìm đến chỗ ngắm cảnh trên đường lên núi Cấm.</p>
        <p>Đi theo dấu hình thoi vàng. Bạn có thể rời đường mòn để khám phá sườn núi.</p>
        <dl className="controls">
          <dt>Di chuyển</dt><dd>W A S D hoặc phím mũi tên</dd>
          <dt>Chạy · Nhảy</dt><dd>Giữ Shift · Nhấn Space</dd>
          <dt>Xoay · Thu phóng</dt><dd>Kéo chuột hoặc Q/E · Lăn chuột</dd>
          <dt>Bản đồ · Hướng dẫn</dt><dd>M · H</dd>
          <dt>Tạm dừng · Ẩn phím</dt><dd>Esc · K</dd>
          <dt>Về đầu đường mòn</dt><dd>R</dd>
        </dl>
        <p className="touch-guide">Dùng cần trái để di chuyển, giữ Chạy để tăng tốc và chạm Nhảy để bật lên. Vuốt vùng trống để xoay góc nhìn.</p>
        <small>Câu chuyện là hư cấu. Địa hình và kiến trúc đã được cách điệu. Xin giữ sự trang nghiêm khi tham quan nơi thờ tự.</small>
      </>}
      {panel === 'settings' && <>
        <h3>Chất lượng đồ họa</h3>
        <div className="quality">
          {(['low','medium','high'] as const).map((key,i) => <button key={key} aria-pressed={quality === key}
            onClick={() => setQuality(key)}>{quality === key && <Check size={16} />}{['Thấp','Vừa','Cao'][i]}</button>)}
        </div>
        <p>{quality === 'low' ? 'Tắt bóng động, giảm mật độ cỏ và độ phân giải để chạy nhẹ hơn.'
          : quality === 'medium' ? 'Bóng động và cỏ ở cự ly gần, phù hợp với màn hình nhỏ.'
          : 'Bóng động sắc nét, thảm cỏ xa hơn và độ phân giải cao.'}</p>
        <label className="hint-choice"><input type="checkbox" checked={showKeys}
          onChange={() => useGame.setState({ showKeys: !showKeys })} /> Hiện phím điều khiển</label>
      </>}
      {panel === 'map' && <>
        <TrailMap full />
        <small>Mũi tên trắng chỉ hướng nhìn. Phía trên là hướng Bắc.</small>
      </>}
      {panel === 'arrived' && <>
        <p>Tôi đã tới nơi ông kể. Nhìn xuống con đường nhỏ quanh co giữa những tán thốt nốt, tôi chợt nhớ những buổi chiều ông chở tôi về nhà.</p>
        <p>Từ chiếc ghế gỗ bên đường, tôi nhìn thấy tháp chùa thấp thoáng trên cao. Đi tiếp thôi.</p>
      </>}
      {panel !== 'pause' && <button className="primary" onClick={() => open(null)}>Tiếp tục khám phá</button>}
    </div>
  </dialog>
}
````

### src/Map.tsx

````tsx
import { useEffect, useRef } from 'react'
import { location, useGame } from './game'
import { goal, heightAt, pathX, randomSequence, start, tower } from './terrain'

const pixels = 3, tileSize = 256 * pixels
let chart: HTMLCanvasElement | null = null
function drawChart() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = tileSize
  const ctx = canvas.getContext('2d')!
  const rnd = randomSequence(23)
  const ramps = ['#dcd590','#bbc774','#99b960','#7ca956','#6b9e50','#62934d','#578742','#427b46','#437043','#386449','#355e41']
  const cell = 1
  for (let z = -152; z < 104; z += cell) {
    for (let x = -128; x < 128; x += cell) {
      const y = heightAt(x,z)
      const i = Math.min(ramps.length - 1, Math.floor(y / 2.5))
      ctx.fillStyle = y <= 0 ? '#4baeb1' : ramps[i]
      ctx.fillRect((x + 128) * pixels, (z + 152) * pixels, pixels, pixels)
      if (y > 0 && y % 2.5 < 0.24) {
        ctx.fillStyle = 'rgba(255,238,153,.29)'
        ctx.fillRect((x+128)*pixels, (z+152)*pixels, pixels, 1.5)
      }
    }
  }
  ctx.scale(pixels, pixels)
  ctx.translate(128, 152)
  for (let i = 0; i < 2900; ++i) {
    const x = rnd() * 256 - 128, z = rnd() * 256 - 152
    if (Math.abs(pathX(z) - x) < 4) continue
    const r = rnd() * 1.9 + 0.9
    if (heightAt(x,z) < 0.15) {
      ctx.fillStyle = '#9dd4c5'
      ctx.fillRect(x, z, r * 1.6, 0.27)
    } else {
      ctx.fillStyle = rnd() < 0.5 ? '#18463365' : '#365b2e63'
      ctx.beginPath()
      ctx.arc(x, z, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#d6e27d44'
      ctx.beginPath()
      ctx.arc(x - r * 0.25, z - 0.4 * r, r * 0.66, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  for (let z = -65; z <= 104; z += 0.5) ctx.lineTo(pathX(z), z)
  ctx.strokeStyle = '#7e683e'
  ctx.lineWidth = 4
  ctx.stroke()
  ctx.strokeStyle = '#ffe2a2'
  ctx.lineWidth = 2.75
  ctx.stroke()
  return canvas
}

function paintMap(canvas: HTMLCanvasElement, full: boolean) {
  chart ??= drawChart()
  const ctx = canvas.getContext('2d')!
  const size = canvas.width
  const cx = full ? 0 : location.x, cz = full ? -24 : location.z
  const ratio = size / (full ? 256 : 100)
  const project = (x: number, z: number) => {
    const dx = (x - cx) * ratio, dz = (z - cz) * ratio
    const scale = full ? 1 : Math.max(1, Math.hypot(dx, dz) / (size * 0.414))
    return [size / 2 + dx / scale, size / 2 + dz / scale] as const
  }
  ctx.fillStyle = '#54755d'
  ctx.fillRect(0,0,size,size)
  ctx.drawImage(chart, size / 2 - (128 + cx) * ratio, size / 2 - (152 + cz) * ratio, 256 * ratio, 256 * ratio)
  ctx.save()
  ctx.shadowColor = '#203d20'
  ctx.shadowBlur = 5
  ctx.lineJoin = 'round'
  if (full) {
    ctx.fillStyle = '#fff5d6'
    ctx.font = 'bold 24px "Be Vietnam Pro", sans-serif'
    for (const [point, label] of [[tower, 'Tháp chùa'], [start,'Đầu đường mòn'], [goal,'Điểm ngắm cảnh']] as const) {
      const [x,z] = project(point.x, point.z)
      ctx.beginPath()
      ctx.arc(x,z,6,0,Math.PI * 2)
      ctx.fill()
      ctx.fillText(label, x+27, z+7)
    }
  }
  ctx.translate(...project(goal.x, goal.z))
  const s = full ? 0.94 : 1
  ctx.scale(s,s)
  ctx.rotate(Math.PI / 4)
  ctx.fillStyle = '#ffa21c'
  ctx.strokeStyle = '#fff4bb'
  ctx.lineWidth = 4
  ctx.fillRect(-12,-12,24,24)
  ctx.strokeRect(-12,-12,24,24)
  ctx.restore()
  ctx.save()
  ctx.translate(...project(location.x, location.z))
  ctx.rotate(location.yaw)
  ctx.fillStyle = '#fffff7'
  ctx.strokeStyle = '#215361'
  ctx.lineWidth = 4
  ctx.lineJoin = 'round'
  ctx.shadowColor = '#143424'
  ctx.shadowBlur = 8
  ctx.beginPath()
  ctx.moveTo(0, -25)
  ctx.lineTo(-17, 17)
  ctx.lineTo(0,10)
  ctx.lineTo(17,17)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.restore()
}

export function TrailMap({ full = false }: { full?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null!)
  const open = useGame(s => s.open)
  useEffect(() => {
    let x = Infinity, z = Infinity, angle = Infinity
    const redraw = () => {
      if (Math.hypot(x - location.x, z - location.z) < 0.13 && Math.abs(angle - location.yaw) < 0.008) return
      paintMap(ref.current, full)
      x = location.x
      z = location.z
      angle = location.yaw
    }
    redraw()
    if (!full) {
      const timer = window.setInterval(redraw, 65)
      return () => clearInterval(timer)
    }
  }, [full])
  if (full) return <canvas width="768" height="768" ref={ref} className="chart" aria-label="Địa hình núi Cấm và vị trí hiện tại" />
  return <button className="minimap" onClick={() => open('map')} aria-label="Mở bản đồ" title="Bản đồ (M)">
    <canvas ref={ref} width="300" height="300" />
    <div className="north">B</div>
    <kbd>M</kbd>
  </button>
}
````

### src/Player.tsx

````tsx
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Shadow, type ShadowType } from '@react-three/drei'
import {
  CapsuleCollider, CuboidCollider, CylinderCollider, RigidBody, useBeforePhysicsStep, useRapier,
  type RapierCollider, type RapierRigidBody,
} from '@react-three/rapier'
import { Group, MathUtils, Vector3 } from 'three'
import { Traveler } from './Traveler'
import { bounds, goal, heightAt, post, spawnY, start, tower } from './terrain'
import { defaults, input, location, useGame, view } from './game'
import { trunks } from './Flora'
import { ForestObstacles, railing } from './Scenery'

const radius = 0.315, half = 0.49, offset = radius + half
const spawn: [number, number, number] = [start.x, spawnY + offset + 0.04, start.z]
const obstacles = [...trunks, { ...post, r: 0.21 }].map(p => ({
  ...p, y: heightAt(p.x, p.z), h: p.r > 0.48 ? p.r : 4.5,
}))

export function Obstacles() {
  return <RigidBody type="fixed" colliders={false}>
    <ForestObstacles />
    {obstacles.map(({ x, y, z, h, r }, i) =>
      <CylinderCollider key={i} args={[(h + 1) / 2, r]} position={[x, y + (h - 1) / 2, z]} />)}
    {railing.slice(1).map((v,i) => {
      const a = railing[i]
      const angle = Math.atan2(a.x - v.x, a.z - v.z)
      return <CuboidCollider key={'rai' + i} position={[(v.x+a.x)/2, (v.y+a.y)/2+.38, (v.z+a.z)/2]}
        rotation={[0, angle, 0]} args={[.085, .51, v.distanceTo(a)/2+.05]} />
    })}
    <CuboidCollider position={[13.9, 15.82, -30]} args={[1.21, .4, .33]} />
    <CuboidCollider args={[2.5, 6, 2.5]} position={[tower.x, tower.y + 5, tower.z]} />
    <CuboidCollider args={[3.5, 2.5, 2.8]} position={[tower.x + 5.9, tower.y + 1.9, tower.z]} />
  </RigidBody>
}

function cameraRange(pivot: Vector3, ray: Vector3, max: number) {
  let range = max
  for (let i = 0.5; i <= max + 0.3; i += 0.3) {
    const x = pivot.x + ray.x * i, z = pivot.z + ray.z * i
    if (pivot.y + ray.y * i < heightAt(x, z) + 0.33) {
      range = Math.min(range, i - 0.4)
      break
    }
  }
  for (const obj of obstacles) {
    const vx = obj.x - pivot.x, vz = obj.z - pivot.z
    if (Math.abs(vx) > range + 2 || Math.abs(vz) > range + 2) continue
    const t = (vx * ray.x + vz * ray.z) / (ray.x ** 2 + ray.z ** 2)
    if (t < 0 || t > range + obj.r || pivot.y + ray.y * t > obj.y + obj.h + 0.3) continue
    if (Math.hypot(vx - t * ray.x, vz - t * ray.z) < obj.r + 0.33) {
      range = Math.min(range, t - obj.r - 0.32)
    }
  }
  return Math.max(1.1, range)
}

export function Player() {
  const { world, rapier } = useRapier()
  const body = useRef<RapierRigidBody>(null)
  const shape = useRef<RapierCollider>(null)
  const model = useRef<Group>(null)
  const shadow = useRef<ShadowType>(null!)
  const { motion, pivot, ray, velocity, controller, follow, sight } = useMemo(() => {
    const controller = world.createCharacterController(0.017)
    controller.enableSnapToGround(0.32)
    controller.setMaxSlopeClimbAngle(Math.PI * 0.29)
    controller.setMinSlopeSlideAngle(Math.PI * 0.30)
    return {
      controller, sight: new rapier.Ray(new Vector3(), new Vector3()), pivot: new Vector3(), ray: new Vector3(), velocity: new Vector3(),
      motion: { speed: 0, grounded: false, vertical: 0, paused: false },
      follow: { range: 5.6, y: spawnY, facing: 0, coyote: 0, buffer: 0, ready: false },
    }
  }, [world, rapier])
  useEffect(() => () => { world.removeCharacterController(controller) }, [controller, world])

  useBeforePhysicsStep(() => {
    const player = body.current, collider = shape.current
    if (!player || !collider || useGame.getState().panel) return
    if (input.reset) {
      input.reset = false
      Object.assign(view, defaults)
      Object.assign(follow, { y: spawnY, range: defaults.distance, facing: 0, coyote: 0, buffer: 0 })
      velocity.set(0, 0, 0)
      player.setTranslation({ ...start, y: spawn[1] }, true)
      player.setNextKinematicTranslation({ ...start, y: spawn[1] })
      motion.speed = 0
      motion.grounded = false
      return
    }
    const dt = 1 / 60
    const held = (a: string, b = '') => Number(input.keys.has(a) || input.keys.has(b))
    view.yaw += (held('KeyE') - held('KeyQ')) * 2.35 * dt
    const right = held('KeyD', 'ArrowRight') - held('KeyA', 'ArrowLeft') + input.stickX
    const forward = held('KeyW', 'ArrowUp') - held('KeyS', 'ArrowDown') - input.stickY
    const speed = (input.running || held('ShiftLeft', 'ShiftRight') ? 7 : 3.55) /
      Math.max(1, Math.hypot(right, forward))
    const sin = Math.sin(view.yaw), cos = Math.cos(view.yaw)
    const ax = (right * cos + forward * sin) * speed, az = (right * sin - forward * cos) * speed
    velocity.x = MathUtils.damp(velocity.x, ax, 19, dt)
    velocity.z = MathUtils.damp(velocity.z, az, 19, dt)
    if (ax || az) {
      const target = Math.atan2(-ax, -az) - follow.facing
      follow.facing += Math.atan2(Math.sin(target), Math.cos(target)) * 0.23
    }
    follow.coyote = motion.grounded ? 0.1 : follow.coyote - dt
    follow.buffer = input.jump ? 0.14 : follow.buffer - dt
    input.jump = false
    if (follow.coyote > 0 && follow.buffer > 0) {
      velocity.y = 7.25
      follow.buffer = follow.coyote = 0
    } else velocity.y = motion.grounded ? -1.6 : Math.max(-28, velocity.y - 20 * dt)
    const p = player.translation()
    const delta = { x: velocity.x * dt, y: velocity.y * dt, z: velocity.z * dt }
    // Bù thành phần trượt ngang khi áp chuyển động lên mặt dốc đi bộ được.
    if (motion.grounded && velocity.y < 0 && Math.hypot(velocity.x, velocity.z) < 0.015) {
      player.setNextKinematicTranslation(p)
      motion.speed = 0
      return
    }
    if (motion.grounded && velocity.y < 0 && controller.numComputedCollisions() > 0) {
      const n = controller.computedCollision(0)?.normal1
      if (n && n.y >= 0.64) {
        const into = Math.min(0, n.x * delta.x + n.z * delta.z + n.y * delta.y)
        const fix = Math.min(Math.hypot(delta.x, delta.z) * 1.15, -into * 0.84 / (n.y * n.y))
        delta.x += n.x * fix
        delta.z += n.z * fix
      }
    }
    if (heightAt(p.x + delta.x, p.z + delta.z) < 0.18) {
      if (heightAt(p.x + delta.x, p.z) < 0.18) delta.x = 0
      if (heightAt(p.x, p.z + delta.z) < 0.18) delta.z = 0
    }
    controller.computeColliderMovement(collider, delta)
    const step = controller.computedMovement()
    const x = MathUtils.clamp(p.x + step.x, bounds.west + 2, bounds.east - 2)
    const z = MathUtils.clamp(p.z + step.z, bounds.north + 2, bounds.south - 2)
    player.setNextKinematicTranslation({ x, y: p.y + step.y, z })
    motion.grounded = controller.computedGrounded() && velocity.y <= 0
    motion.speed = Math.hypot(step.x, step.z) / dt
    motion.vertical = velocity.y
    if (p.y < -2 || !Number.isFinite(p.y)) input.reset = true
  })

  useFrame(({ camera }, frameTime) => {
    motion.paused = useGame.getState().panel !== null
    if (!model.current || motion.paused) return
    const dt = Math.min(frameTime, 0.08)
    model.current.rotation.y = follow.facing
    model.current.getWorldPosition(pivot)
    const { x, y, z } = pivot
    const jumpHeight = motion.grounded ? 0 : Math.max(0, y - heightAt(x,z))
    shadow.current.position.y = 0.033 - jumpHeight
    shadow.current.material.opacity = 0.53 / (1 + jumpHeight * 2)
    follow.y = MathUtils.damp(follow.y, y, motion.grounded ? 23 : 10, dt)
    const { yaw, pitch, distance } = view
    const altitude = 1.4 + distance * 0.144
    pivot.y = follow.y + altitude - Math.max(0, 4.6 - follow.range) * 0.23
    ray.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
    sight.origin = pivot
    sight.dir = ray
    const hit = world.castRay(sight, distance, true, rapier.QueryFilterFlags.ONLY_FIXED)
    const length = cameraRange(pivot, ray, hit ? Math.max(1.1, hit.timeOfImpact - 0.26) : distance)
    follow.range = Math.min(length, MathUtils.damp(follow.range, length, 10, dt))
    camera.position.copy(pivot).addScaledVector(ray, follow.range)
    camera.rotation.set(-pitch, -yaw, 0, 'YXZ')
    camera.updateMatrixWorld()
    const meters = Math.hypot(x - goal.x, z - goal.z)
    Object.assign(location, { x, y, z, yaw, meters: Math.round(meters) })
    if (!follow.ready) {
      follow.ready = true
      useGame.setState({ ready: true })
    }
    if (meters < 3 && !useGame.getState().reached) {
      useGame.setState({ reached: true })
      useGame.getState().open('arrived')
    }
  })
  return <RigidBody ref={body} position={spawn} type="kinematicPosition" colliders={false}>
    <CapsuleCollider ref={shape} args={[half, radius]} />
    <group ref={model} position-y={-offset}>
      <Traveler motion={motion} />
      <Shadow ref={shadow} position-y={0.033} scale={[1.1, 0.8, 1]} color="#39200d" opacity={0.53} />
    </group>
  </RigidBody>
}
````

### src/Scenery.tsx

````tsx
import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { TrimeshCollider } from '@react-three/rapier'
import { Color, InstancedMesh, Object3D, Vector3 } from 'three'
import { Pagoda, Waypost } from './Structures'
import { heightAt, lake, pathWidth, pathX, post, randomSequence, tower } from './terrain'

// Một lưới va chạm tĩnh cho tất cả thân cây phụ ở ngoài đường mòn.
function makeForest() {
  const random = randomSequence(6601)
  const trees = []
  const vertices: number[] = [], indices: number[] = []
  for (let i = 0; i < 3400; i++) {
    const x = -122 + random() * 244, z = -148 + random() * 245
    const h = heightAt(x,z)
    if (Math.abs(x - pathX(z)) < 8 || h < 0.6 || (Math.abs(x) < 28 && z > 0 && z < 60)
      || Math.hypot(x - tower.x - 3, z - tower.z) < 11) continue
    const scale = 0.82 + random() * 1.55
    const yaw = random() * 6
    trees.push({ x, z, h, scale, yaw, depth: 0.84 + random() * 0.48,
      tilt: (random() - 0.5) * 0.55, tone: Math.floor(random() * 7) })
    const start = vertices.length / 3
    for (let j = 0; j < 4; j++) {
      const angle = yaw + j * Math.PI * 0.5
      const u = x + Math.sin(angle) * scale * 0.15
      const v = z + Math.cos(angle) * scale * 0.15
      vertices.push(u, h - 1, v, u, h + scale * 1.7, v)
      const k = start + j * 2, m = start + ((j + 1) % 4) * 2
      indices.push(k, m, k + 1, m, m + 1, k + 1)
    }
  }
  return { trees, vertices: new Float32Array(vertices), indices: new Uint32Array(indices) }
}

const forest = makeForest()
export function ForestObstacles() {
  return <TrimeshCollider args={[forest.vertices, forest.indices]} />
}

function Forest() {
  const canopy = useRef<InstancedMesh>(null!)
  const stems = useRef<InstancedMesh>(null!)
  useLayoutEffect(() => {
    const trees = canopy.current, wood = stems.current
    const matrix = new Object3D()
    const colors = ['#599444', '#35744b', '#437936', '#306451', '#7b9b31', '#568939', '#97a938']
    let n = 0
    for (const { x, z, h, scale, yaw, depth, tilt, tone } of forest.trees) {
      matrix.position.set(x, h + scale * 0.43, z)
      matrix.scale.set(0.15 * scale, 2.6 * scale, 0.15 * scale)
      matrix.rotation.set(0, yaw, 0)
      matrix.updateMatrix()
      wood.setMatrixAt(n, matrix.matrix)
      matrix.position.y += scale * 1.12
      matrix.scale.set(scale * 1.23, scale * depth, scale)
      matrix.rotation.z = tilt
      matrix.updateMatrix()
      trees.setMatrixAt(n, matrix.matrix)
      trees.setColorAt(n++, new Color(colors[tone]))
    }
    for (const mesh of [trees, wood]) {
      mesh.count = n
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
      mesh.computeBoundingSphere()
    }
  }, [])
  return <>
    <instancedMesh args={[undefined, undefined, forest.trees.length]} ref={canopy}>
      <icosahedronGeometry args={[1, 0]} />
      <meshLambertMaterial flatShading />
    </instancedMesh>
    <instancedMesh args={[undefined, undefined, forest.trees.length]} ref={stems}>
      <cylinderGeometry args={[0.76, 1, 1, 4, 1, true]} />
      <meshLambertMaterial color="#57432a" />
    </instancedMesh>
  </>
}

function Lake() {
  const ripples = useRef<InstancedMesh>(null!)
  useLayoutEffect(() => {
    const random = randomSequence(627)
    const o = new Object3D()
    o.rotation.x = -Math.PI / 2
    for (let i = 0; i < 370; i++) {
      const x = (random() - 0.5) * lake.rx * 2, z = (random() - 0.5) * lake.rz * 2
      o.position.set(x, 0.026, z)
      o.scale.set(0.12 + 2.8 * random(), 0.07 + 0.19 * random(), 1)
      o.updateMatrix()
      ripples.current.setMatrixAt(i, o.matrix)
    }
    ripples.current.instanceMatrix.needsUpdate = true
  }, [])
  useFrame(({ clock }) => { ripples.current.position.x = Math.sin(clock.elapsedTime * 0.5) * 0.38 })
  return <group position={[lake.x, 0, lake.z]}>
    <mesh rotation-x={-Math.PI / 2}>
      <planeGeometry args={[58, 70]} />
      <meshBasicMaterial color="#38b8b3" />
    </mesh>
    <instancedMesh args={[undefined, undefined, 370]} ref={ripples}>
      <circleGeometry args={[1, 5]} />
      <meshBasicMaterial color="#b8f8e6" transparent opacity={0.64} />
    </instancedMesh>
  </group>
}

export const railing = Array.from({ length: 10 }, (_, i) => {
  const z = 36.5 - i * 2.16
  const x = pathX(z) - pathWidth(z) - 0.83
  return new Vector3(x, heightAt(x, z), z)
})

function Fence() {
  const beams = useRef<InstancedMesh>(null!)
  const pieces = useMemo(() => {
    const list: { a: Vector3; b: Vector3; r: number; c: string }[] = []
    const lift = (v: Vector3, h: number) => new Vector3(v.x, v.y + h, v.z)
    railing.forEach((v, i) => {
      list.push({ a: lift(v, -0.29), b: lift(v, 0.98 + 0.043 * Math.sin(i * 1.4)), r: 0.094, c: '#90522e' })
      for (const h of [0.34, 0.77]) {
        if (i) list.push({ a: lift(railing[i-1], h), b: lift(v, h), r: 0.055, c: '#b47c3b' })
        for (const u of [-0.065, 0.065]) list.push({ a: lift(v, h + u - 0.022), b: lift(v, h + u + 0.022), r: 0.108, c: '#dfb873' })
      }
    })
    return list
  }, [])
  useLayoutEffect(() => {
    const up = new Vector3(0,1,0), o = new Object3D()
    pieces.forEach(({ a,b,r,c }, i) => {
      o.position.addVectors(a,b).multiplyScalar(0.5)
      const dir = b.clone().sub(a)
      o.scale.set(r, dir.length(), r)
      o.quaternion.setFromUnitVectors(up, dir.normalize())
      o.updateMatrix()
      beams.current.setMatrixAt(i, o.matrix)
      beams.current.setColorAt(i, new Color(c))
    })
    beams.current.instanceMatrix.needsUpdate = true
    if (beams.current.instanceColor) beams.current.instanceColor.needsUpdate = true
  }, [pieces])
  return <instancedMesh ref={beams} args={[undefined, undefined, pieces.length]} receiveShadow castShadow>
    <cylinderGeometry args={[0.96,1,1,7]} />
    <meshLambertMaterial flatShading />
  </instancedMesh>
}

export function Scenery() {
  return <>
    <Forest />
    <Lake />
    <Fence />
    <group position={[13.9, 15.64, -30]}>
      {[-0.94, 0.94].map(x => <mesh key={x} position={[x, 0, 0]} castShadow>
        <boxGeometry args={[0.18, 1.1, 0.28]} />
        <meshLambertMaterial color="#713e25" />
      </mesh>)}
      {[-0.145, 0.145].map(z => <mesh key={z} position={[0, 0.55, z]} receiveShadow castShadow>
        <boxGeometry args={[2.42, 0.11, 0.27]} />
        <meshLambertMaterial color="#ae6c37" />
      </mesh>)}
    </group>
    <group position={[post.x, heightAt(post.x, post.z), post.z]} rotation-y={-0.36}>
      <Waypost />
    </group>
    <group position={[tower.x, tower.y, tower.z]}>
      <Pagoda />
    </group>
  </>
}
````

### src/Sky.tsx

````tsx
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BackSide, BufferGeometry, Color, DoubleSide, Float32BufferAttribute,
  Group, IcosahedronGeometry, Mesh,
} from 'three'
import { randomSequence, smooth } from './terrain'

const skyVertex = `
varying vec3 vDirection;
void main() {
  vDirection = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`
const skyFragment = `
varying vec3 vDirection;
void main() {
  vec3 d = normalize(vDirection);
  float a = distance(d, normalize(vec3(-.216, .357, -1.)));
  vec3 sky = mix(vec3(1., .905, .70), vec3(.46,.814,.94), smoothstep(-.055,.24,d.y));
  sky = mix(sky, vec3(.095,.452,.811), smoothstep(.09,.68,d.y));
  sky += vec3(.63,.198,.006)*exp(-a*3.);
  sky += vec3(.51,.255,-.125)*exp(-a*11.);
  sky = mix(sky, vec3(1.,1.,.985), 1.-smoothstep(.036,.039,a));
  gl_FragColor = vec4(sky, 1.);
}`

function panorama() {
  const random = randomSequence(61)
  const geometry = new BufferGeometry()
  const positions: number[] = [], colors: number[] = []
  const point = (a: number, y: number, radius: number, color: Color) => {
    positions.push(radius * Math.sin(a), y, -radius * Math.cos(a))
    colors.push(color.r, color.g, color.b)
  }
  const peaks = ['#9ac2ce', '#68aab6', '#4a9199']
  for (let band = 0; band < 3; band++) {
    const shade = new Color(peaks[band]), haze = new Color('#c5e1d9')
    const n = 420, r = 330 - band * 47
    const ridge = (i: number) => {
      const a = i * Math.PI * 2 / n
      const h = 0.21 - 0.029 * band + 0.051 * Math.sin(a * 8 + band * 4)
        + 0.048 * Math.sin(a * 16 - band * 5) + 0.012 * Math.sin(a * 39 + band)
        + 0.004 * Math.cos(95 * a) + 0.004 * Math.sin(a * 146)
      return { a, h: h * r }
    }
    for (let i = 0; i < n; i++) {
      const a = ridge(i), b = ridge(i+1)
      const c = shade.clone().lerp(haze, random() * 0.018 + 0.03)
      point(a.a, a.h, r, c)
      point(a.a, -24, r, haze)
      point(b.a, -24, r, haze)
      point(b.a, -24, r, haze)
      point(b.a, b.h, r, c)
      point(a.a, a.h, r, c)
    }
  }
  const puff = new IcosahedronGeometry(1, 1).getAttribute('position')
  for (let i = 0; i < 38; i++) {
    const a = i * 2.4
    const cx = 392 * Math.sin(a), cz = -392 * Math.cos(a)
    const base = 52 + random() * 131
    const cy = Math.cos(a) > 0.944 && Math.sin(a) < 0.08 ? base - 50 : base
    const width = 21 + random() * 38
    const warm = new Color('#fffcee'), cool = new Color('#ffdfbf')
    for (let j = 0; j < 9; j++) {
      const t = j / 4 - 1, dx = width * t, h = (1 - Math.abs(t)) * 0.68 + 0.26
      const ry = width * (0.15 + random() * 0.45) * h
      const rx = width * (0.27 + random() * 0.42)
      for (let k = 0; k < puff.count; k++) {
        const px = dx + puff.getX(k) * rx, pz = puff.getZ(k) * rx
        const y = Math.max(-4 - ry * 0.11, puff.getY(k) * ry + ry * 0.24)
        const c = cool.clone().lerp(warm, smooth(-5, 13, y))
        positions.push(cx + px * Math.cos(a) - pz * Math.sin(a), cy + y, cz + px * Math.sin(a) + pz * Math.cos(a))
        colors.push(c.r, c.g, c.b)
      }
    }
  }
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  return geometry
}

function Swallows() {
  const group = useRef<Group>(null!)
  const wings = useMemo(() => {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute([
      0,0,0, .48,.26,0, .27,.04,-.22, 0,0,0, .27,.04,-.22, 0,-.12,-.14,
      .48,.26,0, .27,.04,-.22, 1.05,.05,.33,
      0,0,0, -.48,.26,0, -.27,.04,-.22, 0,0,0, -.27,.04,-.22, 0,-.12,-.14,
      -.48,.26,0, -.27,.04,-.22, -1.05,.05,.33,
    ], 3))
    return g
  }, [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    group.current.position.x = 8 + 36 * Math.sin(t * 0.055)
    for (let i = 0; i < group.current.children.length; i++) {
      const bird = group.current.children[i] as Mesh
      bird.rotation.z = Math.sin(i + t * 0.73) * 0.34
      bird.scale.y = 0.7 + Math.sin(i * 2 + t * 4.6)
    }
  })
  return <group ref={group} position={[0, 31, -36]}>
    {[[0,0,0],[3.3,1,1],[7.2,1,-2],[-4,-1,-5],[5,-1.3,3],[10,2.9,-4]].map(([x,y,z],i) =>
      <mesh key={i} position={[x,y,z]} geometry={wings} scale-x={i % 2 ? 0.68 : 0.87}>
        <meshBasicMaterial color="#254453" side={DoubleSide} />
      </mesh>)}
  </group>
}

export function Sky() {
  const group = useRef<Group>(null!)
  const hills = useMemo(panorama, [])
  useFrame(({ camera }) => { group.current.position.copy(camera.position) })
  return <>
    <group ref={group}>
      <mesh renderOrder={-2}>
        <sphereGeometry args={[540, 32, 16]} />
        <shaderMaterial vertexShader={skyVertex} fragmentShader={skyFragment} side={BackSide} depthWrite={false} />
      </mesh>
      <mesh geometry={hills} renderOrder={-1}>
        <meshBasicMaterial vertexColors side={DoubleSide} fog={false} />
      </mesh>
    </group>
    <Swallows />
  </>
}
````

### src/Structures.tsx

````tsx
import { useMemo } from 'react'
import { Detailed } from '@react-three/drei'
import { BufferGeometry, CanvasTexture, Color, DoubleSide, Float32BufferAttribute, SRGBColorSpace, Vector3 } from 'three'

type Point = [number, number, number]
const tau = Math.PI * 2
const gold = '#ffc24f'
const lacquer = '#a03622'

// Gộp các mặt phẳng vào một lưới, lưu màu theo từng đỉnh.
class Facets {
  distant = false
  positions: number[] = []
  colors: number[] = []
  tint = new Color()

  face(color: string, ...points: Point[]) {
    const { r, g, b } = this.tint.set(color)
    for (let i = 2; i < points.length; i++) {
      this.positions.push(...points[0], ...points[i - 1], ...points[i])
      this.colors.push(r, g, b, r, g, b, r, g, b)
    }
  }

  join(color: string, a: Point[], b: Point[]) {
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length
      this.face(color, a[i], a[j], b[j], b[i])
    }
  }

  box(color: string, x: number, y: number, z: number, w: number, h: number, d: number) {
    const outline = (v: number): Point[] => [
      [x-w/2, v, z-d/2], [x-w/2, v, z+d/2], [x+w/2, v, z+d/2], [x+w/2, v, z-d/2],
    ]
    const top = outline(y+h/2), bottom = outline(y-h/2)
    this.join(color, top, bottom)
    this.face(color, ...top)
    this.face(color, ...bottom.reverse())
  }

  rod(color: string, a: Point, b: Point, radius: number, end = radius, sides = 6) {
    if (this.distant) sides = 4
    const axis = new Vector3().subVectors(new Vector3(...b), new Vector3(...a)).normalize()
    const u = new Vector3(0, 0, 1)
    if (Math.abs(axis.z) > 0.9) u.set(1, 0, 0)
    u.cross(axis).normalize()
    const v = new Vector3().crossVectors(axis, u)
    const ring = (p: Point, r: number) => Array.from({ length: sides }, (_, i): Point => {
      const t = i * tau / sides
      return new Vector3(...p).addScaledVector(u, r*Math.cos(t)).addScaledVector(v, r*Math.sin(t)).toArray()
    })
    const start = ring(a, radius), finish = ring(b, end)
    this.join(color, start, finish)
    if (this.distant) return
    this.face(color, ...start.reverse())
    this.face(color, ...finish)
  }

  build() {
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new Float32BufferAttribute(this.positions, 3))
    geometry.setAttribute('color', new Float32BufferAttribute(this.colors, 3))
    geometry.computeVertexNormals()
    return geometry
  }
}

// Hệ tọa độ cục bộ của mỗi mặt tháp.
function side(x: number, index: number) {
  const dx = [1, 0, -1, 0][index], dz = [0, 1, 0, -1][index]
  return (u: number, y: number, d: number): Point => [x+u*dx+d*dz, y, d*dx-u*dz]
}

function roof(mesh: Facets, x: number, y: number, span: number, ridge: number, scale: number) {
  for (let i = 0; i < 4; i++) {
    const at = side(x, i)
    const point = (u: number, t: number, offset = 0): Point => {
      const lift = 1.16*(1-t)**2 + 0.55*t*t*u**4
      return at((span*t + (i%2 ? 0 : ridge))*u, y+scale*(lift+offset), span*t + (i%2 ? ridge : 0))
    }
    const count = (i%2 || !ridge ? 12 : 20) / (mesh.distant ? 2 : 1)
    const rows = mesh.distant ? 2 : 4
    for (let n = 0; n < count; n++) {
      const a = 2*n/count-1, b = 2*(n+1)/count-1
      for (let k = 0; k < rows; k++) {
        const t = k/rows, next = (k+1)/rows
        const tile = n%2 ? '#d55225' : '#ed672c'
        if (k === 0 && (i%2 || !ridge)) {
          mesh.face(tile, point(a,0), point(a,next), point(b,next))
        } else {
          mesh.face(tile, point(a,t), point(a,next), point(b,next), point(b,t))
        }
      }
      mesh.face(gold, point(a,1), point(b,1), point(b,1,-0.085), point(a,1,-0.085))
      mesh.face(lacquer, point(a,1,-0.085), point(b,1,-0.085), point(b,1,-0.21), point(a,1,-0.21))
      mesh.face('#763421', point(a,1,-0.21), point(b,1,-0.21), point(b,0.5,-0.33), point(a,0.5,-0.33))
    }
    for (let k = 0; k < rows; k++) {
      mesh.rod('#ffa02d', point(1,k/rows,0.04), point(1,(k+1)/rows,0.04), 0.078*scale)
    }
    mesh.rod(gold, point(1,1,0.04), point(1,1.085,0.42), 0.1*scale, 0.012)
  }
  if (ridge) {
    mesh.rod(gold, [x-ridge,y+1.18,0], [x+ridge,y+1.18,0], 0.1)
    for (const s of [-1,1]) mesh.rod(gold,[x+s*ridge,y+1.18,0],[x+s*(ridge+0.42),y+1.52,0],0.13,0.025)
  }
}

function pagodaGeometry(distant: boolean) {
  const mesh = new Facets()
  mesh.distant = distant
  mesh.box('#b8956d', 3,-0.88,0, 12.1,2.64,5.66)
  mesh.box('#f3d69f', 3,0.51,0, 12.3,0.16,5.8)
  for (let i = 0; i < 4; i++) mesh.box('#e9c597', 0,0.45-i*0.14,3+i*0.29, 2.65,0.16,0.3)
  for (let i = 0; i < 5; i++) {
    const s = 1-i*0.08, r = 1.66*s, y = 0.6+i*2.3
    mesh.box('#ffebb9',0,y+1.12,0, 2*r,2.28,2*r)
    mesh.box(lacquer,0,y+0.03,0, 2*r+0.42,0.16,2*r+0.42)
    mesh.box('#f9cb74',0,y+0.15,0, 2*r+0.48,0.09,2*r+0.48)
    for (let j = 0; j < 4; j++) {
      const at = side(0,j)
      for (const u of [-r, 0.55*s, -0.55*s]) {
        mesh.rod(lacquer,at(u,y+0.19,r),at(u,y+2.11,r),0.114*s)
        mesh.rod(gold,at(u,y+1.79,r),at(u,y+1.98,r),0.13*s,0.21*s)
      }
      for (const [d, w, color] of [[0.01,0.45,'#d78939'], [0.03,0.36,'#49252a']] as const) {
        const arch = [at(w*s,y+0.2,r+d)]
        for (let k = 0; k <= 8; k += distant ? 4 : 1) {
          const a = k*Math.PI/8
          arch.push(at(w*s*Math.cos(a),y+1.19+w*s*Math.sin(a),r+d))
        }
        mesh.face(color,...arch,at(-w*s,y+0.2,r+d))
      }
      for (const u of [-1,1]) {
        mesh.face('#ae4328',at(u*1.08*s,y+1.45,r+0.02),at((u*1.08+0.2)*s,y+1,r+0.02),
          at(u*1.08*s,y+0.55,r+0.02),at((u*1.08-0.2)*s,y+1,r+0.02))
      }
    }
    roof(mesh,0,y+2.06,2.85*s,0,s)
  }

  const spire = [[12.55,0.45],[12.88,0.65],[13.05,0.32],[13.42,0.43],[13.91,0.22],
    [14,0.37],[14.15,0.18],[14.23,0.29],[14.38,0.15],[15.37,0.02]]
  for (let i = 1; i < spire.length; i++) {
    const [y,r] = spire[i-1], [next, radius] = spire[i]
    mesh.rod(gold,[0,y,0],[0,next,0],r,radius,8)
  }
  mesh.box('#ffe4ae',5.85,2.23,0, 5.4,3.28,2.96)
  for (const z of [-1.93,1.93]) {
    for (let k = -2; k <= 2; k++) {
      const x = 5.85+k*1.32
      mesh.rod(lacquer,[x,0.58,z],[x,2.65,z],0.125)
      mesh.rod(gold,[x,2.42,z],[x,2.68,z],0.14,0.29)
      if (k < 2) mesh.box('#8c2d1f',x+0.66,1.48,z*0.77,0.93,1.79,0.07)
    }
  }
  roof(mesh,5.85,2.76,2.58,1.03,1)
  roof(mesh,5.85,3.9,1.9,1.25,1)
  return mesh.build()
}

export function Pagoda() {
  const levels = useMemo(() => [pagodaGeometry(false), pagodaGeometry(true)], [])
  return <Detailed distances={[0, 68]} hysteresis={0.08}>
    {levels.map(geometry => <mesh key={geometry.uuid} geometry={geometry} castShadow receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </mesh>)}
  </Detailed>
}

function paintSign() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 320
  const ctx = canvas.getContext('2d')!
  const wood = ctx.createLinearGradient(0,0,0,320)
  for (const [t, color] of [[0,'#eaad64'],[0.045,'#985328'],[0.4,'#763818'],[0.88,'#8e4620'],[1,'#4b2313']] as const) {
    wood.addColorStop(t,color)
  }
  ctx.fillStyle = wood
  ctx.fillRect(0,0,1024,320)
  let seed = 73
  function random() {
    seed = (seed*16807)%2147483647
    return seed/2147483647
  }
  for (let i = 0; i < 265; i++) {
    const x = random()*1300-310, y = random()*320, w = random()*630+70
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.bezierCurveTo(x+w*0.3,y+random()*21-10,x+w*0.65,y-12,x+w,y+random()*9)
    ctx.strokeStyle = i%3 ? '#3914082b' : '#ffcf7c2d'
    ctx.lineWidth = 1+random()*4
    ctx.stroke()
  }
  for (const [x,y] of [[259,60],[767,271],[954,184]]) {
    for (let i = 1; i <= 5; i++) {
      ctx.beginPath()
      ctx.ellipse(x,y,16*i,4*i,0.05,0,tau)
      ctx.strokeStyle = '#411a0b70'
      ctx.stroke()
    }
  }

  ctx.shadowColor = '#371709'
  ctx.shadowOffsetY = 6
  ctx.fillStyle = '#ffd160'
  ctx.beginPath()
  for (const [x,y] of [[63,161],[167,81],[165,132],[302,132],[302,188],[165,188],[166,234]]) {
    ctx.lineTo(x,y)
  }
  ctx.fill()
  ctx.fillStyle = '#fff1c7'
  ctx.font = 'bold 166px Georgia, "Times New Roman", serif'
  ctx.textAlign = 'center'
  ctx.fillText('Núi Cấm',633,218,609)
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4
  return map
}

function postGeometry() {
  const mesh = new Facets()
  mesh.rod('#78401d',[0,-0.65,0],[0,2.39,0],0.162,0.127,8)
  mesh.rod('#c18a4b',[0,2.39,0],[0,2.47,0],0.127,0.061,8)
  for (let i = 0; i < 8; i++) {
    const x = Math.sin(i*2.4)*0.113
    mesh.face(i%2 ? '#96562e' : '#572811', [x,0.05+i*0.07,0.132], [x+0.016,0.44+i*0.04,0.139], [x,1.11,0.125])
  }
  for (const y of [1.29,2.16]) {
    for (let k = 0; k < 4; k++) {
      const a = y+0.043*k
      mesh.rod(k%2 ? '#d79a53' : '#f2c479',[0,a,0],[0,a+0.042,0],0.17,0.16,10)
    }
  }
  mesh.rod('#bd281d',[0,1.14,0],[0,1.26,0],0.168,0.16,8)
  mesh.rod('#fa4727',[0.1,1.19,0.1],[0.22,1.21,0.12],0.077,0.05)
  mesh.face('#e3381b',[0.15,1.2,0.1],[0.24,1.18,0.09],[0.34,0.91,0.18],[0.24,0.94,0.19])
  mesh.face('#bf1e11',[0.24,0.94,0.19],[0.34,0.91,0.18],[0.3,0.61,0.15],[0.21,0.71,0.15])
  mesh.face('#fd5035',[0.16,1.17,0.09],[0.2,1.23,0.1],[0.58,1.01,0.03],[0.51,0.91,0.02])
  return mesh.build()
}

function boardGeometry() {
  const mesh = new Facets()
  const corners = [[-1.025,-0.27],[-0.97,-0.32],[0.96,-0.32],[1.025,-0.25],[1.025,0.28],
    [0.99,0.32],[-0.98,0.32],[-1.025,0.25]]
  const face = corners.map(([x,y]): Point => [x,y,0.075])
  const back = corners.map(([x,y]): Point => [x,y,-0.075])
  mesh.join('#985729',back,face)
  mesh.face('#754019',...back.reverse())
  for (const x of [-0.914,0.914]) {
    for (const y of [-0.224,0.224]) {
      mesh.rod('#422614',[x,y,0.073],[x,y,0.086],0.036)
      mesh.rod('#c79043',[x,y,0.086],[x,y,0.098],0.029,0.021)
    }
  }
  const front = new Facets()
  front.face('#ffffff',...face)
  const surface = front.build()
  const uv: number[] = []
  for (let i = 0; i < front.positions.length; i+=3) {
    uv.push(front.positions[i]/2.05+0.5, front.positions[i+1]/0.64+0.5)
  }
  surface.setAttribute('uv',new Float32BufferAttribute(uv,2))
  return { board: mesh.build(), surface, map: paintSign() }
}

export function Waypost() {
  const post = useMemo(postGeometry, [])
  const { board, surface, map } = useMemo(boardGeometry, [])
  return <group>
    <mesh geometry={post} castShadow receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </mesh>
    <group position={[0,1.81,0.21]} rotation-z={0.036}>
      <mesh geometry={board} castShadow receiveShadow>
        <meshLambertMaterial vertexColors side={DoubleSide} />
      </mesh>
      <mesh geometry={surface} receiveShadow>
        <meshLambertMaterial map={map} />
      </mesh>
    </group>
  </group>
}
````

### src/Traveler.tsx

````tsx
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BoxGeometry, BufferAttribute, BufferGeometry, Color, CylinderGeometry, Group,
  MathUtils, Mesh, MeshStandardMaterial, Quaternion, SphereGeometry, Vector3,
} from 'three'

type Motion = { speed: number; grounded: boolean; vertical: number; paused: boolean }
type Point = [number, number, number]
type Section = [height: number, width: number, depth: number, z?: number, x?: number]
const TAU = Math.PI * 2
const skin = '#eaa070', shirt = '#fff0cb', scarf = '#e73c2b', leather = '#743c27'
const pants = '#28495a', brass = '#ffd17c', hair = '#30232a'

// Gộp mọi chi tiết cùng chuyển động vào một lưới, dùng chung vật liệu tô màu đỉnh.
class Part {
  private xyz: number[] = []
  private rgb: number[] = []

  private add(color: string, shape: BufferGeometry, [x, y, z]: Point) {
    shape.translate(x, y, z)
    const p = shape.getAttribute('position')
    const c = new Color(color)
    for (let i = 0; i < (shape.index?.count ?? p.count); i++) {
      const j = shape.index?.getX(i) ?? i
      this.xyz.push(p.getX(j), p.getY(j), p.getZ(j))
      this.rgb.push(c.r, c.g, c.b)
    }
    shape.dispose()
  }

  box(color: string, center: Point, size: Point) {
    this.add(color, new BoxGeometry(...size), center)
  }

  oval(color: string, center: Point, radii: Point, n = 8) {
    this.add(color, new SphereGeometry(1, n, 6).scale(...radii), center)
  }

  rod(color: string, a: Point, b: Point, radius: number, n = 7) {
    const start = new Vector3(...a)
    const dir = new Vector3(...b).sub(start)
    const mid = start.addScaledVector(dir, .5)
    const shape = new CylinderGeometry(radius, radius, dir.length(), n)
    shape.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.normalize()))
    this.add(color, shape, [mid.x, mid.y, mid.z])
  }

  // Các lát cắt đi từ đáy lên đỉnh. Số mũ nhỏ tạo tiết diện chữ nhật bo góc.
  loft(color: string, sections: Section[], n = 10, exponent = 1) {
    const c = new Color(color)
    const round = (x: number) => Math.sign(x) * Math.abs(x) ** exponent
    const rings = sections.map(([y, w, d, z = 0, x = 0]) =>
      Array.from({ length: n }, (_, i): Point => {
        const a = TAU * (i + .5) / n
        return [x + w * round(Math.cos(a)), y, z + d * round(Math.sin(a))]
      }))
    const tri = (a: Point, b: Point, d: Point) => {
      this.xyz.push(...a, ...b, ...d)
      for (let i = 0; i < 3; i++) this.rgb.push(c.r, c.g, c.b)
    }
    const bottom = rings[0], top = rings[rings.length - 1]
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      for (let k = 1; k < rings.length; k++) {
        const a = rings[k - 1], b = rings[k]
        tri(a[i], b[i], a[j])
        tri(a[j], b[i], b[j])
      }
      if (i > 0 && j > 0) {
        tri(bottom[0], bottom[i], bottom[j])
        tri(top[0], top[j], top[i])
      }
    }
  }

  mesh(material: MeshStandardMaterial, parent: Group | Mesh, pos: Point) {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.xyz), 3))
    g.setAttribute('color', new BufferAttribute(new Float32Array(this.rgb), 3))
    g.computeVertexNormals()
    const mesh = new Mesh(g, material)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.position.set(...pos)
    parent.add(mesh)
    return mesh
  }
}

function faceAndHat() {
  const head = new Part()
  head.oval(skin, [0, .145, -.022], [.165, .183, .16], 14)
  head.oval(hair, [0, .162, .044], [.184, .19, .153], 12)
  head.oval('#dc875e', [0, .102, -.174], [.022, .022, .018])
  head.oval('#903b34', [0, .063, -.161], [.028, .006, .006])
  for (const s of [-1, 1]) {
    head.oval(skin, [.161*s, .125, 0], [.028, .05, .034])
    head.oval(hair, [.144*s, .199, -.077], [.041, .104, .049])
    head.oval('#38202a', [.068*s, .133, -.166], [.016, .026, .012])
    head.oval('#fff2df', [.066*s, .143, -.176], [.005, .006, .004])
    head.oval('#ed8464', [.092*s, .095, -.148], [.026, .012, .008])
    head.rod(hair, [.046*s, .179, -.171], [.096*s, .181, -.148], .008)
    head.rod('#973336', [.215*s, .235, -.02], [.094*s, .007, -.074], .011)
    head.rod('#973336', [.094*s, .007, -.074], [0, -.012, -.09], .011)
  }
  for (let i = -2; i <= 2; i++) {
    head.oval('#39272a', [i*.06, .077 + Math.abs(i)*.012, .135 - i*i*.012], [.052, .089, .047])
  }

  // Nón lá, vành sẫm, các đường chỉ tròn và nan chạy từ chóp ra mép.
  head.loft('#9e402d', [[.222, .44, .44], [.236, .443, .443]], 32)
  head.loft('#f3ba63', [[.236, .443, .443], [.502, .01, .01]], 32)
  for (let i = 1; i <= 8; i++) {
    const r = .05 * i, y = .236 + (.443 - r) * .266 / .433
    head.loft(i === 8 ? '#b6753b' : '#dfa04e', [[y, r+.002, r+.002], [y+.004, r-.004, r-.004]], 32)
  }
  for (let i = 0; i < 16; i++) {
    const a = (i+.25)*TAU/16
    head.rod('#ffda88', [0, .509, 0], [.443*Math.cos(a), .236, .443*Math.sin(a)], .0025, 4)
  }
  head.loft('#b35834', [[.495, .026, .026], [.509, .012, .012]])
  return head
}

function shirtAndPack() {
  const body = new Part()
  body.loft(shirt, [[.036,.2,.144], [.103,.207,.151], [.258,.179,.124],
    [.425,.219,.142], [.508,.198,.12], [.546,.106,.084]], 12)
  body.rod(skin, [0,.498,0], [0,.61,0], .088)
  body.loft('#af2221', [[.462,.115,.084,-.073], [.516,.2,.164], [.563,.143,.133]], 12)
  body.loft(scarf, [[.502,.194,.159,-.01], [.543,.19,.176], [.583,.139,.132]], 12)
  body.oval('#ff5631', [-.153,.535,.096], [.061,.052,.06])
  body.loft(leather, [[.14,.174,.074,.19], [.184,.216,.105,.19],
    [.455,.197,.096,.185], [.49,.157,.081,.175]], 12, .4)
  body.loft('#c47a3c', [[.182,.185,.106,.202], [.209,.2,.114,.202],
    [.424,.19,.103,.2], [.478,.166,.092,.199]], 12, .4)
  body.loft('#8c4829', [[.34,.17,.042,.295], [.39,.195,.047,.292], [.471,.17,.028,.27]], 12, .4)
  body.loft('#e1984e', [[.354,.17,.042,.3], [.396,.194,.051,.29], [.485,.166,.034,.26]], 12, .4)
  body.box('#864326', [0,.262,.319], [.211,.133,.066])
  body.box('#dc8949', [0,.272,.326], [.195,.097,.062])
  body.box('#f4b360', [0,.307,.36], [.199,.036,.016])
  body.oval(brass, [0,.291,.37], [.013,.013,.005])
  body.box('#784334', [0,.413,.344], [.05,.049,.01])
  body.oval(brass, [0,.413,.35], [.015,.015,.005])
  body.rod('#237373', [-.262,.137,.26], [.262,.137,.26], .084, 12)
  for (const s of [-1, 1]) {
    body.rod(leather, [.16*s,.477,.17], [.153*s,.507,-.084], .034)
    body.rod(leather, [.153*s,.507,-.084], [.133*s,.353,-.123], .031)
    body.rod(leather, [.133*s,.353,-.116], [.18*s,.194,.032], .028)
    body.box(brass, [.134*s,.359,-.154], [.052,.032,.014])
    body.box(leather, [.137*s,.358,.338], [.038,.151,.027])
    body.box(brass, [.137*s,.343,.354], [.05,.046,.011])
    body.box('#7a3923', [.137*s,.343,.361], [.03,.022,.009])
    body.rod('#53aca0', [.245*s,.137,.26], [.264*s,.137,.26], .086, 12)
    body.rod('#1c5657', [.265*s,.137,.26], [.268*s,.137,.26], .055, 12)
    body.rod('#5eb8a3', [.269*s,.137,.26], [.27*s,.137,.26], .035, 12)
    body.rod(leather, [.142*s,.137,.26], [.18*s,.137,.26], .091, 12)
    body.box(brass, [.161*s,.144,.351], [.04,.022,.008])
  }
  return body
}

const legLength = .356
function createRig() {
  const material = new MeshStandardMaterial({ vertexColors: true, roughness: .88 })
  const pelvis = new Part()
  pelvis.oval(pants, [0,.034,0], [.195,.121,.14])
  const root = new Group()
  const hips = pelvis.mesh(material, root, [0,.821,0])
  const chest = shirtAndPack().mesh(material, hips, [0,0,0])
  const head = faceAndHat().mesh(material, chest, [0,.565,0])
  const tail = new Part()
  tail.loft(scarf, [[-.38,.056,.009,.064], [-.241,.065,.014,.01], [-.112,.049,.014,.024], [0,.032,.013]])
  tail.loft('#ffbd54', [[-.351,.06,.012,.053], [-.336,.062,.013,.047]])
  tail.loft('#be2924', [[-.286,.046,.01,-.015,.073], [-.142,.044,.01,-.038,.032], [0,.03,.013]])
  const ribbon = tail.mesh(material, chest, [-.158,.54,.14])
  const sides = [-1, 1].map(s => {
    const thigh = new Part(), shin = new Part(), shoe = new Part()
    thigh.loft(pants, [[-.436,.033,.04], [-.395,.082,.085], [-.322,.092,.101],
      [-.134,.107,.119], [.051,.094,.111]])
    shin.loft(pants, [[-.295,.063,.067], [-.211,.073,.074], [-.111,.093,.094],
      [.022,.083,.087], [.069,.047,.049]])
    shin.loft('#517481', [[-.286,.082,.088], [-.222,.086,.089]])
    shin.rod('#f4deb3', [0,-.35,0], [0,-.282,0], .065)
    shoe.loft('#432a27', [[-.112,.085,.141,-.049], [-.077,.093,.152,-.05]], 10, .57)
    shoe.loft('#a3572b', [[-.077,.092,.151,-.05], [-.029,.087,.141,-.043],
      [.007,.081,.092], [.061,.079,.081]], 10, .57)
    shoe.rod(leather, [0,.023,0], [0,.063,0], .089, 10)
    for (let i = 0; i < 3; i++) {
      shoe.rod('#ffd389', [-.041,-.017+i*.017,-.137+i*.021], [.041,-.017+i*.017,-.137+i*.021], .005)
    }
    const hip = thigh.mesh(material, hips, [.104*s,0,0])
    const knee = shin.mesh(material, hip, [0,-legLength,0])
    const foot = shoe.mesh(material, knee, [0,-legLength,0])
    foot.rotation.y = -.088 * s

    const sleeve = new Part(), arm = new Part()
    sleeve.rod(skin, [0,-.279,0], [0,-.146,0], .059)
    sleeve.loft(shirt, [[-.21,.091,.093], [-.091,.104,.111], [.022,.094,.095], [.064,.046,.061]])
    sleeve.rod('#e5c995', [0,-.217,0], [0,-.18,0], .101, 10)
    arm.loft(skin, [[-.221,.041,.047], [-.048,.063,.065], [.019,.056,.056], [.049,.03,.032]])
    arm.oval(skin, [0,-.255,0], [.05,.075,.064])
    arm.oval(skin, [-.021*s,-.23,-.046], [.023,.04,.03])
    arm.rod(s === -1 ? leather : '#db5033', [0,-.208,0], [0,-.179,0], .059, 10)
    const shoulder = sleeve.mesh(material, chest, [.207*s,.441,0])
    const elbow = arm.mesh(material, shoulder, [0,-.27,0])
    return { s, hip, knee, foot, shoulder, elbow }
  })
  return { root, hips, chest, head, ribbon, sides, material }
}

export function Traveler({ motion }: { motion: Motion }) {
  const rig = useMemo(createRig, [])
  const state = useRef({ time: 0, phase: 0, walk: 0, air: 0 })
  useEffect(() => () => {
    rig.root.traverse(obj => { if (obj instanceof Mesh) obj.geometry.dispose() })
    rig.material.dispose()
  }, [rig])

  useFrame((_, dt) => {
    if (motion.paused) return
    const { hips, chest, head, ribbon, sides } = rig
    const anim = state.current
    const run = MathUtils.smoothstep(motion.speed, 3, 7)
    anim.time += dt
    anim.walk = MathUtils.damp(anim.walk, Math.min(motion.speed/1.8, 1), 14, dt)
    anim.air = MathUtils.damp(anim.air, motion.grounded ? 0 : 1, 19, dt)
    anim.phase += dt * TAU * (1 + motion.speed*.17) * anim.walk * (1-anim.air)
    const { phase, walk, air, time } = anim
    const stride = walk * (1-air), swing = Math.cos(phase) * stride
    const breath = Math.sin(time*2.6)
    hips.position.y = .821 - (.044+.043*run)*swing*swing + .008*run*stride + air*.025
    chest.position.y = .006*breath
    chest.rotation.set(-.018 - .07*walk - .115*run - air*.035, .142*swing, .027*stride*Math.sin(phase))
    head.rotation.set(-.048 + .018*breath + .077*run, .11*Math.sin(time*.86)*(1-walk)-.105*swing, 0)
    ribbon.rotation.set(-.65-.76*walk+.09*Math.sin(time*5), .042*Math.cos(time*6), -1.07+.16*Math.sin(time*3))

    // Động học nghịch giúp bàn chân trụ đặt đúng mặt đất trong từng bước đi.
    for (const {s, hip, knee, foot, shoulder, elbow} of sides) {
      const step = swing*s
      const lift = Math.max(0, -Math.sin(phase)*s) * stride
      const toe = .15*step - (.56+.4*run)*lift - air*(s === 1 ? 1 : .31)
      const forward = (.255+.11*run)*step - .11*lift + air*(s === 1 ? -.235 : .24)
      const height = hips.position.y - .112 - (.171+.13*run)*lift - Math.abs(toe)*.079 - air*(s === 1 ? .145 : .246)
      const bend = Math.acos(Math.min(1, Math.hypot(forward, height)/(2*legLength)))
      hip.rotation.x = Math.atan2(forward,height) + bend
      knee.rotation.x = -2*bend
      foot.rotation.x = toe - hip.rotation.x + 2*bend
      shoulder.rotation.x = -(.49+.27*run)*step - .12 - .28*run + air*s*.72
      shoulder.rotation.z = s*(.18 + .03*breath + .067*run + air*(motion.vertical < 0 ? .86 : .44))
      elbow.rotation.x = .225 + .32*walk + .8*run + air*(.46 - .38*run)
    }
  })
  return <primitive object={rig.root} />
}
````

### src/World.tsx

````tsx
import { Suspense, useLayoutEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { DirectionalLight, PCFSoftShadowMap, Vector3 } from 'three'
import { Sky } from './Sky'
import { Ground } from './Ground'
import { Player, Obstacles } from './Player'
import { Flora } from './Flora'
import { Scenery } from './Scenery'
import { location, useGame } from './game'
import { goal, heightAt, spawnY } from './terrain'

function Sun() {
  const light = useRef<DirectionalLight>(null!)
  const quality = useGame(s => s.quality)
  const size = quality === 'high' ? 2048 : 1024
  const gl = useThree(s => s.gl)
  useLayoutEffect(() => {
    gl.shadowMap.enabled = quality !== 'low'
    gl.shadowMap.type = PCFSoftShadowMap
    const shadow = light.current.shadow
    shadow.map?.dispose()
    shadow.map = null
    shadow.mapSize.set(size, size)
  }, [gl, quality, size])
  useFrame(() => {
    const sun = light.current
    const x = Math.round(location.x), z = Math.round(location.z - 5)
    const y = Math.round(location.y)
    sun.position.set(x - 32, y + 27, z - 16)
    sun.target.position.set(x, y, z)
    sun.target.updateMatrixWorld()
  })
  return <>
    <hemisphereLight args={['#fff9f3', '#efd8bb', 1.89]} />
    <directionalLight ref={light} color="#fff2ce" intensity={2.46} castShadow={quality !== 'low'}
      shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={20} shadow-camera-bottom={-20}
      shadow-camera-near={1} shadow-camera-far={85} shadow-bias={-0.00032} shadow-normalBias={0.018} />
  </>
}

const destination = new Vector3(goal.x, heightAt(goal.x, goal.z) + 2.6, goal.z)
const projected = new Vector3()
function Waypoint() {
  useFrame(({ camera, size }) => {
    const pin = document.getElementById('destination')
    if (!pin) return
    projected.copy(destination).project(camera)
    const visible = Math.abs(projected.x) < 0.93 && Math.abs(projected.y) < 0.86 && projected.z < 1
    pin.style.display = visible ? 'flex' : 'none'
    if (visible) {
      const x = (1 + projected.x) * size.width * 0.5, y = (1 - projected.y) * size.height * 0.5
      pin.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-100%)'
      const value = location.meters + ' m'
      if (pin.lastElementChild!.textContent !== value) pin.lastElementChild!.textContent = value
    }
  })
  return null
}

export function World() {
  const quality = useGame(s => s.quality)
  const paused = useGame(s => !!s.panel)
  const dpr = { low: 0.76, medium: 1.0, high: 1.5 }[quality]
  return <Canvas shadows flat dpr={[0.7, dpr]} frameloop={paused ? 'demand' : 'always'}
    camera={{ fov: 58, near: 0.05, far: 620, position: [0, spawnY + 3, 43.6] }}
    gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}>
    <color attach="background" args={['#9ed7dc']} />
    <fog attach="fog" args={['#9bdae4', 11, 203]} />
    <Suspense fallback={null}>
      <Physics timeStep={1 / 60} updatePriority={-1} paused={paused} colliders={false}>
        <Ground />
        <Obstacles />
        <Player />
      </Physics>
      <Sky />
      <Sun />
      <Scenery />
      <Flora quality={quality} />
      <Waypoint />
    </Suspense>
  </Canvas>
}
````

### src/game.ts

````ts
import { create } from 'zustand'
import { goal, spawnY, start } from './terrain'

export type Panel = 'pause' | 'guide' | 'map' | 'settings' | 'arrived' | null
export type Quality = 'low' | 'medium' | 'high'
export const touchDevice = () => matchMedia('(pointer: coarse)').matches
const key = 'that-son:settings:1'
function readQuality(): Quality {
  try {
    const value = localStorage.getItem(key)
    if (value === 'low' || value === 'medium' || value === 'high') return value
  } catch { /* Chơi tiếp nếu trình duyệt chặn lưu trữ. */ }
  return touchDevice() ? 'medium' : 'high'
}

export const defaults = { yaw: 0, pitch: 0.025, distance: 5.35 }
export const view = { ...defaults }
export const input = {
  keys: new Set<string>(), stickX: 0, stickY: 0, running: false, jump: false, reset: false,
}
export function clearInput() {
  input.keys.clear()
  input.stickX = input.stickY = 0
  input.running = input.jump = false
}

export const location = {
  ...start, y: spawnY, yaw: 0, meters: Math.round(Math.hypot(goal.x - start.x, goal.z - start.z)),
}

type Game = {
  panel: Panel
  ready: boolean
  quality: Quality
  reached: boolean
  showKeys: boolean
  open: (panel: Panel) => void
  setQuality: (quality: Quality) => void
  restart: () => void
}

export const useGame = create<Game>((set) => ({
  panel: null, ready: false, quality: readQuality(), reached: false, showKeys: true,
  open(panel) {
    clearInput()
    set({ panel })
  },
  setQuality(quality) {
    try { localStorage.setItem(key, quality) } catch { /* Chỉ lưu trong phiên hiện tại. */ }
    set({ quality })
  },
  restart() {
    clearInput()
    input.reset = true
    set({ panel: null, reached: false })
  },
}))

export function turn(dx: number, dy: number) {
  view.yaw += dx * 0.005
  view.pitch = Math.min(1.04, Math.max(-0.26, view.pitch + dy * 0.004))
}

export function handleKeys() {
  const move = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE', 'ShiftLeft', 'ShiftRight',
    'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight', 'Space']
  function keydown(e: KeyboardEvent) {
    if (e.metaKey || e.altKey || e.ctrlKey) return
    const { ready, panel, open, restart, showKeys } = useGame.getState()
    if (!ready) return
    if (e.code === 'Escape' && !e.repeat) {
      open(panel ? null : 'pause')
      return
    }
    if (!e.repeat && (e.code === 'KeyM' || e.code === 'KeyH')) {
      const name = e.code === 'KeyM' ? 'map' : 'guide'
      open(panel === name ? null : name)
    }
    if (panel) return
    if (e.code === 'KeyR' && !e.repeat) restart()
    if (e.code === 'KeyK' && !e.repeat) useGame.setState({ showKeys: !showKeys })
    if (move.includes(e.code)) {
      e.preventDefault()
      if (!e.repeat && e.code === 'Space') input.jump = true
      input.keys.add(e.code)
    }
  }
  function keyup(e: KeyboardEvent) { input.keys.delete(e.code) }
  function blur() {
    const game = useGame.getState()
    clearInput()
    if (game.ready && !game.panel) game.open('pause')
  }
  function visibility() { if (document.hidden) blur() }
  window.addEventListener('keydown', keydown)
  window.addEventListener('keyup', keyup)
  window.addEventListener('blur', blur)
  document.addEventListener('visibilitychange', visibility)
  return () => {
    window.removeEventListener('keydown', keydown)
    window.removeEventListener('keyup', keyup)
    window.removeEventListener('blur', blur)
    document.removeEventListener('visibilitychange', visibility)
  }
}
````

### src/main.tsx

````tsx
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/lora'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/600.css'
import './style.css'
import { World } from './World'
import { Hud } from './Hud'

createRoot(document.getElementById('root')!).render(<><World /><Hud /></>)
````

### src/style.css

````css
:root {
  font-family: 'Be Vietnam Pro', sans-serif;
  color: #fff9e6;
  background: #142f2a;
  font-synthesis: none;
  --serif: 'Lora Variable', Georgia, serif;
  --gold: #ffdc88;
  --pad: clamp(20px, 2.42vw, 46px);
  --top: max(var(--pad), env(safe-area-inset-top));
  --left: max(var(--pad), env(safe-area-inset-left));
  --right: max(var(--pad), env(safe-area-inset-right));
  --bottom: max(var(--pad), env(safe-area-inset-bottom));
}
* { margin: 0; box-sizing: border-box; -webkit-tap-highlight-color: transparent }
body, #root { width: 100%; height: 100vh; height: 100dvh; overflow: hidden; user-select: none; overscroll-behavior: none }
button, kbd { font: inherit; color: inherit }
button { cursor: pointer; background: none; padding: 0; border: none; touch-action: manipulation }
button:focus-visible { outline: 3px solid #ffe391; outline-offset: 3px }
h1, h2 { font-family: var(--serif); line-height: 1.23 }
.loader, .hud, .look { position: absolute; inset: 0; touch-action: none }
.loader {
  display: grid; justify-items: center; align-content: center; gap: 14px;
  background: radial-gradient(ellipse at 50% 70%, #315444, #102823);
}
.loader p { font-size: 14px; color: var(--gold) }
.loader .emblem { animation: glow 1.5s infinite alternate ease-in-out }
@keyframes glow { to { filter: drop-shadow(0 0 14px #ffdd8380) } }
.hud {
  pointer-events: none;
  background: linear-gradient(180deg,#0b262f63,transparent 16%),
    radial-gradient(ellipse 40% 37% at top left, #00182085, transparent),
    linear-gradient(0deg, #1d21195c, transparent 15%);
  text-shadow: 0 2px 5px #142923a6, 0 1px 2px #15242180;
}
.hud button, .stick, .look { pointer-events: auto }
.look { cursor: grab }
.look:active { cursor: grabbing }
header { position: absolute; top: calc(var(--top) - 5px); left: calc(var(--left) - 4px); display: flex; gap: 12px; align-items: center }
.emblem { width: 68px; filter: drop-shadow(0 3px 4px #00150957) }
h1 { font-size: clamp(22px, 2.14vw, 36px); letter-spacing: -.035em; font-weight: 700 }
.place { display: flex; align-items: center; gap: 6px; font-size: 14px; margin-top: 5px; font-weight: 600 }
.place svg { color: var(--gold); filter: drop-shadow(0 1px 2px #19312399) }
em { display: inline-block; width: 5px; height: 5px; transform: rotate(45deg); background: var(--gold); margin-inline: 4px }
.objective {
  position: absolute; top: calc(var(--top) + 87px); left: 0;
  background: linear-gradient(90deg, #112927b5, #122f25ac 42%, #15312980 66%, transparent);
  display: flex; align-items: center; gap: 13px; padding: 12px 90px 13px var(--left);
}
.objective::before, .objective::after {
  position: absolute; content: ''; inset: 0 0 auto 0; height: 1px;
  background: linear-gradient(90deg, #ffe09624, #ffe09699 25%, #ffe09650 55%, transparent);
}
.objective::after { inset: auto 0 0 0 }
.objective .diamond { width: 27px; filter: drop-shadow(0 0 7px #ffb73370) }
.objective h2 { font-size: 19px; font-weight: 700; color: var(--gold); letter-spacing: -.015em }
.objective p { font-size: 14px; margin-top: 4px; font-weight: 400 }
#destination {
  position: absolute; top: 0; left: 0; display: none;
  flex-direction: column; align-items: center; gap: 3px; will-change: transform;
}
#destination .diamond { width: 31px; filter: drop-shadow(0 1px 3px #36240e9c) drop-shadow(0 0 8px #ffca32); animation: drift 2s infinite alternate ease-in-out }
#destination span { font-size: 14px; font-weight: 600; text-shadow: 0 1px 2px #030d06, 0 0 5px #362504; color: white }
#destination::after { content: ''; height: 23px; width: 2px; background: linear-gradient(#ffe184,transparent); box-shadow: 0 -4px 14px #fff096 }
@keyframes drift { to { transform: translateY(-5px) } }
nav { position: absolute; right: var(--right); top: var(--top); display: flex; gap: 13px }
.icon, .touch button {
  background: #112f2dc7; color: #fff6da; border: 1.5px solid #f9dda5ca;
  border-radius: 50%; width: 48px; height: 48px; display: grid; place-items: center;
  box-shadow: 0 3px 7px #0f271c44, inset 0 0 0 3px #152b2940;
  transition: color .2s, background .2s, transform .2s;
}
.icon svg { width: 22px; stroke-width: 1.9 }
.icon:hover, .icon:focus-visible, .touch button:active { background: #214333; color: #ffdf8c; transform: scale(1.07) }
.icon:active { transform: scale(.93) }
.compass {
  width: min(27vw, 380px); position: absolute; top: calc(var(--top) - 5px); left: 50%; transform: translateX(-50%);
  overflow: hidden; height: 62px; mask-image: linear-gradient(90deg, transparent, black 17%, black 83%, transparent);
  filter: drop-shadow(0 1px 3px #0c252657);
}
.compass-strip { left: 50%; display: flex; align-items: end; position: absolute; top: 0; height: 34px; border-bottom: 1px solid #fff8d082 }
.compass-strip span { display: grid; position: relative; width: 13px; flex-shrink: 0; justify-items: center; transform: translateX(-50%) }
.compass-strip span::after { content: ''; width: 1px; height: 5px; background: #fff5dabb }
.compass-strip .middle::after { height: 9px; background: #fff5da }
.compass-strip .cardinal::after { height: 7px; width: 2px; background: var(--gold) }
.compass-strip b { position: absolute; bottom: 10px; font-size: 15px; font-weight: 600; left: 50%; transform: translateX(-50%) }
.compass-strip .cardinal:nth-child(18n + 1) b { font-size: 18px; color: var(--gold) }
.compass i { position: absolute; left: calc(50% - 6px); top: 37px; width: 12px; height: 10px; background: var(--gold); clip-path: polygon(50% 0,100% 100%,50% 78%,0 100%) }
.minimap {
  position: absolute; left: var(--left); bottom: var(--bottom);
  width: clamp(125px, 12.3vw, 186px); aspect-ratio: 1;
  border-radius: 50%; padding: 5px; background: #223c2e; border: 2px solid #ffe5aa;
  box-shadow: 0 0 0 2px #16241b82, 0 3px 13px #14261a85; transition: transform .22s;
}
.minimap::after { content: ''; position: absolute; inset: 5px; border-radius: 50%; box-shadow: inset 0 0 15px #133524b3; border: 1px solid #d2b973 }
.minimap:hover { transform: scale(1.035) }
.minimap canvas { display: block; width: 100%; height: 100%; border-radius: 50% }
.minimap kbd { position: absolute; bottom: 0; right: 3%; background: #172e25f2; border-color: #edd396 }
.north { color: #ffdf88; position: absolute; top: -12px; left: 50%; transform: translateX(-50%); font: 700 14px var(--serif);
  background: #172e25; border: 1px solid #f8cf78; border-radius: 50%; width: 26px; height: 26px; display: grid; place-items: center; z-index: 1 }
.hints { position: absolute; right: var(--right); bottom: var(--bottom); display: flex; align-items: center; gap: 23px; font-size: 14px; font-weight: 600 }
.hints>span, .keys { display: inline-flex; align-items: center; gap: 9px }
.keys { gap: 3px; filter: drop-shadow(0 1px 3px #1a1d125c) }
kbd {
  display: inline-grid; height: 26px; min-width: 26px; padding-inline: 5px; place-items: center;
  font-size: 13px; font-weight: 600; line-height: 1; border-radius: 6px; background: #192f27ab;
  color: #fff8e1; border: 1px solid #fff9decc; border-bottom-width: 2px;
}
.touch, .touch-guide { display: none }
.panel {
  max-height: calc(100dvh - 30px); width: min(450px, 92vw); padding: 0; margin: auto;
  color: #203d32; border: none; border-radius: 20px; background: #fffae9;
  box-shadow: 0 10px 80px #0013087d; font-size: 14px; line-height: 1.65;
}
.panel::backdrop { background: #081a16a8; backdrop-filter: blur(6px) }
.paper { position: relative; padding: 32px; text-align: center }
.paper::before { content: ''; position: absolute; inset: 7px; border: 1px solid #cfac66a8; border-radius: 15px; pointer-events: none }
.panel button:focus-visible { outline-color: #ad8746 }
.panel .close, .panel .back { position: absolute; top: 13px; right: 13px; width: 40px; height: 40px; display: grid; place-items: center }
.panel .back { left: 13px }
.panel .close:hover, .panel .back:hover { color: #af7423 }
.book-title { font-size: 11px; color: #866331; font-weight: 600; text-transform: uppercase; letter-spacing: .16em; margin-bottom: 7px }
.panel h2 { font-size: 30px; letter-spacing: -.035em }
.divider { display: flex; justify-content: center; align-items: center; gap: 5px; margin-block: 16px 24px }
.divider::before, .divider::after { content:''; width: 66px; height: 1px; background: linear-gradient(90deg,transparent,#b18a43) }
.divider::after { transform: rotate(180deg) }
.divider em { background: #b18a43; height: 7px; width: 7px }
.panel p { margin-block: 12px; text-align: left }
small { display: block; color: #645d47; line-height: 1.55; font-size: 12px; text-align: left }
.menu-items { display: grid; gap: 9px }
.menu-items button, .primary, .quality button {
  display: flex; align-items: center; justify-content: center; gap: 10px;
  font-weight: 600; min-height: 44px; width: 100%; border: 1px solid #28402a33; border-radius: 9px;
}
.menu-items button:hover, .quality button:hover { background: #e8e7ce }
.menu-items svg { width: 18px }
button.primary, .quality button[aria-pressed=true] { background: #214d3c; color: #fff7db }
button.primary:hover { background: #34624c }
.paper>.primary { margin-top: 19px }
.quality { display: flex; gap: 5px; margin-block: 13px 16px }
.quality button { gap: 4px }
.hint-choice { display: flex; align-items: center; gap: 8px; cursor: pointer }
.hint-choice input { accent-color: #214d3c; width: 17px; height: 17px }
.controls { display: grid; grid-template-columns: auto 1fr; font-size: 12px; gap: 6px; margin-block: 18px; text-align: left }
dt { font-weight: 600 }
dd { text-align: right }
.chart { display: block; width: 100%; height: auto; margin-bottom: 12px; border-radius: 12px }
@media(max-width:1100px) {
  .hints { gap: 14px; font-size: 13px }
  .icon { width: 43px; height: 43px }
  .emblem { width: 60px }
  .objective { top: calc(var(--top) + 72px) }
  .compass { width: 23vw }
}
@media(max-width: 910px) {
  .compass { display: none }
  .minimap { width: 111px }
  .hints { font-size: 12px; gap: 12px }
  kbd { min-width: 22px; height: 23px; font-size: 12px }
}
@media(pointer:coarse), (max-width:760px) {
  :root { --pad: 16px }
  .hints, .hint-choice, .controls, .minimap kbd, .settings.icon { display: none }
  .touch, .touch-guide { display: block }
  .touch button { position: absolute; bottom: calc(var(--bottom) + 11px); background: #122f28a6; font-weight: 600; font-size: 11px; gap: 2px; align-content: center }
  .touch .jump { right: var(--right); width: 74px; height: 74px }
  .jump svg { width: 30px; height: 30px }
  .touch .run { right: calc(var(--right) + 84px); width: 58px; height: 58px; bottom: calc(var(--bottom) + 60px) }
  .stick {
    width: 116px; height: 116px; left: calc(var(--left) + 9px); bottom: calc(var(--bottom) + 9px);
    position: absolute; display: grid; place-items: center; border-radius: 50%; border: 2px solid #fff4c985;
    background: #172d244f; box-shadow: inset 0 0 12px #25332561;
  }
  .stick span { width: 44%; height: 44%; border-radius: 50%; background: #fffcec85; border: 2px solid #fff4d0cc; box-shadow: 0 1px 8px #0d242044 }
  .minimap { width: 104px; inset: calc(var(--top) + 70px) var(--right) auto auto; padding: 3px }
  .minimap::after { inset: 3px }
  .north { font-size: 11px; width: 19px; height: 19px; top: -10px }
  .icon { width: 41px; height: 41px }
  .icon svg { width: 20px }
  header { gap: 7px; top: var(--top) }
  .emblem { width: 52px }
  h1 { font-size: 19px }
  .place { font-size: 11px; margin-top: 3px; gap: 3px }
  .place svg { width: 12px }
  .objective { top: calc(var(--top) + 68px); padding: 8px 48px 8px var(--left); gap: 7px }
  .objective .diamond { width: 21px }
  .objective h2 { font-size: 16px }
  .objective p { font-size: 12px }
  #destination .diamond { width: 24px }
  #destination span { font-size: 12px }
  #destination::after { height: 12px }
}
@media(max-width:540px), (max-height:500px) {
  :root { --pad: 12px }
  nav { gap: 7px }
  .minimap { width: 83px; top: calc(var(--top) + 58px) }
  .objective { top: calc(var(--top) + 56px) }
  .emblem { width: 46px }
  .panel { font-size: 13px }
  .paper { padding: 31px 22px 23px }
  .panel h2 { font-size: 24px }
}
@media(max-height:500px) {
  .stick { width: 93px; height: 93px }
  .touch .jump { width: 62px; height: 62px }
  .touch .run { right: calc(var(--right) + 70px); width: 52px; height: 52px; bottom: calc(var(--bottom) + 38px) }
  .touch button svg { width: 21px; height: 21px }
  .objective { transform: scale(.88); transform-origin: left top }
  #destination .diamond { width: 19px }
  #destination::after { height: 5px }
}
@media(max-width:365px) {
  h1 { font-size: 17px }
  .objective { padding-right: 27px }
  .place { font-size: 10px }
  .emblem { width: 40px }
  .icon { width: 36px; height: 36px }
}
@media(prefers-reduced-motion: reduce) {
  #destination .diamond, .loader .emblem { animation: none }
}
````

### src/terrain.ts

````ts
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
````

### tests/browser.mjs

````js
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const server = await createServer({
  logLevel: 'error',
  server: { host: '127.0.0.1', port: 5189, hmr: false },
})
const errors = []
let browser

try {
  await server.listen()
  const url = server.resolvedUrls?.local[0]
  assert.ok(url, 'Không tìm thấy địa chỉ máy chủ Vite')

  browser = await chromium.launch({
    channel: 'chrome', headless: true, args: ['--enable-unsafe-swiftshader'],
  })
  const page = await browser.newPage({ viewport: { width: 640, height: 360 } })
  page.on('pageerror', error => errors.push(error.stack ?? error.message))
  await page.addInitScript(() => localStorage.setItem('that-son:settings:1', 'low'))
  await page.goto(url)
  await page.evaluate(async () => {
    const resource = performance.getEntriesByType('resource').find(r => r.name.includes('/src/game.ts'))
    if (!resource) throw new Error('Không tìm thấy mô-đun trạng thái trò chơi')
    window.game = await import(resource.name)
  })
  await page.waitForFunction(() => game.useGame.getState().ready)

  const position = () => page.evaluate(() => ({ ...game.location }))
  const keys = page.keyboard
  const start = await position()
  await keys.down('w')
  await page.waitForFunction(z => game.location.z < z - 2, start.z)
  await keys.up('w')
  const beforeJump = await position()
  await keys.press('Space')
  await page.waitForFunction(y => game.location.y > y + 0.7, beforeJump.y)
  await page.waitForFunction(y => Math.abs(game.location.y - y) < 0.1, beforeJump.y)
  console.log('Đã đi bộ, nhảy và tiếp đất.')

  await keys.press('Escape')
  const pause = page.getByRole('dialog', { name: 'Tạm dừng' })
  await pause.waitFor()
  const stopped = await position()
  await keys.down('w')
  await page.waitForTimeout(300)
  await keys.up('w')
  assert.deepEqual(await position(), stopped, 'Nhân vật vẫn di chuyển khi tạm dừng')
  await keys.press('Escape')
  await pause.waitFor({ state: 'hidden' })
  await keys.press('r')
  await page.waitForFunction(p => Math.hypot(game.location.x - p.x, game.location.z - p.z) < 0.1, start)
  console.log('Đã tạm dừng, tiếp tục và trở về đầu đường mòn.')

  await page.evaluate(() => { game.view.yaw = Math.atan2(10, 68) })
  await keys.down('Shift')
  await keys.down('w')
  await page.getByRole('dialog', { name: 'Điểm ngắm cảnh' }).waitFor({ timeout: 45000 })
  await keys.up('w')
  await keys.up('Shift')
  const end = await position()
  assert.ok(await page.evaluate(() => game.useGame.getState().reached), 'Chưa ghi nhận đến đích')
  assert.ok(end.meters <= 3 && end.y > start.y + 5, 'Điểm đến sai vị trí hoặc độ cao')
} finally {
  await Promise.all([browser?.close(), server.close()])
  assert.deepEqual(errors, [], 'Có lỗi JavaScript trong trình duyệt')
}
console.log('Đã chạy lên dốc và đến điểm ngắm cảnh. Kiểm thử trình duyệt thành công.')
````

### tests/terrain.test.mjs

````js
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bounds, goal, heightAt, lake, pathWidth, pathX, randomSequence, start, tower } from '../src/terrain.ts'

test('Mặt đất hữu hạn trên toàn khu vực và hồ nằm dưới mực nước', () => {
  for (let x = bounds.west; x <= bounds.east; x += 2) {
    for (let z = bounds.north; z <= bounds.south; z += 2) {
      assert.ok(Number.isFinite(heightAt(x, z)))
    }
  }
  assert.ok(heightAt(lake.x, lake.z) < 0)
})

test('Vị trí xuất phát, điểm ngắm cảnh và chân tháp nằm trên đường mòn', () => {
  for (const { x, z } of [start, goal, tower]) {
    assert.ok(Math.abs(pathX(z) - x) < pathWidth(z))
  }
  assert.equal(heightAt(tower.x, tower.z), tower.y)
  assert.ok(heightAt(goal.x, goal.z) > heightAt(start.x, start.z))
})

test('Đường mòn liên tục, khô ráo và không vượt độ dốc có thể đi bộ', () => {
  for (const side of [-0.9, 0, 0.9]) {
    let previous
    for (let z = start.z; z >= tower.z; z -= 0.25) {
      const x = pathX(z) + side * pathWidth(z)
      const y = heightAt(x, z)
      assert.ok(y > 0.6)
      if (previous) {
        const angle = Math.atan2(Math.abs(y - previous.y), Math.hypot(x - previous.x, 0.25))
        assert.ok(angle < Math.PI * 0.29, 'Đoạn quá dốc ở z = ' + z)
      }
      previous = { x, y }
    }
  }
})

test('Cùng hạt giống cho ra cùng bố cục cảnh', () => {
  const a = randomSequence(72), b = randomSequence(72)
  for (let i = 0; i < 500; i++) {
    const value = a()
    assert.ok(value >= 0 && value < 1)
    assert.equal(value, b())
  }
})
````

### package-lock.json

````json
{
  "name": "that-son-huyen-bi",
  "version": "0.1.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "that-son-huyen-bi",
      "version": "0.1.0",
      "dependencies": {
        "@fontsource-variable/lora": "^5.2.5",
        "@fontsource/be-vietnam-pro": "^5.2.5",
        "@react-three/drei": "^10.7.5",
        "@react-three/fiber": "^9.4.0",
        "@react-three/rapier": "^2.2.0",
        "lucide-react": "^0.552.0",
        "react": "^19.2.0",
        "react-dom": "^19.2.0",
        "three": "~0.180.0",
        "zustand": "^5.0.8"
      },
      "devDependencies": {
        "@types/react": "^19.2.2",
        "@types/react-dom": "^19.2.2",
        "@types/three": "~0.180.0",
        "@vitejs/plugin-react": "^5.1.0",
        "playwright-core": "^1.66.1",
        "typescript": "~5.9.3",
        "vite": "^7.2.2"
      }
    },
    "node_modules/@babel/code-frame": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/code-frame/-/code-frame-7.29.20.tgz",
      "integrity": "sha512-ftjFDL2cqMzvvK/x59SijatQjZM4E3T3bPdE7SyLerjEKvoVwQ6KZHGNqadPM75GWCIWNf6oH5HhF+0zP1bVIA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-validator-identifier": "^7.29.20",
        "js-tokens": "^4.0.0",
        "picocolors": "^1.1.1"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/compat-data": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/compat-data/-/compat-data-7.29.17.tgz",
      "integrity": "sha512-pC/HCNB1loXYCLB9S7FDieWKJiXH8LJTUGFvVAm+7hWUKBjL07EcvVITNH9KlXdS/TTSbChZHZCYx/yag6LbRw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core": {
      "version": "7.29.21",
      "resolved": "https://registry.npmjs.org/@babel/core/-/core-7.29.21.tgz",
      "integrity": "sha512-WD4kaNmOSQGaxkOK22xRSuTBuiMmzUkyikrdDB7chb6WGJjhK+WGoKDWzZYMP7cq7/NLKLhRILEjkS04CgDSxg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.29.20",
        "@babel/generator": "^7.29.21",
        "@babel/helper-compilation-targets": "^7.29.17",
        "@babel/helper-module-transforms": "^7.29.20",
        "@babel/helpers": "^7.29.20",
        "@babel/parser": "^7.29.21",
        "@babel/template": "^7.29.17",
        "@babel/traverse": "^7.29.20",
        "@babel/types": "^7.29.20",
        "@jridgewell/remapping": "^2.3.5",
        "convert-source-map": "^2.0.0",
        "debug": "^4.1.0",
        "gensync": "^1.0.0-beta.2",
        "json5": "^2.2.3",
        "semver": "^6.3.1"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/babel"
      }
    },
    "node_modules/@babel/generator": {
      "version": "7.29.21",
      "resolved": "https://registry.npmjs.org/@babel/generator/-/generator-7.29.21.tgz",
      "integrity": "sha512-XTvECOgxeSxxAn7QIbxC9yVz/FfQ1V3OTu/KXvPMT3oueG3BOHToGVlvRRt2FYV+dXiecxQ5Cc+MbcbQ8QKaBw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/parser": "^7.29.21",
        "@babel/types": "^7.29.20",
        "@jridgewell/gen-mapping": "^0.3.12",
        "@jridgewell/trace-mapping": "^0.3.28",
        "jsesc": "^3.0.2"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-compilation-targets": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-compilation-targets/-/helper-compilation-targets-7.29.17.tgz",
      "integrity": "sha512-6uFqkZstBw0lSRaEr/7HNuqURHubX4BvnN0FbbIBNFa5/nUcKLp5AFubCcUlbik9mI/Ztsz3mdjjpqoF3dVqrA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/compat-data": "^7.29.17",
        "@babel/helper-validator-option": "^7.29.17",
        "browserslist": "^4.24.0",
        "lru-cache": "^5.1.1",
        "semver": "^6.3.1"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-globals": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-globals/-/helper-globals-7.29.17.tgz",
      "integrity": "sha512-SeQUwFlH8hH1vjUmBFeqwxt6Nsjp01MKEZOtZPJ86lpA4GBdb/o0dShjC+Awf7v74/+84KIL1RiJ4TOJj6gU+A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-module-imports": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-module-imports/-/helper-module-imports-7.29.17.tgz",
      "integrity": "sha512-bLxkfvUEHeWShbadKTm7EfDCkosXZh6PjWEa9bYiCuob24c0nm388ara2Hz6KisGaXe+XCsi6VyfJNSJjeUUwg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/traverse": "^7.29.17",
        "@babel/types": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-module-transforms": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/helper-module-transforms/-/helper-module-transforms-7.29.20.tgz",
      "integrity": "sha512-rKaxCI9DAri2gcz+ha+Ck14stgOhrMtJ6GDbh5I2J21YjaR6pjlRG3hCrTmXk0NVmcDJXH0OYQgPanW3k9SI9A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-module-imports": "^7.29.17",
        "@babel/helper-validator-identifier": "^7.29.20",
        "@babel/traverse": "^7.29.20"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0"
      }
    },
    "node_modules/@babel/helper-plugin-utils": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-plugin-utils/-/helper-plugin-utils-7.29.17.tgz",
      "integrity": "sha512-pdztM6tDPJu52CYy07frAD1XpDAvndtxPhPyehcarNv5Pyq5hutWmTVXd0XIPaI749vUIJ+vxG6KYWoVExn+lg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-string-parser": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/helper-string-parser/-/helper-string-parser-7.29.20.tgz",
      "integrity": "sha512-sPRQqeKNPZPktD7DhGmytVyH0Ay2SSAMww5db18ElaHSYjeQAJU6sDteBQSNRK9lJyOMPReVD5AzsFDAE2vhew==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-validator-identifier": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/helper-validator-identifier/-/helper-validator-identifier-7.29.20.tgz",
      "integrity": "sha512-k1kpe/n+l8pQW3pgxjRZQbnesfk1DSQpVV7pQ98VEe0EtK4LD79cFg576z6epzA/5WsKv5Gm866TD2tkH2+kvA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-validator-option": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-validator-option/-/helper-validator-option-7.29.17.tgz",
      "integrity": "sha512-Pr+bjfbd4TYVax16KyHVyElTnid5nbWQWQvA/dPlESoKVZ8B4eTAUhoqug/mtD9hWAEgIQIOyvjUBMI9HjdrGw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helpers": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/helpers/-/helpers-7.29.20.tgz",
      "integrity": "sha512-4XQ2h72x+yjcaUL1YSrHhd/OOzR5AKC6eIVS1goz1/4oGAMzRAyAiHPUKzHPmia/HWVna43J4IC148e6jEMIUg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/template": "^7.29.17",
        "@babel/types": "^7.29.20"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/parser": {
      "version": "7.29.21",
      "resolved": "https://registry.npmjs.org/@babel/parser/-/parser-7.29.21.tgz",
      "integrity": "sha512-PBD4t1z/yythmTKxpfqMBzoILri96GfWiGk/oB9N6D9dRdX+8MRgv7SWuS2JKGMgqzPv8OmCRjQndxa0y9km7Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/types": "^7.29.20"
      },
      "bin": {
        "parser": "bin/babel-parser.js"
      },
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/@babel/plugin-transform-react-jsx-self": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-react-jsx-self/-/plugin-transform-react-jsx-self-7.29.7.tgz",
      "integrity": "sha512-TL0hMc9xzy86VD31nUiwzd5otRAcyEPcsegCxolO0PvcXuH1v0kECe/UIznYFihpkvU5wg/jk4v0TTEFfm53fw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.7"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-react-jsx-source": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-react-jsx-source/-/plugin-transform-react-jsx-source-7.29.7.tgz",
      "integrity": "sha512-06IyK09H3wi4cGbhDBwp5gUGo0IKtnYa8tyTiephirPCK6fbobVGiXMMI5zLQ4aKEYP3wZ3ArU44o+8KMrSG/Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.7"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/runtime": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/runtime/-/runtime-7.29.20.tgz",
      "integrity": "sha512-Q7uQeXR2XfuvErVZpkPQR71QDIuQ7jNCDgERD8JWLWyREcNj3MGHnt8DMstJPlCnwx5SwNcDsg7ZB/5GqcW+LQ==",
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/template": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/template/-/template-7.29.17.tgz",
      "integrity": "sha512-D4nOLKOzIBwn7/Z78h3UPEwzFObmPVTukBJ9+63BijgMVeLj6mQ77FJb6YCZ4QBo6VjAk/yj4QnpKusTcBy6vA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.29.17",
        "@babel/parser": "^7.29.17",
        "@babel/types": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/traverse": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/traverse/-/traverse-7.29.20.tgz",
      "integrity": "sha512-yJWBUn9KwtMmRXwyAd0fSntKcxke1Mre5zP58Img03DpZnp1Rz/w4OFAn0y/7Jz3EaaonB8ENwe68URV8d8Rhg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.29.20",
        "@babel/generator": "^7.29.20",
        "@babel/helper-globals": "^7.29.17",
        "@babel/parser": "^7.29.20",
        "@babel/template": "^7.29.17",
        "@babel/types": "^7.29.20",
        "debug": "^4.3.1"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/types": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/types/-/types-7.29.20.tgz",
      "integrity": "sha512-Ba/6lOf3owPUZdMZL2e28M8VRCJ9MTC8Kni0sIdTAneihvp+frPRIuVDBMktmpx2Wpk74ZH7OYQ+SZq+KN58Kg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-string-parser": "^7.29.20",
        "@babel/helper-validator-identifier": "^7.29.20"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@dimforge/rapier3d-compat": {
      "version": "0.19.2",
      "resolved": "https://registry.npmjs.org/@dimforge/rapier3d-compat/-/rapier3d-compat-0.19.2.tgz",
      "integrity": "sha512-AZHL1jqUF55QJkJyU1yKeh4ImX2J93bVLIezT1+o0FZqTix6O06MOaqpKoJ4MmbDCsoZmwO+qc471/SDMDm2AA==",
      "license": "Apache-2.0"
    },
    "node_modules/@esbuild/aix-ppc64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/aix-ppc64/-/aix-ppc64-0.28.2.tgz",
      "integrity": "sha512-XExcO+dvLKvVtNTibSTBej1NCAbaGhWn9Ww1ZPx80qsahhPFe/8jgWP0IchNe0F3HwkU7n8ejhH8bjonqht8mQ==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "aix"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/android-arm": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/android-arm/-/android-arm-0.28.2.tgz",
      "integrity": "sha512-kXXoiPVVGQcnIYGOeaovwOURpniDBpSq4A03qkQ+BMQqtGG6HYap3xne9C1O1yo4TR3qxlCX5IqqmX6fFo2Lqg==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/android-arm64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/android-arm64/-/android-arm64-0.28.2.tgz",
      "integrity": "sha512-5YfKeeI8qWfBZIX+u2xZC3Zlb3Os/gLS2sbEKM+I4ZOcsWmHS2WLysCcQZDAFRslDUU5Oiq44gf6PYN1vGwG5A==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/android-x64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/android-x64/-/android-x64-0.28.2.tgz",
      "integrity": "sha512-O387ite7SzUyCcy3JQX4P4bLtEA7bLLkx+esve5JHnyYfNTxcVpXZo9jhdB0lTKN44gztELTdU7nS8Nr16Fs1Q==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/darwin-arm64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/darwin-arm64/-/darwin-arm64-0.28.2.tgz",
      "integrity": "sha512-n4KqkOQrraxHJcgjM1RvwbigfQKIKJVpM7xp+KsxiyUSrRdIXnt73VhrPAx0fV44hgfmIVKjxMN9J1t5jySVkw==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/darwin-x64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/darwin-x64/-/darwin-x64-0.28.2.tgz",
      "integrity": "sha512-uq6suIWYP37qzGddBKPw5QEQPi6HiLGsO7UmkpfyaYNQ3D+rN6w6WfwH+nuqcGXWvawGwxOEroO4YGnFh95azw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/freebsd-arm64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/freebsd-arm64/-/freebsd-arm64-0.28.2.tgz",
      "integrity": "sha512-n+I0BTSRIoy+d6RPKnEVwql5UwBJolytvY4mAOIEJorKlqgPII8ix6slVVrfZ5Tnj7glIZvloylbB/EJPMWEXw==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/freebsd-x64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/freebsd-x64/-/freebsd-x64-0.28.2.tgz",
      "integrity": "sha512-78XJTJkvPs0kz2w61301PJjXl4g7q3JqiYMZ/M/yVI73EHBrCRTgkhu9oqG7vPqq+a/yadEW8aD+agKlk5xrmg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-arm": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-arm/-/linux-arm-0.28.2.tgz",
      "integrity": "sha512-XlDnu2q5yoqems+xay6wSAcg9DDD7K9RLKZEBOMZm3ckNpJBvOX20tSfby8KfrrhINDyv9V2YVZKY/SpoGJI8w==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-arm64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-arm64/-/linux-arm64-0.28.2.tgz",
      "integrity": "sha512-pW4AC0P3it8c7do9MVM4p51FzHzdM/TZrerurgRcHJ2WTa1VQ1CIq18xncfpBJw4ojkiZZrKW2yIBWBP92j6Ug==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-ia32": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-ia32/-/linux-ia32-0.28.2.tgz",
      "integrity": "sha512-CYbnj78HsIeA+DhgUKgFCfvNsTHFhMMrinUrMZpDXJXKN8T3XViTZ/+wtHeVxEWY8ewSzTFN+nRmSwO2tZaLUQ==",
      "cpu": [
        "ia32"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-loong64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-loong64/-/linux-loong64-0.28.2.tgz",
      "integrity": "sha512-buwkd8nsph4R+ajRvw0qM5Hja/TXQow3ptzWO2EbG/cqcIkHloRrdlBtQlshyYGTNFvfkfJ5tpPLVkY4DtsPfQ==",
      "cpu": [
        "loong64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-mips64el": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-mips64el/-/linux-mips64el-0.28.2.tgz",
      "integrity": "sha512-ZVykbDyk7519VwiNb9Lcj9m8XM6v5V9uKPvrEMkkEedVewf+0itkhahp4HDpgERXhwLRpWFypsGbG/J8s0QjJA==",
      "cpu": [
        "mips64el"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-ppc64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-ppc64/-/linux-ppc64-0.28.2.tgz",
      "integrity": "sha512-CAXl+Dtd9UUuJd8pKKdwh6MLm3MUMiqMPmhZ3tTSXPqfyQ3vDl6R5hZdZ/kYojK4ofXtdfSv1tFq8XzWx3heNQ==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-riscv64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-riscv64/-/linux-riscv64-0.28.2.tgz",
      "integrity": "sha512-GeXCej4IQtU1B+QlDV8W/RRvbzI3O/Stss+/bCXv4lZls5WGRtu2a+3JkA3i4qIUlMXpcHebWpF8AkJhATowuA==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-s390x": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-s390x/-/linux-s390x-0.28.2.tgz",
      "integrity": "sha512-3H1weTYZPxt/WOhByszQZybS9w5lKzUn1FDMsgEChbHWQwHYQQRfBxgCcZvPhjHfKyJjIievvMmEUawJrdY9Dg==",
      "cpu": [
        "s390x"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-x64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-x64/-/linux-x64-0.28.2.tgz",
      "integrity": "sha512-4xTZr1FUmSoQW4XIWmit3tzQrUTZM+N3P0XV8xROKYF50XfI7xeO90+1bZvNwxIufQ9hDQVRJH5YhgPVF8A/HQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/netbsd-arm64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/netbsd-arm64/-/netbsd-arm64-0.28.2.tgz",
      "integrity": "sha512-sSATRjPeDBg3pdgHoQfoYBob11Kk1FGa9lui5RIHZCoCkJa9QKlvl3/vKz2usCmYYjs7ymJR/2Nnsqe+Hjt5nw==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "netbsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/netbsd-x64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/netbsd-x64/-/netbsd-x64-0.28.2.tgz",
      "integrity": "sha512-lqnzCV+mM0gIADaKihiCg6ifgfU2L3h5E33rNQBN1Y4MaVGnzryzmvvf7UHxprpQdE8hpqLolJ9Rl+SkIRDpyw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "netbsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/openbsd-arm64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/openbsd-arm64/-/openbsd-arm64-0.28.2.tgz",
      "integrity": "sha512-AL2qJILH7lNjrDmCQDvdxMfAUIv8KMNZOvrwAQ8i8//ntL9FflhOyMJ8OZSMBb8/AWXe3/5v5S20y3zCoZWKoQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openbsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/openbsd-x64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/openbsd-x64/-/openbsd-x64-0.28.2.tgz",
      "integrity": "sha512-QtiuPytchRyC4rwUKhexJdQKvDuZ6hWloi3igqPQNUJCS1/v9EiO3UTOXR6A3FoMo4fnAKbWJdqaIwhOzh8qEw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openbsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/openharmony-arm64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/openharmony-arm64/-/openharmony-arm64-0.28.2.tgz",
      "integrity": "sha512-WkhYDmpTjLvGlScA1rwjRUmhl4k8oXR3cIbtqWmELgU/dFeHHlEllxDvdWcNJV9rbzCexB5vz8gtNewWLgCT7Q==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openharmony"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/sunos-x64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/sunos-x64/-/sunos-x64-0.28.2.tgz",
      "integrity": "sha512-GPMSkTOtMnv2U2F8gxe4Io6qmVs+YKyp832Etqqxr0hFngmXQ3rzwytelm3GIn7T4VviRUlf3sOgBOiTdvaf7g==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "sunos"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/win32-arm64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/win32-arm64/-/win32-arm64-0.28.2.tgz",
      "integrity": "sha512-PIhhEkE9uPBleRBrQEJpUn7MBnibZzbGzYWPmY3x+YoVg/95zbjB4CxPPOQ8l5tYYM4mMaCthF8/1DIfBQQyWQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/win32-ia32": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/win32-ia32/-/win32-ia32-0.28.2.tgz",
      "integrity": "sha512-YmJbfTlvU7Sdn9BB+4PRES4oB6pxgS37MAONj+hBr/cpXS1aBPKXxNnDbu+QCWPj0o9dgyxeq79g6c5P8KeuYA==",
      "cpu": [
        "ia32"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/win32-x64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/win32-x64/-/win32-x64-0.28.2.tgz",
      "integrity": "sha512-5ebpxr3nWMzrL/rnUI755Jkuee0bHL/Gq0WTF9lvcpv73wAp5eu8MfBUgWK9bhWvZjj7yX8etf/8tI8Ney695g==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@fontsource-variable/lora": {
      "version": "5.3.1",
      "resolved": "https://registry.npmjs.org/@fontsource-variable/lora/-/lora-5.3.1.tgz",
      "integrity": "sha512-kXjw7bJFMe0PThUQpjXZM7L5kX032oawElrlALrzLUSae7nVD3h0UDxDPjJXU/Cq5ZllGt04lrlIuSLdwk+KfQ==",
      "license": "OFL-1.1",
      "funding": {
        "url": "https://github.com/sponsors/ayuhito"
      }
    },
    "node_modules/@fontsource/be-vietnam-pro": {
      "version": "5.3.1",
      "resolved": "https://registry.npmjs.org/@fontsource/be-vietnam-pro/-/be-vietnam-pro-5.3.1.tgz",
      "integrity": "sha512-IRgg84p2LEwImHh9JfPUdBPouFkanusHC5ADv9wabs3jhjwkOmCQuihK1SIksvgTcuP31fttcKV6ghbICE5uvw==",
      "license": "OFL-1.1",
      "funding": {
        "url": "https://github.com/sponsors/ayuhito"
      }
    },
    "node_modules/@jridgewell/gen-mapping": {
      "version": "0.3.13",
      "resolved": "https://registry.npmjs.org/@jridgewell/gen-mapping/-/gen-mapping-0.3.13.tgz",
      "integrity": "sha512-2kkt/7niJ6MgEPxF0bYdQ6etZaA+fQvDcLKckhy1yIQOzaoKjBBjSj63/aLVjYE3qhRt5dvM+uUyfCg6UKCBbA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/sourcemap-codec": "^1.5.0",
        "@jridgewell/trace-mapping": "^0.3.24"
      }
    },
    "node_modules/@jridgewell/remapping": {
      "version": "2.3.5",
      "resolved": "https://registry.npmjs.org/@jridgewell/remapping/-/remapping-2.3.5.tgz",
      "integrity": "sha512-LI9u/+laYG4Ds1TDKSJW2YPrIlcVYOwi2fUC6xB43lueCjgxV4lffOCZCtYFiH6TNOX+tQKXx97T4IKHbhyHEQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/gen-mapping": "^0.3.5",
        "@jridgewell/trace-mapping": "^0.3.24"
      }
    },
    "node_modules/@jridgewell/resolve-uri": {
      "version": "3.1.3",
      "resolved": "https://registry.npmjs.org/@jridgewell/resolve-uri/-/resolve-uri-3.1.3.tgz",
      "integrity": "sha512-lhTtjtoEArWBjismtfS761S9Hlyn+nIZqOZVYoZ1Xn82PMNMVnk+jj/NhC4fAXGTs7ydONcJiR5vyQBTMDu27g==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/@jridgewell/sourcemap-codec": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@jridgewell/sourcemap-codec/-/sourcemap-codec-1.6.0.tgz",
      "integrity": "sha512-T7jf+5zgsZHwNJ4lvQ7/aezbyk0nNX+zJVWpmHA7VYsEx7a7qr5Rg5IbtJFqkgze5Y2sruq1RUY8Q837Od7iFw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jridgewell/trace-mapping": {
      "version": "0.3.31",
      "resolved": "https://registry.npmjs.org/@jridgewell/trace-mapping/-/trace-mapping-0.3.31.tgz",
      "integrity": "sha512-zzNR+SdQSDJzc8joaeP8QQoCQr8NuYx2dIIytl1QeBEZHJ9uW6hebsrYgbz8hJwUQao3TWCMtmfV8Nu1twOLAw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/resolve-uri": "^3.1.0",
        "@jridgewell/sourcemap-codec": "^1.4.14"
      }
    },
    "node_modules/@mediapipe/tasks-vision": {
      "version": "0.10.17",
      "resolved": "https://registry.npmjs.org/@mediapipe/tasks-vision/-/tasks-vision-0.10.17.tgz",
      "integrity": "sha512-CZWV/q6TTe8ta61cZXjfnnHsfWIdFhms03M9T7Cnd5y2mdpylJM0rF1qRq+wsQVRMLz1OYPVEBU9ph2Bx8cxrg==",
      "license": "Apache-2.0"
    },
    "node_modules/@monogrid/gainmap-js": {
      "version": "3.7.5",
      "resolved": "https://registry.npmjs.org/@monogrid/gainmap-js/-/gainmap-js-3.7.5.tgz",
      "integrity": "sha512-LX0QK3/vHShDDq60g2DxWq2IeGa6m2dYBOlpbDHJ7e35PKKUvxNSnUnoFezKNezGxKZ+HUEnPKapE5sx3nG93g==",
      "license": "MIT",
      "dependencies": {
        "promise-worker-transferable": "^1.0.4"
      },
      "peerDependencies": {
        "three": ">= 0.159.0"
      }
    },
    "node_modules/@react-three/drei": {
      "version": "10.7.9",
      "resolved": "https://registry.npmjs.org/@react-three/drei/-/drei-10.7.9.tgz",
      "integrity": "sha512-wP4Y6o58KFi+hT1zCfjJarRtPCT6WW/lo53WMiA/aCORuUvBzW916XsCtadnIB1KB+3IQNcDU5JeVh/gYb8MYw==",
      "license": "MIT",
      "dependencies": {
        "@babel/runtime": "^7.26.0",
        "@mediapipe/tasks-vision": "0.10.17",
        "@monogrid/gainmap-js": "^3.0.6",
        "@use-gesture/react": "^10.3.1",
        "camera-controls": "^3.1.0",
        "cross-env": "^7.0.3",
        "detect-gpu": "^5.0.56",
        "glsl-noise": "^0.0.0",
        "hls.js": "^1.5.17",
        "maath": "^0.10.8",
        "meshline": "^3.3.1",
        "stats-gl": "^2.2.8",
        "stats.js": "^0.17.0",
        "suspend-react": "^0.1.3",
        "three-mesh-bvh": "^0.8.3",
        "three-stdlib": "^2.35.6",
        "troika-three-text": "^0.52.4",
        "tunnel-rat": "^0.1.2",
        "use-sync-external-store": "^1.4.0",
        "utility-types": "^3.11.0",
        "zustand": "^5.0.1"
      },
      "peerDependencies": {
        "@react-three/fiber": "^9.0.0",
        "react": "^19",
        "react-dom": "^19",
        "three": ">=0.159"
      },
      "peerDependenciesMeta": {
        "react-dom": {
          "optional": true
        }
      }
    },
    "node_modules/@react-three/fiber": {
      "version": "9.8.2",
      "resolved": "https://registry.npmjs.org/@react-three/fiber/-/fiber-9.8.2.tgz",
      "integrity": "sha512-6s0ejw0bT1myQ/aLLugcil8/zBmNnnHw/AISWF1yfDLOxfX3yYaTS+0IkpJITEnm/SSMLtxje6CJDt0i5Wu1Sw==",
      "license": "MIT",
      "dependencies": {
        "@babel/runtime": "^7.17.8",
        "@types/webxr": "*",
        "base64-js": "^1.5.1",
        "buffer": "^6.0.3",
        "its-fine": "^2.1.1",
        "react-use-measure": "^2.1.7",
        "scheduler": "^0.28.0",
        "suspend-react": "^0.1.3",
        "use-sync-external-store": "^1.4.0",
        "zustand": "^5.0.3"
      },
      "peerDependencies": {
        "expo": ">=43.0",
        "expo-asset": ">=8.4",
        "expo-file-system": ">=11.0",
        "expo-gl": ">=11.0",
        "react": ">=19 <19.4",
        "react-dom": ">=19 <19.4",
        "react-native": ">=0.78",
        "three": ">=0.156"
      },
      "peerDependenciesMeta": {
        "expo": {
          "optional": true
        },
        "expo-asset": {
          "optional": true
        },
        "expo-file-system": {
          "optional": true
        },
        "expo-gl": {
          "optional": true
        },
        "react-dom": {
          "optional": true
        },
        "react-native": {
          "optional": true
        }
      }
    },
    "node_modules/@react-three/rapier": {
      "version": "2.2.0",
      "resolved": "https://registry.npmjs.org/@react-three/rapier/-/rapier-2.2.0.tgz",
      "integrity": "sha512-mVsqbKXlGZoN+XrqdhzFZUQmy8pibEOVzl4k7LC+LHe84bQnYBSagy1Hvbda6bL1PJDdTFyiDiBk5buKFinNIQ==",
      "dependencies": {
        "@dimforge/rapier3d-compat": "0.19.2",
        "suspend-react": "^0.1.3",
        "three-stdlib": "^2.35.12"
      },
      "peerDependencies": {
        "@react-three/fiber": "^9.0.4",
        "react": "^19",
        "three": ">=0.159.0"
      }
    },
    "node_modules/@rolldown/pluginutils": {
      "version": "1.0.0-rc.3",
      "resolved": "https://registry.npmjs.org/@rolldown/pluginutils/-/pluginutils-1.0.0-rc.3.tgz",
      "integrity": "sha512-eybk3TjzzzV97Dlj5c+XrBFW57eTNhzod66y9HrBlzJ6NsCrWCp/2kaPS3K9wJmurBC0Tdw4yPjXKZqlznim3Q==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@rollup/rollup-android-arm-eabi": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-android-arm-eabi/-/rollup-android-arm-eabi-4.71.1.tgz",
      "integrity": "sha512-fjrqCsxCK3mDnavo+hryrEbNpQFq2OzxPdYRPbJMnZ6462VKyv2Y+z8fWh/CZq+ET/vFmluDCRn8qkxt3ZpPUQ==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ]
    },
    "node_modules/@rollup/rollup-android-arm64": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-android-arm64/-/rollup-android-arm64-4.71.1.tgz",
      "integrity": "sha512-iKhyIycmVFTY0brmT7Ht/LzO4yUQQdKowWI7CXpjGXX4RmD7NpifO158LbEneDuOKVnjXCxbBahuNV/CG+oAdg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ]
    },
    "node_modules/@rollup/rollup-android-x64": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-android-x64/-/rollup-android-x64-4.71.1.tgz",
      "integrity": "sha512-73+KsBIRg5Q7C8G88LV4kyj5ZNKBa7iUim2/GwcsH3rCUIlDQSORU9DfPvjx2NZhVB1fQBoTxrVOUigS3jcjiQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ]
    },
    "node_modules/@rollup/rollup-darwin-arm64": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-darwin-arm64/-/rollup-darwin-arm64-4.71.1.tgz",
      "integrity": "sha512-FHyAoBKingANmbD/b0Wjq9MxK4oy3x2j/0ewMthgyG06A44gb7h+BZIVw34hmSvlJdmjxYUWgHfqYSSzw6fqRQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ]
    },
    "node_modules/@rollup/rollup-darwin-x64": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-darwin-x64/-/rollup-darwin-x64-4.71.1.tgz",
      "integrity": "sha512-wliuy7lnWh/x108qibnsa/5uRLKSFUhglV9AKMl8yHCzTpINbj95QjfJXSzsWhrTQQj8mA82lBRukQazRxv3mA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ]
    },
    "node_modules/@rollup/rollup-freebsd-arm64": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-freebsd-arm64/-/rollup-freebsd-arm64-4.71.1.tgz",
      "integrity": "sha512-/xJZcBAzP+H60LJ4OjZDvsGUoPsDvGgLsabetXTxyiE7uyPSFEM58A0wCQVIWCBL3093xqQ3WQ+m0tVl4PvdrA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ]
    },
    "node_modules/@rollup/rollup-freebsd-x64": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-freebsd-x64/-/rollup-freebsd-x64-4.71.1.tgz",
      "integrity": "sha512-NteDe2ZJQTNr9zGYnHn/RleLshjjlMp0/aaz9T7PTAl3KnDRx42iSXWqRZrDwJds05y9W3XnaqDii8sox/GAVQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ]
    },
    "node_modules/@rollup/rollup-linux-arm-gnueabihf": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-arm-gnueabihf/-/rollup-linux-arm-gnueabihf-4.71.1.tgz",
      "integrity": "sha512-b3Ac6ceH7MONNLygO0hFACEfm+t4hfquu3Qo9i+Bq34l0Gg1zffBdcut639wx4UhISLnzr+wAN3BmmsWSJcYXw==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-arm-musleabihf": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-arm-musleabihf/-/rollup-linux-arm-musleabihf-4.71.1.tgz",
      "integrity": "sha512-ehe7bdOI3lF+t0A1MBfKmfJeB1MsA/+iu7NIGwijFRxfXHD018sfnpTSczhlejfeD5gor40jmgxveBdoaXxL4w==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-arm64-gnu": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-arm64-gnu/-/rollup-linux-arm64-gnu-4.71.1.tgz",
      "integrity": "sha512-6Iwen4xKerrzWHUwwyxIERx8YiPce3KXD0buLNrhyx+ErEFBXS7B/c3sMA5q6C2LBy+Qh3G7SgN7wbWgN5QiOQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-arm64-musl": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-arm64-musl/-/rollup-linux-arm64-musl-4.71.1.tgz",
      "integrity": "sha512-NA+pAfbiFwYlME7qE/BHKWht7/y3wCxpkwSmiJ5OW2+Ofux2hY0smWbSye42Dby8CggXHIDzghUfcI3cvjtSbg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-loong64-gnu": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-loong64-gnu/-/rollup-linux-loong64-gnu-4.71.1.tgz",
      "integrity": "sha512-uJxkfNn9TprNzxdvn1E/0oaYzpAkeu9EfIGK6wsAiZj13Xc0neV3/pyBfGkXfF/Ay+le7qBjfhSMVk/V15X9Xw==",
      "cpu": [
        "loong64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-loong64-musl": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-loong64-musl/-/rollup-linux-loong64-musl-4.71.1.tgz",
      "integrity": "sha512-Tzs+MKtKCwKcHLw1Sd3iRJxK3Lb2dqjbkhA2BPvTjph/UvRBhUwqOjo3hzLxT7j2gh87f1G72JGP0kD6x4KH6w==",
      "cpu": [
        "loong64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-ppc64-gnu": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-ppc64-gnu/-/rollup-linux-ppc64-gnu-4.71.1.tgz",
      "integrity": "sha512-b8RrQWKF917qd6tiViqEiIJcEEKHKEoHhaErAwgCdyifYRmAZLG/FWyYGyTas0h6Q1lrU1OuSXqQLL1AzY544g==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-ppc64-musl": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-ppc64-musl/-/rollup-linux-ppc64-musl-4.71.1.tgz",
      "integrity": "sha512-VVndaQZhb1ZSOuh/GeHqyRVJJ+ThYkLfY+drKgOuN6cMo1HTBcbLp5o5QiOXcIA87OpcHqqSLJjhOwKXaDSPVw==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-riscv64-gnu": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-riscv64-gnu/-/rollup-linux-riscv64-gnu-4.71.1.tgz",
      "integrity": "sha512-LehnrnI6x2L3afZPZltECU5TBDLR8SDqJ9HcgC2C9dsdDUZsaQUhcMiihSt0c13NLSmhStgA7ENT/jn1nMG8Kw==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-riscv64-musl": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-riscv64-musl/-/rollup-linux-riscv64-musl-4.71.1.tgz",
      "integrity": "sha512-20fj2AMKQkY20lD4aS12UndiHHAoruJLRPzeGWAOjXWC7OAMNpXkC3Q1bX9vc2KaoHY7z9URHY0lahp5PEGBTg==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-s390x-gnu": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-s390x-gnu/-/rollup-linux-s390x-gnu-4.71.1.tgz",
      "integrity": "sha512-HyuWTKxamkXkIsl3tubGd+lrxr3popiJ3v96hYBCHLPTbwGymjVD4d/TC5I6K61R9nxX74L92heFu0lub0s6uA==",
      "cpu": [
        "s390x"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-x64-gnu": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-x64-gnu/-/rollup-linux-x64-gnu-4.71.1.tgz",
      "integrity": "sha512-fY3Xg/5OXMbBVGsVkXfHE5qrVeKOFX02+VXhrU0mYXO2583c4cXYaXYpFLuhNFmuXt2xjff074Vwptb3SrojVg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-x64-musl": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-x64-musl/-/rollup-linux-x64-musl-4.71.1.tgz",
      "integrity": "sha512-XnU6zgMUGg/Wz17ByU7nvBv2ZZ+ckf4dbjlNHf6VoQGOq/B3/w27KOCE9tAHNdnmV79YnfNpxQc1f8bq34k3Ow==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-openbsd-x64": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-openbsd-x64/-/rollup-openbsd-x64-4.71.1.tgz",
      "integrity": "sha512-zXNu7ZFZpjvGblDH2urAm9Ued6wgY7lULgJ6iQQXljIuT96MkR7aouORtKhq873VWoNwzEMfIA3l2aD9fKSJPQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openbsd"
      ]
    },
    "node_modules/@rollup/rollup-openharmony-arm64": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-openharmony-arm64/-/rollup-openharmony-arm64-4.71.1.tgz",
      "integrity": "sha512-qOCv9tnXy1SMLkojF1h4hLTZB02CorS3mKzN+a7/q5g7iqZBdVTXzlDk/6yPzvJdaMmamRGLnc+O5kx9ulmcPQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openharmony"
      ]
    },
    "node_modules/@rollup/rollup-win32-arm64-msvc": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-win32-arm64-msvc/-/rollup-win32-arm64-msvc-4.71.1.tgz",
      "integrity": "sha512-VDXSfAHbFtFCVAUSxktlj5fjQEjoEfyp4+waR1t/AGV71hJrm/EFT2q2GwExhS7MZ7nFljMPZnld/WBTKBXePQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@rollup/rollup-win32-ia32-msvc": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-win32-ia32-msvc/-/rollup-win32-ia32-msvc-4.71.1.tgz",
      "integrity": "sha512-auU34+gvKT+xKM3Z82q3wpBgQwVsD+XGKt7A66tuLZ126vcmrEDHEKK8ml3OOTGai9bnuqcg8z2jngv9e9nSHw==",
      "cpu": [
        "ia32"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@rollup/rollup-win32-x64-gnu": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-win32-x64-gnu/-/rollup-win32-x64-gnu-4.71.1.tgz",
      "integrity": "sha512-1/uH2o6WnCEvlNDy58H1bxR6MCFECfBxKPTenBgnVoG5EhC15xjsRYiDri+lnZXdxLMNJ2pSEDH85tML5S9WAA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@rollup/rollup-win32-x64-msvc": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-win32-x64-msvc/-/rollup-win32-x64-msvc-4.71.1.tgz",
      "integrity": "sha512-YYcodNoko0rmfbnCZIy5m9TXIHNy1c5AxtQBANLZqvUQCVY5EmV4rZNQes15IIk/xJg9ISV0FVie4IzdWTOe8Q==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@tweenjs/tween.js": {
      "version": "23.1.3",
      "resolved": "https://registry.npmjs.org/@tweenjs/tween.js/-/tween.js-23.1.3.tgz",
      "integrity": "sha512-vJmvvwFxYuGnF2axRtPYocag6Clbb5YS7kLL+SO/TeVFzHqDIWrNKYtcsPMibjDx9O+bu+psAy9NKfWklassUA==",
      "license": "MIT"
    },
    "node_modules/@types/babel__core": {
      "version": "7.20.5",
      "resolved": "https://registry.npmjs.org/@types/babel__core/-/babel__core-7.20.5.tgz",
      "integrity": "sha512-qoQprZvz5wQFJwMDqeseRXWv3rqMvhgpbXFfVyWhbx9X47POIA6i/+dXefEmZKoAgOaTdaIgNSMqMIU61yRyzA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/parser": "^7.20.7",
        "@babel/types": "^7.20.7",
        "@types/babel__generator": "*",
        "@types/babel__template": "*",
        "@types/babel__traverse": "*"
      }
    },
    "node_modules/@types/babel__generator": {
      "version": "7.27.1",
      "resolved": "https://registry.npmjs.org/@types/babel__generator/-/babel__generator-7.27.1.tgz",
      "integrity": "sha512-KQmpJ5FrfariHVkTg8oN3AGmEaJLXXLLHain6TMy2Y6P+Lak/Kjro0TZUsclHnNYxZVr9d96aPVJ4dj6nTQh2g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/types": "^7.0.0"
      }
    },
    "node_modules/@types/babel__template": {
      "version": "7.4.4",
      "resolved": "https://registry.npmjs.org/@types/babel__template/-/babel__template-7.4.4.tgz",
      "integrity": "sha512-h/NUaSyG5EyxBIp8YRxo4RMe2/qQgvyowRwVMzhYhBCONbW8PUsg4lkFMrhgZhUe5z3L3MiLDuvyJ/CaPa2A8A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/parser": "^7.1.0",
        "@babel/types": "^7.0.0"
      }
    },
    "node_modules/@types/babel__traverse": {
      "version": "7.28.0",
      "resolved": "https://registry.npmjs.org/@types/babel__traverse/-/babel__traverse-7.28.0.tgz",
      "integrity": "sha512-8PvcXf70gTDZBgt9ptxJ8elBeBjcLOAcOtoO/mPJjtji1+CdGbHgm77om1GrsPxsiE+uXIpNSK64UYaIwQXd4Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/types": "^7.28.2"
      }
    },
    "node_modules/@types/draco3d": {
      "version": "1.4.10",
      "resolved": "https://registry.npmjs.org/@types/draco3d/-/draco3d-1.4.10.tgz",
      "integrity": "sha512-AX22jp8Y7wwaBgAixaSvkoG4M/+PlAcm3Qs4OW8yT9DM4xUpWKeFhLueTAyZF39pviAdcDdeJoACapiAceqNcw==",
      "license": "MIT"
    },
    "node_modules/@types/estree": {
      "version": "1.0.11",
      "resolved": "https://registry.npmjs.org/@types/estree/-/estree-1.0.11.tgz",
      "integrity": "sha512-YBdNe5JcjYR0sPhJW1QIeRCmI11YhYvaRuGCs9+WCeTTb+Yhb2BE2XMe5/wAqF10FK5g3+q1PDhQABfT7aX0gg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@types/offscreencanvas": {
      "version": "2019.7.3",
      "resolved": "https://registry.npmjs.org/@types/offscreencanvas/-/offscreencanvas-2019.7.3.tgz",
      "integrity": "sha512-ieXiYmgSRXUDeOntE1InxjWyvEelZGP63M+cGuquuRLuIKKT1osnkXjxev9B7d1nXSug5vpunx+gNlbVxMlC9A==",
      "license": "MIT"
    },
    "node_modules/@types/react": {
      "version": "19.3.4",
      "resolved": "https://registry.npmjs.org/@types/react/-/react-19.3.4.tgz",
      "integrity": "sha512-T+yZThgNTZ3fbdj82vUZZMO8JtHd6YiHXHhd65LkIyi8wrWmc3rMXgQsFM0M7AqNqkr+A0Yvvg9+Do6MlK5GbA==",
      "license": "MIT",
      "dependencies": {
        "csstype": "^3.2.2"
      }
    },
    "node_modules/@types/react-dom": {
      "version": "19.3.0",
      "resolved": "https://registry.npmjs.org/@types/react-dom/-/react-dom-19.3.0.tgz",
      "integrity": "sha512-ZI7bU42mZXXKHn/qNLEw2IrbiINU7X5+vfgdixBHkCNpYWXjKgfQ/P+uyGb5CjOLB9UcnTeg3rylQtV2hym44Q==",
      "dev": true,
      "license": "MIT",
      "peerDependencies": {
        "@types/react": "^19.3.0"
      }
    },
    "node_modules/@types/react-reconciler": {
      "version": "0.28.9",
      "resolved": "https://registry.npmjs.org/@types/react-reconciler/-/react-reconciler-0.28.9.tgz",
      "integrity": "sha512-HHM3nxyUZ3zAylX8ZEyrDNd2XZOnQ0D5XfunJF5FLQnZbHHYq4UWvW1QfelQNXv1ICNkwYhfxjwfnqivYB6bFg==",
      "license": "MIT",
      "peerDependencies": {
        "@types/react": "*"
      }
    },
    "node_modules/@types/stats.js": {
      "version": "0.17.4",
      "resolved": "https://registry.npmjs.org/@types/stats.js/-/stats.js-0.17.4.tgz",
      "integrity": "sha512-jIBvWWShCvlBqBNIZt0KAshWpvSjhkwkEu4ZUcASoAvhmrgAUI2t1dXrjSL4xXVLB4FznPrIsX3nKXFl/Dt4vA==",
      "license": "MIT"
    },
    "node_modules/@types/three": {
      "version": "0.180.0",
      "resolved": "https://registry.npmjs.org/@types/three/-/three-0.180.0.tgz",
      "integrity": "sha512-ykFtgCqNnY0IPvDro7h+9ZeLY+qjgUWv+qEvUt84grhenO60Hqd4hScHE7VTB9nOQ/3QM8lkbNE+4vKjEpUxKg==",
      "license": "MIT",
      "dependencies": {
        "@dimforge/rapier3d-compat": "~0.12.0",
        "@tweenjs/tween.js": "~23.1.3",
        "@types/stats.js": "*",
        "@types/webxr": "*",
        "@webgpu/types": "*",
        "fflate": "~0.8.2",
        "meshoptimizer": "~0.22.0"
      }
    },
    "node_modules/@types/three/node_modules/@dimforge/rapier3d-compat": {
      "version": "0.12.0",
      "resolved": "https://registry.npmjs.org/@dimforge/rapier3d-compat/-/rapier3d-compat-0.12.0.tgz",
      "integrity": "sha512-uekIGetywIgopfD97oDL5PfeezkFpNhwlzlaEYNOA0N6ghdsOvh/HYjSMek5Q2O1PYvRSDFcqFVJl4r4ZBwOow==",
      "license": "Apache-2.0"
    },
    "node_modules/@types/webxr": {
      "version": "0.5.24",
      "resolved": "https://registry.npmjs.org/@types/webxr/-/webxr-0.5.24.tgz",
      "integrity": "sha512-h8fgEd/DpoS9CBrjEQXR+dIDraopAEfu4wYVNY2tEPwk60stPWhvZMf4Foo5FakuQ7HFZoa8WceaWFervK2Ovg==",
      "license": "MIT"
    },
    "node_modules/@use-gesture/core": {
      "version": "10.3.1",
      "resolved": "https://registry.npmjs.org/@use-gesture/core/-/core-10.3.1.tgz",
      "integrity": "sha512-WcINiDt8WjqBdUXye25anHiNxPc0VOrlT8F6LLkU6cycrOGUDyY/yyFmsg3k8i5OLvv25llc0QC45GhR/C8llw==",
      "license": "MIT"
    },
    "node_modules/@use-gesture/react": {
      "version": "10.3.1",
      "resolved": "https://registry.npmjs.org/@use-gesture/react/-/react-10.3.1.tgz",
      "integrity": "sha512-Yy19y6O2GJq8f7CHf7L0nxL8bf4PZCPaVOCgJrusOeFHY1LvHgYXnmnXg6N5iwAnbgbZCDjo60SiM6IPJi9C5g==",
      "license": "MIT",
      "dependencies": {
        "@use-gesture/core": "10.3.1"
      },
      "peerDependencies": {
        "react": ">= 16.8.0"
      }
    },
    "node_modules/@vitejs/plugin-react": {
      "version": "5.2.0",
      "resolved": "https://registry.npmjs.org/@vitejs/plugin-react/-/plugin-react-5.2.0.tgz",
      "integrity": "sha512-YmKkfhOAi3wsB1PhJq5Scj3GXMn3WvtQ/JC0xoopuHoXSdmtdStOpFrYaT1kie2YgFBcIe64ROzMYRjCrYOdYw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.29.0",
        "@babel/plugin-transform-react-jsx-self": "^7.27.1",
        "@babel/plugin-transform-react-jsx-source": "^7.27.1",
        "@rolldown/pluginutils": "1.0.0-rc.3",
        "@types/babel__core": "^7.20.5",
        "react-refresh": "^0.18.0"
      },
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "peerDependencies": {
        "vite": "^4.2.0 || ^5.0.0 || ^6.0.0 || ^7.0.0 || ^8.0.0"
      }
    },
    "node_modules/@webgpu/types": {
      "version": "0.1.74",
      "resolved": "https://registry.npmjs.org/@webgpu/types/-/types-0.1.74.tgz",
      "integrity": "sha512-lgiI4hbuLcI9unnm2cL/tvCaQU45dp0xcLWJh5uB/9MBGvIA4F8XIk7nSiBeg+K4xWGYwgZKn80LmERI5CxoTA==",
      "license": "BSD-3-Clause"
    },
    "node_modules/base64-js": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/base64-js/-/base64-js-1.5.1.tgz",
      "integrity": "sha512-AKpaYlHn8t4SVbOHCy+b5+KKgvR4vrsD8vbvrbiQJps7fKDTkjkDry6ji0rUJjC0kzbNePLwzxq8iypo41qeWA==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT"
    },
    "node_modules/baseline-browser-mapping": {
      "version": "2.11.46",
      "resolved": "https://registry.npmjs.org/baseline-browser-mapping/-/baseline-browser-mapping-2.11.46.tgz",
      "integrity": "sha512-Jk24mGVzPSBapc3c6BQYCfVl0utM/TSF2m45rv7N751py9N6Xyfu+gDyAXEUxxREstjLmpCgHq4ucYuQaP9BQQ==",
      "dev": true,
      "license": "Apache-2.0",
      "bin": {
        "baseline-browser-mapping": "dist/cli.cjs"
      },
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/bidi-js": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/bidi-js/-/bidi-js-1.1.0.tgz",
      "integrity": "sha512-fX1Onk0tdVPC7obPWB5EbJ1z7NVhLq4m2xZLq2YXBkxzMXIGRpNMU88n0EPgWseKl12J7zXs7qrDxPK4sRs2fg==",
      "license": "MIT",
      "dependencies": {
        "require-from-string": "^2.0.2"
      }
    },
    "node_modules/browserslist": {
      "version": "4.30.0",
      "resolved": "https://registry.npmjs.org/browserslist/-/browserslist-4.30.0.tgz",
      "integrity": "sha512-t4ozzUM4hG9tl8A7aKwCVFmXBSbKDkYeduivsnuYQ50ZremInN4uYkxAq4AnwqLxOp03cC4cMf3Dl2VkCxOUEQ==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/browserslist"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/browserslist"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "baseline-browser-mapping": "^2.11.45",
        "caniuse-lite": "^1.0.30001835",
        "electron-to-chromium": "^1.5.513",
        "node-releases": "^2.0.70",
        "update-browserslist-db": "^1.4.0"
      },
      "bin": {
        "browserslist": "cli.js"
      },
      "engines": {
        "node": "^6 || ^7 || ^8 || ^9 || ^10 || ^11 || ^12 || >=13.7"
      }
    },
    "node_modules/buffer": {
      "version": "6.0.3",
      "resolved": "https://registry.npmjs.org/buffer/-/buffer-6.0.3.tgz",
      "integrity": "sha512-FTiCpNxtwiZZHEZbcbTIcZjERVICn9yq/pDFkTl95/AxzD1naBctN7YO68riM/gLSDY7sdrMby8hofADYuuqOA==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "base64-js": "^1.3.1",
        "ieee754": "^1.2.1"
      }
    },
    "node_modules/camera-controls": {
      "version": "3.1.2",
      "resolved": "https://registry.npmjs.org/camera-controls/-/camera-controls-3.1.2.tgz",
      "integrity": "sha512-xkxfpG2ECZ6Ww5/9+kf4mfg1VEYAoe9aDSY+IwF0UEs7qEzwy0aVRfs2grImIECs/PoBtWFrh7RXsQkwG922JA==",
      "license": "MIT",
      "engines": {
        "node": ">=22.0.0",
        "npm": ">=10.5.1"
      },
      "peerDependencies": {
        "three": ">=0.126.1"
      }
    },
    "node_modules/caniuse-lite": {
      "version": "1.0.30001835",
      "resolved": "https://registry.npmjs.org/caniuse-lite/-/caniuse-lite-1.0.30001835.tgz",
      "integrity": "sha512-IG9v1v4TDMba/t3JZ1D1z1N+t2WIkFg3OnHbYwKR0tgbFbDK86BjYKUF1tPV4AzSESzvrSEDCPHvNs6oL5oyww==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/browserslist"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/caniuse-lite"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "CC-BY-4.0"
    },
    "node_modules/convert-source-map": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/convert-source-map/-/convert-source-map-2.0.0.tgz",
      "integrity": "sha512-Kvp459HrV2FEJ1CAsi1Ku+MY3kasH19TFykTz2xWmMeq6bk2NU3XXvfJ+Q61m0xktWwt+1HSYf3JZsTms3aRJg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/cross-env": {
      "version": "7.0.3",
      "resolved": "https://registry.npmjs.org/cross-env/-/cross-env-7.0.3.tgz",
      "integrity": "sha512-+/HKd6EgcQCJGh2PSjZuUitQBQynKor4wrFbRg4DtAgS1aWO+gU52xpH7M9ScGgXSYmAVS9bIJ8EzuaGw0oNAw==",
      "license": "MIT",
      "dependencies": {
        "cross-spawn": "^7.0.1"
      },
      "bin": {
        "cross-env": "src/bin/cross-env.js",
        "cross-env-shell": "src/bin/cross-env-shell.js"
      },
      "engines": {
        "node": ">=10.14",
        "npm": ">=6",
        "yarn": ">=1"
      }
    },
    "node_modules/cross-spawn": {
      "version": "7.1.2",
      "resolved": "https://registry.npmjs.org/cross-spawn/-/cross-spawn-7.1.2.tgz",
      "integrity": "sha512-8BPK2r+sKWC8sDinRwLwrFMq2lXTBBwzYYEB9LiCznfMurOi4FOvQflq3XOLGG+HPdMSVpe+k/s96+AtDEOgPg==",
      "license": "MIT",
      "dependencies": {
        "path-key": "^3.1.0",
        "shebang-command": "^2.0.0",
        "which": "^2.0.1"
      },
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/csstype": {
      "version": "3.2.4",
      "resolved": "https://registry.npmjs.org/csstype/-/csstype-3.2.4.tgz",
      "integrity": "sha512-PoKaoPzQapnEoqUSnHx1u6W6ku8CVEgKsnpmmzU3m1nwkidpPBQ8V/Zq2+bWNrsOKoKLwTGdbx6xF7BXP1zLVQ==",
      "license": "MIT"
    },
    "node_modules/debug": {
      "version": "4.4.3",
      "resolved": "https://registry.npmjs.org/debug/-/debug-4.4.3.tgz",
      "integrity": "sha512-RGwwWnwQvkVfavKVt22FGLw+xYSdzARwm0ru6DhTVA3umU5hZc28V3kO4stgYryrTlLpuvgI9GiijltAjNbcqA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ms": "^2.1.3"
      },
      "engines": {
        "node": ">=6.0"
      },
      "peerDependenciesMeta": {
        "supports-color": {
          "optional": true
        }
      }
    },
    "node_modules/detect-gpu": {
      "version": "5.0.70",
      "resolved": "https://registry.npmjs.org/detect-gpu/-/detect-gpu-5.0.70.tgz",
      "integrity": "sha512-bqerEP1Ese6nt3rFkwPnGbsUF9a4q+gMmpTVVOEzoCyeCc+y7/RvJnQZJx1JwhgQI5Ntg0Kgat8Uu7XpBqnz1w==",
      "license": "MIT",
      "dependencies": {
        "webgl-constants": "^1.1.1"
      }
    },
    "node_modules/draco3d": {
      "version": "1.5.9",
      "resolved": "https://registry.npmjs.org/draco3d/-/draco3d-1.5.9.tgz",
      "integrity": "sha512-MqC0eAfW5gPATGY3GABIyFWpHwdDGAyewTdek5R/e+mhI9ZDUMKb2mTDkTMUW0+Vm7an+ThEMUop3+svS72Uug==",
      "license": "Apache-2.0"
    },
    "node_modules/electron-to-chromium": {
      "version": "1.5.515",
      "resolved": "https://registry.npmjs.org/electron-to-chromium/-/electron-to-chromium-1.5.515.tgz",
      "integrity": "sha512-WF3ablRiaduQgpJUG2CaaZE/mE9KoJJoe7vbcZ8SgxD1eo3iSEANlgo7UOl34qFxhsFjxq+/9AISR3ySEnrdqw==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/esbuild": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/esbuild/-/esbuild-0.28.2.tgz",
      "integrity": "sha512-HKVLS8dvII+xoKW9kmqxbRKrnWEXfJJr/FZhhJmiqIB0e053QNYFqOBouTMO/k5sID4MvCiUCvv8b9M4h32wIA==",
      "dev": true,
      "hasInstallScript": true,
      "license": "MIT",
      "bin": {
        "esbuild": "bin/esbuild"
      },
      "engines": {
        "node": ">=18"
      },
      "optionalDependencies": {
        "@esbuild/aix-ppc64": "0.28.2",
        "@esbuild/android-arm": "0.28.2",
        "@esbuild/android-arm64": "0.28.2",
        "@esbuild/android-x64": "0.28.2",
        "@esbuild/darwin-arm64": "0.28.2",
        "@esbuild/darwin-x64": "0.28.2",
        "@esbuild/freebsd-arm64": "0.28.2",
        "@esbuild/freebsd-x64": "0.28.2",
        "@esbuild/linux-arm": "0.28.2",
        "@esbuild/linux-arm64": "0.28.2",
        "@esbuild/linux-ia32": "0.28.2",
        "@esbuild/linux-loong64": "0.28.2",
        "@esbuild/linux-mips64el": "0.28.2",
        "@esbuild/linux-ppc64": "0.28.2",
        "@esbuild/linux-riscv64": "0.28.2",
        "@esbuild/linux-s390x": "0.28.2",
        "@esbuild/linux-x64": "0.28.2",
        "@esbuild/netbsd-arm64": "0.28.2",
        "@esbuild/netbsd-x64": "0.28.2",
        "@esbuild/openbsd-arm64": "0.28.2",
        "@esbuild/openbsd-x64": "0.28.2",
        "@esbuild/openharmony-arm64": "0.28.2",
        "@esbuild/sunos-x64": "0.28.2",
        "@esbuild/win32-arm64": "0.28.2",
        "@esbuild/win32-ia32": "0.28.2",
        "@esbuild/win32-x64": "0.28.2"
      }
    },
    "node_modules/escalade": {
      "version": "3.2.0",
      "resolved": "https://registry.npmjs.org/escalade/-/escalade-3.2.0.tgz",
      "integrity": "sha512-WUj2qlxaQtO4g6Pq5c29GTcWGDyd8itL8zTlipgECz3JesAiiOKotd8JU6otB3PACgG6xkJUyVhboMS+bje/jA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/fdir": {
      "version": "6.5.0",
      "resolved": "https://registry.npmjs.org/fdir/-/fdir-6.5.0.tgz",
      "integrity": "sha512-tIbYtZbucOs0BRGqPJkshJUYdL+SDH7dVM8gjy+ERp3WAUjLEFJE+02kanyHtwjWOnwrKYBiwAmM0p4kLJAnXg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12.0.0"
      },
      "peerDependencies": {
        "picomatch": "^3 || ^4"
      },
      "peerDependenciesMeta": {
        "picomatch": {
          "optional": true
        }
      }
    },
    "node_modules/fflate": {
      "version": "0.8.4",
      "resolved": "https://registry.npmjs.org/fflate/-/fflate-0.8.4.tgz",
      "integrity": "sha512-31zLjOeUJqsPvFbeH42HtJbWsD1yuoqmx8qkBr34rC7FbWbN8R8wdFydoXLcT2zM+LjOdXZxUQ6e7lcub5vuoQ==",
      "license": "MIT"
    },
    "node_modules/fsevents": {
      "version": "2.3.3",
      "resolved": "https://registry.npmjs.org/fsevents/-/fsevents-2.3.3.tgz",
      "integrity": "sha512-5xoDfX+fL7faATnagmWPpbFtwh/R77WmMMqqHGS65C3vvB0YHrgF+B1YmZ3441tMj5n63k0212XNoJwzlhffQw==",
      "dev": true,
      "hasInstallScript": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^8.16.0 || ^10.6.0 || >=11.0.0"
      }
    },
    "node_modules/gensync": {
      "version": "1.0.0-beta.2",
      "resolved": "https://registry.npmjs.org/gensync/-/gensync-1.0.0-beta.2.tgz",
      "integrity": "sha512-3hN7NaskYvMDLQY55gnW3NQ+mesEAepTqlg+VEbj7zzqEMBVNhzcGYYeqFo/TlYz6eQiFcp1HcsCZO+nGgS8zg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/glsl-noise": {
      "version": "0.0.0",
      "resolved": "https://registry.npmjs.org/glsl-noise/-/glsl-noise-0.0.0.tgz",
      "integrity": "sha512-b/ZCF6amfAUb7dJM/MxRs7AetQEahYzJ8PtgfrmEdtw6uyGOr+ZSGtgjFm6mfsBkxJ4d2W7kg+Nlqzqvn3Bc0w==",
      "license": "MIT"
    },
    "node_modules/hls.js": {
      "version": "1.7.5",
      "resolved": "https://registry.npmjs.org/hls.js/-/hls.js-1.7.5.tgz",
      "integrity": "sha512-QeE7+eC4fQ5LoeUbfg86tf6M5Nr9LMPMtRCRN42SsKM7AAKGjNULFFlWfKlNZDtBbFBmwQ8VM/pKIcx7TvNE5g==",
      "license": "Apache-2.0"
    },
    "node_modules/ieee754": {
      "version": "1.2.1",
      "resolved": "https://registry.npmjs.org/ieee754/-/ieee754-1.2.1.tgz",
      "integrity": "sha512-dcyqhDvX1C46lXZcVqCpK+FtMRQVdIMN6/Df5js2zouUsqG7I6sFxitIC+7KYK29KdXOLHdu9zL4sFnoVQnqaA==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "BSD-3-Clause"
    },
    "node_modules/immediate": {
      "version": "3.0.6",
      "resolved": "https://registry.npmjs.org/immediate/-/immediate-3.0.6.tgz",
      "integrity": "sha512-XXOFtyqDjNDAQxVfYxuF7g9Il/IbWmmlQg2MYKOH8ExIT1qg6xc4zyS3HaEEATgs1btfzxq15ciUiY7gjSXRGQ==",
      "license": "MIT"
    },
    "node_modules/is-promise": {
      "version": "2.2.2",
      "resolved": "https://registry.npmjs.org/is-promise/-/is-promise-2.2.2.tgz",
      "integrity": "sha512-+lP4/6lKUBfQjZ2pdxThZvLUAafmZb8OAxFb8XXtiQmS35INgr85hdOGoEs124ez1FCnZJt6jau/T+alh58QFQ==",
      "license": "MIT"
    },
    "node_modules/isexe": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/isexe/-/isexe-2.0.0.tgz",
      "integrity": "sha512-RHxMLp9lnKHGHRng9QFhRCMbYAcVpn69smSGcq3f36xjgVVWThj4qqLbTLlq7Ssj8B+fIQ1EuCEGI2lKsyQeIw==",
      "license": "ISC"
    },
    "node_modules/its-fine": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/its-fine/-/its-fine-2.1.1.tgz",
      "integrity": "sha512-C5ZoVkeqSt0Aje0tzESO+iT/EQpNFNL39GkP7mCACtoZUFD6GcyerFCr6kp0ZtiII4W9HoYkY48Soy5xE/uHKw==",
      "license": "MIT",
      "dependencies": {
        "@types/react-reconciler": "^0.28.9"
      },
      "peerDependencies": {
        "react": "^19.0.0"
      }
    },
    "node_modules/js-tokens": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/js-tokens/-/js-tokens-4.0.0.tgz",
      "integrity": "sha512-RdJUflcE3cUzKiMqQgsCu06FPu9UdIJO0beYbPhHN4k6apgJtifcoCtT9bcxOpYBtpD2kCM6Sbzg4CausW/PKQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jsesc": {
      "version": "3.1.0",
      "resolved": "https://registry.npmjs.org/jsesc/-/jsesc-3.1.0.tgz",
      "integrity": "sha512-/sM3dO2FOzXjKQhJuo0Q173wf2KOo8t4I8vHy6lF9poUp7bKT0/NHE8fPX23PwfhnykfqnC2xRxOnVw5XuGIaA==",
      "dev": true,
      "license": "MIT",
      "bin": {
        "jsesc": "bin/jsesc"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/json5": {
      "version": "2.2.3",
      "resolved": "https://registry.npmjs.org/json5/-/json5-2.2.3.tgz",
      "integrity": "sha512-XmOWe7eyHYH14cLdVPoyg+GOH3rYX++KpzrylJwSW98t3Nk+U8XOl8FWKOgwtzdb8lXGf6zYwDUzeHMWfxasyg==",
      "dev": true,
      "license": "MIT",
      "bin": {
        "json5": "lib/cli.js"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/lie": {
      "version": "3.3.0",
      "resolved": "https://registry.npmjs.org/lie/-/lie-3.3.0.tgz",
      "integrity": "sha512-UaiMJzeWRlEujzAuw5LokY1L5ecNQYZKfmyZ9L7wDHb/p5etKaxXhohBcrw0EYby+G/NA52vRSN4N39dxHAIwQ==",
      "license": "MIT",
      "dependencies": {
        "immediate": "~3.0.5"
      }
    },
    "node_modules/lru-cache": {
      "version": "5.1.1",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-5.1.1.tgz",
      "integrity": "sha512-KpNARQA3Iwv+jTA0utUVVbrh+Jlrr1Fv0e56GGzAFOXN7dk/FviaDW8LHmK52DlcH4WP2n6gI8vN1aesBFgo9w==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "yallist": "^3.0.2"
      }
    },
    "node_modules/lucide-react": {
      "version": "0.552.0",
      "resolved": "https://registry.npmjs.org/lucide-react/-/lucide-react-0.552.0.tgz",
      "integrity": "sha512-g9WCjmfwqbexSnZE+2cl21PCfXOcqnGeWeMTNAOGEfpPbm/ZF4YIq77Z8qWrxbu660EKuLB4nSLggoKnCb+isw==",
      "license": "ISC",
      "peerDependencies": {
        "react": "^16.5.1 || ^17.0.0 || ^18.0.0 || ^19.0.0"
      }
    },
    "node_modules/maath": {
      "version": "0.10.8",
      "resolved": "https://registry.npmjs.org/maath/-/maath-0.10.8.tgz",
      "integrity": "sha512-tRvbDF0Pgqz+9XUa4jjfgAQ8/aPKmQdWXilFu2tMy4GWj4NOsx99HlULO4IeREfbO3a0sA145DZYyvXPkybm0g==",
      "license": "MIT",
      "peerDependencies": {
        "@types/three": ">=0.134.0",
        "three": ">=0.134.0"
      }
    },
    "node_modules/meshline": {
      "version": "3.3.1",
      "resolved": "https://registry.npmjs.org/meshline/-/meshline-3.3.1.tgz",
      "integrity": "sha512-/TQj+JdZkeSUOl5Mk2J7eLcYTLiQm2IDzmlSvYm7ov15anEcDJ92GHqqazxTSreeNgfnYu24kiEvvv0WlbCdFQ==",
      "license": "MIT",
      "peerDependencies": {
        "three": ">=0.137"
      }
    },
    "node_modules/meshoptimizer": {
      "version": "0.22.0",
      "resolved": "https://registry.npmjs.org/meshoptimizer/-/meshoptimizer-0.22.0.tgz",
      "integrity": "sha512-IebiK79sqIy+E4EgOr+CAw+Ke8hAspXKzBd0JdgEmPHiAwmvEj2S4h1rfvo+o/BnfEYd/jAOg5IeeIjzlzSnDg==",
      "license": "MIT"
    },
    "node_modules/ms": {
      "version": "2.1.3",
      "resolved": "https://registry.npmjs.org/ms/-/ms-2.1.3.tgz",
      "integrity": "sha512-6FlzubTLZG3J2a/NVCAleEhjzq5oxgHyaCU9yYXvcLsvoVaHJq/s5xXI6/XXP6tz7R9xAOtHnSO/tXtF3WRTlA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/nanoid": {
      "version": "3.3.20",
      "resolved": "https://registry.npmjs.org/nanoid/-/nanoid-3.3.20.tgz",
      "integrity": "sha512-uKdg2G3GNCKQn9byYOpxbGqrT2fGO5KRt5J/8b3pok8rT6qxGWF6hxMyJiEYtAf+FVyYuD9hRaDqX5uPFYJ4ZQ==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "bin": {
        "nanoid": "bin/nanoid.cjs"
      },
      "engines": {
        "node": "^10 || ^12 || ^13.7 || ^14 || >=15.0.1"
      }
    },
    "node_modules/node-releases": {
      "version": "2.0.71",
      "resolved": "https://registry.npmjs.org/node-releases/-/node-releases-2.0.71.tgz",
      "integrity": "sha512-cStaBkGexA4a3nKGgUOEwSMTmRkRtj6KQGFAPpa/erYWTA72Hkc63mAP1pAC+TA96cdXdGbX5mKDojzdqRR1Kg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/path-key": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/path-key/-/path-key-3.1.1.tgz",
      "integrity": "sha512-ojmeN0qd+y0jszEtoY48r0Peq5dwMEkIlCOu6Q5f41lfkswXuKtYrhgoTpLnyIcHm24Uhqx+5Tqm2InSwLhE6Q==",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/picocolors": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/picocolors/-/picocolors-1.1.1.tgz",
      "integrity": "sha512-xceH2snhtb5M9liqDsmEw56le376mTZkEX/jEb/RxNFyegNul7eNslCXP9FDj/Lcu0X8KEyMceP2ntpaHrDEVA==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/picomatch": {
      "version": "4.0.7",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-4.0.7.tgz",
      "integrity": "sha512-qcJu88Q2IWqJsDD529JKMdwGm/dvInW4HvQnRwiH9JtihJvzGOscDtHE3x1pBKeUOTysQ8kVmLnJ2kJu7yhcGA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/playwright-core": {
      "version": "1.66.1",
      "resolved": "https://registry.npmjs.org/playwright-core/-/playwright-core-1.66.1.tgz",
      "integrity": "sha512-lP5efAl+gYWinAxY57w9Nmrx84KG5xTxwNkMp+wygEFVXHLLjSIoVqRqW0DgJlLcTdr4qOKjyiyMb3tLHxJBAg==",
      "dev": true,
      "license": "Apache-2.0",
      "bin": {
        "playwright-core": "cli.js"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/postcss": {
      "version": "8.5.35",
      "resolved": "https://registry.npmjs.org/postcss/-/postcss-8.5.35.tgz",
      "integrity": "sha512-BcO2AITrmcLMT9E6ePMePF2b8zIO3bDQrwcojnCZFncJ0V5cdITS09TOST7mj1wm/lCCMPmwkYUX3kY5zdLifA==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/postcss"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "nanoid": "^3.3.20",
        "picocolors": "^1.1.1",
        "source-map-js": "^1.3.0"
      },
      "engines": {
        "node": "^10 || ^12 || >=14"
      }
    },
    "node_modules/potpack": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/potpack/-/potpack-1.0.2.tgz",
      "integrity": "sha512-choctRBIV9EMT9WGAZHn3V7t0Z2pMQyl0EZE6pFc/6ml3ssw7Dlf/oAOvFwjm1HVsqfQN8GfeFyJ+d8tRzqueQ==",
      "license": "ISC"
    },
    "node_modules/promise-worker-transferable": {
      "version": "1.0.4",
      "resolved": "https://registry.npmjs.org/promise-worker-transferable/-/promise-worker-transferable-1.0.4.tgz",
      "integrity": "sha512-bN+0ehEnrXfxV2ZQvU2PetO0n4gqBD4ulq3MI1WOPLgr7/Mg9yRQkX5+0v1vagr74ZTsl7XtzlaYDo2EuCeYJw==",
      "license": "Apache-2.0",
      "dependencies": {
        "is-promise": "^2.1.0",
        "lie": "^3.0.2"
      }
    },
    "node_modules/react": {
      "version": "19.3.1",
      "resolved": "https://registry.npmjs.org/react/-/react-19.3.1.tgz",
      "integrity": "sha512-QNhWdt7nrgVWWQG58QuGsAR3jv3Hbe4mb4vz7w2csnHavciZJgda1CPNaldF6eVxv90ud3jUXpKlHL69gO38yw==",
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/react-dom": {
      "version": "19.3.1",
      "resolved": "https://registry.npmjs.org/react-dom/-/react-dom-19.3.1.tgz",
      "integrity": "sha512-Y0bARz53lhEC1NMCASs0/j+faB/zqt3R8hpvg1e8+61ZVJ4UL0UdC4cBbXfZMcIuhrfgeILTLe+ZeBCavQPtKQ==",
      "license": "MIT",
      "dependencies": {
        "scheduler": "^0.28.0"
      },
      "peerDependencies": {
        "react": "^19.3.1"
      }
    },
    "node_modules/react-refresh": {
      "version": "0.18.0",
      "resolved": "https://registry.npmjs.org/react-refresh/-/react-refresh-0.18.0.tgz",
      "integrity": "sha512-QgT5//D3jfjJb6Gsjxv0Slpj23ip+HtOpnNgnb2S5zU3CB26G/IDPGoy4RJB42wzFE46DRsstbW6tKHoKbhAxw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/react-use-measure": {
      "version": "2.1.7",
      "resolved": "https://registry.npmjs.org/react-use-measure/-/react-use-measure-2.1.7.tgz",
      "integrity": "sha512-KrvcAo13I/60HpwGO5jpW7E9DfusKyLPLvuHlUyP5zqnmAPhNc6qTRjUQrdTADl0lpPpDVU2/Gg51UlOGHXbdg==",
      "license": "MIT",
      "peerDependencies": {
        "react": ">=16.13",
        "react-dom": ">=16.13"
      },
      "peerDependenciesMeta": {
        "react-dom": {
          "optional": true
        }
      }
    },
    "node_modules/require-from-string": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/require-from-string/-/require-from-string-2.0.2.tgz",
      "integrity": "sha512-Xf0nWe6RseziFMu+Ap9biiUbmplq6S9/p+7w7YXP/JBHhrUDDUhwa+vANyubuqfZWTveU//DYVGsDG7RKL/vEw==",
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/rollup": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/rollup/-/rollup-4.71.1.tgz",
      "integrity": "sha512-5Wu/klxqKQmw8Nm0fihfD8bLQjvHMxaqp1sfJlfWg1mMkKpHcvxeBte2r3Jl1H9Dedm+BheVRtF6Arfsy0+0AQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/estree": "^1.0.11"
      },
      "bin": {
        "rollup": "dist/bin/rollup"
      },
      "engines": {
        "node": ">=18.0.0",
        "npm": ">=8.0.0"
      },
      "optionalDependencies": {
        "@rollup/rollup-android-arm-eabi": "4.71.1",
        "@rollup/rollup-android-arm64": "4.71.1",
        "@rollup/rollup-android-x64": "4.71.1",
        "@rollup/rollup-darwin-arm64": "4.71.1",
        "@rollup/rollup-darwin-x64": "4.71.1",
        "@rollup/rollup-freebsd-arm64": "4.71.1",
        "@rollup/rollup-freebsd-x64": "4.71.1",
        "@rollup/rollup-linux-arm-gnueabihf": "4.71.1",
        "@rollup/rollup-linux-arm-musleabihf": "4.71.1",
        "@rollup/rollup-linux-arm64-gnu": "4.71.1",
        "@rollup/rollup-linux-arm64-musl": "4.71.1",
        "@rollup/rollup-linux-loong64-gnu": "4.71.1",
        "@rollup/rollup-linux-loong64-musl": "4.71.1",
        "@rollup/rollup-linux-ppc64-gnu": "4.71.1",
        "@rollup/rollup-linux-ppc64-musl": "4.71.1",
        "@rollup/rollup-linux-riscv64-gnu": "4.71.1",
        "@rollup/rollup-linux-riscv64-musl": "4.71.1",
        "@rollup/rollup-linux-s390x-gnu": "4.71.1",
        "@rollup/rollup-linux-x64-gnu": "4.71.1",
        "@rollup/rollup-linux-x64-musl": "4.71.1",
        "@rollup/rollup-openbsd-x64": "4.71.1",
        "@rollup/rollup-openharmony-arm64": "4.71.1",
        "@rollup/rollup-win32-arm64-msvc": "4.71.1",
        "@rollup/rollup-win32-ia32-msvc": "4.71.1",
        "@rollup/rollup-win32-x64-gnu": "4.71.1",
        "@rollup/rollup-win32-x64-msvc": "4.71.1",
        "fsevents": "~2.3.2"
      }
    },
    "node_modules/scheduler": {
      "version": "0.28.0",
      "resolved": "https://registry.npmjs.org/scheduler/-/scheduler-0.28.0.tgz",
      "integrity": "sha512-juorfCmIkIw8tT+p5BXSm6PJjQF/ycEYmKyzURCIt/RaZIhL+PulbQ9Yu2z1HdOJDdqDTlxA1+xKBmHXJsczAw==",
      "license": "MIT"
    },
    "node_modules/semver": {
      "version": "6.3.2",
      "resolved": "https://registry.npmjs.org/semver/-/semver-6.3.2.tgz",
      "integrity": "sha512-GYrCADwpu6yV5OAvchkQ27Z5wwMxWAEMg5NNWjyHh/5DboFFqbdbvYNIvZouQpxXyeMPoTOh0vdPYKlf0ZswdQ==",
      "dev": true,
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      }
    },
    "node_modules/shebang-command": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/shebang-command/-/shebang-command-2.0.0.tgz",
      "integrity": "sha512-kHxr2zZpYtdmrN1qDjrrX/Z1rR1kG8Dx+gkpK1G4eXmvXswmcE1hTWBWYUzlraYw1/yZp6YuDY77YtvbN0dmDA==",
      "license": "MIT",
      "dependencies": {
        "shebang-regex": "^3.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/shebang-regex": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/shebang-regex/-/shebang-regex-3.0.0.tgz",
      "integrity": "sha512-7++dFhtcx3353uBaq8DDR4NuxBetBzC7ZQOhmTQInHEd6bSrXdiEyzCvG07Z44UYdLShWUyXt5M/yhz8ekcb1A==",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/source-map-js": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/source-map-js/-/source-map-js-1.3.0.tgz",
      "integrity": "sha512-pdUVfIWcK0kCgK831ibqkZDcL7I9zljjOu0TQFnA+fiQ6y1CYqYB7RkTOHHO45FGMg5P/Mvk/+4ToQ7gAYAL5Q==",
      "dev": true,
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/stats-gl": {
      "version": "2.4.2",
      "resolved": "https://registry.npmjs.org/stats-gl/-/stats-gl-2.4.2.tgz",
      "integrity": "sha512-g5O9B0hm9CvnM36+v7SFl39T7hmAlv541tU81ME8YeSb3i1CIP5/QdDeSB3A0la0bKNHpxpwxOVRo2wFTYEosQ==",
      "license": "MIT",
      "dependencies": {
        "@types/three": "*",
        "three": "^0.170.0"
      },
      "peerDependencies": {
        "@types/three": "*",
        "three": "*"
      }
    },
    "node_modules/stats-gl/node_modules/three": {
      "version": "0.170.0",
      "resolved": "https://registry.npmjs.org/three/-/three-0.170.0.tgz",
      "integrity": "sha512-FQK+LEpYc0fBD+J8g6oSEyyNzjp+Q7Ks1C568WWaoMRLW+TkNNWmenWeGgJjV105Gd+p/2ql1ZcjYvNiPZBhuQ==",
      "license": "MIT"
    },
    "node_modules/stats.js": {
      "version": "0.17.0",
      "resolved": "https://registry.npmjs.org/stats.js/-/stats.js-0.17.0.tgz",
      "integrity": "sha512-hNKz8phvYLPEcRkeG1rsGmV5ChMjKDAWU7/OJJdDErPBNChQXxCo3WZurGpnWc6gZhAzEPFad1aVgyOANH1sMw==",
      "license": "MIT"
    },
    "node_modules/suspend-react": {
      "version": "0.1.3",
      "resolved": "https://registry.npmjs.org/suspend-react/-/suspend-react-0.1.3.tgz",
      "integrity": "sha512-aqldKgX9aZqpoDp3e8/BZ8Dm7x1pJl+qI3ZKxDN0i/IQTWUwBx/ManmlVJ3wowqbno6c2bmiIfs+Um6LbsjJyQ==",
      "license": "MIT",
      "peerDependencies": {
        "react": ">=17.0"
      }
    },
    "node_modules/three": {
      "version": "0.180.0",
      "resolved": "https://registry.npmjs.org/three/-/three-0.180.0.tgz",
      "integrity": "sha512-o+qycAMZrh+TsE01GqWUxUIKR1AL0S8pq7zDkYOQw8GqfX8b8VoCKYUoHbhiX5j+7hr8XsuHDVU6+gkQJQKg9w==",
      "license": "MIT"
    },
    "node_modules/three-mesh-bvh": {
      "version": "0.8.3",
      "resolved": "https://registry.npmjs.org/three-mesh-bvh/-/three-mesh-bvh-0.8.3.tgz",
      "integrity": "sha512-4G5lBaF+g2auKX3P0yqx+MJC6oVt6sB5k+CchS6Ob0qvH0YIhuUk1eYr7ktsIpY+albCqE80/FVQGV190PmiAg==",
      "license": "MIT",
      "peerDependencies": {
        "three": ">= 0.159.0"
      }
    },
    "node_modules/three-stdlib": {
      "version": "2.36.1",
      "resolved": "https://registry.npmjs.org/three-stdlib/-/three-stdlib-2.36.1.tgz",
      "integrity": "sha512-XyGQrFmNQ5O/IoKm556ftwKsBg11TIb301MB5dWNicziQBEs2g3gtOYIf7pFiLa0zI2gUwhtCjv9fmjnxKZ1Cg==",
      "license": "MIT",
      "dependencies": {
        "@types/draco3d": "^1.4.0",
        "@types/offscreencanvas": "^2019.6.4",
        "@types/webxr": "^0.5.2",
        "draco3d": "^1.4.1",
        "fflate": "^0.6.9",
        "potpack": "^1.0.1"
      },
      "peerDependencies": {
        "three": ">=0.128.0"
      }
    },
    "node_modules/three-stdlib/node_modules/fflate": {
      "version": "0.6.11",
      "resolved": "https://registry.npmjs.org/fflate/-/fflate-0.6.11.tgz",
      "integrity": "sha512-3JyEFWGjFn7zHmoa9+zG1BmW7X2okcmAB+0Cnu9UFbVs/jCBnl2A8o065ZlXiw145K3eBM3uLuzrYXC0RK7eDg==",
      "license": "MIT"
    },
    "node_modules/tinyglobby": {
      "version": "0.2.17",
      "resolved": "https://registry.npmjs.org/tinyglobby/-/tinyglobby-0.2.17.tgz",
      "integrity": "sha512-wXR/dYpcqKmfWpEdZjiKJOwCNFndD0DMnrW/cYjVGttEkBfVgcLFHoNrlj47mjOVic9yyNu65alsgF4NQyTa2g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "fdir": "^6.5.0",
        "picomatch": "^4.0.4"
      },
      "engines": {
        "node": ">=12.0.0"
      },
      "funding": {
        "url": "https://github.com/sponsors/SuperchupuDev"
      }
    },
    "node_modules/troika-three-text": {
      "version": "0.52.5",
      "resolved": "https://registry.npmjs.org/troika-three-text/-/troika-three-text-0.52.5.tgz",
      "integrity": "sha512-Ry3jRhic9pzcY4JduSvRRyDmVOSqEW19gT4vtK+aCiPNVcDlmkxvGG0YbFd36RTDq1wExOupXnvNF/j1oiHHDA==",
      "license": "MIT",
      "dependencies": {
        "bidi-js": "^1.0.2",
        "troika-three-utils": "^0.52.5",
        "troika-worker-utils": "^0.52.0",
        "webgl-sdf-generator": "1.1.1"
      },
      "peerDependencies": {
        "three": ">=0.125.0"
      }
    },
    "node_modules/troika-three-utils": {
      "version": "0.52.5",
      "resolved": "https://registry.npmjs.org/troika-three-utils/-/troika-three-utils-0.52.5.tgz",
      "integrity": "sha512-WsePbcX8RtfidRfsxK1eCZCjF81ZDzAKHH/evLs0hdV2wpoCb0vArGZHdzdOJrSS3k4zfdtbKDaBh8+phkrYnw==",
      "license": "MIT",
      "peerDependencies": {
        "three": ">=0.125.0"
      }
    },
    "node_modules/troika-worker-utils": {
      "version": "0.52.0",
      "resolved": "https://registry.npmjs.org/troika-worker-utils/-/troika-worker-utils-0.52.0.tgz",
      "integrity": "sha512-W1CpvTHykaPH5brv5VHLfQo9D1OYuo0cSBEUQFFT/nBUzM8iD6Lq2/tgG/f1OelbAS1WtaTPQzE5uM49egnngw==",
      "license": "MIT"
    },
    "node_modules/tunnel-rat": {
      "version": "0.1.2",
      "resolved": "https://registry.npmjs.org/tunnel-rat/-/tunnel-rat-0.1.2.tgz",
      "integrity": "sha512-lR5VHmkPhzdhrM092lI2nACsLO4QubF0/yoOhzX7c+wIpbN1GjHNzCc91QlpxBi+cnx8vVJ+Ur6vL5cEoQPFpQ==",
      "license": "MIT",
      "dependencies": {
        "zustand": "^4.3.2"
      }
    },
    "node_modules/tunnel-rat/node_modules/zustand": {
      "version": "4.5.7",
      "resolved": "https://registry.npmjs.org/zustand/-/zustand-4.5.7.tgz",
      "integrity": "sha512-CHOUy7mu3lbD6o6LJLfllpjkzhHXSBlX8B9+qPddUsIfeF5S/UZ5q0kmCsnRqT1UHFQZchNFDDzMbQsuesHWlw==",
      "license": "MIT",
      "dependencies": {
        "use-sync-external-store": "^1.2.2"
      },
      "engines": {
        "node": ">=12.7.0"
      },
      "peerDependencies": {
        "@types/react": ">=16.8",
        "immer": ">=9.0.6",
        "react": ">=16.8"
      },
      "peerDependenciesMeta": {
        "@types/react": {
          "optional": true
        },
        "immer": {
          "optional": true
        },
        "react": {
          "optional": true
        }
      }
    },
    "node_modules/typescript": {
      "version": "5.9.3",
      "resolved": "https://registry.npmjs.org/typescript/-/typescript-5.9.3.tgz",
      "integrity": "sha512-jl1vZzPDinLr9eUt3J/t7V6FgNEw9QjvBPdysz9KfQDD41fQrC2Y4vKQdiaUpFT4bXlb1RHhLpp8wtm6M5TgSw==",
      "dev": true,
      "license": "Apache-2.0",
      "bin": {
        "tsc": "bin/tsc",
        "tsserver": "bin/tsserver"
      },
      "engines": {
        "node": ">=14.17"
      }
    },
    "node_modules/update-browserslist-db": {
      "version": "1.4.1",
      "resolved": "https://registry.npmjs.org/update-browserslist-db/-/update-browserslist-db-1.4.1.tgz",
      "integrity": "sha512-6wmRjs6dnDMdO/Lez70VsBVHFnnKnhH2klppmVds65i3Pf4U93jaxLp789FgG0lJcAdED7bvxPSK5HFDvbMlzQ==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/browserslist"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/browserslist"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "escalade": "^3.2.0",
        "picocolors": "^1.1.1"
      },
      "bin": {
        "update-browserslist-db": "cli.js"
      },
      "peerDependencies": {
        "browserslist": ">= 4.21.0"
      }
    },
    "node_modules/use-sync-external-store": {
      "version": "1.7.0",
      "resolved": "https://registry.npmjs.org/use-sync-external-store/-/use-sync-external-store-1.7.0.tgz",
      "integrity": "sha512-6L+EeigHMQhdaIPNIFUKwfWJSwWFQ8gJbJ2DLOs5sDIegTwR9fRxvnM3uciHKjIZhFz+KAv2emhWMRvDmMcY8A==",
      "license": "MIT",
      "peerDependencies": {
        "react": "^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0"
      }
    },
    "node_modules/utility-types": {
      "version": "3.11.0",
      "resolved": "https://registry.npmjs.org/utility-types/-/utility-types-3.11.0.tgz",
      "integrity": "sha512-6Z7Ma2aVEWisaL6TvBCy7P8rm2LQoPv6dJ7ecIaIixHcwfbJ0x7mWdbcwlIM5IGQxPZSFYeqRCqlOOeKoJYMkw==",
      "license": "MIT",
      "engines": {
        "node": ">= 4"
      }
    },
    "node_modules/vite": {
      "version": "7.3.8",
      "resolved": "https://registry.npmjs.org/vite/-/vite-7.3.8.tgz",
      "integrity": "sha512-3tTi78MAKhVk9h+YZVXMQ8POmneJuE97QUPAWtJghHzhH7BAyiqQOC2KZh1DWOsu/USB2cRXhznPByaabvYXfw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "esbuild": "^0.27.0 || ^0.28.0",
        "fdir": "^6.5.0",
        "picomatch": "^4.0.3",
        "postcss": "^8.5.6",
        "rollup": "^4.43.0",
        "tinyglobby": "^0.2.15"
      },
      "bin": {
        "vite": "bin/vite.js"
      },
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "funding": {
        "url": "https://github.com/vitejs/vite?sponsor=1"
      },
      "optionalDependencies": {
        "fsevents": "~2.3.3"
      },
      "peerDependencies": {
        "@types/node": "^20.19.0 || >=22.12.0",
        "jiti": ">=1.21.0",
        "less": "^4.0.0",
        "lightningcss": "^1.21.0",
        "sass": "^1.70.0",
        "sass-embedded": "^1.70.0",
        "stylus": ">=0.54.8",
        "sugarss": "^5.0.0",
        "terser": "^5.16.0",
        "tsx": "^4.8.1",
        "yaml": "^2.4.2"
      },
      "peerDependenciesMeta": {
        "@types/node": {
          "optional": true
        },
        "jiti": {
          "optional": true
        },
        "less": {
          "optional": true
        },
        "lightningcss": {
          "optional": true
        },
        "sass": {
          "optional": true
        },
        "sass-embedded": {
          "optional": true
        },
        "stylus": {
          "optional": true
        },
        "sugarss": {
          "optional": true
        },
        "terser": {
          "optional": true
        },
        "tsx": {
          "optional": true
        },
        "yaml": {
          "optional": true
        }
      }
    },
    "node_modules/webgl-constants": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/webgl-constants/-/webgl-constants-1.1.1.tgz",
      "integrity": "sha512-LkBXKjU5r9vAW7Gcu3T5u+5cvSvh5WwINdr0C+9jpzVB41cjQAP5ePArDtk/WHYdVj0GefCgM73BA7FlIiNtdg=="
    },
    "node_modules/webgl-sdf-generator": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/webgl-sdf-generator/-/webgl-sdf-generator-1.1.1.tgz",
      "integrity": "sha512-9Z0JcMTFxeE+b2x1LJTdnaT8rT8aEp7MVxkNwoycNmJWwPdzoXzMh0BjJSh/AEFP+KPYZUli814h8bJZFIZ2jA==",
      "license": "MIT"
    },
    "node_modules/which": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/which/-/which-2.0.2.tgz",
      "integrity": "sha512-BLI3Tl1TW3Pvl70l3yq3Y64i+awpwXqsGBYWkkqMtnbXgrMD+yj7rhW0kuEDxzJaYXGjEW5ogapKNMEKNMjibA==",
      "license": "ISC",
      "dependencies": {
        "isexe": "^2.0.0"
      },
      "bin": {
        "node-which": "bin/node-which"
      },
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/yallist": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/yallist/-/yallist-3.1.1.tgz",
      "integrity": "sha512-a4UGQaWPH59mOXUYnAG2ewncQS4i4F43Tv3JoAM+s2VDAmS9NsK8GpDMLrCHPksFT7h3K6TOoUNn2pb7RoXx4g==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/zustand": {
      "version": "5.1.1",
      "resolved": "https://registry.npmjs.org/zustand/-/zustand-5.1.1.tgz",
      "integrity": "sha512-gFaQOZA92bF7cdh3zdiL66Xu3tXPqiSTzCmQBUYqGwwOaEUX+khKyJfY4mSauIOuZ2fJ7f02roWTGBFwa5a0cg==",
      "license": "MIT",
      "engines": {
        "node": ">=12.20.0"
      },
      "peerDependencies": {
        "@types/react": ">=18.0.0",
        "immer": ">=9.0.6",
        "react": ">=18.0.0",
        "use-sync-external-store": ">=1.2.0"
      },
      "peerDependenciesMeta": {
        "@types/react": {
          "optional": true
        },
        "immer": {
          "optional": true
        },
        "react": {
          "optional": true
        },
        "use-sync-external-store": {
          "optional": true
        }
      }
    }
  }
}
````
