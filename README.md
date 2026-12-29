# Thất Sơn Huyền Bí · Giai đoạn 4

## Thiết kế ngắn · Đường quê và mùa nước nổi

Giai đoạn 4 mở thêm hai cách đi lại và một cuộc đua trên ruộng bùn. Nhấn **V** hoặc chạm đồng hồ **Hoạt động** để chọn phương tiện, vào đường đua, chỉnh giờ và đổi mùa. Có thể mở cùng bảng từ menu tạm dừng. Bản 0.4.0 đọc tiếp sổ tay và nhiệm vụ từ bản 0.3.0 trên cùng trình duyệt và địa chỉ.

### Thử ngay

1. **Xe máy** · Nhấn **B** để lên xe tại chỗ. Giữ W tiến, S lùi, A hoặc D để rẽ, Space để phanh. Kéo chuột hoặc vuốt để nhìn ngang. Camera theo hướng lái khi xe di chuyển. Nhấn B lần nữa hoặc chạm **Xuống xe** để đi bộ, trò chuyện hoặc nhặt đồ. Nhân vật tự xuống xe khi tới cầu gỗ và khu vực thờ tự.
2. **Xuồng** · Chọn **Xuồng Trà Sư** để đi dọc kênh hoặc **Xuồng hồ Tà Pạ** để chèo tự do trong hồ. Trò chơi đưa bạn tới điểm xuất phát trên mặt nước. Dùng các phím lái như xe máy hoặc kéo cần bên trái. Tại Trà Sư, luồng nước dẫn xuồng theo khúc quanh. Nhấn B hoặc chạm **Lên bờ** để lên cầu gần nhất hoặc về bờ hồ. Đích nhiệm vụ vẫn được giữ. Dùng **Đến gần** trên bản đồ hoặc trong sổ tay sẽ chuyển sang đi bộ.
3. **Đua bò Bảy Núi** · Chọn cuộc đua, đọc luật và nhấn **Vào đường đua**. Bạn điều khiển đôi bò trắng đeo khăn đỏ. Sau 3 giây, hai đội tự xuất phát trên hai làn riêng. Điều hướng qua năm cổng vàng bằng A, D hoặc cần cảm ứng. Giữ Space, W hoặc nút **Tăng tốc** để dùng sức. Thả ra để hồi dần. Mỗi cổng đúng hồi 30% thanh sức, tối đa 100%. Trượt cổng sẽ mất đà. Đội đi hết 112 m trước sẽ thắng. Có thể tạm dừng, đua lại hoặc trở ra đường giữa hai hàng thốt nốt. Kỷ lục cá nhân tính theo thời gian hoàn thành nhanh nhất. Đường đua và luật chơi do nhóm phát triển thiết kế cho trò chơi.
4. **Thời gian** · Một ngày trong game tương ứng 12 phút chơi. Bầu trời, sương, ánh sáng và bóng đổ đổi theo giờ. Ban đêm có trăng và sao. Để xem nhanh, chọn Bình minh (06:00), Ban ngày (08:00), Hoàng hôn (17:30) hoặc Đêm trăng (22:00) rồi nhấn **Áp dụng giờ và mùa**. Mở menu sẽ dừng thời gian và chuyển động.
5. **Hai mùa** · Game luân phiên mùa khô và mùa nước nổi lúc nửa đêm. Bạn cũng có thể chọn trực tiếp ở bảng hoạt động. Mùa nước nổi làm ngập ruộng hai bên đường thốt nốt, nâng nước ở hồ và rừng tràm, thay đổi sương và màu ruộng trên bản đồ. Chu kỳ này là quy ước trong game.

Trên màn hình cảm ứng, giữ cần trái theo hướng tiến hoặc lùi và nghiêng cần để rẽ. Dùng ngón thứ hai giữ **Phanh**, **Dừng** hoặc **Tăng tốc**. Khi chơi ở chiều dọc, vạch phía trên đường đua cho biết vị trí của đối thủ ngay cả khi đội đó nằm ngoài góc nhìn.

### Tệp chính của giai đoạn 4

