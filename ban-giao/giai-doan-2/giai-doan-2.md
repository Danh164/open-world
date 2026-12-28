# Thất Sơn Huyền Bí · Giai đoạn 2

## Thiết kế ngắn

Người chơi trở về An Giang, tìm lại những trang nhật ký thất lạc của ông nội. Chuyến đi bắt đầu ở đường mòn lên núi Cấm. Từ đây, người chơi có thể đi bộ qua bảy núi, dọc hàng thốt nốt và qua cầu gỗ giữa rừng tràm. Bản đồ toàn vùng hỗ trợ chọn đích và tìm đường.

Bản đồ rộng 640 × 640 đơn vị. Một đơn vị tương ứng một mét trong trò chơi. Hướng Bắc là trục Z âm. Địa hình, cao độ, khoảng cách, vị trí tương đối và các công trình đều đã được cách điệu. Bản đồ chỉ dùng trong trò chơi. Chuyện của nhân vật là hư cấu. Các mô hình chùa và tượng phục vụ tham quan, không mô phỏng tỉ lệ hay chi tiết kiến trúc thực tế. Không có khẳng định lịch sử hay lời kể dân gian nào trong bản này.

### Bảy đỉnh núi

| Tên núi | Tên thường gọi | Dấu hiệu trong game |
| --- | --- | --- |
| Thiên Cấm Sơn | Núi Cấm | Đường mòn, cụm tháp Vạn Linh và tượng Phật Di Lặc |
| Ngọa Long Sơn | Núi Dài | Sống núi dài, đá xếp và hoa vàng |
| Phụng Hoàng Sơn | Núi Cô Tô | Cây màu cam và lối lên đỉnh phía nam hồ |
| Liên Hoa Sơn | Núi Tượng | Tán cây hồng và những cụm hoa ven đường |
| Thủy Đài Sơn | Núi Nước | Đồi thấp có thốt nốt |
| Ngũ Hồ Sơn | Núi Dài Năm Giếng | Năm hốc đá đọng nước gần mốc đỉnh |
| Anh Vũ Sơn | Núi Két | Mỏm đá nhô ra và tán lá xanh vàng |

### Mở bản đồ và đi lại

1. Nhấn **M**, chạm bản đồ tròn hoặc chọn **Bản đồ Thất Sơn** trong menu tạm dừng.
2. Chọn **Bảy núi** hoặc **Cảnh quan**. Nhóm cảnh quan gồm điểm ngắm cảnh, chùa Vạn Linh, tượng Phật Di Lặc, hồ Tà Pạ, chùa Khmer, đồng lúa và rừng tràm Trà Sư.
3. Chạm biểu tượng trên bản đồ hoặc dòng tương ứng trong danh sách. Số mét hiển thị là khoảng cách thẳng theo mặt phẳng. Đường đi bộ uốn theo địa hình nên có thể dài hơn.
4. **Đặt đích** giữ nguyên vị trí. Đi theo vạch vàng trên bản đồ tròn, dùng mũi tên trắng để đọc hướng nhìn. Hình thoi vàng chỉ vị trí đích. Nếu rời đường, lộ trình sẽ nối lại từ nút gần nhất.
5. **Đến gần** là lựa chọn di chuyển nhanh để xem thử từng khu vực. Chức năng này đưa nhân vật tới lối vào, không tự đánh dấu đã đến. Đi nốt phần còn lại để tới mốc.
6. Trong bán kính 3 m, địa danh có dấu tích trên bản đồ. Chỉ điểm ngắm cảnh mở lời kể đầu tiên. Dấu tích của các địa danh đã ghé được giữ trong phiên chơi, kể cả khi nhấn R để về đầu đường mòn.

### Kỹ thuật

- Vite, React, TypeScript, React Three Fiber và drei dựng cảnh. Rapier xử lý mặt đất, cây, đá, công trình, cầu gỗ và chuyển động. Zustand quản lý điểm đang chọn, nơi đã ghé và menu.
- Đường trên bản đồ dùng cùng tọa độ với các đường đất và cầu trong cảnh. Thuật toán A* tìm tuyến kết nối giữa các nút đường. Trên cầu gỗ dài 144 m, giữ hướng dọc theo lối đi.
- Địa hình chia thành các ô, dùng chung đỉnh hiển thị với lưới va chạm. Cây cỏ được gom lưới hoặc vẽ bằng instancing. Thảm cỏ gần camera được chọn theo ô 16 m. Các công trình và cảnh rừng điều chỉnh chi tiết theo khoảng cách. Cảnh có sương mù và giới hạn tầm vẽ.
- Toàn bộ mô hình, chữ trên biển, bầu trời, nước, địa hình, nhân vật và bản đồ được tạo bằng mã. Các phông chữ Lora và Be Vietnam Pro đi kèm ứng dụng. Không cần dịch vụ dữ liệu, mô hình hoặc hình ảnh tải từ xa.
- Ba mức đồ họa dùng chung khóa `that-son:settings:1` trong `localStorage`. Tiến trình hành trình chưa lưu sau khi tải lại trang.

## Các giai đoạn

| Giai đoạn | Phạm vi | Trạng thái |
| --- | --- | --- |
| 1 | Khung dự án, nhân vật, camera và núi Cấm | Đã hoàn thành |
| 2 | Bảy núi, cảnh quan, đường nối và bản đồ toàn vùng | Chạy được |
| 3 | Nhiệm vụ, câu đố, vật phẩm, nhân vật phụ, sổ tay và lưu tiến trình | Chưa thực hiện |
| 4 | Xe máy, xuồng, đua bò, chu kỳ ngày đêm và hai mùa | Chưa thực hiện |
| 5 | Đo và tối ưu trên điện thoại, hướng dẫn triển khai Vercel | Chưa thực hiện |

## Cây thư mục giai đoạn 2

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
│   ├── Flora.tsx
│   ├── Ground.tsx
│   ├── Hud.tsx
│   ├── Map.tsx
│   ├── Paddies.tsx
│   ├── Player.tsx
│   ├── Quarry.tsx
│   ├── Scenery.tsx
│   ├── Sky.tsx
│   ├── Structures.tsx
│   ├── Summits.tsx
│   ├── Temples.tsx
│   ├── Traveler.tsx
│   ├── Wetland.tsx
│   ├── World.tsx
│   ├── game.ts
│   ├── main.tsx
│   ├── map.css
│   ├── style.css
│   ├── terrain.ts
│   └── trails.ts
└── tests/
    ├── browser.mjs
    └── terrain.test.mjs
