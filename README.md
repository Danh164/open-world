# Thất Sơn Huyền Bí · Giai đoạn 2

## Cập nhật 0.2.1

- Cảnh bình minh xuất hiện ngay từ HTML. Thanh tải tiến theo các mốc khởi động mô-đun, dựng cảnh, tạo khung vẽ và hiển thị thế giới. Game tự mở sau khung hình 3D đầu tiên.
- Nhấn Shift hoặc chạm **Chạy** một lần để bật chế độ chạy. Nhấn lại để đi bộ. Khi đang bật, nút sáng màu vàng. Thả phím hướng hoặc cần điều khiển để dừng. Chế độ chạy được giữ khi mở bản đồ, tạm dừng và đổi địa điểm, trở về đi bộ khi tải lại trang.
- Nhân vật chạy với nhịp tay và chân riêng, nghiêng thân, co gối và có quãng cả hai chân rời mặt đất. Âm thanh bước chân theo nhịp tiếp đất trên đường và ván cầu, có hiệu ứng riêng khi bật nhảy và đáp xuống.
- Tiếng gió và chim phát sau thao tác đầu tiên. Vào **Cài đặt → Âm thanh** để chỉnh thanh âm lượng hoặc nhấn loa để tắt và bật lại ở mức cũ. Trên điện thoại, vào **Tạm dừng → Cài đặt**. Game ghi nhớ lựa chọn bằng `localStorage` với khóa `that-son:sound:1`. Khi tạm dừng hoặc ẩn trang, âm thanh ngừng phát. Trong phần cài đặt, tiếng rừng cho phép nghe thử âm lượng.
- Âm thanh thiên nhiên được tạo bằng Sound, chỉnh mức và nối chéo thành vòng lặp 20 giây trong `public/an-giang.mp3`. Hiệu ứng chân tạo trực tiếp bằng Web Audio. Âm thanh không chặn quá trình tải cảnh.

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
│   ├── an-giang.mp3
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
│   ├── audio.ts
│   ├── game.ts
│   ├── loading.css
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
| Bật/tắt chạy | Nhấn Shift | Chạm Chạy |
| Nhảy | Space | Chạm Nhảy |
| Nhìn xung quanh | Kéo chuột, hoặc dùng Q và E để xoay ngang | Vuốt vùng trống |
| Thu phóng | Lăn chuột | Góc rộng mặc định |
| Bản đồ | M hoặc nhấn bản đồ tròn | Chạm bản đồ tròn |
| Hướng dẫn | H hoặc biểu tượng sách | Chạm biểu tượng sách |
| Tạm dừng, tiếp tục | Esc hoặc nút tạm dừng | Chạm nút tạm dừng rồi chọn Tiếp tục |
| Đồ họa và âm thanh | Nút chỉnh hoặc menu tạm dừng | Menu tạm dừng → Cài đặt |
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
- `npm run test:browser` cần Google Chrome đã cài trên máy. Playwright Core mở Vite cục bộ, thử màn hình tải, nút chạy cảm ứng, Shift, phát và tắt âm thanh, đi bộ, nhảy, tiếp đất, tạm dừng, trở về đầu đường và chạy đến điểm ngắm cảnh. Sau đó kịch bản thử cả hai cách dẫn đường trên bản đồ và cho nhân vật chạy đoạn cuối tới 13 mốc còn lại. Bài kiểm tra tự đóng trình duyệt và máy chủ thử.
- `npm run build` kiểm tra TypeScript trước khi đóng gói. `npm run preview` phục vụ thư mục tĩnh `dist/`. Mở đường dẫn do Vite cung cấp để xem bản build.
- Để thử trên điện thoại cùng mạng Wi-Fi tin cậy, dùng `npm run dev -- --host 0.0.0.0`, mở địa chỉ mạng mà Vite hiển thị rồi nhấn Ctrl+C khi thử xong.

### Kiểm tra bằng tay

1. Từ chỗ xuất phát, mở bản đồ. Chọn Đồng lúa rồi Đặt đích. Xoay về phía nam, đi theo đường đất rồi rẽ về phía đông. Kiểm tra vạch đường có bám theo lối giữa hai hàng thốt nốt.
2. Từ đồng lúa, chọn Rừng tràm Trà Sư và đi theo đường vàng đến đầu cầu phía nam. Chạy tới đầu cầu bên kia. Kiểm tra nhân vật không rơi xuống nước, rồi chọn Anh Vũ Sơn và tiếp tục lên núi.
3. Thử Đến gần với mỗi núi, kiểm tra tên và cảnh quan rồi đi tới hình thoi. Mở lại bản đồ để kiểm tra dấu tích. Chọn hồ Tà Pạ, ngắm mặt nước và vách đá. Thử đi dọc bờ đến chùa Khmer.
4. Trở về núi Cấm bằng R. Kiểm tra đi, chạy, nhảy, xoay camera, tạm dừng và đổi mức đồ họa. Tải lại trang để kiểm tra mức đồ họa đã lưu.
5. Trên màn hình cảm ứng, thử dọc và ngang, mở hai nhóm địa danh, kéo danh sách, chọn Trà Sư và chạm Đến gần. Kéo cần, chạm Chạy một lần và chạm Nhảy, thả các ngón rồi vuốt vùng trống để xoay góc nhìn. Kéo cần lần nữa để chạy tiếp rồi chạm Chạy để đi bộ.
6. Tải lại trang để xem màn hình mở đầu. Nhấn W và nghe tiếng bước chân, thử đổi từ đi sang chạy, nhảy rồi dừng. Trên cầu Trà Sư, nghe tiếng đế giày gõ ván. Đặt âm lượng thấp rồi tải lại để kiểm tra mức đã lưu.

## Bản tĩnh và hiệu năng

Dùng lệnh build `npm run build` và thư mục đầu ra `dist` khi đưa mã nguồn lên Vercel. Tệp ZIP bản tĩnh chứa sẵn nội dung của `dist`. Phục vụ bản tĩnh bằng HTTP hoặc HTTPS để trình duyệt tải được mô-đun JavaScript. Chưa đăng bản này lên Vercel.

Ở mức Thấp, trò chơi tắt bóng động và giảm lượng cây cỏ gần người chơi. Vite vẫn cảnh báo gói Three.js và gói vật lý vượt 500 kB trước khi nén. Kiểm thử cảm ứng trên Chrome mô phỏng thao tác, chưa xác nhận mục tiêu 30 FPS trên điện thoại tầm trung.