- `src/activities.ts` tính tốc độ, giới hạn vùng nước, điểm lên bờ, sức và kết quả cuộc đua. `src/Player.tsx` điều khiển xe, xuồng, camera và va chạm. `src/Rides.tsx` tạo phương tiện, tư thế người lái, mái chèo và vệt nước.
- `src/Race.tsx` dựng sân, khán giả và cổng, điều khiển đối thủ và camera. `src/OxTeam.tsx` tạo hai đôi bò, người điều khiển và bùn bắn. `src/Paddies.tsx` chuyển đổi giữa ruộng lúa, ruộng ngập và đường đua.
- `src/calendar.ts` quản lý giờ và mùa. `src/Sky.tsx` điều chỉnh ánh sáng và bầu trời. `src/Scenery.tsx`, `src/Wetland.tsx` và `src/Quarry.tsx` thay đổi mặt nước và các chi tiết nổi.
- `src/ActivityUI.tsx` và `src/activity.css` cung cấp bảng chọn, đồng hồ, hướng dẫn và kết quả cuộc đua. `src/game.ts` và `src/Hud.tsx` kết nối thao tác bàn phím, cảm ứng và việc lưu tiến trình.

## Bảy trang của ông

Người chơi trở về An Giang với cuốn sổ bìa xanh của ông nội. Hành trình bắt đầu trên đường lên núi Cấm. Mỗi ngọn núi có một nhiệm vụ, hai kỷ vật và một câu đố riêng. Có thể chọn bất kỳ núi nào trước, đổi nhiệm vụ giữa chừng hoặc nhặt đồ trước khi gặp nhân vật. Đủ bảy trang sẽ mở đoạn kết **Ngày trở về**. Người chơi vẫn được đi lại và đọc lại từng trang.

### Bắt đầu chơi

1. Từ điểm xuất phát, đi về phía thầy An ở mép phải đường. Khi thấy nút trò chuyện, nhấn **F** hoặc chạm nút. Chọn **Theo dấu ông**. Trò chuyện mở mục chuyện kể và món ăn tương ứng trong sổ tay.
2. Đi theo vạch vàng trên bản đồ tròn đến điểm ngắm cảnh. Tiếp tục lên dốc, tìm bút chì đỏ và lá ép. Đến gần từng món trong phạm vi 2,8 m rồi nhấn **F** hoặc chạm **Nhặt**. Dùng chuột hoặc vuốt để xoay về phía đích nếu mốc nằm ngoài tầm nhìn.
3. Mở trang giấy buộc dây đỏ trên núi. Nếu thiếu manh mối, chọn **Theo dõi nhiệm vụ** để đi tiếp. Có câu đố chọn đáp án và câu cần chạm nhiều ô theo thứ tự. Dùng **Gợi ý** để xem lại dấu vết. Có thể thử lại tùy ý.
4. Nhấn **J**, chạm biểu tượng quyển sổ hoặc tên nhiệm vụ. Trong **Nhiệm vụ**, chọn núi rồi **Theo dõi** để đi bộ hoặc **Đến gần** để chuyển tới lối vào của bước đang làm. Khi đặt đích riêng bằng **M**, chọn lại nhiệm vụ trong sổ để tiếp tục dẫn đường. Ở điện thoại dọc, chọn núi từ danh sách thả xuống.
5. Bốn mục còn lại ghi **Địa danh**, **Món ăn**, **Chuyện kể** và **Kỷ vật**. Chọn một chương đã hoàn thành để đọc lại trang nhật ký. Chuyện của nhân vật, các lời đố và các chi tiết về món ăn nằm trong cốt truyện hư cấu. Game không gán những lời kể này cho truyền thuyết dân gian hay sự kiện lịch sử.

| Núi | Nhiệm vụ | Manh mối mở đầu |
| --- | --- | --- |
| Cấm | Dấu chân ông nội | Thầy An và điểm ngắm cảnh |
| Dài | Chiếc giỏ lên rừng | Dì Sáu, người hái thuốc bên lối lên núi Dài |
| Cô Tô | Mặt hồ trong túi áo | Bờ hồ Tà Pạ |
| Tượng | Cánh hoa bên lối nhỏ | Lối ngoài chùa Khmer |
| Nước | Ba hũ đường | Cô Ba nấu đường thốt nốt cạnh đồng lúa |
| Dài Năm Giếng | Năm vòng nước | Con đường giữa đồng lúa |
| Két | Mũi xuồng chỉ lối | Chú Tư lái xuồng trên cầu gỗ Trà Sư |

