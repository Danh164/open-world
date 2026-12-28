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