```

Cây trên liệt kê tệp đầu vào. npm tạo `node_modules/`, Vite tạo `dist/`. Thư mục `ban-giao/` của bản làm việc chứa bản sao theo từng giai đoạn, nằm ngoài mã nguồn cần chạy.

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

- `npm test` kiểm tra địa hình, mực hồ, vị trí các mốc, độ dốc của đường mòn và tính lặp lại của bộ tạo số giả ngẫu nhiên, đường đi giữa mọi cặp mốc và cao độ dọc cầu, đồng lúa, hồ.
- `npm run test:browser` cần Google Chrome đã cài trên máy. Playwright Core mở Vite cục bộ, thử đi bộ, nhảy, tiếp đất, tạm dừng, trở về đầu đường và chạy đến điểm ngắm cảnh. Sau đó kịch bản thử cả hai cách dẫn đường trên bản đồ và cho nhân vật chạy đoạn cuối tới 13 mốc còn lại. Bài kiểm tra tự đóng trình duyệt và máy chủ thử.
- `npm run build` kiểm tra TypeScript trước khi đóng gói. `npm run preview` phục vụ thư mục tĩnh `dist/`. Mở đường dẫn do Vite cung cấp để xem bản build.
- Để thử trên điện thoại cùng mạng Wi-Fi tin cậy, dùng `npm run dev -- --host 0.0.0.0`, mở địa chỉ mạng mà Vite hiển thị rồi nhấn Ctrl+C khi thử xong.

### Kiểm tra bằng tay

1. Từ chỗ xuất phát, mở bản đồ. Chọn Đồng lúa rồi Đặt đích. Xoay về phía nam, đi theo đường đất rồi rẽ về phía đông. Kiểm tra vạch đường có bám theo lối giữa hai hàng thốt nốt.
2. Từ đồng lúa, chọn Rừng tràm Trà Sư và đi theo đường vàng đến đầu cầu phía nam. Chạy tới đầu cầu bên kia. Kiểm tra nhân vật không rơi xuống nước, rồi chọn Anh Vũ Sơn và tiếp tục lên núi.
3. Thử Đến gần với mỗi núi, kiểm tra tên và cảnh quan rồi đi tới hình thoi. Mở lại bản đồ để kiểm tra dấu tích. Chọn hồ Tà Pạ, ngắm mặt nước và vách đá. Thử đi dọc bờ đến chùa Khmer.
4. Trở về núi Cấm bằng R. Kiểm tra đi, chạy, nhảy, xoay camera, tạm dừng và đổi mức đồ họa. Tải lại trang để kiểm tra mức đồ họa đã lưu.
5. Trên màn hình cảm ứng, thử dọc và ngang, mở hai nhóm địa danh, kéo danh sách, chọn Trà Sư và chạm Đến gần. Kéo cần, giữ Chạy và chạm Nhảy, thả các ngón rồi vuốt vùng trống để xoay góc nhìn.

## Bản tĩnh và hiệu năng

Dùng lệnh build `npm run build` và thư mục đầu ra `dist` khi đưa mã nguồn lên Vercel. Tệp ZIP bản tĩnh chứa sẵn nội dung của `dist`. Phục vụ bản tĩnh bằng HTTP hoặc HTTPS để trình duyệt tải được mô-đun JavaScript. Chưa đăng bản này lên Vercel.

Ở mức Thấp, trò chơi tắt bóng động và giảm lượng cây cỏ gần người chơi. Vite vẫn cảnh báo gói Three.js và gói vật lý vượt 500 kB trước khi nén. Kiểm thử cảm ứng trên Chrome mô phỏng thao tác, chưa xác nhận mục tiêu 30 FPS trên điện thoại tầm trung.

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
  "version": "0.2.0",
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
    "allowImportingTsExtensions": true,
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
import { goal, heightAt, inField, onDeck, pathX, pathWidth, peaks, post, randomSequence, tower } from './terrain'
import { clearingAt, deck, trailDistance, trails } from './trails'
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
  return clearingAt(x,z) || Math.hypot(x, z + 54) < 7 || Math.hypot(x - tower.x - 3, z - tower.z) < 10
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
    if (trailDistance(x,z) < 3.8) continue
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
export class Batch {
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

export function palm(g: Batch, origin: V, h: number, rnd: () => number, detailed: boolean) {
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
      if (clearing(q.x, q.z) || trailDistance(q.x,q.z)<2.65 || Math.abs(q.x - pathX(q.z)) < pathWidth(q.z) + 0.26 || q.y < 0.3) continue
      const rock = kind === 'rock' || rnd() < 0.28
      const scale = rock ? 0.2 + rnd() * 0.54 : 0.5 + rnd() * 0.88
      g.clump(q, new V(1.14, 0.84, 1).multiplyScalar(scale), new Color(pick(rock ? rockColors : crownColors, rnd)), rnd)
    }
  }
  return [...patches.values()].map(g => g.geometry())
}

type Cover = 'grass' | 'rosette' | 'flowers' | 'gravel'
const cellSize = 16
const cell = (v: number) => Math.floor(v / cellSize)
const cellKey = (x: number, z: number) => 128 * x + z
const stride = 7 // x, y, z, cos(góc)×cỡ, sin(góc)×cỡ, cỡ, màu RGB
type Cells = Map<number, Float32Array>
const limits: Record<Cover, number> = { grass: 3200, flowers: 650, gravel: 900, rosette: 350 }
const summits = peaks.slice(1)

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
  const spots: Record<Cover, Map<number, number[]>> = {
    grass: new Map(), rosette: new Map(), flowers: new Map(), gravel: new Map(),
  }
  function store(type: Cover, x: number, y: number, z: number, size: number, yaw: number, rgb: number) {
    const key = cellKey(cell(x),cell(z))
    let items = spots[type].get(key)
    if (!items) spots[type].set(key,items = [])
    items.push(x, y, z, size * Math.cos(yaw), size * Math.sin(yaw), size, rgb)
  }
  const rnd = randomSequence(2344)
  function add(type: Cover, x: number, z: number, size: number, colors: number[]) {
    const y = heightAt(x,z) - 0.055
    if (y < 0.48 || clearing(x, z)) return
    if (type !== 'gravel' && (z < -55 || Math.abs(x) > 15) && trailDistance(x,z) < 2.3) return
    store(type,x,y,z,size,rnd() * turn,pick(colors,rnd))
  }
  const grass = [0x9aae39, 0x70972d, 0xc2be4c, 0x80a538, 0x659640, 0xa4b947]
  const blooms = [0xfffaf0, 0xfffadd, 0xffc32e, 0xff8d1c, 0xff6324]
  const pebbles = [0xf0d496, 0xa48961, 0xd5b27c, 0xe6be85]
  const leaves = [0x538739, 0x80a429, 0x76a636, 0x308846]
  function patch(x: number, z: number, s: number) {
    add('rosette', x, z, s, leaves)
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
    add('gravel', x, z, 0.54 + rnd() * 0.84, pebbles)
  }
  for (const [x, z] of [[-3.3, 37.1], [-3.6, 34.7], [-1.9, 33], [-1.7, 30], [3.8, 37.2], [5.2, 34.2], [6, 31.6]]) {
    patch(x, z, 1.2)
  }
  // Gieo theo từng mép đường. Khoảng cách tới đường gần nhất giữ cho cả ngã rẽ thông thoáng.
  const accents = [0xffc23b, 0xff7137, 0xff89af, 0xfff5ba, 0xb899ff, 0xff5035]
  function sprinkle(type: Cover, x: number, z: number, size: number, tone: number) {
    if (inField(x,z) || onDeck(x,z)) return
    store(type,x,0,z,size,rnd()*turn,tone)
  }
  for (const line of trails.slice(1)) {
    if (line === deck) continue
    for (let i = 1; i < line.length; i++) {
      const a = line[i-1], b = line[i]
      const length = Math.hypot(b.x-a.x,b.z-a.z)
      const dx = (b.x-a.x)/length, dz = (b.z-a.z)/length
      const region = summits.findIndex(p => (a.x-p.x)**2 + (a.z-p.z)**2 < 68**2)
      for (let t = 0; t < length; t += 0.38) {
        const cx = a.x+t*dx, cz = a.z+t*dz
        for (const sign of [-1,1]) {
          const edge = (0.24 + Math.sqrt(rnd())*1.98)*sign
          sprinkle('gravel',cx+edge*dz,cz-edge*dx,0.61+rnd()*0.95,pick(pebbles,rnd))
          for (let j = 0; j < 4; j++) {
            const s = (2.23 + rnd()**2 * (j < 2 ? 1.67 : 10))*sign
            const d = rnd() - 0.5
            const x = cx+s*dz+d*dx, z = cz-s*dx+d*dz
            sprinkle('grass',x,z,0.78+rnd()*1.07,pick(grass,rnd))
            if (rnd() > 0.056) continue
            sprinkle('rosette',x,z,0.53+rnd()*0.69,pick(leaves,rnd))
            const hue = region >= 0 && rnd() < 0.68 ? accents[region] : pick(blooms,rnd)
            for (let k = 0; k < 3; k++) {
              sprinkle('flowers',x+rnd()-0.5,z+rnd()-0.5,0.85+rnd()*0.72,hue)
            }
          }
        }
      }
    }
  }
  // Chỉ lưu bảy số mỗi cụm. Ma trận và màu tuyến tính được phục hồi khi vào tầm nhìn.
  function packed(type: Cover) {
    const cells: Cells = new Map()
    for (const [key,values] of spots[type]) cells.set(key, new Float32Array(values))
    return cells
  }
  return { grass: packed('grass'), rosette: packed('rosette'), flowers: packed('flowers'), gravel: packed('gravel') }
}

// Độ cao bằng 0 là cụm chưa xét. Chỉ lấy mẫu địa hình một lần khi đến gần, lưu -1 nếu bị loại.
function vergeHeight(type: Cover, x: number, z: number) {
  if (clearing(x,z) && !summits.some(p => (p.x-x)**2 + (p.z-z)**2 < 121)) return -1
  if (type !== 'gravel' && trailDistance(x,z) < 2.2) return -1
  const y = heightAt(x,z)
  return y > 0.55 ? y - (type === 'gravel' ? 0.035 : 0.06) : -1
}

// Khi camera di chuyển, chỉ cập nhật bốn bộ đệm cho cây cỏ và sỏi ở gần.
function GroundCover({ type, spots, quality }: { type: Cover; spots: Cells; quality: Quality }) {
  const mesh = useRef<InstancedMesh>(null!)
  const last = useRef(new V(Infinity, 0, 0))
  const direction = useRef(new V())
  const previous = useRef(new V())
  const geometry = useMemo(() => coverShape(type), [type])
  const matrix = useMemo(() => new Matrix4(), [])
  const tint = useMemo(() => new Color(), [])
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
    for (let u = cell(p.x-distance); u <= cell(p.x+distance); u++) {
      for (let v = cell(p.z-distance); v <= cell(p.z+distance); v++) {
        const bin = spots.get(cellKey(u,v))
        if (!bin) continue
        for (let i = 0; i < bin.length && count < limits[type]; i += step*stride) {
          const x = bin[i], z = bin[i+2]
          const dx = x - p.x, dz = z - p.z
          if (dx * dx + dz * dz > distance ** 2) continue
          if (bin[i+1] === 0) bin[i+1] = vergeHeight(type,x,z)
          const y = bin[i+1]
          if (y < 0) continue
          // Chừa khoảng đệm ở rìa màn hình cho lúc xoay camera giữa hai lần cập nhật.
          if (dx * forward.x + dz * forward.z + (y - p.y) * forward.y < -3 - distance * 0.1) continue
          const c = bin[i+3], s = bin[i+4]
          matrix.set(c,0,s,x, 0,bin[i+5],0,y, -s,0,c,z, 0,0,0,1)
          m.setMatrixAt(count, matrix)
          m.setColorAt(count++, tint.setHex(bin[i+6]))
        }
      }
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
    <instancedMesh ref={mesh} args={[geometry, undefined, limits[type]]} frustumCulled={false} receiveShadow>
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
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Box3, Sphere, Vector3, BufferAttribute, BufferGeometry, Color, Float32BufferAttribute, Group, MeshLambertMaterial } from 'three'
import { RigidBody, TrimeshCollider } from '@react-three/rapier'
import { bounds, heightAt, inField, onDeck, pathWidth, pathX, quarryDistance, randomSequence, smooth } from './terrain'
import { trailDistance } from './trails'

// Lưới dày hơn ở đường mòn cũ. Các ô hiển thị và bộ va chạm dùng chung đỉnh.
function landscape() {
  const random = randomSequence(287)
  const positions: number[] = [], colors: number[] = []
  const grass = new Color('#9bb644'), moss = new Color('#567d3b')
  const light = new Color('#c6cb53'), stone = new Color('#888a70')
  const sand = new Color('#e3b074'), dust = new Color('#efc68e'), mud = new Color('#b78153')
  const shore = new Color('#e3ce86'), cliff = new Color('#9b8c7c')
  const edge = new Color('#b6a450'), wild = new Color('#739648'), gold = new Color('#cabe57')
  const rows: number[] = []
  for (let z = bounds.north; z <= bounds.south; z += (z < -70 || z >= 70 ? 2 : 1)) rows.push(z)
  const c = new Color(), tint = new Color()
  let stride = 0
  for (const z of rows) {
    const cx = pathX(z), w = pathWidth(z)
    const left = cx - w - random() * 0.32, right = cx + w + random() * 0.32
    const line: number[] = []
    for (let k = bounds.west; k < -60; k += 2) line.push(k)
    for (let k = 32; k > 0; k--) line.push(left + (-60 - left) * (k / 32) ** 1.18)
    const first = line.length
    line.push(left, left + 0.38, left + 0.88, cx - 0.66, cx + 0.19, cx + 0.95, right - 0.74, right - 0.3, right)
    for (let k = 1; k <= 32; k++) line.push(right + (60 - right) * (k / 32) ** 1.18)
    for (let k = 62; k <= bounds.east; k += 2) line.push(k)
    stride = line.length
    for (let k = 0; k < stride; k++) {
      const inside = k > 0 && k < stride - 1
      const center = k >= first && k <= first + 8 && z >= -57 && z <= 104
      const x = line[k] + (inside ? (random() - 0.5) * (center ? 0.11 : 0.32) : 0)
      const pz = z + (inside && z > bounds.north && z < bounds.south ? (random() - 0.5) * 0.4 : 0)
      const h = heightAt(x, pz)
      positions.push(x, h, pz)
      const slope = Math.hypot(h - heightAt(x + 1, pz), h - heightAt(x, pz + 1))
      const region = Math.sin(x*0.041 + pz*0.019) + 0.75*Math.cos(pz*0.053)
      c.copy(grass)
        .lerp(light, 0.28 + 0.25 * Math.cos(pz * 0.54 + x * 0.52))
        .lerp(region > 0 ? gold : wild, Math.abs(region)*0.23)
        .lerp(moss, Math.min(1,smooth(0.1, 1.25, slope) + Math.min(0.25, Math.abs(x) / 160)))
        .lerp(stone, smooth(0.72, 1.4, slope))
      if (h < 1) c.lerp(shore, smooth(1.1, 0, h))
      if (pz > 75 && x < -8 && quarryDistance(x,pz)<1.42) c.lerp(cliff,smooth(0.24,0.92,slope))
      if (center) {
        const dist = Math.abs(k - first - 4)
        c.copy(sand).lerp(dust, random() * 0.72).lerp(mud, random() * 0.12 + 0.31 * smooth(1, 4, dist))
        if (dist === 4) c.lerp(edge, 0.57 + random() * 0.38)
        if (dist < 3) c.lerp(dust, 0.22)
      } else if (!onDeck(x,pz) && h > 0) {
        const d = trailDistance(x,pz)
        if (d<3.7) {
          tint.copy(sand).lerp(dust, random()*0.68).lerp(mud,0.18*smooth(0,3,d))
          c.lerp(tint,smooth(inField(x,pz) ? 3.15 : 3.6,1.42,d))
        }
      }
      c.multiplyScalar(0.91 + random() * 0.16)
      colors.push(c.r, c.g, c.b)
    }
  }
  const vertices = new Float32Array(positions)
  const indices = new Uint32Array(6*(rows.length-1)*(stride-1))
  const grid = new BufferGeometry()
  grid.setAttribute('position',new BufferAttribute(vertices,3))
  grid.setAttribute('color',new Float32BufferAttribute(colors,3))
  const chunks: BufferGeometry[] = []
  let cursor = 0
  for (let row=1; row<rows.length; row+=40) {
    for (let col=1; col<stride; col+=40) {
      const first = cursor
      for (let j=row; j<Math.min(rows.length,row+40); j++) {
        for (let i=col; i<Math.min(stride,col+40); i++) {
          const k = j * stride + i
          indices.set(random()<0.5
            ? [k-1-stride,k-1,k, k-1-stride,k,k-stride]
            : [k-1-stride,k-1,k-stride, k-stride,k-1,k],cursor)
          cursor+=6
        }
      }
      const g = new BufferGeometry()
      g.setIndex(new BufferAttribute(indices.slice(first,cursor),1))
      chunks.push(g)
    }
  }
  grid.setIndex(new BufferAttribute(indices,1))
  grid.computeVertexNormals()
  for (const chunk of chunks) {
    for (const key of ['position','color','normal']) chunk.setAttribute(key,grid.getAttribute(key))
    // Tính giới hạn riêng từ các đỉnh thực sự thuộc ô.
    const box = new Box3()
    const p = new Vector3()
    for (const k of chunk.index!.array) box.expandByPoint(p.fromArray(vertices,k*3))
    chunk.boundingSphere = box.getBoundingSphere(new Sphere())
  }
  return { chunks, vertices, indices, material: new MeshLambertMaterial({ vertexColors:true,flatShading:true }) }
}

export function Ground() {
  const { chunks, vertices, indices, material } = useMemo(landscape, [])
  const group = useRef<Group>(null!)
  useFrame(({ camera }) => {
    group.current.children.forEach((mesh,i)=>{
      const sphere = chunks[i].boundingSphere!
      mesh.visible = camera.position.distanceToSquared(sphere.center) < (211 + sphere.radius)**2
    })
  })
  return <>
    <group ref={group}>
      {chunks.map(g => <mesh key={g.uuid} geometry={g} material={material} receiveShadow />)}
    </group>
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
  ArrowUp, BookOpen, Check, ChevronLeft, Footprints, Map as MapIcon, MapPin, Mouse, Pause, Play, RotateCcw,
  Settings2, X,
} from 'lucide-react'
import { Atlas, MiniMap } from './Map'
import { placeById } from './trails'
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
  const { ready, reached, panel, open, showKeys, target, area } = useGame()
  useEffect(handleKeys, [])
  if (!ready) return <main className="loader"><Emblem /><h1>Thất Sơn Huyền Bí</h1><p>Đang mở đường lên núi…</p></main>
  if (panel) return <Menu />
  return <main className="hud">
    <Look />
    <header>
      <Emblem />
      <div><h1>Thất Sơn Huyền Bí</h1>
        <div className="place"><MapPin size={16} strokeWidth={2.2} /> {placeById[area].name} <em /> An Giang</div>
      </div>
    </header>
    <Compass />
    <nav aria-label="Trò chơi">
      <button className="icon atlas-icon" aria-label="Bản đồ Thất Sơn" title="Bản đồ Thất Sơn (M)" onClick={() => open('map')}><MapIcon /></button>
      <button className="icon" aria-label="Sổ hướng dẫn" title="Sổ hướng dẫn (H)" onClick={() => open('guide')}><BookOpen /></button>
      <button className="icon settings" aria-label="Cài đặt" title="Cài đặt" onClick={() => open('settings')}><Settings2 /></button>
      <button className="icon" aria-label="Tạm dừng" title="Tạm dừng (Esc)" onClick={() => open('pause')}><Pause fill="currentColor" size={20} /></button>
    </nav>
    <section className="objective">
      <Diamond reached={reached} />
      <div>
        <h2>{target.id==='view' ? 'Dấu chân ông nội' : target.name}</h2>
        <p>{reached ? (target.id==='view'?'Đã đến điểm ngắm cảnh':'Đã đến nơi') : (target.id==='view'?'Đến điểm ngắm cảnh':target.alias)}</p>
      </div>
    </section>
    {!reached && <div id="destination"><Diamond /><span /></div>}
    <MiniMap />
    {showKeys && <Hints />}
    <TouchControls />
  </main>
}

const titles = {
  pause: 'Tạm dừng', guide: 'Sổ hướng dẫn', settings: 'Cài đặt', map: 'Bản đồ Thất Sơn', arrived: 'Điểm ngắm cảnh',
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
    {panel==='map' ? <Atlas /> : <div className="paper">
      {panel !== 'pause' && panel !== 'arrived' &&
        <button className="back" aria-label="Về menu tạm dừng" onClick={() => open('pause')}><ChevronLeft /></button>}
      <button className="close" aria-label="Đóng" onClick={() => open(null)}><X /></button>
      <div className="book-title">Thất Sơn Huyền Bí</div>
      <h2 id="title">{titles[panel]}</h2>
      <div className="divider"><em /></div>
      {panel === 'pause' && <div className="menu-items">
        <button className="primary" onClick={() => open(null)}><Play fill="currentColor" /> Tiếp tục</button>
        <button onClick={() => open('map')}><MapPin />Bản đồ Thất Sơn</button>
        <button onClick={() => open('guide')}><BookOpen />Sổ hướng dẫn</button>
        <button onClick={() => open('settings')}><Settings2 />Cài đặt</button>
        <button onClick={restart}><RotateCcw />Về đầu đường mòn</button>
      </div>}
      {panel === 'guide' && <>
        <p>Tôi về An Giang với cuốn nhật ký thiếu trang của ông nội. Theo lời ông dặn, tôi tìm đến chỗ ngắm cảnh trên đường lên núi Cấm.</p>
        <p>Mở bản đồ tròn, chọn Bảy núi hoặc Cảnh quan rồi chọn một địa danh. Dùng Đặt đích để đi theo vạch vàng hoặc Đến gần để chuyển nhanh đến đầu lối tham quan.</p>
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
      {panel === 'arrived' && <>
        <p>Tôi đã tới nơi ông kể. Nhìn xuống con đường nhỏ quanh co giữa những tán thốt nốt, tôi chợt nhớ những buổi chiều ông chở tôi về nhà.</p>
        <p>Từ chiếc ghế gỗ bên đường, tôi nhìn thấy tháp chùa thấp thoáng trên cao. Đi tiếp thôi.</p>
      </>}
      {panel !== 'pause' && <button className="primary" onClick={() => open(null)}>Tiếp tục khám phá</button>}
    </div>}
  </dialog>
}
````

### src/Map.tsx

````tsx
import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ChevronRight, Eye, Footprints, Landmark, Mountain, Navigation, Trees, Waves, Wheat, X } from 'lucide-react'
import { location, useGame } from './game'
import { bounds, channelX, heightAt, inField, randomSequence, tramDistance } from './terrain'
import { distance, places, routeTo, trails, type Place, type Point } from './trails'
import './map.css'

const width = bounds.east - bounds.west
const height = bounds.south - bounds.north
const pixels = 2
const icons = { peak:Mountain, temple:Landmark, water:Waves, field:Wheat, forest:Trees, view:Eye }
const ramps = ['#d9d586','#c6cc79','#aac474','#90b263','#78a35d','#67985a','#568b54','#497f50','#387650','#326c4b','#2f664e']
let chart: HTMLCanvasElement | undefined

function path(ctx:CanvasRenderingContext2D, points:Point[]) {
  ctx.beginPath()
  for (const p of points) ctx.lineTo(p.x,p.z)
}

// Vẽ nền một lần. Vị trí và lộ trình được cập nhật trên một lớp riêng.
function drawChart() {
  const canvas = document.createElement('canvas')
  canvas.width=width*pixels
  canvas.height=height*pixels
  const ctx=canvas.getContext('2d')!
  const random=randomSequence(217)
  ctx.scale(pixels,pixels)
  ctx.translate(-bounds.west,-bounds.north)
  for (let z=bounds.north;z<bounds.south;z+=2) {
    let last=0
    for (let x=bounds.west;x<bounds.east;x+=2) {
      const y=heightAt(x,z)
      const band=Math.min(ramps.length-1,Math.floor(y/2.5))
      ctx.fillStyle=y<0.15 ? (x>130 ? '#568e73':'#46b3bb') : ramps[Math.max(band,0)]
      ctx.fillRect(x,z,2,2)
      if (y>0 && band!==last) {
        ctx.fillStyle='#ffefad35'
        ctx.fillRect(x,z,1,2)
      }
      last=band
    }
  }
  ctx.lineCap=ctx.lineJoin='round'
  for (let i=0;i<12200;i++) {
    const x=random()*width+bounds.west, z=random()*height+bounds.north
    if (inField(x,z) || Math.sin(x*.07)+Math.cos(z*.15)>.99) continue
    const r=random()*2.35+0.85
    if (heightAt(x,z)<0.18 && x<130) {
      ctx.fillStyle='#9de3d3'
      ctx.fillRect(x,z,r*1.9,0.55)
    } else {
      ctx.fillStyle=random()<0.5?'#16493455':'#365b2e4a'
      ctx.beginPath()
      ctx.arc(x,z,r,0,Math.PI*2)
      ctx.fill()
      ctx.fillStyle='#d6e27d44'
      ctx.beginPath()
      ctx.arc(x-r*0.25,z-0.4*r,r*0.72,0,Math.PI*2)
      ctx.fill()
    }
  }
  for (let i=0;i<8;i++) {
    for (let j=0;j<4;j++) {
      ctx.fillStyle=['#d5bf51','#e8cf64','#abc455','#e0ad4b'][(i+3*j)%4]
      ctx.fillRect(20+16.5*i,116+j*15.5,15.4,14.2)
    }
  }
  ctx.strokeStyle='#42a9a0'
  ctx.lineWidth=6
  ctx.beginPath()
  for(let z=-64;z<58;z++) if(tramDistance(channelX(z),z)<1) ctx.lineTo(channelX(z),z)
  ctx.stroke()
  for(const line of trails) {
    path(ctx,line)
    ctx.lineWidth=5.1
    ctx.strokeStyle='#705f3096'
    ctx.stroke()
    ctx.lineWidth=3.6
    ctx.strokeStyle='#ffe1a2'
    ctx.stroke()
  }
  return canvas
}

function paintMap(canvas: HTMLCanvasElement, full: boolean, route:Point[], target:Place, reached:boolean) {
  chart ??= drawChart()
  const ctx = canvas.getContext('2d')!
  const size = canvas.width
  const span = full ? width : 140
  const ratio = size/span
  const cx=full ? bounds.west+width/2 : location.x
  const cz=full ? bounds.north+height/2 : location.z
  ctx.fillStyle='#638961'
  ctx.fillRect(0,0,size,size)
  ctx.save()
  ctx.translate(size/2,size/2)
  ctx.scale(ratio,ratio)
  ctx.translate(-cx,-cz)
  ctx.drawImage(chart,bounds.west,bounds.north,width,height)
  if (!reached && route.length) {
    path(ctx,[location,...route])
    ctx.strokeStyle='#805523'
    ctx.lineJoin='round'
    ctx.lineCap='round'
    ctx.lineWidth=full ? 6:4
    ctx.stroke()
    ctx.strokeStyle='#ffb52b'
    ctx.lineWidth=full ? 4.4:2.8
    ctx.stroke()
    ctx.strokeStyle='#fff5b9'
    ctx.setLineDash([0.7,full ? 7:4])
    ctx.lineWidth=1.8
    ctx.stroke()
  }
  ctx.restore()
  const project = (p:Point, clamp=false) => {
    const dx=(p.x-cx)*ratio,dz=(p.z-cz)*ratio
    const n=clamp?Math.max(1,Math.hypot(dx,dz)/(size*.404)):1
    return [size/2+dx/n,size/2+dz/n] as const
  }
  if (!full) {
    ctx.save()
    ctx.lineWidth=2.3
    ctx.strokeStyle='#ffe8ac'
    for(const p of places) {
      if (p.id===target.id || distance(p,location)>60 || distance(p,location)<5) continue
      const [x,z]=project(p)
      ctx.fillStyle=p.kind==='peak'?'#134532':'#90502e'
      ctx.beginPath()
      ctx.arc(x,z,p.kind==='peak'?9:6,0,Math.PI*2)
      ctx.fill()
      ctx.stroke()
    }
    ctx.restore()
    if (!reached) {
      ctx.save()
      ctx.translate(...project(target,true))
      ctx.rotate(Math.PI/4)
      ctx.fillStyle='#ffa21c'
      ctx.strokeStyle='#fff4bb'
      ctx.shadowColor='#36431e'
      ctx.shadowBlur=6
      ctx.lineWidth=4
      ctx.fillRect(-12,-12,24,24)
      ctx.strokeRect(-12,-12,24,24)
      ctx.restore()
    }
  }
  ctx.save()
  ctx.translate(...project(location))
  ctx.rotate(location.yaw)
  ctx.fillStyle='#fffef5'
  ctx.strokeStyle='#164453'
  ctx.lineWidth=4
  ctx.lineJoin='round'
  ctx.shadowColor='#143424'
  ctx.shadowBlur=8
  ctx.beginPath()
  ctx.moveTo(0,-25)
  ctx.lineTo(-17,17)
  ctx.lineTo(0,10)
  ctx.lineTo(17,17)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.restore()
}

export function MiniMap() {
  const ref=useRef<HTMLCanvasElement>(null!)
  const { open,target,reached }=useGame()
  useEffect(()=>{
    let x=Infinity,z=Infinity,angle=Infinity,origin={x,z}
    let route:Point[]=[]
    const redraw=()=>{
      if (Math.hypot(x-location.x,z-location.z)<.12 && Math.abs(angle-location.yaw)<.008) return
      if (!reached && distance(origin,location)>3) {
        origin={x:location.x,z:location.z}
        route=routeTo(origin,target)
      }
      paintMap(ref.current,false,route,target,reached)
      x=location.x
      z=location.z
      angle=location.yaw
    }
    redraw()
    const timer=window.setInterval(redraw,65)
    return ()=>clearInterval(timer)
  },[target,reached])
  return <button className="minimap" onClick={()=>open('map')} aria-label="Mở bản đồ" title="Bản đồ Thất Sơn (M)">
    <canvas ref={ref} width="300" height="300" />
    <div className="north">B</div><kbd>M</kbd>
  </button>
}

function Pin({ place, active, select, visited }: {
  place:Place; active:boolean; select:()=>void; visited:boolean
}) {
  const Icon=icons[place.kind]
  const left=(place.x-bounds.west)*100/width
  const top=(place.z-bounds.north)*100/height
  return <button type="button" key={place.id} className={'pin pin-'+place.id}
    style={{left:left+'%',top:top+'%'}} aria-label={'Chọn '+place.name} onClick={select} aria-pressed={active}>
    <span className="medal"><Icon size={17}/>{visited && <Check size={12}/>}</span>
    <span className="pin-name">{place.kind==='peak'?place.alias:place.name}</span>
  </button>
}

export function Atlas() {
  const {target, visited, navigate, open}=useGame()
  const [selected,select]=useState(target.id==='view'?places[0]:target)
  const [mountains,setMountains]=useState(target.id==='view'||target.kind==='peak')
  const ref=useRef<HTMLCanvasElement>(null!)
  const route=useMemo(()=>routeTo(location,selected),[selected])
  const list=places.filter(p=>(p.kind==='peak')===mountains)
  const rows=useRef<HTMLDivElement>(null!)
  useEffect(()=>{
    paintMap(ref.current,true,route,selected,false)
    const focus=rows.current.querySelector<HTMLButtonElement>('button[aria-pressed=true]')
    if (focus) {
      if (focus.offsetTop+focus.offsetHeight>rows.current.scrollTop+rows.current.clientHeight)
        rows.current.scrollTop=focus.offsetTop+focus.offsetHeight-rows.current.clientHeight
      if (focus.offsetTop<rows.current.scrollTop) rows.current.scrollTop=focus.offsetTop
    }
  },[route,selected,mountains])
  function filter(peaks:boolean) {
    setMountains(peaks)
    const group=places.filter(p=>(p.kind==='peak')===peaks)
    select(group.find(p=>p===target)??group[0])
    rows.current.scrollTop=0
  }
  return <div className="atlas">
    <div className="terrain-chart">
      <canvas ref={ref} width="1280" height="1280" aria-label="Đường đi trên bản đồ Thất Sơn" />
      <div className="rose" aria-hidden="true">B<i /></div>
      {list.map(p=><Pin key={p.id} place={p} active={selected===p} visited={visited.includes(p.id)} select={()=>select(p)} />)}
      <div className="scale"><span/>50 m</div>
    </div>
    <section className="atlas-side">
      <button className="close" aria-label="Đóng" onClick={()=>open(null)}><X size={23}/></button>
      <div className="book-title">An Giang</div>
      <h2 id="title">Bản đồ Thất Sơn</h2>
      <div className="atlas-tabs">
        <button aria-pressed={mountains} onClick={()=>filter(true)}><Mountain size={17}/>Bảy núi</button>
        <button aria-pressed={!mountains} onClick={()=>filter(false)}><Trees size={17}/>Cảnh quan</button>
      </div>
      <div className="place-list" ref={rows}>
        {list.map(p=>{
          const Icon=icons[p.kind]
          return <button key={p.id} aria-pressed={selected===p} onClick={()=>select(p)}>
            <span className="place-symbol">{visited.includes(p.id)?<Check size={19}/>:<Icon size={19}/>}</span>
            <span><strong>{p.name}</strong><small>{p.alias}</small></span>
            <span className="place-distance">{Math.round(distance(p,location))} m</span>
            {selected===p && <ChevronRight size={15}/>}
          </button>
        })}
      </div>
      <div className="actions">
        <p><b>{selected.name}</b> · {Math.round(distance(selected,location))} m</p>
        <div>
          <button onClick={()=>navigate(selected)}><Footprints size={17}/>Đặt đích</button>
          <button onClick={()=>navigate(selected,true)}><Navigation size={17}/>Đến gần</button>
        </div>
      </div>
    </section>
  </div>
}
````

### src/Paddies.tsx

````tsx
import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, DoubleSide, Group, InstancedMesh, Mesh, Object3D, Vector3 as V } from 'three'
import { Batch, palm } from './Flora'
import { randomSequence, smooth } from './terrain'
import { useGame } from './game'

const ground = 2.2
const point = (x: number, z: number, y = 0) => new V(x, y, z)
const circle = (a: number, r: number, y = 0) => point(Math.cos(a) * r, Math.sin(a) * r, y)
const turn = Math.PI * 2
const huts = [{ x: 104, z: 138, side: 1 }, { x: 46, z: 156, side: -1 }]
const stacks = [{ x: 109, z: 140.4 }, { x: 111.4, z: 139.6 }, { x: 41.7, z: 155.9 }]
const palms = (() => {
  const random = randomSequence(625)
  const trees = []
  for (const side of [-1, 1]) {
    let x = 22 + random() * 5
    while (x < 151) {
      const h = 5.7 + random() * 2.6
      const hut = huts.find(p => p.side === -side && Math.abs(p.x-x) < 2.5)
      const u = hut ? hut.x + (x < hut.x ? -2.5 : 2.5) : x
      trees.push({ x: u, z: 147 + side * (3.55 + random() * 0.3), h, yaw: random() * turn })
      x += 9.3 + random() * 4.5
    }
  }
  for (let i = 0; i < 13; i++) {
    const x = 22 + random() * 128, z = i % 2 ? 117 : 177
    trees.push({ x, z, h: 4.4 + random() * 3, yaw: random() * turn })
  }
  return trees
})()

export const paddyObstacles = [
  ...palms.map(({ x,z,h }) => ({ x,z,h,r: h * 0.033 })),
  ...huts.map(({x,z}) => ({ x,z,r: 1.85,h: 3.6 })),
  ...stacks.map(({x,z}) => ({ x,z,r: 0.9,h: 2 })),
]

// Mỗi thửa có nhịp cấy riêng. Thửa ngập nông để lộ nước giữa những hàng mạ non.
const palette = [0xe6b638, 0xafd03f, 0xf0cb47, 0x79af39, 0xd9ce42, 0x86b645]
const plots = [
  [116, 129, [20, 45, 68, 97, 124, 152], [1, 0, 4, 3, 2]],
  [129, 143, [20, 36, 63, 80, 100, 126, 152], [2, 3, 1, 0, 4, 1]],
  [151, 165, [20, 43, 69, 89, 106, 132, 152], [4, 2, 2, 5, 0, 3]],
  [165, 178, [20, 56, 78, 112, 130, 152], [0, 1, 4, 3, 2]],
] as const

function quad(g: Batch, a: V, b: V, c: V, d: V, tint: Color, light = 1) {
  g.face(a,b,c,tint,light)
  g.face(a,c,d,tint,light)
}

function paddyBeds() {
  const g = new Batch(), glints = new Batch()
  const rnd = randomSequence(473)
  const soil = new Color(0x947341), grass = new Color(0x9aaa43)
  const water = new Color(0x66aca7), pearl = new Color(0xd4f9e6)
  function ditch(x1: number, z1: number, x2: number, z2: number) {
    quad(g, point(x1,z1,0.038),point(x1,z2,0.038),point(x2,z2,0.038),point(x2,z1,0.038),water)
    for (let i = 0; i < (x2 - x1) * (z2 - z1) * 0.65; i++) {
      const x = x1 + 0.48 + rnd() * (x2 - x1 - 0.96), z = z1 + 0.1 + rnd() * (z2 - z1 - 0.2)
      const l = 0.14 + rnd() * 0.32
      glints.face(point(x-l,z,0.052),point(x,z+0.065,0.052),point(x+l,z,0.052),pearl)
    }
  }
  function bank(a: V, b: V) {
    const side = b.clone().sub(a).normalize().cross(new V(0,1,0))
    const edge = (p: V, offset: number, y: number) => p.clone().addScaledVector(side,offset).setY(y)
    const top = 0.12 + rnd() * 0.025
    quad(g, edge(a,-0.19,top),edge(a,0.19,top),edge(b,0.19,top),edge(b,-0.19,top),grass,0.8 + rnd() * 0.25)
    for (const s of [-1,1]) {
      quad(g, edge(a,s * 0.19,top),edge(a,s * 0.38,0),edge(b,s * 0.38,0),edge(b,s * 0.19,top),soil)
    }
  }
  ditch(20,143,152,144)
  ditch(20,150,152,151)
  for (const z of [116,129,143,151,165,178]) bank(point(20,z),point(152,z))
  const stems: { x: number; z: number; height: number; color: Color; yaw: number }[] = []
  for (const [z1,z2,edges,types] of plots) {
    for (const x of edges) bank(point(x,z1),point(x,z2))
    for (let k = 0; k < types.length; k++) {
      const x1 = edges[k], x2 = edges[k+1]
      const type = types[k], sprout = type === 5
      const color = new Color(palette[type])
      if (sprout) ditch(x1,z1,x2,z2)
      const count = Math.floor((x2 - x1 - 0.65) / (sprout ? 0.84 : 0.51))
      const width = (x2 - x1 - 0.65) / count
      for (let i = 0; i < count; i++) {
        const x = x1 + 0.325 + width * i
        const scale = 0.92 + Math.sin(x * 0.5) * 0.06 + rnd() * 0.09
        // Hàng lúa thấp vẫn hiện khi bông lúa ở xa dần biến mất.
        if (!sprout) {
          const a = point(x,z1+0.3,0.036), b = point(x,z2-0.3,0.036)
          const c = point(x+width/2,z2-0.3,0.18*scale), d = point(x+width/2,z1+0.3,0.18*scale)
          quad(g,a,b,c,d,color,scale * 0.9)
          quad(g,d,c,point(x+width,z2-0.3,0.036),point(x+width,z1+0.3,0.036),color,scale)
        }
        let row = 0
        for (let z = z1 + 0.53; z < z2 - 0.4; z += sprout ? 0.71 : 0.46) {
          const sx = x + width/2 + (rnd()-0.5)*0.12
          if (huts.some(p => (Math.abs(p.x-sx) < 2.75 && Math.abs(p.z-z) < 2.3)
            || (Math.abs(p.x-sx) < 0.92 && Math.abs(p.z-z) < 6))) continue
          const height = (sprout ? 0.46 : 0.83) * scale * (0.84 + rnd()*0.29)
          const yaw = rnd() * turn
          stems.push({ x: sx, z: z + rnd()*0.08, height,
            color: color.clone().multiplyScalar(0.83 + rnd() * 0.32), yaw })
          if (sprout || (row++ + i) % 3 === 0) {
            const root = point(sx,z)
            const edge = circle(yaw, sprout ? 0.059 : 0.1)
            const tip = point(sx,z,(sprout ? 0.77 : 0.62)*height)
            g.face(root.clone().add(edge),root.clone().sub(edge),tip.addScaledVector(edge,1.7),color,scale)
            if (!sprout) g.face(root.clone().add(edge),root.sub(edge),tip.addScaledVector(edge,-3.4),color,scale*0.95)
          }
        }
      }
    }
  }
  return { beds: g.geometry(), sparkles: glints.geometry(), stems }
}

function ricePlant() {
  const g = new Batch(), rnd = randomSequence(4250)
  for (let i = 0; i < 10; i++) {
    const a = i * 2.4
    const edge = circle(a+1.57,0.052)
    const root = circle(a,0.091)
    const end = circle(a,0.33 + rnd()*0.11,0.51 + rnd()*0.42)
    g.face(root.clone().add(edge),root.clone().sub(edge),end,new Color(0xb6fa8a),0.75 + rnd()*0.44)
  }
  for (let i = 0; i < 3; i++) {
    const a = i * turn/3
    const edge = circle(a+1.57,0.038), base = circle(a,0.096,0.06)
    const joint = circle(a,0.16,0.86 + rnd()*0.18)
    const grain = circle(a,0.27,joint.y-0.045)
    g.face(base.clone().add(edge),base.clone().sub(edge),joint,new Color(0xfcfdcc))
    quad(g,joint,grain.clone().add(edge),circle(a,0.34,joint.y-0.18),grain.clone().sub(edge),new Color(0xffedb1),1.48)
  }
  return g.geometry()
}

function Rice({ stems }: { stems: ReturnType<typeof paddyBeds>['stems'] }) {
  const mesh = useRef<InstancedMesh>(null!)
  const geometry = useMemo(ricePlant, [])
  const quality = useGame(s => s.quality)
  const radius = quality === 'low' ? 10 : quality === 'medium' ? 14 : 18
  const last = useRef(new V(Infinity,0,0))
  const direction = useRef(new V())
  const previous = useRef(new V())
  const shape = useMemo(() => new Object3D(), [])
  useLayoutEffect(() => { last.current.x = Infinity }, [radius])
  useFrame(({camera}) => {
    const p = camera.position, m = mesh.current
    const forward = camera.getWorldDirection(direction.current)
    if (last.current.distanceToSquared(p) < 1.4 && previous.current.dot(forward) > 0.99) return
    last.current.copy(p)
    previous.current.copy(forward)
    let count = 0
    if (p.x > 20-radius && p.x < 152+radius && p.z > 116-radius && p.z < 178+radius) {
      for (const s of stems) {
        const d2 = (s.x - p.x) ** 2 + (s.z - p.z) ** 2
        if (d2 > radius * radius) continue
        if ((s.x-p.x)*forward.x + (s.z-p.z)*forward.z + (ground-p.y)*forward.y < -3.1) continue
        const fade = smooth(radius, radius*0.6, Math.sqrt(d2))
        shape.position.set(s.x, 0, s.z)
        shape.rotation.y = s.yaw
        shape.scale.set(1, s.height * (0.1 + 0.9*fade), 1)
        shape.updateMatrix()
        m.setMatrixAt(count, shape.matrix)
        m.setColorAt(count++, s.color)
      }
    }
    m.count = count
    for (const attr of [m.instanceMatrix, m.instanceColor]) {
      if (!count || !attr) continue
      attr.clearUpdateRanges()
      attr.addUpdateRange(0,count*attr.itemSize)
      attr.needsUpdate = true
    }
  })
  return <instancedMesh ref={mesh} args={[geometry,undefined,4800]} frustumCulled={false} receiveShadow>
    <meshLambertMaterial vertexColors side={DoubleSide} />
  </instancedMesh>
}

function shelter(g: Batch, x: number, z: number, side: number) {
  const wood = new Color(0x814221), reed = new Color(0xc68a3a), raffia = new Color(0xf4c369)
  const rnd = randomSequence(x)
  const p = (u:number,y:number,v:number) => point(x+u,z+side*v,y)
  for (const i of [-1,1]) {
    for (const j of [-1,1]) {
      const u = 1.62*i, v = 1.25*j
      g.stem(p(u,0,v),p(u,2.5,v),0.105,0.078,wood)
      g.stem(p(u,1.73,v),p(u*0.69,2.25,v),0.051,0.051,wood)
      for (const y of [0.57,1.16,2.18]) g.stem(p(u,y,v),p(u,y+0.1,v),0.116,0.116,raffia)
    }
    g.stem(p(-1.95,0.53,i*1.25),p(1.95,0.53,i*1.25),0.09,0.09,wood)
    g.stem(p(1.62*i,1.2,-1.4),p(1.62*i,1.2,1.4),0.056,0.056,wood)
    g.stem(p(1.62*i,2.14,0),p(1.62*i,3.68,0),0.08,0.08,wood)
    for (let n = 0; n < 23; n++) {
      const v = -1.4 + n*0.125
      g.stem(p(i*1.62,0.57,v),p(i*1.62,1.22,v),0.037,0.037,reed,4)
    }
    for (let j = 0; j < 56; j++) {
      const u = -2.35 + j*0.084
      const end = (1.98 + rnd()*0.13) * i
      const shade = 0.82 + rnd()*0.41
      quad(g,p(u,3.71,0),p(u+0.086,3.71,0),p(u+0.086,2.02,end),p(u,2.02,end),reed,shade)
      g.face(p(u,2.02,end),p(u+0.085,2.02,end),p(u+0.035,1.8+rnd()*0.15,end+i*0.05),reed,shade)
    }
    g.stem(p(-2.35,2.07,1.9*i),p(2.35,2.07,1.9*i),0.11,0.11,wood)
    g.face(p(i*1.68,2.12,-1.88),p(i*1.68,3.6,0),p(i*1.68,2.12,1.88),reed)
  }
  g.stem(p(-2.47,3.7,0),p(2.47,3.7,0),0.12,0.12,wood)
  for (let i = 0; i < 19; i++) {
    const v = -1.52 + i*0.16
    quad(g,p(-1.92,0.61,v),p(-1.92,0.61,v+0.155),p(1.92,0.61,v+0.155),p(1.92,0.61,v),reed,0.66+rnd()*0.32)
  }
  for (let i = 0; i < 7; i++) {
    const y = 0.67 + i*0.22
    g.stem(p(-1.68,y,-1.24),p(1.68,y,-1.24),0.109,0.109,reed,5)
  }
}

function details() {
  const g = new Batch(), rnd = randomSequence(651)
  const grass = [new Color(0x799633),new Color(0xa4ba2d),new Color(0x396b2f)]
  const earth = new Color(0x876338)
  for (const {x,z} of palms) {
    g.clump(point(x,z),point(0.72,0.57,0.23),earth,rnd)
    for (let j = 0; j < 12; j++) {
      const a = j * 2.4, root = point(x,z).add(circle(a,0.22,0.1))
      const edge = circle(a+1.57,0.095)
      const tip = root.clone().add(circle(a,0.26,0.17 + rnd()*0.33))
      g.face(root.clone().add(edge),root.sub(edge),tip,grass[j%3])
    }
  }
  for (const sign of [-1,1]) {
    for (let i = 0; i < 350; i++) {
      const x = 20 + rnd()*132
      const z = 147 + sign * (3.83 + rnd()*0.28)
      if (huts.some(h => h.side === -sign && Math.abs(h.x - x) < 0.75)) continue
      for (let j = 0; j < 6; j++) {
        const a = j * 2.4
        const edge = circle(a + 1.57,0.048)
        const p = point(x,z,0.1).add(circle(a,0.12))
        const tip = p.clone().add(circle(a,0.15,0.14 + rnd()*0.29))
        g.face(p.clone().add(edge),p.sub(edge),tip,grass[j%3])
      }
    }
  }
  for (const {x,z,side} of huts) {
    shelter(g,x,z,side)
    for (let i = 0; i < 22; i++) {
      const v = z + side * (1.48 + 0.203*i)
      const y = 0.49 - i*0.016
      quad(g,point(x-0.61,v,y),point(x+0.61,v,y),point(x+0.61,v+side*0.19,y),point(x-0.61,v+side*0.19,y),earth,0.84+rnd()*0.31)
    }
    for (const sign of [-1,1]) {
      g.stem(point(x+sign*0.46,z+side*1.44,0.45),point(x+sign*0.46,z+side*5.91,0.11),0.071,0.071,earth)
    }
  }
  const straw = new Color(0xf2af41)
  for (const { x,z } of stacks) {
    for (let i = 0; i < 12; i++) {
      const r = 1.05 - 0.94 * (i/12)**2
      g.stem(point(x,z,i*0.18),point(x,z,i*0.18+0.22),r,r-0.14,straw.clone().multiplyScalar(0.72+rnd()*0.38),11)
    }
    g.stem(point(x,z,1.91),point(x,z,2.37),0.055,0.055,new Color(0x83512a))
  }
  const white = new Color(0xfffdf2), grey = new Color(0x49493c)
  for (let i = 0; i < 6; i++) {
    const x = 91 + rnd()*12, z = 152.3 + rnd()*10, sign = i%2 ? 1 : -1
    const a = point(x,z,0.39), head = point(x,z+0.22*sign,0.74)
    g.clump(a,point(0.11,0.23,0.116),white,rnd)
    g.clump(head,point(0.066,0.086,0.074),white,rnd)
    const neck = point(x,z+0.08*sign,0.6)
    g.stem(a,neck,0.07,0.04,white,4)
    g.stem(neck,head,0.04,0.05,white,4)
    g.stem(head,point(x,z+0.52*sign,0.69),0.039,0.003,new Color(0xe39317),4)
    for (const j of [-1,1]) g.stem(a,point(x+0.054*j,z),0.012,0.008,grey,3)
  }
  return g.geometry()
}

function PalmRows() {
  const mesh = useRef<InstancedMesh>(null!)
  const geometry = useMemo(() => {
    const g = new Batch()
    palm(g,new V(),6.6,randomSequence(170),false)
    return g.geometry()
  }, [])
  useLayoutEffect(() => {
    const model = new Object3D()
    palms.forEach(({x,z,h,yaw}, i) => {
      model.position.set(x,0,z)
      model.scale.setScalar(h/6.6)
      model.rotation.y = yaw
      model.updateMatrix()
      mesh.current.setMatrixAt(i,model.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
    mesh.current.computeBoundingSphere()
  }, [])
  return <instancedMesh ref={mesh} args={[geometry,undefined,palms.length]} castShadow receiveShadow>
    <meshLambertMaterial vertexColors side={DoubleSide} />
  </instancedMesh>
}

export function Paddies() {
  const root = useRef<Group>(null!)
  const glints = useRef<Mesh>(null!)
  const { beds, sparkles, stems } = useMemo(paddyBeds, [])
  const buildings = useMemo(details, [])
  useFrame(({ camera, clock }) => {
    const {x,z} = camera.position
    const d = Math.hypot(Math.max(0,Math.abs(x-86)-66),Math.max(0,Math.abs(z-147)-31))
    root.current.visible = d < 205
    glints.current.visible = d < 70
    if (d < 70) glints.current.position.x = Math.sin(clock.elapsedTime * 1.2) * 0.13
  })
  return <group ref={root} position-y={ground}>
    <mesh geometry={beds} receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </mesh>
    <mesh geometry={buildings} castShadow receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </mesh>
    <mesh ref={glints} geometry={sparkles}>
      <meshBasicMaterial vertexColors side={DoubleSide} transparent opacity={0.6} />
    </mesh>
    <PalmRows />
    <Rice stems={stems} />
  </group>
}
````

### src/Player.tsx

````tsx
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Shadow, type ShadowType } from '@react-three/drei'
import {
  CapsuleCollider, CuboidCollider, CylinderCollider, RigidBody, TrimeshCollider, useBeforePhysicsStep, useRapier,
  type RapierCollider, type RapierRigidBody,
} from '@react-three/rapier'
import { Group, MathUtils, Vector3 } from 'three'
import { Traveler } from './Traveler'
import { bounds, bridgeX, floorAt, heightAt, khmer, onDeck, post, spawnY, start, statue, tower } from './terrain'
import { areaAt, deck, distance as separation, places } from './trails'
import { paddyObstacles } from './Paddies'
import { quarryObstacles } from './Quarry'
import { summitObstacles } from './Summits'
import { defaults, input, location, useGame, view } from './game'
import { trunks } from './Flora'
import { ForestObstacles, railing } from './Scenery'

const radius = 0.315, half = 0.49, offset = radius + half
const spawn: [number, number, number] = [start.x, spawnY + offset + 0.04, start.z]
const obstacles = [...trunks, { ...post, r: 0.21 }].map(p => ({
  ...p, y: heightAt(p.x, p.z), h: p.r > 0.48 ? p.r : 4.5,
}))

const bridge = (() => {
  const vertices: number[] = [], indices: number[] = []
  for (const { x,z } of deck) {
    const i=vertices.length/3
    vertices.push(x-1.5,1.4,z, x+1.5,1.4,z)
    if (i) indices.push(i-2,i,i-1, i-1,i,i+1)
  }
  return [new Float32Array(vertices),new Uint32Array(indices)] as [Float32Array,Uint32Array]
})()

export function Obstacles() {
  return <RigidBody type="fixed" colliders={false}>
    <ForestObstacles />
    {[...quarryObstacles, ...summitObstacles].map(({x,z,h,r},i) => <CylinderCollider key={'bo'+i} args={[(h+4)/2,r]} position={[x,heightAt(x,z)+(h-4)/2,z]} />)}
    <TrimeshCollider args={bridge} />
    <CylinderCollider args={[4.39,4.56]} position={[statue.x, statue.y+4.36, statue.z]} />
    <CuboidCollider args={[6.64,3,3.97]} position={[khmer.x,khmer.y+2.9,khmer.z]} />
    <CuboidCollider args={[1.82,.4,.71]} position={[khmer.x,khmer.y+.37,khmer.z+4.67]} />
    {[-5.15,10.43].map(dx => <CuboidCollider key={dx} args={[1.41,3.7,1.41]} position={[tower.x+dx,tower.y+3.7,tower.z]} />)}
    {paddyObstacles.map(({x,z,h,r},i) => <CylinderCollider key={'dong'+i} args={[(h+1)/2,r]} position={[x,2.2+(h-1)/2,z]} />)}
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
  const { motion, pivot, ray, velocity, controller, follow, sight, down } = useMemo(() => {
    const controller = world.createCharacterController(0.017)
    controller.enableSnapToGround(0.32)
    controller.setMaxSlopeClimbAngle(Math.PI * 0.29)
    controller.setMinSlopeSlideAngle(Math.PI * 0.30)
    return {
      controller, down:new rapier.Ray(new Vector3(),new Vector3(0,-1,0)), sight: new rapier.Ray(new Vector3(), new Vector3()), pivot: new Vector3(), ray: new Vector3(), velocity: new Vector3(),
      motion: { speed: 0, grounded: false, vertical: 0, paused: false },
      follow: { range: 5.6, y: spawnY, facing: 0, coyote: 0, buffer: 0, ready: false },
    }
  }, [world, rapier])
  useEffect(() => () => { world.removeCharacterController(controller) }, [controller, world])

  useBeforePhysicsStep(() => {
    const player = body.current, collider = shape.current
    if (!player || !collider || useGame.getState().panel) return
    if (input.reset || input.transfer) {
      const place = input.transfer
      const dest = place?.approach ?? start
      const look = place?.look ?? place
      const yaw = look ? Math.atan2(look.x-dest.x, dest.z-look.z) : 0
      const pitch = place?.id === 'tapa' ? 0.155 : place?.kind === 'temple' ? -0.108 : defaults.pitch
      const y = floorAt(dest.x,dest.z)
      input.reset = false
      input.transfer = null
      Object.assign(view, defaults, { yaw, pitch })
      Object.assign(follow, { y, range: defaults.distance, facing: -yaw, coyote: 0, buffer: 0 })
      velocity.set(0, 0, 0)
      const arrival = { ...dest, y:y + offset + (place ? 0.34 : 0.04) }
      player.setTranslation(arrival, true)
      player.setNextKinematicTranslation(arrival)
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
    // Đưa véc-tơ bước chân vào mặt phẳng đỡ trước khi Rapier kiểm tra vật cản.
    // Giữ tốc độ dọc sườn núi và ép nhẹ xuống mặt đất để tránh trượt ngang.
    if (velocity.y < 0 && velocity.y > -5) {
      down.origin=p
      const hit=world.castRayAndGetNormal(down,1.04,true,rapier.QueryFilterFlags.ONLY_FIXED)
      if (hit && hit.normal.y >= Math.cos(controller.maxSlopeClimbAngle())) {
        const n=hit.normal
        const gap = hit.timeOfImpact - half - (radius+0.017)/n.y
        if (gap < 0.055) {
          const dy = -(n.x * delta.x + n.z * delta.z) / n.y
          const k=Math.hypot(delta.x,delta.z)/Math.max(0.00001,Math.hypot(delta.x,delta.z,dy))
          delta.x *= k
          delta.z *= k
          delta.y = dy*k - 0.003 - Math.max(0,gap)
        }
      }
    }
    // Bám mép cầu khi đi giữa rừng ngập nước. Cả hai đầu cầu nối vào nền đất.
    const nextZ = p.z + delta.z
    if (onDeck(p.x,p.z) && nextZ > -72 && nextZ < 64) {
      const mid = bridgeX(nextZ)
      delta.x = MathUtils.clamp(p.x + delta.x,mid-1.16,mid+1.16) - p.x
    } else if (floorAt(p.x + delta.x, nextZ) < 0.24) {
      if (floorAt(p.x + delta.x, p.z) < 0.24) delta.x = 0
      if (floorAt(p.x + delta.x, nextZ) < 0.24) delta.z = 0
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
    const jumpHeight = motion.grounded ? 0 : Math.max(0, y - floorAt(x,z))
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
    const state = useGame.getState()
    const meters = separation(pivot, state.target)
    Object.assign(location, { x, y, z, yaw, meters: Math.round(meters) })
    if (!follow.ready) {
      follow.ready = true
      useGame.setState({ ready: true })
    }
    if (input.transfer || input.reset) return
    const area = areaAt(location).id
    if (area !== state.area) useGame.setState({ area })
    if (state.visited.length < places.length) {
      const nearby = places.filter(p=>!state.visited.includes(p.id) && separation(p,location) < 3)
      if (nearby.length) useGame.setState({ visited:[...state.visited,...nearby.map(p=>p.id)] })
    }
    if (meters < 3 && !state.reached) {
      useGame.setState({ reached:true })
      if (state.target.id === 'view') state.open('arrived')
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

### src/Quarry.tsx

````tsx
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Group, IcosahedronGeometry,
  Mesh, type MeshBasicMaterial,
} from 'three'
import { heightAt, quarryDistance, randomSequence, smooth, taPa } from './terrain'
import { trailDistance } from './trails'

type Point = [number, number, number]
type Boulder = { x: number; z: number; r: number; h: number }
const tau = Math.PI * 2
const { x: cx, z: cz, rx, rz } = taPa

// Tìm bờ theo cùng đường đồng mức mà địa hình đã dùng để khoét lòng hồ.
function shore(angle: number, level: number) {
  const dx = Math.cos(angle)*rx, dz = Math.sin(angle)*rz
  let a = .54, b = 1.62
  for (let i = 0; i < 10; i++) {
    const t = (a+b)*.5
    if (quarryDistance(cx+dx*t, cz+dz*t) < level) a=t
    else b=t
  }
  return { x: cx+dx*b, z: cz+dz*b }
}

function layout() {
  const rocks: Boulder[] = []
  const rnd = randomSequence(378)
  const place = (x:number, z:number, r:number, h:number) => {
    if (x-r < -157 || x+r > -63 || z-r < 96 || z+r > 175 || trailDistance(x,z) < 3.5+r) return
    if (heightAt(x,z) > .1) rocks.push({x,z,r,h})
  }
  for (let i=0;i<31;i++) {
    const angle = 1.13 + (i+rnd()*.38)*.128
    const r = 2.22+1.78*rnd()
    const { x,z } = shore(angle,1.055+rnd()*.11)
    const ridge = smooth(-81,-107,x)
    const h = r*(.53+.6*rnd()) + ridge*(1.6+4*rnd())
    place(x,z,r,h)
    if (i%2) {
      const p = shore(angle+.07,1.31)
      place(p.x,p.z,r*.89,r*(.45+1.09*rnd()))
    }
  }
  for (const [x,z,r,h] of [[-66,134,1.36,1.06],[-67,133,1.14,.72],[-65,148,1.44,1.28],
    [-69,151,1.72,1.9],[-80,158,2.13,1.5],[-79,124,2.7,2.6],[-75,126,1.78,1.05]]) place(x,z,r,h)
  return rocks
}

export const quarryObstacles = layout()

class Batch {
  positions: number[] = []
  colors: number[] = []
  tint = new Color()
  face(color: number, a: Point, b: Point, c: Point, d?: Point) {
    const {r,g,b:blue} = this.tint.setHex(color)
    this.positions.push(...a,...b,...c)
    this.colors.push(r,g,blue,r,g,blue,r,g,blue)
    if (d) {
      this.positions.push(...a,...c,...d)
      this.colors.push(r,g,blue,r,g,blue,r,g,blue)
    }
  }
  build() {
    const g = new BufferGeometry()
    g.setAttribute('position',new Float32BufferAttribute(this.positions,3))
    g.setAttribute('color',new Float32BufferAttribute(this.colors,3))
    g.computeVertexNormals()
    return g
  }
}

// Tô màu đỉnh theo độ sâu và bóng vách núi trên mặt hồ.
function surface() {
  const rnd = randomSequence(819)
  const points: number[] = [], colors: number[] = [], faces: number[] = []
  const deep = new Color('#168e90'), jade = new Color('#1ab6a1')
  const shallows = new Color('#74e0ba'), shade = new Color('#175f61')
  const stride = 41
  for (let j=0;j<=30;j++) {
    for (let i=0;i<stride;i++) {
      const x = cx + (i-20)*1.95 + (i===0 || i===40 ? 0 : (rnd()-.5)*1.3)
      const z = cz + (j-15)*2 + (rnd()-.5)*1.1
      const q = quarryDistance(x,z)
      const reflection = smooth(-73,-95,x) * smooth(.58,.93,q+.043*Math.cos(z*3.3)+rnd()*.074)
      const color = deep.clone().lerp(jade,.38+.25*Math.sin(z*.38+x*.17)+.28*rnd())
        .lerp(shallows,smooth(.69,1,q)).lerp(shade,reflection*.79)
      points.push(x,0,z)
      colors.push(color.r,color.g,color.b)
      if (!i || !j) continue
      const k=j*stride+i
      if (rnd()<.5) faces.push(k-stride-1,k-1,k,k-stride-1,k,k-stride)
      else faces.push(k-1,k,k-stride,k-1,k-stride,k-stride-1)
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(points,3))
  g.setAttribute('color',new Float32BufferAttribute(colors,3))
  g.setIndex(faces)
  return g
}

function scenery() {
  const rnd = randomSequence(354)
  const choose = (list: number[]) => list[Math.floor(rnd()*list.length)]
  const stone = new Batch(), plants = new Batch(), glints = new Batch()
  const shape = new IcosahedronGeometry(1,0).getAttribute('position')
  const lump = (x:number,y:number,z:number,r:number,h:number,c:number) => {
    const at = (i:number): Point => [x+r*shape.getX(i),y+h*shape.getY(i),z+.84*r*shape.getZ(i)]
    for (let i=0;i<shape.count;i+=3) stone.face(c,at(i),at(i+1),at(i+2))
  }
  const palette = [0x958d80,0xb2a486,0xb9aca2,0x817a76,0x8f8980]
  const bushes = [0x477440,0x699937,0x397246,0x87a846]
  for (const {x,z,r,h} of quarryObstacles) {
    const y = heightAt(x,z)
    const width = Array.from({length:7},()=>.82+rnd()*.34)
    const ring = (scale:number,lift:number,tilt:number) => width.map((v,k): Point => {
      const a=tau*k/width.length+x*.5
      return [x+Math.cos(a)*r*scale*v, y+lift+tilt*(rnd()-.5), z+Math.sin(a)*r*scale*v]
    })
    // Các vết gãy lệch cao độ tạo những lớp đá dọc theo bờ.
    const layers = [ring(1.27,-y-1,0),ring(1.15,-y*.52,r*.53),ring(1.09,-y*.46,r*.54),
      ring(1.04,h*.18,r*.28),ring(1,h*.36,r*.22),
      ring(.98,h*.395,r*.14),ring(.94,h*.82,r*.24),ring(.74,h,r*.17)]
    const hue = choose(palette)
    for (let k=0;k<width.length;k++) {
      const n=(k+1)%width.length
      const base = rnd()>.29 ? hue : choose(palette)
      const tints=[0x67645e,0xa8937a,hue,base,0xcfb698,base,0xc8b99d]
      for (let j=0;j<layers.length-1;j++) {
        const a=layers[j], b=layers[j+1]
        stone.face(tints[j],a[k],a[n],b[n],b[k])
      }
      stone.face(0xc7b898,layers[7][k],layers[7][n],[x,y+h+r*.09,z])
    }
    if (r>1.7 && rnd()>.24) {
      for (let i=0;i<4;i++) {
        const s=(.19+rnd()*.48)*r
        lump(x+(rnd()-.5)*r,y+h+s*.26,z+(rnd()-.5)*r,s,s*.65,choose(bushes))
      }
    }
    if (h>3.4) {
      const a = Math.atan2(cz-z,cx-x)
      const vegetation = rnd()>.46
      for (let i=0;i<6;i++) {
        const b = a + (rnd()-.5)*1.3
        const s = r*(.16+rnd()*.24)
        const u = x + r*1.03*Math.cos(b), v = z + r*1.03*Math.sin(b)
        lump(u,y+h*.17,v,s*1.21,s*.72,vegetation ? choose(bushes) : choose(palette))
      }
    }
  }
  for (let i=0;i<148;i++) {
    const {x,z} = shore(rnd()*tau,.974+rnd()*.16)
    const y = heightAt(x,z)
    if (y < -.32 || x > -64 || trailDistance(x,z)<4 || y>1.7) continue
    const s=.16+rnd()*.47
    lump(x,y,z,s,s*.8,choose(palette))
  }
  for (let i=0;i<76;i++) {
    const {x,z} = shore((i<42 ? rnd()-.5 : rnd()*tau), .98+rnd()*.1)
    if (trailDistance(x,z)<4 || x > -64 || x < -98 || Math.abs(z-141)<3.7) continue
    for (let k=0;k<24;k++) {
      const u=x+(rnd()-.5)*1.65, v=z+(rnd()-.5)*1.65
      const y=heightAt(u,v)-.15
      if (y<-.55) continue
      const h=.5+rnd()*1.03, a=rnd()*tau
      const dx=Math.cos(a), dz=Math.sin(a)
      const left: Point=[u-.065*dz,y,v+.065*dx], right: Point=[u+.065*dz,y,v-.065*dx]
      plants.face(choose([0x96ae32,0x499043,0x9bb836,0x619b42]),left,right,[u+dx*h*.41,y+h,v+dz*h*.41])
      if (k%5===0) {
        plants.face(0x82a340,left,right,[u,y+h+.17,v])
        plants.face(0xc8933e,[u,y+h-.08,v],[u-.05,y+h+.08,v+.063],[u,y+h+.31,v],[u+.05,y+h+.08,v-.063])
      }
    }
  }
  for (let i=0;i<625;i++) {
    const x=cx+(rnd()-.5)*rx*2, z=cz+(rnd()-.5)*rz*2
    if (quarryDistance(x,z)>.95) continue
    const w=.027+rnd()*.092, d=.19+.96*rnd(), h=.016+rnd()*.015
    const tint=choose([0x79dbc7,0x307f80,0xb3fae2,0xd4fff1,0x4bbaba])
    glints.face(tint,[x-w,h,z],[x,h,z+d],[x+w,h,z],[x,h,z-d])
  }
  return { water:surface(), stone:stone.build(), plants:plants.build(), glints:glints.build() }
}

export function Quarry() {
  const {water,stone,plants,glints} = useMemo(scenery,[])
  const group = useRef<Group>(null!)
  const ripples = useRef<Mesh<BufferGeometry,MeshBasicMaterial>>(null!)
  const reeds = useRef<Mesh>(null!)
  useFrame(({camera,clock})=>{
    const d=(camera.position.x-cx)**2+(camera.position.z-cz)**2
    group.current.visible = d < 240**2
    if (!group.current.visible) return
    reeds.current.visible = d < 96**2
    ripples.current.visible = d < 129**2
    if (!ripples.current.visible) return
    const t = clock.elapsedTime
    ripples.current.position.x = .36*Math.sin(.79*t)
    ripples.current.position.z = .24*Math.cos(.57*t)
    ripples.current.material.opacity = .49+.12*Math.sin(t*1.32)
  })
  return <group ref={group}>
    <mesh geometry={water}><meshBasicMaterial vertexColors /></mesh>
    <mesh geometry={stone} receiveShadow castShadow><meshLambertMaterial vertexColors side={DoubleSide} /></mesh>
    <mesh geometry={plants} ref={reeds}><meshLambertMaterial vertexColors side={DoubleSide} /></mesh>
    <mesh geometry={glints} ref={ripples}><meshBasicMaterial vertexColors transparent depthWrite={false} /></mesh>
  </group>
}
````

### src/Scenery.tsx

````tsx
import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { TrimeshCollider } from '@react-three/rapier'
import { Color, InstancedMesh, Object3D, Vector3 } from 'three'
import { Waypost } from './Structures'
import { KhmerTemple, Maitreya, VanLinh } from './Temples'
import { Paddies } from './Paddies'
import { Quarry } from './Quarry'
import { Summits } from './Summits'
import { Wetland } from './Wetland'
import { clearingAt, trailDistance } from './trails'
import { heightAt, khmer, lake, pathWidth, pathX, post, randomSequence, statue, tower } from './terrain'

// Một lưới va chạm tĩnh cho tất cả thân cây phụ ở ngoài đường mòn.
function makeForest() {
  const random = randomSequence(6601)
  const trees = []
  const vertices: number[] = [], indices: number[] = []
  for (let i = 0; i < 14100; i++) {
    const inner = i < 3400
    const x = inner ? -122 + random() * 244 : -317 + random()*634
    const z = inner ? -148 + random() * 245 : -337 + random()*625
    if (!inner && Math.abs(x)<118 && z>-145 && z<89) continue
    const h = heightAt(x,z)
    if ((inner && Math.abs(x - pathX(z)) < 8) || h < 0.6 || (Math.abs(x) < 28 && z > 0 && z < 60)
      || Math.hypot(x - tower.x - 3, z - tower.z) < 11) continue
    const scale = 0.82 + random() * 1.55
    const yaw = random() * 6
    const depth = 0.84 + random() * 0.48, tilt = (random() - 0.5) * 0.55, tone = Math.floor(random() * 7)
    if (clearingAt(x,z) || trailDistance(x,z)<4.7) continue
    trees.push({ x, z, h, scale, yaw, depth, tilt, tone })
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

const stands = new Map<number,typeof forest.trees>()
for (const tree of forest.trees) {
  const key = Math.floor(tree.x/72)*100 + Math.floor(tree.z/72)
  const stand = stands.get(key) ?? []
  stand.push(tree)
  stands.set(key,stand)
}

function Grove({ batch }: { batch:typeof forest.trees }) {
  const canopy = useRef<InstancedMesh>(null!)
  const stems = useRef<InstancedMesh>(null!)
  useLayoutEffect(() => {
    const trees = canopy.current, wood = stems.current
    const matrix = new Object3D()
    const colors = ['#599444', '#35744b', '#437936', '#306451', '#7b9b31', '#568939', '#97a938']
    const west = ['#23644c','#49733b','#277356','#3e6452','#598342','#318563','#7c9a3a']
    const east = ['#5e833b','#618338','#477540','#97ab3c','#6d913b','#3f7f44','#a8ae35']
    let n = 0
    for (const { x, z, h, scale, yaw, depth, tilt, tone } of batch) {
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
      trees.setColorAt(n++, new Color((x < -125 ? west : x > 130 ? east : colors)[tone]))
    }
    for (const mesh of [trees, wood]) {
      mesh.count = n
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
      mesh.computeBoundingSphere()
    }
  }, [batch])
  useFrame(({camera})=>{
    const sphere = canopy.current.boundingSphere
    if (sphere) canopy.current.visible = stems.current.visible = camera.position.distanceToSquared(sphere.center)<(sphere.radius+208)**2
  })
  return <>
    <instancedMesh args={[undefined, undefined, batch.length]} ref={canopy}>
      <icosahedronGeometry args={[1, 0]} />
      <meshLambertMaterial flatShading />
    </instancedMesh>
    <instancedMesh args={[undefined, undefined, batch.length]} ref={stems}>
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
    {Array.from(stands,([key,batch]) => <Grove key={key} batch={batch} />)}
    <Paddies />
    <Wetland />
    <Quarry />
    <Summits />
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
      <VanLinh />
    </group>
    <group position={[statue.x,statue.y,statue.z]} rotation-y={0.22}>
      <Maitreya />
    </group>
    <group position={[khmer.x,khmer.y,khmer.z]}>
      <KhmerTemple />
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

### src/Summits.tsx

````tsx
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CanvasTexture, Color, DoubleSide, Group, SRGBColorSpace, Vector3 as V } from 'three'
import { Batch, palm } from './Flora'
import { heightAt, peaks, randomSequence } from './terrain'
import { places, trailDistance } from './trails'

// Màu và hình khối riêng giúp nhận biết từng đỉnh trong bản đồ cách điệu.
const styles = [
  { marker:[-211.6,-66.6], rock:'#786358', leaf:'#36846a', accent:'#ddb04c' },
  { marker:[-155,206], rock:'#8c735a', leaf:'#ee702d', accent:'#f6a040' },
  { marker:[-243,80], rock:'#927869', leaf:'#de7296', accent:'#ffbfbb' },
  { marker:[17.7,232], rock:'#878372', leaf:'#528f36', accent:'#acc72f' },
  { marker:[222,151], rock:'#736453', leaf:'#687d36', accent:'#e3b144' },
  { marker:[192.3,-161.4], rock:'#966745', leaf:'#438958', accent:'#ffc72d' },
]
const stone = new Color('#5c5042'), bark = new Color('#66402a')
const markers = styles.map((style,i)=>{
  const p=peaks[i+1], a=places[i+1].approach
  const [x,z]=style.marker
  return { ...style, p,x,z,y:heightAt(x,z), angle:Math.atan2(a.x-x,a.z-z) }
})

function landscape(m:typeof markers[number],index:number) {
  const g=new Batch()
  const rand=randomSequence(85+index*239)
  const obstacles:{x:number;z:number;r:number;h:number}[]=[]
  const {p,angle}=m
  const rock=new Color(m.rock)
  const local=(x:number,z:number)=>{
    const X=m.x+x*Math.cos(angle)+z*Math.sin(angle), Z=m.z+z*Math.cos(angle)-x*Math.sin(angle)
    return new V(X,heightAt(X,Z),Z)
  }
  const origin=local(0,0)
  function lift(a:V,y:number) { return a.clone().add(new V(0,y,0)) }
  function stoneAt(a:V,r:number,h:number,y=0) {
    g.clump(lift(a,y),new V(r,h,r*.87),rock.clone().multiplyScalar(.66+rand()*.64),rand,true)
  }
  // Biển gỗ đặt trên bệ đá.
  stoneAt(origin,1.95,1.15,-.09)
  for (const dx of [-1.12,1.12]) {
    const q=local(dx,0)
    q.y=m.y
    g.stem(lift(q,.14),lift(q,2.47),.124,.107,bark,7)
    g.stem(lift(q,2.45),lift(q,2.59),.125,.045,new Color('#e7a446'),8)
  }
  obstacles.push({x:m.x,z:m.z,r:1.48,h:2.52})
  if (p.id==='dai') {
    for (let i=0;i<9;i++) {
      const q=local(2.5+Math.sin(i*.65)*1.8,-3-i*2.5)
      if (trailDistance(q.x,q.z)<4) continue
      const h=2.1+Math.sin(i*.91)*1.15
      stoneAt(q,2.5,h)
      stoneAt(q,1.72,h*.61,h*.6)
      obstacles.push({x:q.x,z:q.z,r:2.1,h:h*1.2})
    }
  } else if(p.id==='ket') {
    const foot=local(2.7,-3)
    stoneAt(foot,3.4,4.3,-.5)
    stoneAt(foot,3.1,1.7,3.1)
    stoneAt(foot,2.36,1.42,4.6)
    const ledge=lift(foot,4.4)
    g.stem(ledge,ledge.clone().add(new V(-2.8,-.8,3.6)),1.51,.15,rock,6)
    obstacles.push({x:foot.x,z:foot.z,r:2.95,h:5.8})
  } else if(p.id==='nguho') {
    for(let i=0;i<5;i++) {
      const q=local(2.4+i*1.77,-1-Math.sin(i)*1.3)
      stoneAt(q,1.15,.65)
      g.stem(lift(q,.52),lift(q,.56),.66,.66,new Color('#48c6b6'),9)
      obstacles.push({x:q.x,z:q.z,r:.96,h:.61})
    }
  }
  for (let j=0;j<65;j++) {
    const a=j*2.4, d=rand()**1.5*16+2
    const q=local(Math.cos(a)*d,Math.sin(a)*d)
    if(trailDistance(q.x,q.z)<4 || Math.hypot(q.x-p.x,q.z-p.z)<4.5) continue
    if (j%5===0 && d>4) {
      const h=3.6+rand()*2.1
      if (p.id==='nuoc') palm(g,q,h,rand,true)
      else {
        const fork=lift(q,h*.46)
        g.stem(lift(q,-.55),fork,.27,.135,bark)
        for(let i=0;i<7;i++) {
          const dx=Math.cos(i*2.4)*1.45,dz=Math.sin(i*2.4)*1.45
          const tip=lift(fork,h*.18+i*.17).add(new V(dx,0,dz))
          g.stem(fork,tip,.114,.06,bark,5)
          g.clump(tip,new V(1.8,1.3,1.72),new Color(i===6?m.accent:m.leaf).multiplyScalar(.62+i*.1),rand,true)
          for(let k=0;k<4;k++) {
            const twig=tip.clone().add(new V(rand()*3-1.5,rand()*.65,rand()*3-1.5))
            g.clump(twig,new V(.68,.76,.71),new Color(rand()<.16?m.accent:m.leaf),rand)
          }
        }
      }
      obstacles.push({x:q.x,z:q.z,r:.25,h})
    } else {
      const scale=.27+rand()*.66
      g.clump(q,new V(scale*1.26,scale,scale),
        j%4===1?stone:new Color(j%4===2?m.leaf:'#668438'),rand)
    }
  }
  return { geometry:g.geometry(),obstacles }
}
const builds=markers.map(landscape)
export const summitObstacles = builds.flatMap(b=>b.obstacles)

function plaque(p:typeof peaks[number]) {
  const canvas=document.createElement('canvas')
  canvas.width=768
  canvas.height=320
  const ctx=canvas.getContext('2d')!
  ctx.fillStyle='#4c2c1a'
  ctx.fillRect(0,0,768,320)
  ctx.fillStyle='#214236'
  ctx.fillRect(9,9,750,302)
  ctx.strokeStyle='#f9c878'
  ctx.lineWidth=4
  ctx.strokeRect(22,22,724,276)
  ctx.fillStyle='#ffd275'
  ctx.beginPath()
  ctx.moveTo(324,89)
  for (const [x,y] of [[373,41],[398,73],[418,56],[446,89],[414,72],[396,83],[373,59]]) ctx.lineTo(x,y)
  ctx.fill()
  ctx.textAlign='center'
  ctx.font='bold 61px Georgia,serif'
  ctx.fillStyle='#ffedbd'
  ctx.fillText(p.name,384,176,673)
  ctx.font='bold 38px sans-serif'
  ctx.fillStyle='#f4bf70'
  ctx.fillText(p.alias,384,249,650)
  const texture=new CanvasTexture(canvas)
  texture.colorSpace=SRGBColorSpace
  texture.anisotropy=4
  return texture
}

function Summit({ index }: { index:number }) {
  const { x,y,z,p,angle }=markers[index]
  const map=useMemo(()=>plaque(p),[p])
  useEffect(()=>()=>map.dispose(),[map])
  const ref=useRef<Group>(null!)
  useFrame(({camera})=>{
    ref.current.visible=(camera.position.x-x)**2+(camera.position.z-z)**2<205**2
  })
  return <group ref={ref}>
    <mesh geometry={builds[index].geometry} castShadow receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide}/>
    </mesh>
    <mesh position={[x,y+1.8,z]} rotation-y={angle} castShadow>
      <boxGeometry args={[3.24,1.35,.21]}/>
      <meshBasicMaterial map={map}/>
    </mesh>
  </group>
}

export function Summits() {
  return <>{markers.map((m,index)=><Summit key={m.p.id} index={index} />)}</>
}
````

### src/Temples.tsx

````tsx
import { useMemo } from 'react'
import { Detailed } from '@react-three/drei'
import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Vector3 } from 'three'
import { Pagoda } from './Structures'

type P = [number, number, number]
const tau = Math.PI * 2
const gold = '#ffc94b', amber = '#de871d', light = '#ffe5a0'
const scarlet = '#a32720', dark = '#59241d', jade = '#156655'
const ivory = '#fff8e3', silk = '#f1e4ce', shadow = '#d2b899'
const sides = [-1, 1]

// Các công trình là diễn giải mỹ thuật cho trò chơi. Mỗi mức chi tiết dùng một lưới.
class Stonework {
  positions: number[] = []
  colors: number[] = []
  tint = new Color()
  far: boolean
  constructor(far: boolean) { this.far = far }

  face(hex: string, ...points: P[]) {
    const { r, g, b } = this.tint.set(hex)
    for (let i = 2; i < points.length; ++i) {
      this.positions.push(...points[0], ...points[i - 1], ...points[i])
      this.colors.push(r,g,b, r,g,b, r,g,b)
    }
  }

  link(hex: string, a: P[], b: P[]) {
    a.forEach((p, i) => {
      const j = (i + 1) % a.length
      this.face(hex, p, a[j], b[j], b[i])
    })
  }

  box(hex: string, x: number, y: number, z: number, w: number, h: number, d: number) {
    const rim = (t: number): P[] => [[x-w/2,t,z-d/2],[x-w/2,t,z+d/2],[x+w/2,t,z+d/2],[x+w/2,t,z-d/2]]
    const a = rim(y-h/2), b = rim(y+h/2)
    this.link(hex, a, b)
    this.face(hex, ...a)
    this.face(hex, ...b)
  }

  rod(hex: string, a: P, b: P, r: number, end = r, n = 6) {
    const axis = new Vector3(...b).sub(new Vector3(...a)).normalize()
    const u = new Vector3(0, 0, 1)
    if (Math.abs(axis.z) > .92) u.set(1,0,0)
    u.cross(axis).normalize()
    const v = new Vector3().crossVectors(u, axis)
    const count = this.far ? Math.max(4, Math.ceil(n * .6)) : n
    const ring = (p: P, radius: number) => Array.from({ length: count }, (_, i) => {
      const t = tau*i/count
      return new Vector3(...p).addScaledVector(u, radius*Math.cos(t)).addScaledVector(v, radius*Math.sin(t)).toArray()
    })
    const start = ring(a,r), finish = ring(b,end)
    this.link(hex, start, finish)
    if (n > 6) {
      this.face(hex,...start)
      this.face(hex,...finish)
    }
  }

  oval(hex: string, x: number, y: number, z: number, rx: number, ry: number, rz: number, n = 10, angle = 0) {
    const count = this.far ? Math.max(5, Math.ceil(n * .55)) : n
    const rings = Math.ceil(count / 2)
    let prev: P[] = []
    for (let i = 0; i <= rings; i++) {
      const a = Math.PI*(i/rings - .5)
      const rim = Array.from({ length: count }, (_, j): P => {
        const b = tau*j/count, u = rx*Math.cos(a)*Math.cos(b), v = ry*Math.sin(a)
        return [x+u*Math.cos(angle)-v*Math.sin(angle), y+u*Math.sin(angle)+v*Math.cos(angle), z+rz*Math.cos(a)*Math.sin(b)]
      })
      if (i) this.link(hex, prev, rim)
      prev = rim
    }
  }

  build() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.positions,3))
    g.setAttribute('color', new Float32BufferAttribute(this.colors,3))
    g.computeVertexNormals()
    return g
  }
}

function Monument({ create }: { create: (m: Stonework) => void }) {
  const geometry = useMemo(() => [false, true].map(far => {
    const m = new Stonework(far)
    create(m)
    return m.build()
  }), [create])
  return <Detailed distances={[0, 61]} hysteresis={0.1}>
    {geometry.map(g => <mesh geometry={g} key={g.uuid} castShadow receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </mesh>)}
  </Detailed>
}

function pinnacle(m: Stonework, x: number, y: number, z: number, scale: number) {
  const outline = [[0,.29],[.22,.42],[.31,.23],[.67,.18],[.74,.26],[.86,.11],[1.02,.15],[1.8,.008]]
  outline.slice(1).forEach(([h,r], i) => {
    const [h0, r0] = outline[i]
    m.rod(i%2 ? amber : gold, [x,y+h0*scale,z],[x,y+h*scale,z], r0*scale,r*scale,8)
  })
}

// Hai tháp nhỏ đặt ngoài hành lang của tòa tháp chính.
function towers(m: Stonework) {
  m.box('#b09879', 2.57,-.58,0, 17.63,1.63,3)
  m.box('#f6d696', 2.57,.25,0, 17.73,.17,3.14)
  for (const x of [-5.15,10.43]) {
    m.box('#f1c989', x,.22,0, 2.82,.58,2.82)
    m.box('#ca8c4f', x,.56,0, 2.66,.19,2.66)
    for (let i=0; i<3; i++) {
      const y = .65 + 1.7*i, s = 1-i*.12
      m.box('#fff2ca', x,y+.8,0, 1.73*s,1.67,1.73*s)
      m.box(scarlet, x,y+.08,0, 1.96*s,.18,1.96*s)
      for (let k=0; k<4; k++) {
        const c = Math.round(Math.cos(k*tau/4)), d = Math.round(Math.sin(k*tau/4))
        const at = (u:number, h:number, r:number): P => [x+s*(u*c+r*d), y+h, s*(r*c-u*d)]
        m.rod(scarlet, at(.86,0,.86), at(.86,1.33,.86), .102*s)
        m.face(dark, at(-.3,.18,.88), at(.3,.18,.88), at(.3,.81,.88), at(0,1.02,.88), at(-.3,.81,.88))
        const tile = (t:number, v:number, f=0): P =>
          at(v*t*1.45, 1.29 + .68*(1-t)**2 + .24*t*t*v**4 + f, 1.45*t)
        const count = m.far ? 4 : 8
        for (let j=0;j<count;j++) {
          const a=j*2/count-1, b=(j+1)*2/count-1
          const hue = j%2 ? '#b83e23' : '#e46420'
          m.face(hue, tile(0,a),tile(.42,a),tile(.42,b))
          m.face(hue, tile(.42,a),tile(1,a),tile(1,b),tile(.42,b))
          m.face(gold, tile(1,a),tile(1,b),tile(1,b,-.12),tile(1,a,-.12))
        }
        m.rod(gold,tile(0,1),tile(.42,1),.065)
        m.rod(gold,tile(.42,1),tile(1,1),.062)
        m.rod(gold,tile(1,1),tile(1.02,1,.33),.086,.006)
      }
    }
    pinnacle(m,x,5.95,0,.81)
  }
}

export function VanLinh() {
  return <group><Pagoda /><Monument create={towers} /></group>
}

// Mái dốc nhiều lớp, diềm uốn và hoa văn cánh sen trên hai đầu hồi.
function khmerRoof(m: Stonework, w: number, d: number, y: number, rise: number, main: boolean) {
  const apex = y + rise
  for (const sign of sides) {
    const slope = (u: number,z: number, h=0): P =>
      [w*u*sign,y+rise*(1-u)**1.32+.23*u**5+h,z]
    const tiles = m.far ? 9 : 25
    for (let j=0; j<tiles; j++) {
      const a = d*(2*j/tiles-1), b = d*(2*(j+1)/tiles-1)
      const tint = j%2 ? '#e34b18' : '#f46c1d'
      for (let k=0; k<5; k++) {
        const u=k/5, v=(k+1)/5
        m.face(tint,slope(u,a),slope(v,a),slope(v,b),slope(u,b))
      }
    }
    m.box(gold,sign*w,y+.19,0,.17,.18,d*2+.1)
    m.box(scarlet,sign*(w-.16),y,0,.34,.26,d*2)
    m.box(gold,sign*(w-.18),y-.14,0,.4,.07,d*2)
    for (const end of sides) {
      const z=d*end
      const at = (u:number,h=0): P => slope(u,z,h)
      for (let i=0;i<8;i++) {
        const a=i/8, b=(i+1)/8
        m.face(main ? scarlet : '#952a16',at(a),at(b),[w*b*sign,y-.12,z],[w*a*sign,y-.12,z])
        m.rod(gold,at(a,.075),at(b,.075),.125)
        if (!m.far) {
          m.rod(amber,at(a,-.18),at(b,-.18),.068)
          const p = at(b,.09)
          m.rod(light,p,[p[0]+sign*.15,p[1]+.27,z],.079,.004)
        }
      }
      const tip: P = [sign*(w+.21),y+.71,z]
      m.rod(amber,at(1),tip,.18,.13)
      m.rod(gold,tip,[sign*(w+.18),y+1.18,z+.08*end],.15,.02)
    }
  }
  m.rod(amber,[0,apex,-d],[0,apex,d],.175)
  for (const end of sides) {
    const z = d*end
    m.box(gold,0,y+.02,z,w*2,.18,.18)
    if (!m.far) {
      const at = (x:number,h:number): P => [x, y+h, z+end*.027]
      const steps = main ? 12 : 16
      for (let k=-steps+1;k<steps;k++) {
        const x = w*k/steps
        m.face(amber,at(x-.13,.155),at(x,.253),at(x+.13,.155),at(x,.085))
      }
    }
    m.rod(gold,[0,apex,z],[0,apex+.72,z+end*.32],.18,.095)
    m.rod(light,[0,apex+.72,z+end*.32],[0,apex+1.17,z+end*.29],.106,.015)
    if (main) {
      const center = y + rise*.29
      const front = (x:number,h:number,depth=.035): P => [x,center+h,z+depth*end]
      const count = m.far ? 10 : 18
      for (let i=0; i<count; i++) {
        const a=tau*i/count
        const on = (b:number,r:number): P => front(Math.sin(b)*r,Math.cos(b)*r)
        const petal = Math.cos(a) > 0 ? 1.06 : .85
        m.face(gold,on(a-.17,.31),on(a,petal),on(a+.17,.31))
      }
      m.rod(gold,front(0,0),front(0,0,.13),.47,.42,16)
      m.rod(jade,front(0,0,.135),front(0,0,.18),.34,.32,16)
      m.rod(light,front(0,0,.19),front(0,0,.26),.21,.17,10)
      for (const s of sides) {
        for (let k=0;k<5;k++) {
          const x = s*(1.03+k*.44), dy = -.48 + k*.04
          m.face(gold,front(x-.22,dy),front(x,dy+.96-.14*k),front(x+.22,dy),front(x,dy-.2))
        }
      }
    }
  }
}

function hall(m: Stonework) {
  m.box('#b06034',0,-.55,0,13.1,2.27,7.74)
  m.box('#efb256',0,.48,0,13.22,.26,7.86)
  m.box('#ffe2a3',0,.73,0,13.28,.26,7.94)
  m.box('#ffe09b',0,2.77,0,9.6,3.84,5.12)
  for (let i=0;i<5;i++) {
    const h = .83-.158*i
    m.box('#d4a66e',0,h/2-.08,4.08+.286*i,3.44,h+.16,.3)
    m.box('#ffe1a6',0,h-.029,4.08+.286*i,3.48,.06,.33)
  }
  for (const s of sides) {
    m.rod(amber,[s*1.75,1.18,3.89],[s*1.75,.51,5.15],.134)
    m.rod(gold,[s*1.75,.51,5.15],[s*1.75,.96,5.21],.18,.113)
    m.rod(gold,[s*1.75,.96,5.21],[s*1.75,1.3,5.1],.12,.008)
    for (const x of [-5.86,-3.85,-1.86,1.86,3.85,5.86]) {
      const z = s*3.49
      m.box(amber,x,1.07,z,.56,.43,.56)
      m.rod('#fbe7ab',[x,1.22,z],[x,4.44,z],.212,.176,8)
      m.rod(gold,[x,1.28,z],[x,1.56,z],.31,.2,8)
      m.rod(gold,[x,4.01,z],[x,4.57,z],.2,.44,8)
      m.box(scarlet,x,4.54,z,.86,.14,.86)
      if (!m.far) {
        for (const h of [1.61,3.92,4.33]) m.rod(amber,[x,h,z],[x,h+.085,z],.238,.24,8)
        for (const d of sides) {
          m.rod(gold,[x,3.83,z],[x+.59*d,4.54,z],.083,.045)
        }
      }
    }
    for (const x of [-2.84,0,2.84]) {
      const z=s*2.64, r=x ? .58 : .96, h=x ? 2.48 : 2.84
      m.box(amber,x,.86+h/2,z,r*2+.25,h,.17)
      m.box(dark,x,.77+h/2,z+s*.1,r*2,h-.2,.14)
      m.box(scarlet,x,.74+h/2,z+s*.19,r*1.75,h-.38,.11)
      m.box(gold,x,.86+h/2,z+s*.26,.074,h-.34,.09)
      for (const sign of sides) {
        m.rod(gold,[x+sign*(r+.16),.86+h,z],[x,1.56+h,z],.094)
        m.face(gold,[x,1.5+h,z],[x+sign*(r+.08),.86+h,z],[x,.86+h,z])
        const at = (u:number,v:number): P => [x+sign*r*(.46+u),v,z+s*.263]
        if (!m.far) {
          m.face(amber,at(-.21,2.07),at(0,2.69),at(.21,2.07),at(0,1.45))
          m.rod(light,at(0,2.07),[x+sign*r*.46,2.07,z+s*.32],.07,.044)
        }
      }
    }
    for (const z of [-1.62,0,1.62]) {
      m.box(scarlet,s*4.84,2.58,z,.22,2.14,.92)
      m.box(gold,s*4.91,2.58,z,.2,2.35,.11)
      m.rod('#ffdf91',[s*5.86,.86,z],[s*5.86,4.64,z],.21,.18,8)
    }
  }
  m.box(jade,0,4.66,0,12.28,.33,7.58)
  m.box(gold,0,4.88,0,12.42,.14,7.64)
  khmerRoof(m,7.27,4.36,4.99,2.22,false)
  khmerRoof(m,5.93,4.61,5.86,2.56,false)
  khmerRoof(m,4.91,4.81,6.78,3.28,true)
  pinnacle(m,0,10.09,0,1.51)
}

export function KhmerTemple() { return <Monument create={hall} /> }

// Tòa sen hai lớp, mỗi cánh được nổi gân ở chính giữa.
function lotus(m: Stonework) {
  const profile: [number, number, string][] = [
    [-.8,4.39,shadow],[.12,4.5,'#c6a478'],[.25,4.56,'#efdcb8'],[.36,4.27,silk],
    [.47,4.27,'#bd925a'],[.67,3.84,silk],[1.5,3.51,'#edd3bd'],[1.68,3.81,ivory],[1.83,3.75,silk],
  ]
  for (let i=1; i<profile.length;i++) {
    const [y,r] = profile[i-1], [yy,rr,c] = profile[i]
    m.rod(c,[0,y,0],[0,yy,0],r,rr,32)
  }
  const count = m.far ? 16 : 26
  for (let j=0;j<count;j++) {
    for (let i=0;i<2;i++) {
      const a = tau*(j+i/2)/count
      const p = (u:number, y:number, r:number): P => [
        Math.sin(a + u*tau/count)*r, y, Math.cos(a + u*tau/count)*r,
      ]
      const low = i ? p(0,.57,4.37) : p(0,.6,3.92)
      const high = i ? p(0,1.14,3.86) : p(0,1.71,4)
      const mid = i ? p(0,.81,4.51) : p(0,1.19,4.19)
      for (const s of sides) {
        const end = i ? p(s*.66,.69,4.17) : p(s*.55,1.21,3.88)
        m.face(i ? '#e2bea5' : silk,low,end,mid)
        m.face(i ? '#f2d2b6' : ivory,high,mid,end)
      }
    }
  }
}

function maitreya(m: Stonework) {
  lotus(m)
  // Ép nếp áo vòng qua vai và đầu gối.
  m.oval(silk,0,4.4,-.43,2.61,2.55,1.93,20)
  m.oval(ivory,0,5.03,.19,1.91,1.56,1.21,18)
  m.oval(ivory,0,4.05,.58,2.16,1.89,1.64,22)
  m.oval(ivory,0,6.09,-.13,1.29,.93,1.06,16)
  for (const s of sides) {
    m.oval(silk,s*1.54,2.54,.45,2.07,1.05,1.87,18,-s*.1)
    m.oval('#ebdbc4',s*1.99,5.23,-.14,.91,1.42,1.02,14,s*.49)
    m.oval(silk,s*2.55,4.26,.37,.8,1.32,1.14,14,s*.3)
    m.oval('#e3d0b4',s*2.49,3.77,.93,.78,.76,.86,14)
    m.oval(ivory,s*1.78,5.28,.83,.38,1.44,.54,12,s*.22)
    m.oval(ivory,s*2.52,3.67,1.46,.59,.49,.64,14)
    m.oval(silk,s*2.54,3.56,1.77,.45,.21,.25,10,-s*.15)
    for (let i=0; i<4; i++) {
      m.oval(ivory,s*(2.23+i*.184),3.38+.046*Math.sin(i),1.88-.07*Math.abs(1-i),.135,.34,.2,8,-s*.2)
    }
    m.oval(ivory,s*2.11,3.64,1.81,.17,.36,.17,8,-s*.71)
  }
  m.oval('#e3d4b8',0,2.39,1.83,2.57,.57,.75,18)
  m.oval(ivory,-.19,2.74,2.1,1.65,.4,.55,14,.09)
  if (!m.far) {
    for (let i=0;i<3;i++) {
      for (let k=0;k<12;k++) {
        const fold = (t:number): P => [2.26*t,2.03+.145*i+.32*t*t,2.48-.28*t*t+.057*i]
        m.rod(silk,fold(k/6-1),fold((k+1)/6-1),.087)
      }
    }
  }

  // Chuỗi hạt nằm theo đường cong của vạt áo.
  for (let i=-11;i<=11;i++) {
    const a=i*Math.PI/22, x=1.49*Math.sin(a), c=Math.cos(a)
    m.oval(i%4 ? '#c9995f' : '#f0ba6a',x,6.22-1.88*c,.68+1.55*c,.151,.151,.151,8)
  }
  m.oval(amber,0,4.03,2.28,.19,.21,.18)
  m.rod('#dba457',[0,3.89,2.28],[0,3.43,2.19],.063,.195,8)

  // Khuôn mặt tròn, mi khép, nụ cười và dái tai dài.
  m.oval(ivory,0,7.39,-.12,1.36,1.38,1.28,26)
  m.oval(ivory,0,6.87,.08,1.28,.95,1.18,22)
  m.oval(ivory,0,6.31,.52,.85,.48,.65,16)
  for (const s of sides) {
    m.oval(ivory,s*.76,6.89,.79,.465,.434,.37,14)
    m.oval(ivory,s*1.32,6.96,-.035,.368,.76,.305,14,-s*.19)
    m.oval(shadow,s*1.42,7.02,.173,.17,.46,.12,10,-s*.24)
    m.oval(ivory,s*1.29,6.48,.072,.3,.42,.285,12)
    const eye = (t:number, h:number): P => [s*(.528+t*.272),7.256+h+.087*(1-t*t),1.078-.124*t-.034*t*t-.048*h]
    for (let i=0;i<6;i++) {
      const a=i/3-1, b=(i+1)/3-1
      m.rod('#917558',eye(a,0),eye(b,0),.036,.033)
      m.rod('#c1a584',eye(a,.22),eye(b,.22),.052,.047)
    }
  }
  m.oval(ivory,0,7.1,1.097,.213,.398,.228,12)
  m.oval(ivory,0,6.975,1.217,.284,.195,.191,14)
  for (let i=0;i<12;i++) {
    const arc = (t:number,h:number): P => [.614*t,6.56+.214*t*t+h,1.224-.104*t*t]
    const a=i/6-1, b=(i+1)/6-1
    m.rod('#9a745d',arc(a,0),arc(b,0),.062,.062)
    m.rod('#f1dac1',arc(a,-.08),arc(b,-.08),.059,.059)
  }
}

export function Maitreya() { return <Monument create={maitreya} /> }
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

### src/Wetland.tsx

````tsx
import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BufferGeometry, CanvasTexture, Color, DoubleSide, Float32BufferAttribute,
  Group, IcosahedronGeometry, Mesh, OctahedronGeometry, SRGBColorSpace, Vector3,
} from 'three'
import { bridgeX, channelX, heightAt, randomSequence, tram, tramDistance } from './terrain'
import { useGame } from './game'

type P = [number, number, number]
type Random = () => number
const turn = Math.PI * 2
const { x: cx, z: cz } = tram
const width = (tram.rx + 8) * 2, length = (tram.rz + 8) * 2
const full = new IcosahedronGeometry(1).getAttribute('position')
const reduced = new OctahedronGeometry(1).getAttribute('position')
const shift = ([x,y,z]: P, dx: number, dy: number, dz: number): P => [x+dx,y+dy,z+dz]
const radial = (p: P, a: number, r: number, y: number) => shift(p, Math.sin(a)*r, y, Math.cos(a)*r)
const choose = (rand: Random, colors: number[]) => colors[Math.floor(rand()*colors.length)]

// Gom các mặt màu theo từng khoảnh rừng thay vì tạo từng vật thể riêng.
class Patch {
  vertices: number[] = []
  colors: number[] = []
  color = new Color()
  lite: boolean

  constructor(lite: boolean) {
    this.lite = lite
  }

  face(tint: number, a: P, b: P, c: P, d?: P) {
    const { r,g,b: blue } = this.color.setHex(tint)
    this.vertices.push(...a, ...b, ...c)
    this.colors.push(r,g,blue,r,g,blue,r,g,blue)
    if (d) {
      this.vertices.push(...a, ...c, ...d)
      this.colors.push(r,g,blue,r,g,blue,r,g,blue)
    }
  }

  pole(tint: number, a: P, b: P, ra: number, rb = ra, n = 4) {
    if (this.lite) n = Math.max(3,n-2)
    const dir = new Vector3(...b).sub(new Vector3(...a)).normalize()
    const u = new Vector3(0,0,1)
    if (Math.abs(dir.z) > 0.9) u.set(1,0,0)
    u.cross(dir).normalize()
    const v = dir.cross(u)
    let start = shift(a, u.x*ra, u.y*ra, u.z*ra)
    let end = shift(b, u.x*rb, u.y*rb, u.z*rb)
    for (let i = 1; i <= n; i++) {
      const f = i * turn / n, c = Math.cos(f), s = Math.sin(f)
      const x = u.x*c + v.x*s, y = u.y*c + v.y*s, z = u.z*c + v.z*s
      const p = shift(a, x*ra, y*ra, z*ra), q = shift(b, x*rb, y*rb, z*rb)
      this.face(tint,start,p,q,end)
      start = p
      end = q
    }
  }

  clump(tint: number, [x,y,z]: P, rx: number, ry: number, rz: number) {
    const shape = this.lite ? reduced : full
    const point = (i: number): P => [x+rx*shape.getX(i),y+ry*shape.getY(i),z+rz*shape.getZ(i)]
    for (let i = 0; i < shape.count; i += 3) this.face(tint,point(i),point(i+1),point(i+2))
  }

  geometry() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.vertices,3))
    g.setAttribute('color', new Float32BufferAttribute(this.colors,3))
    g.computeVertexNormals()
    g.computeBoundingSphere()
    return g
  }
}

// Tạo thảm bèo và các khoảng nước hở ở đúng tọa độ của luồng xuồng.
function waterTexture() {
  const rnd = randomSequence(286)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1024
  const ctx = canvas.getContext('2d')!
  ctx.scale(1024 / width, 1024 / length)
  ctx.translate(width/2-cx, length/2-cz)
  function oval(color: string, x: number, z: number, rx: number, rz: number) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.ellipse(x,z,rx,rz,0,0,turn)
    ctx.fill()
  }
  ctx.fillStyle = '#426e4a'
  ctx.fillRect(cx-width/2,cz-length/2,width,length)
  const moss = ['#8aa934','#5a8c3b','#a2bd3b','#47763d','#bdcd4a','#327447']
  for (let i = 0; i < 1800; i++) {
    const x = cx+(rnd()-0.5)*width, z = cz+(rnd()-0.5)*length
    const radius = 0.55+3.8*rnd(), color = moss[Math.floor(rnd()*moss.length)]
    for (let k = 0; k < 6; k++) {
      oval(color,x+radius*(rnd()-0.5),z+radius*(rnd()-0.5),radius*rnd(),radius*0.57)
    }
  }
  for (const [tint,r] of [['#326d54',4.5],['#1e766e',3.8],['#23857b',3.4],['#45a798',1.6]] as const) {
    ctx.beginPath()
    for (const side of [1,-1]) {
      for (let j = 0; j <= length*4; j++) {
        const z = cz + (j/4-length/2)*side
        const ripple = 0.42*Math.sin(z*0.65)+0.22*Math.cos(z*0.93)
        ctx.lineTo(channelX(z) + side*(r+0.35*rnd())+ripple,z)
      }
    }
    ctx.fillStyle = tint
    ctx.fill()
  }
  for (let i = 0; i < 7500; i++) {
    const z = cz+(rnd()-0.5)*length, dist = (rnd()-0.5)*46
    const x = channelX(z)+dist
    if (Math.abs(dist) < 3.5) {
      if (rnd() < 0.33) oval('#95e6c6',x,z,0.05+rnd()*0.6,0.033)
      continue
    }
    oval(rnd()<0.5 ? '#d3ed5888' : '#34693477',x,z,0.07+0.23*rnd(),0.05+0.12*rnd())
  }
  for (let i=0;i<730;i++) {
    const z = cz+(rnd()-0.5)*111
    const x = channelX(z)+(rnd()<0.5 ? 1 : -1)*(2.45+rnd()*9)
    const tint = rnd() < 0.64 ? '#c5df46a6' : '#4c913ca6'
    for (let k=0;k<5;k++) oval(tint,x+rnd()-0.5,z+rnd()-0.5,0.08+0.26*rnd(),0.16)
  }
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4
  return map
}

function paperbark(g: Patch, x: number, z: number, rand: Random, close: boolean) {
  const h = 8.5+rand()*5.8, r = 0.15+rand()*0.14
  const lean = rand()*2.2-1.1
  const foot: P = [x,-0.35,z]
  const fork: P = [x+lean,h*0.52,z+rand()-0.5]
  const bark = choose(rand,[0xe7d7ad,0xffedc5,0xd7c79e,0xf1e6c8])
  const leaves = [0x28704c,0x236547,0x4d9148,0x699e3d,0x468440,0x8aae3e]
  g.pole(close ? bark : 0xbda97d,foot,fork,r,r*0.65,close ? 6 : 4)
  if (close) {
    // Lớp vỏ sáng tách thành mảng, gốc sẫm màu ở mực nước.
    g.pole(0x655539,foot,shift(foot,lean*0.17,1,0),r*1.65,r*1.12,6)
    for (let i = 0; i < 14; i++) {
      const f = 0.13+rand()*0.73, a = rand()*turn, radius = r*(1.035-0.35*f)
      const p: P = [x+lean*f,foot[1]+(fork[1]-foot[1])*f,z+f*(fork[2]-z)]
      const at = radial(p,a,radius,0)
      const edge = radial(p,a+0.49,radius,0.2)
      g.face(i%3 ? 0xc2a47b : 0xfff4ce,at,edge,shift(at,0.06,0.22+rand()*0.73,0.05))
    }
  }
  for (let i = 0; i < (close ? 4 : 2); i++) {
    const a = i*2.4+lean*2, reach = 1.1 + rand()*2.5
    const branch = radial(fork,a,reach,(0.32 + 0.13*rand())*h)
    const color = choose(rand,leaves)
    g.pole(bark,fork,branch,r*0.63,r*0.15)
    const s = 1.9 + rand()*1.8
    g.clump(color,branch,s,s*0.65,s*1.23)
    if (close) {
      const twig = radial(branch,a+1.4,1.7,0.25-rand()*1.55)
      g.clump(choose(rand,leaves),twig,s*0.66,s*0.51,s*0.55)
    }
  }
}

// Những tán thấp hai bên luồng nước. Cành vươn qua cầu luôn nằm trên đầu người chơi.
function archingTree(g: Patch, x: number, z: number, dir: number, rand: Random) {
  const h = 6.05+1.1*rand()
  const bend = rand()*0.8
  const elbow: P = [x+dir*bend*0.42,2.67+1.48*rand(),z+0.23]
  const fork: P = [x+dir*bend,h,z-0.19]
  g.pole(0x795835,[x,-0.28,z],[x,0.74,z],0.47,0.28,6)
  g.pole(0xe3c492,[x,0.69,z],elbow,0.28,0.22,7)
  g.pole(0xf7dfb0,elbow,fork,0.22,0.18,6)
  for (let i=0;i<7;i++) {
    const a = turn*i/7
    g.pole(0x845e38,radial([x,0,z],a,0.98,-0.05),[x,0.52,z],0.052,0.19)
  }
  for (let i=0;i<4;i++) {
    const a = i*2.4+dir
    const bough = radial(fork,a,1.9,1.65+rand())
    g.pole(0xf0d8a7,fork,bough,0.146,0.051)
    g.clump(i%2 ? 0x306f3c : 0x438540,bough,2.6,1.85,2.3)
  }
  const start = dir < 0 ? fork : elbow
  const tip = shift(start,dir*(dir<0 ? 3.3 : 2.9),0.65,-0.46)
  g.pole(0xbd955a,start,tip,0.16,0.059,6)
  for (let i=0;i<8;i++) {
    const f = i/7
    const end = shift(tip,dir*(f*2.9-2.2),rand()*1.1,(i%2 ? 1 : -1)*(1.6*rand()+0.45))
    const tint = choose(rand,[0x3a8442,0x8eb53f,0x4a942d,0x387835,0x679f2d])
    g.pole(0x956c43,tip,end,0.06,0.025)
    g.clump(tint,end,1.13,0.78,1.05)
    for (let j=0;j<7;j++) {
      const a = j*turn/7
      const stem = radial(end,a,0.7,-0.28)
      const dl = dir>0 ? 0.75 : 0.49
      g.face(tint,stem,radial(stem,a+0.3,0.48,-0.23),radial(stem,a,0.68,-dl-rand()*0.4),radial(stem,a-0.3,0.48,-0.23))
    }
  }
}

function rushes(g: Patch, x: number, z: number, rand: Random) {
  const colors = [0x337347,0x4f8c32,0x539a32,0x8fba2d,0xabc534,0x2d7040]
  for (let k=0;k<3;k++) {
    const q = radial([x,0,z],2.4*k,rand()*0.68,0)
    for (let j=0;j<13;j++) {
      const a = 2.4*j, r = 0.2+rand()*0.45
      const end = radial(q,a,r,1.26-r+rand()*0.14)
      const edge = radial(q,a,0.16,0)
      const tint = choose(rand,colors)
      if (!g.lite || j%2===0) g.face(tint,q,radial(edge,a+1,0.083,0.17),end,radial(edge,a-1,0.083,0.17))
    }
    if (k===0) {
      const stem = radial(q,rand()*turn,0.2,1.03)
      g.pole(0x5c9939,q,stem,0.017)
      g.pole(0x915927,stem,shift(stem,0,0.25,0),0.044)
    }
  }
}

function lotus(g: Patch, x: number, z: number, rand: Random) {
  for (let j = 0; j < 7; j++) {
    const c = radial([x,0.025+rand()*0.04,z],j*2.4,rand()*1.1,0)
    const r = 0.16 + rand()*0.26
    const tint = choose(rand,[0x348953,0x1b7754,0x63ac55,0x448c4c])
    const leaf = (i: number) => radial(c,j+i*0.76,r,0.04+0.07*Math.sin(i*0.76))
    if (!g.lite || j<4) for (let i = 0; i < 8; i++) g.face(tint,c,leaf(i),leaf(i+1))
  }
  const tip: P = [x,0.31+rand()*0.43,z]
  g.pole(0x71a846,[x,0,z],tip,0.018)
  for (let k = 0; k < 12; k++) {
    const a = k * 2.4, r = k < 7 ? 0.25 : 0.15
    const b = radial(tip,a-0.64,r*0.59,0.08), c = radial(tip,a+0.64,r*0.59,0.08)
    const p = radial(tip,a,r,k<7 ? 0.16 : 0.24)
    g.face(k%2 ? 0xec3872 : 0xff7e9f,tip,b,c)
    g.face(k%2 ? 0xff97b5 : 0xffcee2,b,p,c)
  }
  g.clump(0xffce39,shift(tip,0,0.13,0),0.065,0.044,0.065)
}

function egret(g: Patch, x: number, z: number, side: number) {
  const p = (dx: number,y: number,dz = 0): P => [x+dx*side,y,z+dz]
  for (const sign of [-1,1]) {
    g.pole(0x563c28,p(0,0.49,sign*0.055),p(-0.043,0.24,sign*0.057),0.018)
    g.pole(0x654229,p(-0.043,0.24,sign*0.057),p(sign*0.1,0,0.06*sign),0.014)
  }
  g.clump(0xffffff,p(0,0.51),0.31,0.135,0.15)
  g.clump(0xf6f8ee,p(-0.1,0.51),0.27,0.109,0.18)
  g.pole(0xfdfbf4,p(0.14,0.52),p(0.24,0.67),0.11,0.047,6)
  g.pole(0xfdfbf4,p(0.24,0.67),p(0.12,0.87),0.055,0.046,6)
  g.pole(0xffffff,p(0.12,0.87),p(0.22,0.98),0.046,0.06,6)
  g.clump(0xffffff,p(0.26,0.98),0.115,0.073,0.072)
  g.pole(0xffaa23,p(0.34,0.98),p(0.61,0.952),0.036,0.002)
  for (const sign of [-1,1]) g.clump(0x152c25,p(0.29,0.99,sign*0.067),0.016,0.016,0.009)
}

// Nội suy theo đúng các đoạn va chạm dài 2 m trên cầu.
function deckX(z: number) {
  const a = Math.floor(z/2)*2
  return bridgeX(a)+(bridgeX(a+2)-bridgeX(a))*(z-a)/2
}

function boardwalk(g: Patch, a: number, b: number, rnd: Random) {
  const deck = (z: number, side: number, y: number): P => [deckX(z)+side,y,z]
  for (let z = a; z < b; z += 2) {
    const plank = choose(rnd,[0x98522c,0x864429,0xa05e39])
    g.face(0x633119,deck(z,-1.5,1.31),deck(z+2,-1.5,1.31),deck(z+2,1.5,1.31),deck(z,1.5,1.31))
    for (let i = 0; i < 8; i++) {
      const lo = z+i*0.25, hi = lo+0.239
      const w = 1.5+rnd()*0.03
      const color = choose(rnd,[0xc98548,0xb36c3d,0xdf9d58,0xcf884a,0xbf753e])
      g.face(color,deck(lo,-w,1.4),deck(hi,-w,1.4),deck(hi,w,1.4),deck(lo,w,1.4))
      g.face(plank,deck(lo,-w,1.4),deck(lo,w,1.4),deck(lo,w,1.31),deck(lo,-w,1.31))
      const u = rnd()*2-1
      g.face(plank,deck(lo+0.06,u-0.44,1.402),deck(lo+0.085,u-0.22,1.402),deck(lo+0.09,u+0.41,1.402))
    }
    for (const side of [-1,1]) {
      const dx = 1.49*side
      g.face(plank,deck(z,dx,1.4),deck(z,dx,1.22),deck(z+2,dx,1.22),deck(z+2,dx,1.4))
      g.pole(0x774223,deck(z,dx,-0.25),deck(z,dx,2.28),0.146,0.105,6)
      g.clump(0xf2bf78,deck(z,dx,2.28),0.12,0.028,0.12)
      for (const y of [2.04,2.16]) g.pole(0xe7ba78,deck(z,dx,y),deck(z,dx,y+0.044),0.123,0.123,6)
      if (side > 0 || Math.abs(z+4) > 4 && Math.floor(z/6)%3 !== 0) {
        g.pole(0xc08746,deck(z,dx,2.12),deck(z+2,dx,2.12),0.069,0.069,6)
      }
    }
  }
}

function sampan(g: Patch) {
  const z = cz-6
  const x = channelX(z)+1.15
  const tilt = (channelX(z+2)-channelX(z-2))*0.25
  const at = (u: number,h: number,t: number): P => [x+u+tilt*t,h,z+t]
  const rim = (i: number, side: number, band: number) => {
    const f = i/6 - 1
    return at((0.81-0.77*f**2)*side*(0.46+band*0.18), -0.12+band*0.18+0.32*f**4,f*3.1)
  }
  for (let i = 0; i < 12; i++) {
    for (const side of [-1,1]) {
      for (let j = 0; j < 3; j++) {
        const color = [0x542b1e,0x9d522e,0xc6763e][j]
        g.face(color,rim(i,side,j),rim(i+1,side,j),rim(i+1,side,j+1),rim(i,side,j+1))
      }
      g.pole(0x6c3324,rim(i,side,3),rim(i+1,side,3),0.047)
    }
    g.face(0x72402a,rim(i,-1,1),rim(i,1,1),rim(i+1,1,1),rim(i+1,-1,1))
  }
  for (const end of [0,12]) {
    g.face(0xb77436,rim(end,-1,1),rim(end,1,1),rim(end,1,3),rim(end,-1,3))
    const seat = end===0 ? 1 : 11
    g.face(0xd99853,rim(end,-1,3),rim(end,1,3),rim(seat,1,3),rim(seat,-1,3))
  }
  for (const t of [-1.86,-0.86,0.86,1.86]) {
    const s = 0.79-0.074*t*t
    g.face(0xd59351,at(-s,0.4,t-0.13),at(-s,0.4,t+0.13),at(s,0.4,t+0.13),at(s,0.4,t-0.13))
  }
  g.pole(0xf7ce74,at(0.13,0.44,1.86),at(-0.49,0.48,-1.1),0.031)
  g.face(0xf7bf5d,at(-0.45,0.47,-0.89),at(-0.74,0.48,-1.56),at(-0.51,0.48,-1.63))
  g.pole(0xfac778,rim(10,1,3),[deckX(z+2)-1.49,0.67,z+2],0.022)
}

function forestSign() {
  const canvas = document.createElement('canvas')
  canvas.width = 768
  canvas.height = 250
  const ctx = canvas.getContext('2d')!
  const wood = ctx.createLinearGradient(0,0,0,250)
  wood.addColorStop(0,'#b3793b')
  wood.addColorStop(0.16,'#734020')
  wood.addColorStop(0.6,'#592815')
  wood.addColorStop(1,'#874623')
  ctx.fillStyle = wood
  ctx.fillRect(0,0,768,250)
  const rand = randomSequence(147)
  for (let i=0;i<140;i++) {
    const x = rand()*995-320, y=rand()*250
    ctx.strokeStyle = i%2 ? '#ffcf852e' : '#29090047'
    ctx.lineWidth = 0.6+rand()*2.2
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.bezierCurveTo(x+45,y+6,x+174,y-8,x+230+rand()*160,y)
    ctx.stroke()
  }
  ctx.strokeStyle = '#e1ac59'
  ctx.strokeRect(14,14,740,222)
  ctx.shadowColor = '#240e05'
  ctx.shadowOffsetY = 4
  ctx.font = 'bold 46px Arial, sans-serif'
  ctx.fillStyle = '#ffcc6c'
  ctx.textAlign = 'center'
  ctx.fillText('RỪNG TRÀM',384,79)
  ctx.font = 'bold 140px Georgia, serif'
  ctx.fillStyle = '#fff2c9'
  ctx.fillText('Trà Sư',384,199)
  for (const x of [80,688]) {
    ctx.fillStyle = '#efbf64'
    ctx.beginPath()
    ctx.moveTo(x,101)
    ctx.lineTo(x+14,125)
    ctx.lineTo(x,149)
    ctx.lineTo(x-14,125)
    ctx.fill()
  }
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function marsh(lite: boolean) {
  const rand = randomSequence(9407)
  const core = new Patch(lite), shores = new Patch(lite)
  const details = Array.from({length: 8},() => new Patch(lite))
  const tile = (z: number) => details[Math.min(7,Math.max(0, Math.floor((z+76)/18)))]
  for (let i = 0; i < 435; i++) {
    const z = cz+(rand()-0.5)*2*tram.rz
    const x = cx+(rand()-0.5)*2*tram.rx
    const d = x-channelX(z)
    if (tramDistance(x,z)>0.945 || heightAt(x,z)>0.05 || (d > -6 && d < 10)) continue
    const close = Math.abs(d)<16
    paperbark(close ? tile(z) : shores,x,z,rand,close)
  }
  boardwalk(core,-76,68,rand)
  for (let i=0;i<15;i++) {
    const z = cz-52+i*7.4+(rand()-0.5)*3.2
    const east = z+3+(rand()-0.5)*2.2
    archingTree(tile(z),channelX(z)-5.59-rand()*1.95,z,1,rand)
    archingTree(tile(east),channelX(east)+8.68+rand()*0.85,east,-1,rand)
  }
  for (let i=0;i<129;i++) {
    const z = cz+(rand()-0.5)*105
    const d = i%2 ? -4.55-rand()*4 : 7.08+rand()*3
    rushes(tile(z),channelX(z)+d,z,rand)
  }
  for (let i = 0; i < 86; i++) {
    const z = cz+100*(rand()-0.5)
    const x = channelX(z)+(i%2 ? 1 : -1)*(2.83+rand()*(i%2 ? 0.6 : 2.6))
    if (Math.abs(z-cz+6) > 3.2 || x<channelX(z)) lotus(tile(z),x,z,rand)
    if (i%4===0) lotus(tile(z),channelX(z)+7.07,z,rand)
  }
  for (const z of [-42,-11,-6,16,31,34]) {
    const side = z%2 || z===-6 ? 1 : -1
    egret(tile(z),channelX(z)-side*3.13,z,side)
  }
  sampan(tile(cz-6))
  const foot: P = [deckX(-6)+2.6,0,-6]
  core.pole(0x81401f,foot,shift(foot,0,3.71,0),0.17,0.139,8)
  core.clump(0xca8b48,shift(foot,0,3.71,0),0.146,0.055,0.146)
  for (const y of [2.4,2.46,2.52,3.49,3.55,3.61]) {
    core.pole(0xe6b868,shift(foot,0,y,0),shift(foot,0,y+0.05,0),0.165,0.165,8)
  }
  const glints = new Patch(lite)
  for (let i = 0; i < 220; i++) {
    const z = cz+(rand()-0.5)*102
    const p: P = [channelX(z)+(rand()-0.5)*5,0.023,z]
    const r = 0.09+rand()*0.55
    glints.face(0xc8f6df,shift(p,-r,0,0),shift(p,0,0,-0.045),shift(p,r,0,0),shift(p,0,0,0.045))
  }
  return { deck: core.geometry(), forest: shores.geometry(), sparkle: glints.geometry(),
    accents: details.map(g=>g.geometry()), map: waterTexture(), sign: forestSign() }
}

function WaterAndTrees() {
  const lite = useGame(s => s.quality === 'low')
  const { deck,forest,accents,sparkle,map,sign } = useMemo(() => marsh(lite),[lite])
  const group = useRef<Group>(null!)
  const ripples = useRef<Mesh>(null!)
  useEffect(() => () => {
    map.dispose()
    sign.dispose()
  },[map,sign])
  useFrame(({camera,clock}) => {
    const d = Math.hypot(camera.position.x-cx,camera.position.z-cz)
    group.current.visible = d < 192
    if (!group.current.visible) return
    ripples.current.position.x = 0.32*Math.sin(clock.elapsedTime*0.76)
    ripples.current.visible = d < 90
    for (const mesh of group.current.children) {
      if (mesh instanceof Mesh && mesh.userData.near) mesh.visible = camera.position.distanceTo(mesh.geometry.boundingSphere.center) < (lite ? 54 : 74)
    }
  })
  return <group ref={group}>
    <mesh position={[cx,0,cz]} rotation-x={-Math.PI/2} receiveShadow>
      <planeGeometry args={[width,length]} />
      <meshLambertMaterial map={map} />
    </mesh>
    <group position={[deckX(-6)+2.6,3,-6]} rotation-y={-0.34}>
      <mesh position-z={0.16} castShadow>
        <boxGeometry args={[2.28,0.78,0.16]} />
        <meshLambertMaterial color="#864528" />
      </mesh>
      <mesh position-z={0.243}>
        <planeGeometry args={[2.26,0.75]} />
        <meshLambertMaterial map={sign} />
      </mesh>
    </group>
    <mesh geometry={deck} castShadow receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} polygonOffset polygonOffsetFactor={-1} polygonOffsetUnits={-1} />
    </mesh>
    <mesh geometry={forest}>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </mesh>
    {accents.map(g => <mesh key={g.uuid} geometry={g} userData={{near:true}} castShadow receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </mesh>)}
    <mesh geometry={sparkle} ref={ripples}>
      <meshBasicMaterial vertexColors side={DoubleSide} transparent opacity={0.55} />
    </mesh>
  </group>
}

export function Wetland() {
  const [loaded,setLoaded] = useState(false)
  useFrame(({camera}) => {
    if (!loaded && Math.hypot(camera.position.x-cx,camera.position.z-cz)<192) setLoaded(true)
  })
  return loaded ? <WaterAndTrees /> : null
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
import { floorAt, spawnY } from './terrain'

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

const destination = new Vector3()
const projected = new Vector3()
function Waypoint() {
  useFrame(({ camera, size }) => {
    const pin = document.getElementById('destination')
    if (!pin) return
    const target = useGame.getState().target
    destination.set(target.x,floorAt(target.x,target.z)+2.6,target.z)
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
import { placeById, type Place } from './trails'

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
  transfer: null as Place | null, keys: new Set<string>(), stickX: 0, stickY: 0, running: false, jump: false, reset: false,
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
  area: string
  target: Place
  visited: string[]
  navigate: (target: Place, travel?: boolean) => void
  showKeys: boolean
  open: (panel: Panel) => void
  setQuality: (quality: Quality) => void
  restart: () => void
}

export const useGame = create<Game>((set) => ({
  panel: null, ready: false, quality: readQuality(), reached: false, showKeys: true,
  target: placeById.view, area: 'cam', visited: [],
  navigate(target, travel=false) {
    clearInput()
    input.reset = false
    input.transfer = travel ? target : null
    set({ target, panel:null, reached:false })
  },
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
    input.transfer = null
    set({ panel: null, reached: false, target:placeById.view })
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

### src/map.css

````css
dialog.panel.map {
  --size: min(650px, 89dvh, 58vw);
  width: calc(var(--size) + clamp(316px,29vw,378px));
  max-width: 96vw; max-height: 96dvh; padding: 0; overflow: hidden;
  color: #214337; border: 1px solid #fcdb99;
}
.atlas { display: flex; height: var(--size); background: #fbf6e6 }
.terrain-chart {
  flex: none; width: var(--size); height: var(--size); position: relative;
  isolation: isolate; container-type: inline-size; background: #678154;
}
.terrain-chart canvas { position: absolute; inset: 0; width: 100%; height: 100% }
.terrain-chart::after {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  box-shadow: inset 0 0 38px #274d2b80;
  outline: 1px solid #ffe7acac; outline-offset: -8px;
}
.terrain-chart .rose, .terrain-chart .scale {
  position: absolute; font-size: 12px; font-weight: 600; color: #fffde4; text-shadow: 0 1px 3px #133b24;
  display: flex; align-items: center; gap: 5px;
}
.terrain-chart .rose {
  right: 4.2%; top: 4.2%; flex-direction: column; gap: 0; width: 36px; height: 36px; font-weight: 700;
  font-family: var(--serif); border-radius: 50%; border: 1px solid #ffe5a3; background: #163426b8;
}
.rose i { display: block; margin-top: -1px; width: 11px; height: 12px; clip-path: polygon(50% 0%,100% 100%,50% 75%,0 100%); background: #ffdb73 }
.terrain-chart .scale { left: 4.2%; bottom: 3%; gap: 7px }
.scale span { width: calc(var(--size) * .078125); height: 6px; border: solid #fffde4; border-width: 0 2px 2px; filter: drop-shadow(0 1px 2px #26411d) }
.pin {
  position: absolute; width: 34px; height: 34px; transform: translate(-50%,-50%);
  display: grid; place-items: center; text-align: center; z-index: 1;
  filter: drop-shadow(0 2px 2px #18331e6b); --marker: #173f36; --label: #fff5d5;
}
.pin-name {
  position: absolute; top: 100%; margin-top: 2px; white-space: nowrap; padding: 3px 8px;
  background: var(--marker); color: var(--label); border-radius: 5px; font: 600 12px/1.35 'Be Vietnam Pro',sans-serif;
}
.medal {
  position: relative; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center;
  background: var(--marker); color: var(--label); border: 2px solid var(--label);
}
.medal svg+svg { position: absolute; bottom: -4px; right: -5px; color: white; background: #207557; border-radius: 50%; border: 1px solid white; width: 14px; height: 14px }
.pin:hover,.pin[aria-pressed=true] { --marker:#ffda80; --label:#27321b; z-index: 2 }
.pin[aria-pressed=true] .medal { box-shadow: 0 0 0 3px #fff5b4, 0 0 0 7px #ffd56360 }
.pin-vanlinh { margin-left: 1.4%; margin-top: -4% }
.pin-vanlinh .pin-name { top: auto; bottom: 100%; margin-bottom: 3px }
.pin-dilac { margin-left: -4%; margin-top: 1.2% }
.pin-dilac .pin-name,.pin-tapa .pin-name { top: auto; right: 100%; margin-right: 2px }
.pin-view { margin-left: 2%; margin-top: 1% }
.pin-view .pin-name,.pin-khmer .pin-name { top: auto; left: 100%; margin-left: 2px }
.pin-vanlinh::before,.pin-dilac::before,.pin-view::before {
  content:''; position: absolute; left: 50%; top: 50%; width: calc(var(--size)*.041);
  background: var(--marker); height: 2px; transform-origin: left; z-index: -1;
}
.pin-vanlinh::before { transform: rotate(109deg) }
.pin-dilac::before { transform: rotate(-18deg) }
.pin-view::before { transform: rotate(207deg); width: calc(var(--size)*.023) }
.pin-tapa { margin-left: -1% }
.pin-khmer { margin-left: 2% }
.atlas-side {
  box-shadow: -4px 0 14px #223b2f2e; z-index: 3;
  flex: 1; display: flex; flex-direction: column; min-width: 0; padding: 22px 20px 18px; position: relative; text-align: left;
}
.atlas-side .book-title { margin-bottom: 3px }
.atlas-side h2 { font-size: clamp(21px,2vw,28px) }
.atlas-side .close { top: 12px; right: 10px; border-radius: 50% }
.atlas-side .close:hover { background: #f4e7cf }
.atlas-tabs, .actions>div { display: flex; align-items: center; gap: 6px }
.atlas-tabs { margin-block: 16px 9px; padding: 3px; background: #eae6d4; border-radius: 10px }
.atlas-tabs button,.actions button {
  display: flex; align-items: center; justify-content: center; gap: 6px; border-radius: 8px;
  font-size: 13px; font-weight: 600; height: 34px; flex: 1;
}
.atlas-tabs button[aria-pressed=true], .actions button+button { color: #fff4d2; background: #1d503e }
.atlas .place-list { overflow-y: auto; flex: 1; min-height: 0; scrollbar-width: thin; scrollbar-color: #c7c1a5 transparent; position: relative; padding-right: 3px }
.place-list button {
  display: flex; text-align: left; align-items: center; padding: 3px 10px; gap: 9px; border-radius: 9px;
  width: 100%; min-height: 48px; height: calc(100% / 7);
}
.place-list button:hover { background: #efe9d5 }
.place-list button[aria-pressed=true] { background: #f4e5ba; box-shadow: inset 0 0 0 1px #d9bb73 }
.place-list button:focus-visible { outline-offset: -2px }
.place-list button strong { font-size: 13px; display: block; font-weight: 600 }
.place-list small { font-size: 11px; color: #6b7057 }
.place-symbol { color: #557663; display: flex }
.place-list .place-distance { font-size: 12px; margin-left: auto; white-space: nowrap; color: #67674a }
.actions { border-top: 1px solid #ded6b8; margin-top: 9px; padding-top: 10px }
.actions p { color: #6c6248; font-size: 12px; margin: 0 0 8px }
.actions button { height: 41px; border: 1px solid #1d503e }
.actions button:hover { background: #e3dfc6 }
.actions button+button:hover { background: #2c654f }
@media (max-height: 650px) {
  .atlas-side { padding: 12px }
  .atlas-side .book-title { display: none }
  .atlas-side .close { top: 4px; right: 4px }
  .atlas-tabs { margin: 8px 0 }
  .actions { margin-top: 4px; padding-top: 4px }
  .actions p { margin-bottom: 3px }
}
@media(max-width:820px) and (orientation:portrait) {
  dialog.panel.map { width: min(94vw,470px); --size: min(94vw - 2px,468px,49dvh) }
  .atlas { flex-direction: column; align-items: center; height: min(95dvh, 930px) }
  .atlas-side { min-height: 0; padding: 10px 13px 13px; width: 100%; position: static }
  .atlas-side .book-title, .atlas-side h2 { display: none }
  .atlas-side .close { z-index: 4; background: #163f32; color: white; top: 7px; right: 7px; width: 34px; height: 34px }
  .atlas-side .close:hover { background: #284833; color: var(--gold) }
  .terrain-chart .rose { top: 5%; left: 5%; right: auto }
  .atlas-tabs { margin: 0 0 6px }
  .actions { margin-top: 5px; padding-top: 4px }
  .actions p { margin-bottom: 4px }
  .place-list button { min-height: 45px }
}
@media(max-width: 980px), (max-height:540px) {
  .pin-name { font-size: 10px; padding: 3px 5px }
  .medal { width: 24px; height: 24px }
  .medal svg { width: 14px; height: 14px }
  .pin { width: 26px; height: 26px }
  .pin-nguho .pin-name { right: -19px }
  .pin-trasu .pin-name { right: -29px }
  .pin-rice .pin-name { margin-top: 7px }
  .pin-khmer .pin-name { top: auto; bottom: 100%; left: 35%; margin-bottom: 3px }
}
@media(orientation:landscape) and (max-height:500px) {
  dialog.panel.map { --size:min(92dvh,49vw); width:calc(var(--size) + min(47vw,314px)) }
  .atlas { align-items: stretch; height: var(--size) }
  .atlas-side { min-width: 0; width: auto; padding: 8px 10px }
  .atlas-side .close { top:4px; right:4px; width: 27px; height: 27px }
  .atlas-side h2 { display: block; font-size: 17px }
  .atlas-tabs { margin: 6px 0 }
  .place-list button { min-height: 42px }
  .actions button { height: 34px }
}
@media(max-width:480px), (max-height:480px) {
  .pin-vanlinh { margin-left: 1%; margin-top: -6% }
  .pin-dilac { margin-left: -5% }
  .pin-dilac .pin-name,.pin-tapa .pin-name { margin-right: -3px }
  .pin-view { margin-left: 3%; margin-top: 2% }
  .pin-view .pin-name { margin-left: -3px }
  .pin-vanlinh::before { width: calc(var(--size)*.06) }
  .pin-dilac::before { width: calc(var(--size)*.055) }
  .pin-view::before { width: calc(var(--size)*.04) }
  .atlas-icon { display: none }
}
.pin-name { pointer-events: none }
@media(max-width: 980px), (max-height:540px) {
  .pin-view .pin-name { white-space: normal; width: 74px; font-size: 9px; bottom: calc(50% + 9px); margin-left: -4px }
  .pin-tuong .pin-name { left: 100%; top: auto; margin-left: 2px }
  .pin-coto .pin-name { bottom: 100%; top:auto; margin-bottom: 2px }
  .pin-nuoc .pin-name { right: 100%; top: 9px; margin-right: 1px }
  .pin-tapa { margin-left: -3% }
  .pin-khmer { margin-left: 3% }
  .terrain-chart .scale { font-size: 10px }
}
@media(max-width:820px) and (orientation:portrait) {
  .place-list button { min-height: 41px; padding-block: 1px }
  .atlas-side h2 { display:block; position:absolute; clip-path: inset(100%); width:1px; height:1px; overflow:hidden }
}
@container (max-width: 310px) {
  .pin-dilac .pin-name { white-space: normal; width: 78px; margin-right: 1px }
  .pin-khmer .pin-name { white-space: normal; width: 46px; left: auto; margin-left: 0 }
  .pin-nuoc .pin-name { font-size: 9px; padding: 2px 3px }
}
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
  // Dãy đồi thấp bao quanh rìa ngoài của vùng chơi.
  return y + smooth(286, 319, Math.max(Math.abs(x), Math.abs(z+24))) * (12 + 2.6 * Math.cos(x*0.07 + z*0.06))
}

export const floorAt = (x: number,z: number) => onDeck(x,z) ? 1.4 : heightAt(x,z)
export const spawnY = heightAt(start.x, start.z)
````

### src/trails.ts

````ts
import { bridgeX, goal, khmer, pathX, peaks, start, statue, tower } from './terrain.ts'

export type Point = { x: number; z: number }
export type Place = Point & {
  id: string
  name: string
  alias: string
  kind: 'peak' | 'temple' | 'water' | 'field' | 'forest' | 'view'
  approach: Point
  look?: Point
}
export const distance = (a: Point,b: Point) => Math.hypot(a.x-b.x, a.z-b.z)
const at = (x:number,z:number) => ({ x,z })
const footholds = [
  at(3,-43), at(-193,-53), at(-134,201), at(-223,76), at(15,210), at(201,146), at(207,-141),
]
export const places: Place[] = [
  ...peaks.map((peak,i) => ({ ...peak, kind: 'peak' as const, approach:footholds[i] })),
  { ...goal, id:'view', name:'Điểm ngắm cảnh', alias:'Đường lên núi Cấm', kind:'view', approach:start },
  { id:'vanlinh', name:'Chùa Vạn Linh', alias:'Núi Cấm', kind:'temple', x:-14, z:-57, approach:at(1,-48), look:tower },
  { id:'dilac', name:'Tượng Phật Di Lặc', alias:'Núi Cấm', kind:'temple', x:statue.x,z:-50, approach:at(-19,-51), look:statue },
  { id:'tapa', name:'Hồ Tà Pạ', alias:'Bờ hồ', kind:'water', x:-61,z:141, approach:at(-58,146), look:at(-107,138) },
  { id:'khmer', name:'Chùa Khmer', alias:'Gần hồ Tà Pạ', kind:'temple', x:khmer.x,z:147, approach:at(-36,159), look:khmer },
  { id:'rice', name:'Đồng lúa', alias:'Hàng thốt nốt', kind:'field', x:84,z:147, approach:at(62,147) },
  { id:'trasu', name:'Rừng tràm Trà Sư', alias:'Cầu gỗ', kind:'forest', x:bridgeX(-4),z:-4, approach:at(bridgeX(9),9) },
]
export const placeById = Object.fromEntries(places.map(p => [p.id,p])) as Record<string, Place>
export const deck = Array.from({ length:73 }, (_,i) => at(bridgeX(-76+i*2),-76+i*2))
const road = (...points: [number, number][]) => points.map(([x,z]) => at(x,z))
// Các nhánh gặp nhau tại đúng một nút chung. Đường lên núi Cấm giữ đường cong cũ.
export const trails: Point[][] = [
  Array.from({ length:162 }, (_,i) => at(pathX(i-57),i-57)),
  road([-10,-57],[-14,-57],[-19,-51],[-32,-50],[-46,-48],[-57,-39],[-72,-34],[-91,-43],[-112,-43],
    [-126,-54],[-141,-62],[-162,-63],[-180,-55],[-193,-53],[-209,-60]),
  road([5,-39],[21,-51],[24,-69],[46,-79],[74,-78],[95,-89],[113,-116],[143,-126],[162,-144],[193,-155]),
  road([-209,-60],[-219,-40],[-216,-13],[-232,5],[-232,34],[-243,53],[-238,76]),
  road([-238,76],[-223,76],[-197,69],[-169,74],[-154,89],[-135,89],[-119,81],[-86,75],[-65,88],[-42,91],[-13,104]),
  road([-238,76],[-230,102],[-200,116],[-194,140],[-178,168],[-175,183],[-151,201]),
  road([-151,201],[-134,201],[-110,186],[-79,181],[-60,166],[-58,146],[-61,141]),
  road([-58,146],[-39,147],[-23,147],[-9,147],[20,147],[84,147],[152,147],[166,140],[185,140],[201,146],[218,146]),
  road([-13,104],[-9,119],[-12,135],[-9,147],[-17,164],[-10,181],[7,192],[15,210],[20,226]),
  road([20,226],[43,217],[74,221],[104,202],[128,201],[155,185],[166,165],[166,140]),
  road([193,-155],[207,-141],[214,-117],[205,-93],[deck[0].x,-76]),
  deck,
  road([deck[72].x,68],[193,83],[178,88],[164,108],[166,140]),
  road([8,62],[31,71],[54,70],[76,57],[106,58],[135,76],[152,87],[178,88]),
  road([-209,-60],[-197,-83],[-185,-116],[-169,-148],[-144,-161],[-118,-161],[-89,-174],[-53,-158],
    [-24,-162],[11,-143],[47,-152],[86,-138],[113,-116]),
  road([-39,147],[-36,159],[-17,164]),
]

// Đồ thị đường đi dùng chung cho bản đồ, chỉ hướng và bố trí cây.
type Node = Point & { links: Map<Node,number> }
const graph = new Map<string,Node>()
const buckets = new Map<number, [Point,Point][]>()
function node(p:Point) {
  const key = p.x.toFixed(3) + '/' + p.z.toFixed(3)
  let n = graph.get(key)
  if (!n) {
    n = { ...p, links:new Map() }
    graph.set(key,n)
  }
  return n
}
for (const line of trails) {
  let prev = node(line[0])
  for (let i=1;i<line.length;i++) {
    const a = line[i-1], b = line[i]
    const count = Math.ceil(distance(a,b)/3)
    for (let k=1;k<=count;k++) {
      const n = node(at(a.x+(b.x-a.x)*k/count,a.z+(b.z-a.z)*k/count))
      const length = distance(prev,n)
      prev.links.set(n,length)
      n.links.set(prev,length)
      prev = n
    }
    for (let x=Math.floor((Math.min(a.x,b.x)-10)/12);x<=Math.floor((Math.max(a.x,b.x)+10)/12);x++) {
      for (let z=Math.floor((Math.min(a.z,b.z)-10)/12);z<=Math.floor((Math.max(a.z,b.z)+10)/12);z++) {
        const index = x*100+z
        const bucket = buckets.get(index) ?? []
        bucket.push([a,b])
        buckets.set(index,bucket)
      }
    }
  }
}

export function trailDistance(x:number,z:number) {
  let best = 100
  const segments = buckets.get(Math.floor(x/12)*100 + Math.floor(z/12))
  if (!segments) return 10
  for (const [a,b] of segments) {
    const dx = b.x-a.x, dz = b.z-a.z
    const t = Math.min(1,Math.max(0, ((x-a.x)*dx + (z-a.z)*dz)/(dx*dx+dz*dz)))
    best = Math.min(best,(x-a.x-t*dx)**2+(z-a.z-t*dz)**2)
  }
  return Math.sqrt(best)
}

function nearest(point:Point) {
  let closest = Infinity, result!: Node
  for (const n of graph.values()) {
    const d = distance(point,n)
    if (d < closest) { closest = d; result = n }
  }
  return result
}

export function routeTo(from: Point, to: Point): Point[] {
  const root = nearest(from), end = nearest(to)
  const scores = new Map<Node,number>([[root,0]])
  const incoming = new Map<Node,Node>()
  const todo = new Set([root])
  while (todo.size) {
    let best!: Node, min = Infinity
    for (const n of todo) {
      const cost = scores.get(n)! + distance(n,end)
      if (cost < min) { best = n; min = cost }
    }
    if (best === end) {
      const path: Point[] = [to]
      for (let n: Node|undefined = end; n; n = incoming.get(n)) path.push(at(n.x,n.z))
      return path.reverse()
    }
    todo.delete(best)
    for (const [n,weight] of best.links) {
      const d = scores.get(best)! + weight
      if (d >= (scores.get(n) ?? Infinity)) continue
      scores.set(n,d)
      incoming.set(n,best)
      todo.add(n)
    }
  }
  return []
}

export function areaAt(p:Point) {
  if (p.x>15 && p.x<156 && p.z>112 && p.z<182) return placeById.rice
  if (Math.hypot((p.x-203)/65,(p.z+4)/74)<1) return placeById.trasu
  if (p.x>-54 && distance(p,khmer)<26) return placeById.khmer
  if (distance(p,statue)<12) return placeById.dilac
  if (distance(p,tower)<11 && distance(p,peaks[0])>2.85) return placeById.vanlinh
  if (Math.hypot((p.x+102)/50,(p.z-138)/38)<1) return placeById.tapa
  let closest = places[0], best = Infinity
  for (let i=0;i<peaks.length;i++) {
    const d = distance(p,peaks[i])
    if (d<best) { closest=places[i]; best=d }
  }
  return closest
}

export function clearingAt(x:number,z:number) {
  if (x>14 && x<159 && z>111 && z<183) return true
  if (x>131 && x<275 && z>-78 && z<69 && Math.hypot((x-203)/72,(z+4)/74)<1) return true
  if (x<-58 && x>-160 && z>97 && z<176 && Math.hypot((x+102)/47,(z-138)/32)<1) return true
  if (Math.abs(x+39)<14 && Math.abs(z-136)<13) return true
  if (x>-41 && x<3 && z>-76 && z<-46) return true
  for (const p of peaks) if ((x-p.x)**2+(z-p.z)**2 < 115) return true
  return false
}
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
  console.log('Đã chạy lên dốc và đến điểm ngắm cảnh.')
  await keys.press('Escape')
  await page.waitForFunction(() => game.useGame.getState().panel === null)
  const placeNames = await page.evaluate(async () => {
    const path = performance.getEntriesByType('resource').find(r => r.name.includes('/src/trails.ts'))
    const { places } = await import(path.name)
    return places.map(({ name, id, kind }) => ({ name, id, kind }))
  })
  assert.equal(placeNames.length, 14)
  const button = name => page.getByRole('button', { name, exact:true })
  await button('Mở bản đồ').click()
  await button('Chọn Ngọa Long Sơn').click()
  const before = await position()
  await button('Đặt đích').click()
  await page.waitForFunction(() => game.useGame.getState().target.id === 'dai')
  const after = await position()
  assert.ok(Math.hypot(after.x-before.x,after.z-before.z)<0.6, 'Đặt đích không được dịch chuyển người chơi')
  for (const { name, id, kind } of placeNames) {
    if (id === 'view') continue
    await keys.press('m')
    await button(kind === 'peak' ? 'Bảy núi' : 'Cảnh quan').click()
    await button('Chọn '+name).click()
    await button('Đến gần').click()
    await page.waitForFunction(id => {
      const { target } = game.useGame.getState()
      const p = game.location
      return !game.input.transfer && target.id === id && Math.hypot(p.x-target.approach.x, p.z-target.approach.z)<0.45
    }, id)
    await page.waitForTimeout(350)
    // Quay về dấu chỉ đường tại những điểm đặt chân nhìn ra cảnh quan.
    await page.evaluate(() => {
      const p = game.location, target = game.useGame.getState().target
      game.view.yaw = Math.atan2(target.x-p.x, p.z-target.z)
    })
    await keys.down('Shift')
    await keys.down('w')
    await page.waitForFunction(() => game.useGame.getState().reached, null, { timeout:14000 })
    await keys.up('w')
    await keys.up('Shift')
    assert.ok(await page.evaluate(key => game.useGame.getState().visited.includes(key),id))
    console.log('Đã tới ' + name)
  }
  assert.equal(await page.evaluate(() => game.useGame.getState().visited.length), 14)
} finally {
  await Promise.all([browser?.close(), server.close()])
  assert.deepEqual(errors, [], 'Có lỗi JavaScript trong trình duyệt')
}
console.log('Đã ghé đủ 14 mốc. Kiểm thử trình duyệt thành công.')
````

### tests/terrain.test.mjs

````js
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  bounds, bridgeX, floorAt, goal, heightAt, inField, lake, pathWidth, pathX, peaks,
  quarryDistance, randomSequence, start, taPa, tower, tram,
} from '../src/terrain.ts'
import { areaAt, deck, distance, places, routeTo, trails } from '../src/trails.ts'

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


test('Bảy đỉnh có tên riêng, độ cao rõ ràng và nằm trong vùng đi bộ', () => {
  assert.deepEqual(peaks.map(p=>p.name), [
    'Thiên Cấm Sơn', 'Ngọa Long Sơn', 'Phụng Hoàng Sơn', 'Liên Hoa Sơn',
    'Thủy Đài Sơn', 'Ngũ Hồ Sơn', 'Anh Vũ Sơn',
  ])
  assert.equal(new Set(peaks.map(p=>p.alias)).size,7)
  for (const p of peaks) {
    assert.ok(Math.abs(heightAt(p.x,p.z)-p.y)<1)
    assert.equal(areaAt(p).id,p.id)
    assert.ok(p.x>bounds.west && p.x<bounds.east && p.z>bounds.north && p.z<bounds.south)
  }
})

test('Mỗi cặp trong 14 mốc đều có đường đi liên tục trên mạng lưới', () => {
  assert.equal(places.length,14)
  assert.equal(new Set(places.map(p=>p.id)).size,places.length)
  for (const a of [start,...places]) {
    for (const b of places) {
      const route=routeTo(a,b)
      assert.ok(route.length>0, 'Không tới được '+b.name)
      assert.ok(distance(a,route[0])<3.2)
      assert.equal(distance(route.at(-1),b),0)
      for (let i=1;i<route.length;i++) assert.ok(distance(route[i-1],route[i])<3.2)
    }
  }
})

test('Toàn bộ đường trên bản đồ có nền khô hoặc mặt cầu đủ cao', () => {
  for (const road of trails) {
    for (let i=1;i<road.length;i++) {
      const a=road[i-1], b=road[i], count=Math.ceil(distance(a,b)*2)
      let previous=floorAt(a.x,a.z)
      for (let k=1;k<=count;k++) {
        const x=a.x+(b.x-a.x)*k/count, z=a.z+(b.z-a.z)*k/count
        const y=floorAt(x,z)
        assert.ok(y>.24,'Đường ngập tại '+[x,z])
        assert.ok(Math.atan2(Math.abs(y-previous),distance(a,b)/count)<.29*Math.PI,'Dốc tại '+[x,z])
        previous=y
      }
    }
  }
})

test('Tà Pạ, Trà Sư, cầu gỗ và đồng lúa có cao độ phù hợp', () => {
  assert.ok(quarryDistance(taPa.x,taPa.z)<1)
  assert.ok(heightAt(taPa.x,taPa.z)<0 && heightAt(tram.x,tram.z)<0)
  for (const { x,z } of deck) {
    assert.equal(floorAt(bridgeX(z),z),1.4)
    assert.ok(heightAt(x,z)<=1.41)
  }
  for (let x=20;x<=152;x+=2) for (let z=116;z<=178;z+=2) {
    assert.ok(inField(x,z))
    assert.ok(Math.abs(heightAt(x,z)-2.2)<1e-6)
  }
  for (const {approach:p} of places) assert.ok(floorAt(p.x,p.z)>0.24)
})
````

### package-lock.json

````json
{
  "name": "that-son-huyen-bi",
  "version": "0.2.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "that-son-huyen-bi",
      "version": "0.2.0",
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