### Lưu và tiếp tục

- Khóa `that-son:world:1` lưu giờ, mùa và kỷ lục đua bò riêng với sổ tay. Khi mở lại game, nhân vật đi bộ tại vị trí đã lưu. Nếu đang chèo xuồng, nhân vật trở về cầu gỗ hoặc bờ hồ. Nếu đang đua, nhân vật xuất hiện ở lối vào sân. Lượt đua dở dang không tính vào kỷ lục. **Chơi lại từ đầu** xóa cả kỷ lục và đặt lại 08:00 mùa khô.

- Game tự ghi vào `localStorage` với khóa `that-son:journey:1` khi có tiến triển, đổi nhiệm vụ, mở menu, ẩn hoặc rời trang. Khi di chuyển, vị trí và hướng nhìn được kiểm tra để lưu mỗi 1,8 giây. Khi tải lại, nhân vật đứng trên mặt đất hoặc cầu. Game không lưu trạng thái đang nhảy hay câu trả lời đang xếp dở.
- Mở lại cùng địa chỉ trên cùng trình duyệt và hồ sơ để tiếp tục. Cổng Vite khác hoặc tên miền Vercel khác có vùng lưu riêng. Xóa dữ liệu trang sẽ làm mất tiến trình. Nếu trình duyệt chặn ghi, menu tạm dừng sẽ báo chỉ giữ trong phiên.
- **R** hoặc **Về đầu đường mòn** giữ mọi trang sổ và kỷ vật. Để xóa tiến trình, chọn **Tạm dừng → Chơi lại từ đầu → Xóa tiến trình và chơi lại**. Bước này giữ cài đặt âm thanh và đồ họa.
- `src/story.ts` chứa nội dung, mục tiêu và câu đố. `src/Discoveries.tsx` đặt nhân vật và kỷ vật vào cảnh. `src/Journal.tsx` hiển thị sổ, lời thoại và câu đố. `src/game.ts` quản lý các thao tác và tự lưu, `src/save.ts` kiểm tra dữ liệu khi đọc.

## Điều khiển và âm thanh

- Cảnh bình minh xuất hiện ngay từ HTML. Thanh tải tiến theo các mốc khởi động mô-đun, dựng cảnh, tạo khung vẽ và hiển thị thế giới. Game tự mở sau khung hình 3D đầu tiên.
- Nhấn Shift hoặc chạm **Chạy** một lần để bật chế độ chạy. Nhấn lại để đi bộ. Khi đang bật, nút sáng màu vàng. Thả phím hướng hoặc cần điều khiển để dừng. Chế độ chạy được giữ khi mở bản đồ, tạm dừng và đổi địa điểm, trở về đi bộ khi tải lại trang.
- Nhân vật chạy với nhịp tay và chân riêng, nghiêng thân, co gối và có quãng cả hai chân rời mặt đất. Tiếng đi bộ được giảm âm và lọc bớt dải cao. Âm thanh bước chân theo nhịp tiếp đất trên đường và ván cầu, có hiệu ứng riêng khi bật nhảy và đáp xuống.
- Tiếng gió và chim phát sau thao tác đầu tiên. Vào **Cài đặt → Âm thanh** để chỉnh thanh âm lượng hoặc nhấn loa để tắt và bật lại ở mức cũ. Trên điện thoại, vào **Tạm dừng → Cài đặt**. Game ghi nhớ lựa chọn bằng `localStorage` với khóa `that-son:sound:1`. Khi tạm dừng hoặc ẩn trang, âm thanh ngừng phát. Trong phần cài đặt, tiếng rừng cho phép nghe thử âm lượng.
- Âm thanh thiên nhiên được tạo bằng Sound, chỉnh mức và nối chéo thành vòng lặp 20 giây trong `public/an-giang.mp3`. Hiệu ứng chân tạo trực tiếp bằng Web Audio. Âm thanh không chặn quá trình tải cảnh.

## Thế giới khám phá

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
6. Trong bán kính 3 m, địa danh có dấu tích trên bản đồ. Sổ tay thêm ghi chép khi ghé lần đầu. Các dấu tích này được lưu cùng hành trình.

### Kỹ thuật

- Vite, React, TypeScript, React Three Fiber và drei dựng cảnh. Rapier xử lý mặt đất, cây, đá, công trình, cầu gỗ và chuyển động. Zustand quản lý điểm đang chọn, nơi đã ghé và menu.
- Đường trên bản đồ dùng cùng tọa độ với các đường đất và cầu trong cảnh. Thuật toán A* tìm tuyến kết nối giữa các nút đường. Trên cầu gỗ dài 144 m, giữ hướng dọc theo lối đi.
- Địa hình chia thành các ô, dùng chung đỉnh hiển thị với lưới va chạm. Cây cỏ được gom lưới hoặc vẽ bằng instancing. Thảm cỏ gần camera được chọn theo ô 16 m. Các công trình và cảnh rừng điều chỉnh chi tiết theo khoảng cách. Cảnh có sương mù và giới hạn tầm vẽ.
- Toàn bộ mô hình, chữ trên biển, bầu trời, nước, địa hình, nhân vật và bản đồ được tạo bằng mã. Các phông chữ Lora và Be Vietnam Pro đi kèm ứng dụng. Không cần dịch vụ dữ liệu, mô hình hoặc hình ảnh tải từ xa.
- Ba mức đồ họa dùng chung khóa `that-son:settings:1` trong `localStorage`.

## Các giai đoạn

| Giai đoạn | Phạm vi | Trạng thái |
| --- | --- | --- |
| 1 | Khung dự án, nhân vật, camera và núi Cấm | Đã hoàn thành |
| 2 | Bảy núi, cảnh quan, đường nối và bản đồ toàn vùng | Chạy được |
| 3 | Nhiệm vụ, câu đố, vật phẩm, nhân vật phụ, sổ tay và lưu tiến trình | Chạy được |
| 4 | Xe máy, xuồng, đua bò, chu kỳ ngày đêm và hai mùa | Chạy được |
| 5 | Đo và tối ưu trên điện thoại, hướng dẫn triển khai Vercel | Chưa thực hiện |

## Cây thư mục giai đoạn 4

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
│   ├── ActivityUI.tsx
│   ├── Discoveries.tsx
│   ├── Flora.tsx
│   ├── Ground.tsx
│   ├── Hud.tsx
│   ├── Journal.tsx
│   ├── Keepsake.tsx
│   ├── Locals.tsx
│   ├── Map.tsx
│   ├── OxTeam.tsx
│   ├── Paddies.tsx
│   ├── Panorama.tsx
│   ├── Player.tsx
│   ├── Quarry.tsx
│   ├── Race.tsx
│   ├── Rides.tsx
│   ├── Scenery.tsx
│   ├── Sky.tsx
│   ├── Structures.tsx
│   ├── Summits.tsx
│   ├── Temples.tsx
│   ├── Traveler.tsx
│   ├── Wetland.tsx
│   ├── World.tsx
│   ├── activities.ts
│   ├── activity.css
│   ├── audio.ts
│   ├── calendar.ts
│   ├── game.ts
│   ├── journal.css
│   ├── loading.css
│   ├── main.tsx
│   ├── map.css
│   ├── save.ts
│   ├── story.ts
│   ├── style.css
│   ├── terrain.ts
│   └── trails.ts
└── tests/
    ├── activities.mjs
    ├── activities.test.mjs
    ├── browser.mjs
    ├── journey.mjs
    ├── save.test.mjs
    ├── story.test.mjs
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
| Nhảy khi đi bộ | Space | Chạm Nhảy |
| Hoạt động, giờ và mùa | V | Chạm đồng hồ |
| Lên xe, xuống xe hoặc lên bờ | B | Chọn Xe máy hoặc chạm Xuống xe, Lên bờ |
| Lái xe hoặc chèo xuồng | W S tiến lùi, A D rẽ | Kéo cần bên trái |
| Phanh xe hoặc dừng xuồng | Giữ Space | Giữ Phanh hoặc Dừng |
| Lái đôi bò và tăng tốc | A D hoặc ← →, giữ Space hoặc W | Kéo cần ngang và giữ Tăng tốc |
| Nhìn xung quanh | Kéo chuột, hoặc dùng Q và E để xoay ngang | Vuốt vùng trống |
| Thu phóng | Lăn chuột | Góc rộng mặc định |
| Bản đồ | M hoặc nhấn bản đồ tròn | Chạm bản đồ tròn |
| Tương tác | F | Chạm nút hiện khi đến gần |
| Nhật ký nhiệm vụ và sổ tay | J hoặc tên nhiệm vụ | Chạm biểu tượng sách hoặc tên nhiệm vụ |
| Hướng dẫn | H | Tạm dừng → Sổ hướng dẫn |
| Tạm dừng, tiếp tục | Esc hoặc nút tạm dừng | Chạm nút tạm dừng rồi chọn Tiếp tục |
| Đồ họa và âm thanh | Nút chỉnh hoặc menu tạm dừng | Menu tạm dừng → Cài đặt |
| Ẩn hoặc hiện gợi ý phím | K | Tự ẩn |
| Về điểm xuất phát | R | Menu tạm dừng → Về đầu đường mòn |

## Kiểm tra

```sh
npm test
npm run test:browser
npm run test:journey
npm run test:activities
npm run build
npm run preview
```

- `npm test` kiểm tra địa hình, mực hồ, vị trí các mốc, độ dốc của đường mòn và tính lặp lại của bộ tạo số giả ngẫu nhiên, đường đi giữa mọi cặp mốc và cao độ dọc cầu, đồng lúa, hồ.
- `npm test` còn kiểm tra thứ tự làm nhiệm vụ, điều kiện mở từng trang, 128 tổ hợp chương đã hoàn thành, vị trí kỷ vật, đáp án và dữ liệu lưu sai hoặc hỏng.
- Sáu bài trong `tests/activities.test.mjs` kiểm tra đồng hồ, dữ liệu sai, hai điểm lên bờ, hạn chế xe máy, tăng tốc, phanh, luồng nước và kết quả đua.
- `npm run test:activities` dùng Chrome với cửa sổ dọc và ngang để thử xe máy, phanh, chèo ở hai nơi, thay đổi giờ và mùa, tải lại trên cầu, chặn xe trên cầu, qua nửa đêm, tạm dừng đua, thắng đủ 5 cổng, đua lại và khôi phục kỷ lục. Các kịch bản trình duyệt chạy trong hồ sơ tạm riêng.
- `npm run test:journey` dùng Chrome thử mở trang khi thiếu điều kiện, chuyển núi, chơi đủ 7 chương, kiểm tra đáp án sai và gợi ý, tải lại sau khi nhặt đồ, mở đoạn kết, kiểm tra từng mục sổ tay và thử chức năng chơi lại trong hồ sơ Chrome tạm. Kịch bản dùng **Đến gần** cho các chặng xa và điều khiển nhân vật đi đoạn cuối bằng phím.
- `npm run test:browser` cần Google Chrome đã cài trên máy. Playwright Core mở Vite cục bộ, thử màn hình tải, nút chạy cảm ứng, Shift, phát và tắt âm thanh, đi bộ, nhảy, tiếp đất, tạm dừng, trở về đầu đường và chạy đến điểm ngắm cảnh. Sau đó kịch bản thử cả hai cách dẫn đường trên bản đồ và cho nhân vật chạy đoạn cuối tới 13 mốc còn lại. Bài kiểm tra tự đóng trình duyệt và máy chủ thử.
- `npm run build` kiểm tra TypeScript trước khi đóng gói. `npm run preview` phục vụ thư mục tĩnh `dist/`. Mở đường dẫn do Vite cung cấp để xem bản build.
- Để thử trên điện thoại cùng mạng Wi-Fi tin cậy, dùng `npm run dev -- --host 0.0.0.0`, mở địa chỉ mạng mà Vite hiển thị rồi nhấn Ctrl+C khi thử xong.

### Kiểm tra bằng tay

- Thử các thao tác ở mục **Thử ngay**. Khi đi xe, phanh rồi nhấn B và kiểm tra có thể trò chuyện. Trên xuồng, lái sát mép nước và thử xoay cả hai phía. Tải lại khi đang ở Trà Sư rồi kiểm tra nhân vật đứng trên cầu gỗ.
- Chọn **Đêm trăng** và **Mùa khô**, nhấn **Áp dụng giờ và mùa**. Sau khoảng một phút chơi, kiểm tra đồng hồ đổi ngày và ruộng lên nước. Thử dừng game giữa chừng để xác nhận đồng hồ ngừng chạy. Có thể chọn lại **Ban ngày** để quan sát ruộng rõ hơn.
- Thử đua một lượt không rẽ, rồi đua lại và chủ động lái qua từng cổng. So sánh thanh sức, thời gian và hạng. Tải lại sau khi về đích, mở bảng hoạt động để kiểm tra kỷ lục.

Thử lộ trình **Bắt đầu chơi** ở đầu tài liệu. Tải lại sau khi nhặt chiếc bút đầu tiên, kiểm tra bút chỉ xuất hiện trong sổ tay và mốc đang trỏ đến lá ép. Khi trả lời sai, thử gợi ý rồi giải lại. Sau khi mở được trang, chọn lại núi Cấm trong sổ để đọc. Thử đến một đỉnh khác trước khi có đủ hai món và kiểm tra game chỉ đúng manh mối còn thiếu.

Các phép kiểm tra thế giới và điều khiển dưới đây có thể thực hiện ở bất kỳ giai đoạn nào của hành trình.

1. Từ chỗ xuất phát, mở bản đồ. Chọn Đồng lúa rồi Đặt đích. Xoay về phía nam, đi theo đường đất rồi rẽ về phía đông. Kiểm tra vạch đường có bám theo lối giữa hai hàng thốt nốt.
2. Từ đồng lúa, chọn Rừng tràm Trà Sư và đi theo đường vàng đến đầu cầu phía nam. Chạy tới đầu cầu bên kia. Kiểm tra nhân vật không rơi xuống nước, rồi chọn Anh Vũ Sơn và tiếp tục lên núi.
3. Thử Đến gần với mỗi núi, kiểm tra tên và cảnh quan rồi đi tới hình thoi. Mở lại bản đồ để kiểm tra dấu tích. Chọn hồ Tà Pạ, ngắm mặt nước và vách đá. Thử đi dọc bờ đến chùa Khmer.
4. Trở về núi Cấm bằng R. Kiểm tra đi, chạy, nhảy, xoay camera, tạm dừng và đổi mức đồ họa. Tải lại trang để kiểm tra mức đồ họa đã lưu.
5. Trên màn hình cảm ứng, thử dọc và ngang, mở hai nhóm địa danh, kéo danh sách, chọn Trà Sư và chạm Đến gần. Kéo cần, chạm Chạy một lần và chạm Nhảy, thả các ngón rồi vuốt vùng trống để xoay góc nhìn. Kéo cần lần nữa để chạy tiếp rồi chạm Chạy để đi bộ.
6. Tải lại trang để xem màn hình mở đầu. Nhấn W và nghe tiếng bước chân, thử đổi từ đi sang chạy, nhảy rồi dừng. Trên cầu Trà Sư, nghe tiếng đế giày gõ ván. Đặt âm lượng thấp rồi tải lại để kiểm tra mức đã lưu.

## Bản tĩnh và hiệu năng

Dùng lệnh build `npm run build` và thư mục đầu ra `dist` khi đưa mã nguồn lên Vercel. Tệp ZIP bản tĩnh chứa sẵn nội dung của `dist`. Phục vụ bản tĩnh bằng HTTP hoặc HTTPS để trình duyệt tải được mô-đun JavaScript. Chưa đăng bản này lên Vercel.

Ở mức Thấp, trò chơi tắt bóng động và giảm lượng cây cỏ gần người chơi. Vite vẫn cảnh báo gói Three.js và gói vật lý vượt 500 kB trước khi nén. Kiểm thử cảm ứng trên Chrome mô phỏng thao tác, chưa xác nhận mục tiêu 30 FPS trên điện thoại tầm trung.
