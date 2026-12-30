# Thất Sơn Huyền Bí · Giai đoạn 5

## Thiết kế ngắn · Chơi trên điện thoại

Bản 0.5.1 thêm tiếng động cơ xe máy theo tay ga và tốc độ. Game giữ nguyên sổ tay, dữ liệu lưu và thiết lập âm thanh. Trên điện thoại chưa có thiết lập cũ, game bắt đầu ở chế độ **Tự động**. Mở **Tạm dừng → Cài đặt → Hiện FPS khi chơi** để xem tốc độ vẽ tại góc phải. Nếu đã từng chọn Thấp, Vừa hoặc Cao, game giữ lại lựa chọn đó. Có thể bật **Tự động** bất cứ lúc nào.

### Các mức đồ họa

| Chế độ | Độ phân giải cảnh 3D | Bóng và tầm nhìn |
| --- | --- | --- |
| Tự động | Bắt đầu ở tỉ lệ 1, giảm dần qua 0,90 và 0,75 tới 0,60 khi cần | Bắt đầu ở Vừa, chuyển sang Thấp khi máy chậm |
| Thấp | Tối đa 0,76 | Tắt bóng động, sương gần hơn và ít chi tiết ở xa |
| Vừa | Tối đa 1 | Bản đồ bóng 512 × 512, rút ngắn tầm nhìn |
| Cao | Tối đa 1,5 | Bản đồ bóng 2.048 × 2.048, giữ chi tiết xa nhất |

- Tỉ lệ trên tính theo kích thước hiển thị của trang. Trên màn hình lớn còn có giới hạn tổng số điểm ảnh. Chữ, nút và sổ tay được vẽ riêng ở độ phân giải của trình duyệt.
- Tự động giảm một nấc khi có hai khoảng đo liên tiếp dưới 32 FPS. Để tránh thay đổi liên tục, game chỉ tăng sau thời gian chờ và ít nhất mười khoảng đo đạt từ 49 FPS. Mỗi khoảng đo dài khoảng một giây khi chơi. Tạm dừng hoặc ẩn trang sẽ dừng đo.
- **Hiện FPS khi chơi** hiển thị trung bình gần nhất, kèm mức đồ họa đang dùng nếu còn đủ chỗ. Trên máy tính còn có thời gian trung bình mỗi khung hình tính bằng mili giây. Mốc 30 FPS tương ứng khoảng 33,3 ms mỗi khung hình.
- Đồ họa và lựa chọn hiển thị FPS lưu lần lượt ở `that-son:settings:1` và `that-son:fps`. Mức tạm thời do game tự giảm chỉ áp dụng cho phiên chơi hiện tại.

### Những phần đã tối ưu

- **Cây và thảm thực vật.** Xét từng cụm cây theo vị trí và hướng camera. Chỉ đưa cây trong vùng nhìn có khoảng đệm vào hai bộ đệm instancing cho tán và thân. Cây xa được giảm cành, lá và sỏi dưới gốc.
- **Địa hình.** Lưới xa dùng ít tam giác hơn, giữ cùng các đỉnh ở đường nối với ô gần. Rapier tiếp tục dùng lưới va chạm đầy đủ. Máy quay dùng lại kết quả dò vật cản khi góc nhìn và vị trí đứng yên.
- **Rừng tràm và đồng lúa.** Giảm chi tiết theo khoảng cách, vẽ từng ô, gom thân lúa theo vùng và dùng lại các bộ đệm. Thay đổi mức đồ họa không phải dựng lại cả rừng tràm.
- **Nhân vật và cuộc đua.** Các phần hình học lặp lại dùng chung lưới. Các cổng vàng dùng ba lượt vẽ chung. Giảm chi tiết khán giả ở xa và bỏ những đoạn đường sau máy quay.
- **Khởi động.** Tạo nền bản đồ bằng Web Worker và OffscreenCanvas song song với lúc tải mô-đun 3D. Nếu thiết bị thiếu hỗ trợ hoặc nền chưa sẵn sàng, game vẽ bằng canvas trên trang. Không cần tải hình nền bên ngoài.

### Kết quả đo trên máy phát triển

Chrome 159 trên máy Apple M1, ANGLE Metal, khung nhìn cảm ứng 844 × 390, tỉ lệ điểm ảnh thiết bị 2. Bài thử mở bản build bằng HTTP trong hồ sơ mới, tắt âm thanh và đo bốn giây mỗi cảnh sau khi ổn định. Xuồng ở Trà Sư và đôi bò di chuyển trong lúc đo. Các cảnh còn lại dùng góc nhìn lúc đến nơi. Kết quả đo lặp lại có thể lệch do thời điểm hoạt ảnh và tải của máy.

| Cảnh | Lượt vẽ 0.4 → 0.5 | Tam giác 0.4 → 0.5 | Giảm | FPS 0.5 | P95 khung hình |
| --- | ---: | ---: | ---: | ---: | ---: |
| Núi Cấm | 146 → 103 | 350.554 → 193.096 | 44,9% | 60 | 17,5 ms |
| Trà Sư | 124 → 82 | 309.121 → 144.617 | 53,2% | 60 | 17,1 ms |
| Tà Pạ | 96 → 52 | 223.243 → 117.790 | 47,2% | 60 | 16,8 ms |
| Đua bò | 156 → 87 | 308.345 → 183.132 | 40,6% | 60 | 17,1 ms |
| Đồng lúa | 102 → 59 | 253.564 → 126.451 | 50,1% | 60 | 17 ms |

Bảng dùng mức Vừa, cùng độ phân giải vẽ 844 × 390 cho hai bản. Cả hai đạt khoảng 60 FPS trên máy đo. Lượt vẽ và tam giác là số trung bình mỗi khung hình, gồm cả lượt dựng bóng. P95 là thời gian mà 95% khoảng cách giữa các khung hình đã ghi nhận không vượt quá. Số tam giác giảm cho biết mức giảm công việc gửi tới GPU, không thể dùng phần trăm này để suy ra mức tăng FPS trên điện thoại.

| Mức Thấp 0.5 · 641 × 296 | Lượt vẽ | Tam giác | FPS | P95 khung hình |
| --- | ---: | ---: | ---: | ---: |
| Núi Cấm | 74 | 113.905 | 60 | 17,3 ms |
| Trà Sư | 56 | 82.342 | 60 | 16,9 ms |
| Tà Pạ | 33 | 72.096 | 60 | 16,8 ms |
| Đua bò | 57 | 104.878 | 60 | 17,5 ms |
| Đồng lúa | 46 | 86.381 | 60 | 17,4 ms |

Chạy lại bằng `npm run build` rồi `npm run test:performance`. Trên macOS hoặc Linux, dùng `QUALITY=low npm run test:performance` hoặc `QUALITY=high npm run test:performance` để đổi mức. Có thể giải nén ZIP tĩnh cũ vào một thư mục riêng rồi truyền `DIST_DIR` trỏ đến thư mục chứa `index.html` để so sánh. Đóng tác vụ nặng khác trong khi đo.

## Đường quê và mùa nước nổi

Giai đoạn 4 mở thêm hai cách đi lại và một cuộc đua trên ruộng bùn. Nhấn **V** hoặc chạm đồng hồ **Hoạt động** để chọn phương tiện, vào đường đua, chỉnh giờ và đổi mùa. Có thể mở cùng bảng từ menu tạm dừng. Bản 0.5.1 đọc tiếp sổ tay và nhiệm vụ của các bản 0.3.0, 0.4.0 và 0.5.0 trên cùng trình duyệt và địa chỉ.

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
- Xe máy nổ nhỏ khi đứng yên. Nhấn **W** hoặc đẩy cần lên để nghe tiếng máy cao và rõ dần. Nhả ga hoặc phanh bằng **Space** để nghe tiếng máy hạ xuống. Khi xuống xe, tiếng máy tắt. Thanh âm lượng chung điều chỉnh cả tiếng xe.
- Tiếng thiên nhiên và tiếng xe được tạo bằng Sound, chỉnh âm lượng và nối thành vòng lặp trong `public/an-giang.mp3` (20 giây) và `public/xe-may.mp3` (6,3 giây). Hiệu ứng chân tạo trực tiếp bằng Web Audio. Âm thanh không chặn quá trình tải cảnh.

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
- Chế độ Tự động và ba mức đồ họa dùng chung khóa `that-son:settings:1` trong `localStorage`.

## Các giai đoạn

| Giai đoạn | Phạm vi | Trạng thái |
| --- | --- | --- |
| 1 | Khung dự án, nhân vật, camera và núi Cấm | Đã hoàn thành |
| 2 | Bảy núi, cảnh quan, đường nối và bản đồ toàn vùng | Chạy được |
| 3 | Nhiệm vụ, câu đố, vật phẩm, nhân vật phụ, sổ tay và lưu tiến trình | Chạy được |
| 4 | Xe máy, xuồng, đua bò, chu kỳ ngày đêm và hai mùa | Chạy được |
| 5 | Đo và tối ưu trên điện thoại, hướng dẫn triển khai Vercel | Đã tối ưu và đo trên Chrome. Chưa đo trên điện thoại thật |

## Cây thư mục giai đoạn 5

```text
open-world/
├── .gitignore
├── .vercelignore
├── README.md
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── vercel.json
├── public/
│   ├── an-giang.mp3
│   ├── dinh-nui.svg
│   └── xe-may.mp3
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
│   ├── chart.ts
│   ├── chart.worker.ts
│   ├── game.ts
│   ├── journal.css
│   ├── loading.css
│   ├── main.tsx
│   ├── map.css
│   ├── mapSource.ts
│   ├── performance.ts
│   ├── save.ts
│   ├── story.ts
│   ├── style.css
│   ├── terrain.ts
│   ├── terrainLod.ts
│   └── trails.ts
└── tests/
    ├── activities.mjs
    ├── activities.test.mjs
    ├── browser.mjs
    ├── graphics.mjs
    ├── journey.mjs
    ├── performance.mjs
    ├── performance.test.mjs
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
npm run test:graphics
npm run test:performance
npm run preview
```

- `npm test` kiểm tra địa hình, mực hồ, vị trí các mốc, độ dốc của đường mòn và tính lặp lại của bộ tạo số giả ngẫu nhiên, đường đi giữa mọi cặp mốc và cao độ dọc cầu, đồng lúa, hồ.
- `npm test` còn kiểm tra thứ tự làm nhiệm vụ, điều kiện mở từng trang, 128 tổ hợp chương đã hoàn thành, vị trí kỷ vật, đáp án và dữ liệu lưu sai hoặc hỏng.
- Sáu bài trong `tests/activities.test.mjs` kiểm tra đồng hồ, dữ liệu sai, hai điểm lên bờ, hạn chế xe máy, tăng tốc, phanh, luồng nước và kết quả đua.
- `npm run test:activities` dùng Chrome để kiểm tra tiếng xe khi lên ga bằng phím và cần, phanh, tạm dừng, bật tắt âm thanh và xuống xe. Kịch bản cũng thử chèo ở hai nơi, thay đổi giờ và mùa, tải lại trên cầu, chặn xe trên cầu, qua nửa đêm, tạm dừng đua, thắng đủ 5 cổng, đua lại và khôi phục kỷ lục. Các kịch bản trình duyệt chạy trong hồ sơ tạm riêng.
- `npm run test:journey` dùng Chrome thử mở trang khi thiếu điều kiện, chuyển núi, chơi đủ 7 chương, kiểm tra đáp án sai và gợi ý, tải lại sau khi nhặt đồ, mở đoạn kết, kiểm tra từng mục sổ tay và thử chức năng chơi lại trong hồ sơ Chrome tạm. Kịch bản dùng **Đến gần** cho các chặng xa và điều khiển nhân vật đi đoạn cuối bằng phím.
- `npm run test:browser` cần Google Chrome đã cài trên máy. Playwright Core mở Vite cục bộ, thử màn hình tải, nút chạy cảm ứng, Shift, phát và tắt âm thanh, đi bộ, nhảy, tiếp đất, tạm dừng, trở về đầu đường và chạy đến điểm ngắm cảnh. Sau đó kịch bản thử cả hai cách dẫn đường trên bản đồ và cho nhân vật chạy đoạn cuối tới 13 mốc còn lại. Bài kiểm tra tự đóng trình duyệt và máy chủ thử.
- `npm test` gồm 30 bài. Các bài trong `tests/performance.test.mjs` thử tự điều chỉnh chất lượng, tỉ lệ điểm ảnh và kiểm tra từng cạnh của lưới xa.
- `npm run test:graphics` cần có bản build. Chrome tạo các khoảng khung hình chậm để thử hạ chất lượng tự động, kiểm tra giới hạn độ phân giải, đổi mức bằng tay, xoay màn hình và tải lại các lựa chọn đã lưu.
- `npm run test:performance` cần có bản build. Kịch bản đo độc lập năm cảnh trong Chrome, in số khung hình trung bình mỗi giây, P95, số lượt vẽ, tam giác và độ phân giải thật của khung vẽ 3D.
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

## Triển khai Vercel

Dùng thư mục chứa `package.json`, `package-lock.json` và `vercel.json`. Nếu lấy từ ZIP, hãy giải nén **that-son-ma-nguon.zip** trước. Game dùng Vite và xuất toàn bộ trang tĩnh vào `dist/`. Không cần cơ sở dữ liệu, API hay biến môi trường. Xem [Vite trên Vercel](https://vercel.com/docs/frameworks/frontend/vite) và [cấu hình build](https://vercel.com/docs/builds/configure-a-build).

### 1. Kiểm tra tại máy

Dùng Node.js 24.x hoặc 26.x. Bản này đã được đóng gói bằng Node.js 26.12.1. Xem [các phiên bản Node.js trên Vercel](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

```sh
npm ci
npm test
npm run build
npm run preview
```

Mở địa chỉ do Vite in ra, thường là `http://localhost:4173/`. Thử nhảy, mở bản đồ và kiểm tra âm thanh sau lần chạm đầu tiên. Dừng máy chủ bằng Ctrl+C.

### 2. Chọn một cách đưa dự án lên Vercel

**Qua Git**

1. Đưa mã nguồn lên kho Git bạn quản lý. Giữ các tệp khóa phiên bản và cấu hình. Chỉ cần đưa các tệp trong ZIP mã nguồn lên kho mới.
2. Đăng nhập [Vercel và nhập dự án](https://vercel.com/new). Kết nối nhà cung cấp Git và chọn đúng kho. Chọn nhánh dự kiến dùng làm bản chính.
3. Đặt **Root Directory** vào thư mục chứa `package.json`. Nếu đó là gốc kho, dùng mặc định. Kiểm tra các giá trị trong bảng dưới rồi chọn **Deploy**.
4. Mở URL do Vercel cấp. Theo dõi các lần cập nhật từ nhánh chính và các bản xem trước theo [hướng dẫn tích hợp Git](https://vercel.com/docs/deployments/git).

| Mục | Giá trị của dự án |
| --- | --- |
| Framework Preset | Vite |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

**Qua dòng lệnh**

Chạy trong thư mục mã nguồn. Đăng nhập rồi chọn đúng tài khoản, nhóm và dự án khi CLI hỏi. Lệnh triển khai sau đây đưa bản build lên môi trường chính. Lần triển khai đầu của dự án mới có thể lên môi trường chính ngay cả khi bỏ cờ `--prod`. Xem [tài liệu Vercel CLI](https://vercel.com/docs/cli/deploy).

```sh
npx vercel login
npx vercel deploy --prod
```

### 3. Kiểm tra bản đã đăng

- Mở URL bằng Chrome và Safari có WebGL 2. Tải lại, thử xoay màn hình và kiểm tra đủ dấu tiếng Việt. Trong bảng Network, kiểm tra tệp trong `/assets/`, tệp worker, `/an-giang.mp3` và `/xe-may.mp3` tải thành công. Âm thanh bắt đầu sau tương tác đầu tiên.
- Trò chuyện với thầy An, mở sổ và tải lại cùng đường dẫn. Kiểm tra mục đã mở còn được lưu. Dữ liệu dùng localStorage trên từng trình duyệt và tên miền. Các bản xem trước, tên miền chính và localhost có vùng lưu riêng.
- Nếu trang trắng, kiểm tra hỗ trợ WebGL 2, nhật ký build và đường dẫn `dist/index.html`. Nếu thiếu tệp, kiểm tra thư mục gốc, các tệp trong `public/` và tên tệp đúng chữ hoa, chữ thường.
- Tệp [vercel.json](https://vercel.com/docs/project-configuration/vercel-json) cấu hình bộ nhớ đệm dài cho các tệp có tên kèm mã phiên bản trong `/assets/`. Tệp âm thanh có tên cố định được lưu đệm tối đa một ngày. Game chỉ có đường dẫn gốc, các menu dùng trạng thái trong trang. Tệp [.vercelignore](https://vercel.com/docs/deployments/vercel-ignore) loại các bản bàn giao, đầu ra cũ và thư mục thử nghiệm khỏi gói tải lên bằng CLI.

Bản ZIP tĩnh chứa sẵn nội dung của `dist/`. Để thử riêng, giải nén và phục vụ thư mục chứa `index.html` bằng HTTP hoặc HTTPS. Mở trực tiếp qua `file://` có thể bị trình duyệt chặn tải mô-đun và worker.

### Đo trên điện thoại thật

1. Mở URL đã triển khai. Để thử trong mạng Wi-Fi tin cậy trước khi đăng, chạy `npm run preview -- --host 0.0.0.0` sau khi build. Trên điện thoại cùng mạng, mở địa chỉ Network mà Vite in ra. Dừng máy chủ khi thử xong.
2. Vào **Tạm dừng → Cài đặt**, chọn **Tự động** và bật **Hiện FPS khi chơi**. Kiểm tra ở cả chiều dọc và ngang. Đợi khoảng 10 giây sau khi vào cảnh rồi quan sát khi di chuyển, xoay camera và chuyển khu vực.
3. Chạy lên núi Cấm, chèo xuồng dọc Trà Sư, đi xe qua ruộng lúc nước nổi và đua bò vài lượt. Ghi tên máy, trình duyệt, mức đồ họa đang hiển thị và các khoảng dưới 30 FPS. Thử lại sau vài phút để phát hiện hiện tượng máy nóng làm giảm tốc độ.
4. Thử mức Thấp để đối chiếu. Nếu vẫn dưới 30 FPS, ghi rõ cảnh và thao tác xảy ra tại đó. Cần kết quả trên điện thoại tầm trung thật để xác nhận mục tiêu này.

Đã kiểm tra bản tĩnh cục bộ. Chưa đăng dự án lên Vercel. Vite còn cảnh báo hai gói Three.js và Rapier lớn hơn 500 kB sau khi rút gọn. Gói vật lý chứa mã WebAssembly.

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

### .vercelignore

````text
ban-giao/
dist/
node_modules/
tests/
*.tsbuildinfo
.DS_Store
````

### vercel.json

````json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "vite",
  "installCommand": "npm ci",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    },
    {
      "source": "/an-giang.mp3",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=86400" }
      ]
    },
    {
      "source": "/xe-may.mp3",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=86400" }
      ]
    }
  ]
}
````

### index.html

````html
<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover" />
    <meta name="theme-color" content="#103c41" />
    <meta name="description" content="Khám phá Bảy Núi trong chuyến về quê tìm lại những trang nhật ký của ông nội." />
    <title>Thất Sơn Huyền Bí · An Giang</title>
    <link rel="icon" href="/dinh-nui.svg" />
    <link rel="stylesheet" href="/src/loading.css" />
  </head>
  <body>
    <div id="root"></div>
    <div id="splash">
      <div class="dawn" aria-hidden="true"></div>
      <svg class="hills" viewBox="0 0 1600 680" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="lake" x2="0" y2="1">
            <stop stop-color="#d9ad79"/><stop offset=".23" stop-color="#496963"/>
            <stop offset=".58" stop-color="#113f40"/><stop offset="1" stop-color="#082428"/>
          </linearGradient>
          <linearGradient id="mist" x2="0" y2="1">
            <stop stop-color="#386467"/><stop offset="1" stop-color="#92a38a"/>
          </linearGradient>
          <linearGradient id="reflection" x2="0" y2="1">
            <stop stop-color="#ffe29b"/><stop offset="1" stop-color="#f5b760" stop-opacity="0"/>
          </linearGradient>
          <path id="bird" d="M-19 -6Q-7 -6 0 0Q8 -11 20 -10Q9 -7 0 6Q-8 -3 -19 -6"/>
          <path id="roof" d="M-42 -7Q-37 1 -31 -1L0 -13 31 -1Q37 1 42 -7L37 3H-37Z"/>
          <g id="tower">
            <path d="M-25 0H25V-27H22V-49H19V-70H16V-90H13V-110L0 -132 -13 -110V-90H-16V-70H-19V-49H-22V-27H-25Z"/>
            <use href="#roof" y="-26"/><use href="#roof" transform="translate(0 -48)scale(.88)"/>
            <use href="#roof" transform="translate(0 -69)scale(.78)"/>
            <use href="#roof" transform="translate(0 -90)scale(.7)"/>
            <use href="#roof" transform="translate(0 -110)scale(.6)"/>
            <path d="M-3 -126L0 -152 3 -126Z"/>
          </g>
        </defs>
        <g fill="#ffefba" opacity=".48">
          <path d="M15 92l125-8 59-18 113 11 64 19 151 6-253 5zM295 126l165-4 51 3-122 4z"/>
          <path d="M966 113l119-11 45-13 38 2 74-25 87 17 41 16 230 11-485 8zM1240 134l135-5 69 5z"/>
        </g>
        <g fill="#295156" class="flock">
          <use href="#bird" transform="translate(645 127) rotate(12) scale(.72)"/>
          <use href="#bird" transform="translate(596 146) rotate(-9) scale(.5)"/>
          <use href="#bird" transform="translate(681 116) rotate(-7) scale(.43)"/>
          <use href="#bird" transform="translate(618 110) rotate(-8) scale(.34)"/>
        </g>
        <path fill="#ba9477" d="M0 0L330 112 526 208 632 181 669 192 708 210 738 208 812 239 874 215 913 193 950 196 1046 123 1220 90 1600 33V338H0Z"/>
        <path fill="url(#mist)" d="M0 99L147 127 306 42 434 133 506 169 543 203 654 224 749 263 859 255 974 217 1011 196 1044 187 1123 112 1172 98 1264 50 1600 80V350H0Z"/>
        <path fill="#326064" d="M0 124L86 64 174 114 247 167 334 211 392 219 505 234 575 267 662 279 710 299 895 300 972 265 1004 254 1088 222 1156 192 1299 165 1407 87 1600 79V341H0Z"/>
        <g fill="#19494e">
          <use href="#tower" transform="translate(1065 210)scale(.76)"/>
          <use href="#tower" transform="translate(1018 236)scale(.44)"/>
          <path d="M1600 52L1531 131 1420 194 1315 212 1244 229 1164 222 1105 206 1059 196 1037 210 1017 208 972 248 946 254 895 291 837 308 1600 336Z"/>
        </g>
        <path fill="#153f41" d="M0 71L132 172 255 190 392 253 489 264 561 291 680 301 798 324 0 333Z"/>
        <path fill="url(#lake)" d="M0 311H1600V680H0Z"/>
        <path class="shimmer" fill="url(#reflection)" d="M720 312h157l-49 4 70 3-87 4 63 5-204 3 98-8-61-4 67-4zM661 346l109-9 150 3-122 5 51 3-129 4zM785 362l168 4-122 4-173-5zM653 393l116-9 121 4 75 12zM660 424l213-9 49 9-124 7zM542 452l299-4 191 10-355 9z"/>
        <path fill="#103b3f" d="M0 222L121 262 299 293 488 312 648 338 205 337 444 371 0 414ZM1600 180L1480 249 1305 283 1150 310 989 325 1299 321 1174 349 1600 362Z"/>
        <path fill="#0b3034" d="M0 329L218 341 320 381 574 417 289 448 580 531 1600 510V680H0ZM1600 286L1495 318 1404 359 1121 383 1020 404 1366 421 1600 420Z"/>
      </svg>
      <svg class="palms" viewBox="0 0 1600 670" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <g id="leaf">
            <path d="M0 0Q2 -28 -5 -51L-22 -65 -37 -93 -20 -77 -31 -110 -14 -87 -19 -122 -7 -99 -4 -132 2 -103 10 -126 9 -90 24 -115 16 -85 34 -99 22 -70 5 -49Z"/>
          </g>
          <g id="palm">
            <path d="M-18 327Q18 141 -7 -9H7Q29 190 8 335Z"/>
            <use href="#leaf" transform="rotate(-149)scale(.72)"/><use href="#leaf" transform="rotate(-118)scale(.9)"/>
            <use href="#leaf" transform="rotate(-87)"/><use href="#leaf" transform="rotate(-57)scale(1.13)"/>
            <use href="#leaf" transform="rotate(-25)scale(.93)"/><use href="#leaf" transform="rotate(7)scale(1.05)"/>
            <use href="#leaf" transform="rotate(43)scale(1.13)"/><use href="#leaf" transform="rotate(76)scale(1.06)"/>
            <use href="#leaf" transform="rotate(107)scale(.9)"/><use href="#leaf" transform="rotate(138)scale(.82)"/>
            <path d="M-46 3L-18 -31 16 -23 49 3 21 22 13 42 0 53 -19 33Z"/>
          </g>
        </defs>
        <g fill="#0a3033">
          <use href="#palm" transform="translate(347 301)rotate(8)scale(.64)"/>
          <use href="#palm" transform="translate(74 241)rotate(-11)scale(.9)"/>
          <use href="#palm" transform="translate(1327 310)rotate(-7)scale(.62)"/>
        </g>
        <g fill="#072527">
          <use href="#palm" transform="translate(208 162)rotate(5)scale(1.17)"/>
          <use href="#palm" transform="translate(1487 172)rotate(-7)scale(1.03)"/>
          <path d="M0 327L68 390 109 462 128 395 134 440 207 492 199 460 231 502 290 485 356 513 488 530 666 604 956 596 1073 550 1305 514 1381 474 1367 436 1401 466 1481 423 1480 366 1506 410 1600 321V900H0Z"/>
        </g>
      </svg>
      <div class="splash-title">
        <div><i></i> An Giang <i></i></div>
        <h1>Thất Sơn Huyền Bí</h1>
      </div>
      <div class="loading-status">
        <div id="meter" role="progressbar" aria-label="Tiến trình tải game" aria-valuenow="5"><div></div></div>
        <p role="status" id="loading-label">Đang mở bản đồ…</p>
        <button id="retry" hidden>Tải lại</button>
      </div>
    </div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
````

### package.json

````json
{
  "name": "that-son-huyen-bi",
  "version": "0.5.1",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview",
    "test": "node --experimental-strip-types --test tests/*.test.mjs",
    "test:browser": "node tests/browser.mjs",
    "test:performance": "node tests/performance.mjs",
    "test:graphics": "node tests/graphics.mjs",
    "test:activities": "node tests/activities.mjs",
    "test:journey": "node --experimental-strip-types tests/journey.mjs"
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

### public/an-giang.mp3

Tệp âm thanh nhị phân trong ZIP được biểu diễn đầy đủ bên dưới bằng Base64.

````text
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
````

### public/xe-may.mp3

Tệp âm thanh nhị phân trong ZIP được biểu diễn đầy đủ bên dưới bằng Base64.

````text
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4ehDYZt1kvVS//tYxN6DEilNR00kz2phLujOspAFwFF39uO1D0HtzWGa22OxOO62ZhHrsdOQ36DbO4u71WkjVaVRr5qLTc9Ebu6bd3WdzCzT3LdfdvU/z+auSqvSRmJT+dLvOlyACMSMUiNJwAACsCQEhGQSSIrB0tW1xcu1aYguclTfUVFhYWFjr1VmaVqBYWVmbnhl/+VWyRU3I4GVTEFNRTMuOTkuNVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//toxM8AG0k1Pfm8gAjkEOV/mIAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV
````

### src/ActivityUI.tsx

````tsx
import { useEffect, useState } from 'react'
import { ArrowUpFromLine, Flag, Footprints, MoonStar, Motorbike, Pause, Play, RotateCcw,
  Ship, Sun, Sunrise, Sunset, Trees, Trophy, Waves, Zap } from 'lucide-react'
import { useGame, location } from './game'
import { calendar, clockText, seasonName } from './calendar'
import { bikeRestricted, gateRadius, gates, heat, raceLength } from './activities'
import './activity.css'

function useRefresh(ms:number) {
  const [,set]=useState(0)
  useEffect(()=>{
    const timer=window.setInterval(()=>set(n=>n+1),ms)
    return ()=>clearInterval(timer)
  },[ms])
}
const time=(seconds:number)=>seconds.toFixed(2).replace('.',',')+' s'

export function DayButton() {
  useRefresh(240)
  const open=useGame(s=>s.open)
  const {hour,season}=calendar
  const Icon=hour<5.5 || hour>=18.5 ? MoonStar : hour<7 ? Sunrise : hour>=17 ? Sunset : Sun
  return <button className="day-button" title="Phương tiện, đua bò và thời gian (V)"
    aria-label="Hoạt động và thời gian" onClick={()=>open('activities')}>
    <Icon size={18}/><b>{clockText(hour)}</b><span>{seasonName(season)}</span><em/>Hoạt động<kbd>V</kbd>
  </button>
}

export function RidingStatus() {
  useRefresh(160)
  const {mode,waterway,toggleRide}=useGame()
  const bike=mode==='bike'
  const Icon=bike?Motorbike:Ship
  return <button className="objective aboard" onClick={toggleRide}>
    <Icon size={28} color="var(--gold)"/>
    <div>
      <h2>{bike?'Xe máy':waterway==='trasu'?'Xuồng Trà Sư':'Xuồng hồ Tà Pạ'}</h2>
      <p>{Math.round(location.speed*3.6)} km/h · {bike?'Xuống xe':'Lên bờ'} <kbd>B</kbd></p>
    </div>
  </button>
}

const hours=[6,8,17.5,22]
const icons=[Sunrise,Sun,Sunset,MoonStar]
const labels=['Bình minh','Ban ngày','Hoàng hôn','Đêm trăng']

export function Activities() {
  const {mode,toggleRide,board,open,changeWorld,best}=useGame()
  const walking=mode==='foot'
  const blocked=walking && bikeRestricted(location)
  const [hour,setHour]=useState(calendar.hour)
  const [season,setSeason]=useState(calendar.season)
  const Icon=walking?Motorbike:Footprints
  return <>
    <div className="excursions">
      <button className="road" onClick={toggleRide} disabled={!!blocked}>
        <Icon/><span>{walking?'Xe máy':mode==='bike'?'Xuống xe':'Lên bờ'}</span>
        <small>{blocked || (walking?'Lái từ đây · B':'Đi bộ · B')}</small>
      </button>
      <button className="field" onClick={()=>open('raceIntro')}><Flag/>
        <span>Đua bò Bảy Núi</span><small>{best?'Kỷ lục '+time(best):'Thi đấu · 112 m'}</small>
      </button>
      <button className="grove" onClick={()=>board('trasu')}><Trees/>
        <span>Xuồng Trà Sư</span><small>Chèo dọc rừng tràm</small>
      </button>
      <button className="lake" onClick={()=>board('tapa')}><Ship/>
        <span>Xuồng hồ Tà Pạ</span><small>Khám phá lòng hồ</small>
      </button>
    </div>
    <div className="day-pick"><h3>Thời gian</h3><b>{clockText(hour)} · {seasonName(season)}</b></div>
    <div className="quality times">{hours.map((value,i)=>{
      const DayIcon=icons[i]
      return <button key={value} onClick={()=>setHour(value)} aria-pressed={hour===value}>
        <DayIcon size={19}/>{labels[i]}
      </button>
    })}</div>
    <div className="quality seasons">
      <button onClick={()=>setSeason('dry')} aria-pressed={season==='dry'}><Sun size={17}/>Mùa khô</button>
      <button onClick={()=>setSeason('flood')} aria-pressed={season==='flood'}><Waves size={17}/>Mùa nước nổi</button>
    </div>
    <small>Một ngày trong game dài 12 phút. Mùa tự đổi lúc nửa đêm.</small>
    <button className="primary" onClick={()=>changeWorld(hour,season)}>Áp dụng giờ và mùa</button>
  </>
}

export function RaceIntro() {
  const {best,startRace}=useGame()
  return <>
    <div className="race-illustration"><Flag/><b>112 m</b><em/>5 cổng vàng</div>
    <p>Bạn cầm cương đôi bò trắng đeo khăn đỏ. Sau ba giây đếm ngược, hai đội tự xuất phát trên ruộng bùn.</p>
    <p><strong>Rẽ trái, phải</strong> bằng A, D hoặc cần cảm ứng để đi giữa hai cọc vàng. Mỗi cổng hồi thêm sức. Lỡ cổng sẽ mất đà.</p>
    <p><strong>Giữ Space hoặc nút Tăng tốc</strong> khi còn sức. Thả ra để hồi sức. Đội về đích trước sẽ thắng.</p>
    <small>Đường đua và luật chơi được sáng tạo riêng cho trò chơi.</small>
    <button className="primary" onClick={startRace}><Play size={18}/>Vào đường đua</button>
    {!!best && <div className="personal-best">Kỷ lục của bạn · {time(best)}</div>}
  </>
}

export function RaceOptions({result=false}:{result?:boolean}) {
  const {record,best,leaveRace,startRace}=useGame()
  return <>
    {result && <div className="result-box">
      <Trophy size={38}/><strong>{time(heat.time)}</strong>
      <span>{heat.cleared}/{gates.length} cổng vàng · {heat.rival<raceLength?'Hạng nhất':'Hạng nhì'}</span>
      <b>{record?'Kỷ lục cá nhân mới!':'Kỷ lục của bạn · '+time(best)}</b>
    </div>}
    <button className={result?'primary':''} onClick={startRace}><RotateCcw/>Đua lại</button>
    <button onClick={leaveRace}><Footprints/>Rời đường đua</button>
  </>
}

export function RaceHUD() {
  useRefresh(60)
  const {open,showKeys}=useGame()
  const {countdown,run,rival,energy,boost,flash,hit}=heat
  const signal=countdown>0 ? Math.ceil(countdown) : heat.time<.7 ? 'Xuất phát!' : ''
  const next=gates[heat.gate]
  const delta=next ? next.offset-heat.offset : 0
  return <>
    <button className="icon race-pause" aria-label="Tạm dừng" onClick={()=>open('pause')}><Pause/></button>
    <div className="timing">
      <div className="race-top"><strong>{run>=rival?'1':'2'} / 2</strong>
        <span>{Math.floor(run)} / {raceLength} m</span><b>{time(heat.time)}</b></div>
      <div className="race-line">
        <i style={{left:rival/raceLength*100+'%'}}/>
        <i style={{left:run/raceLength*100+'%'}}/>
      </div>
      <div className="endurance">
        <Zap size={17} fill={boost?'currentColor':'none'}/>
        <div><i style={{width:energy*100+'%'}}/></div>
        <span>{heat.cleared}/{gates.length} cổng</span>
      </div>
    </div>
    {signal ? <strong className="countdown">{signal}</strong> :
      <div className="race-flash">{flash>.38 ? hit?'Qua cổng · +30% sức':'Lỡ cổng · Mất đà':
        next?(Math.abs(delta)<=gateRadius?'↑  Giữ hướng':delta<0?'←  Rẽ trái':'Rẽ phải  →'):'Về đích!'}</div>}
    {showKeys && <div className="hints race-hints">
      <span><kbd>A</kbd><kbd>D</kbd> Đổi hướng</span><span><kbd>Space</kbd> Giữ để tăng tốc</span>
      <span><ArrowUpFromLine size={16}/> Thả để hồi sức</span>
    </div>}
  </>
}
````

### src/Discoveries.tsx

````tsx
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Billboard } from '@react-three/drei'
import { Group, MathUtils } from 'three'
import { floorAt } from './terrain'
import { useGame, location } from './game'
import { isDone, spots, type Spot } from './story'
import { Keepsake } from './Keepsake'
import { Local } from './Locals'

function Discovery({ spot }: { spot:Spot }) {
  const ref=useRef<Group>(null!), actor=useRef<Group>(null!)
  const { x,z,person,model }=spot
  useFrame((_,dt)=>{
    const dx=location.x-x, dz=location.z-z, d=dx*dx+dz*dz
    ref.current.visible=d<(person ? 64*64 : 38*38)
    if (!person || d>30*30 || d<.05) return
    const now=actor.current.rotation.y
    const angle=Math.atan2(-dx,-dz)-now
    actor.current.rotation.y=MathUtils.damp(now,now+Math.atan2(Math.sin(angle),Math.cos(angle)),8,dt)
  })
  return <group ref={ref} position={[x,floorAt(x,z),z]}>
    {model && <Keepsake kind={model} />}
    {person && <>
      <group ref={actor} rotation-y={Math.PI}><Local role={person.role}/></group>
      <Billboard position-y={2.13}>
        <mesh>
          <circleGeometry args={[.17,18]}/><meshBasicMaterial color="#16443b"/>
        </mesh>
        <mesh position-z={.002}>
          <ringGeometry args={[.153,.17,18]}/><meshBasicMaterial color="#ffda81"/>
        </mesh>
        {[-.072,0,.072].map(x=><mesh key={x} position={[x,0,.005]}>
          <circleGeometry args={[.022,8]}/><meshBasicMaterial color="#ffeaab"/>
        </mesh>)}
      </Billboard>
    </>}
  </group>
}

export function Discoveries() {
  const game=useGame()
  return <>{spots.map(spot=>spot.person || !isDone(game,spot.id) ? <Discovery key={spot.id} spot={spot}/> : null)}</>
}
````

### src/Flora.tsx

````tsx
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BufferGeometry, Color, DoubleSide, Fog, Group, Float32BufferAttribute, IcosahedronGeometry,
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
  const patches = new Map<string, {near:Batch;far:Batch}>()
  const rnd = randomSequence(441), distant=randomSequence(269)
  for (const { x, z, size, kind } of layout) {
    const key = Math.floor(x / 48) + ',' + Math.floor(z / 48)
    const patch = patches.get(key) ?? {near:new Batch(),far:new Batch()}
    patches.set(key, patch)
    const {near:g,far}=patch
    const p = base(x, z)
    // Tán cây phía xa giữ chiều cao và vị trí, bỏ cành nhỏ và sỏi dưới gốc.
    if (kind==='rock') far.clump(p,new V(1.07,.87,.9).multiplyScalar(size),new Color(rockColors[0]),distant)
    else {
      const palmTree=kind==='palm'
      const top=p.clone().add(new V(0,size*(palmTree?1:.71),0))
      far.stem(p.clone().add(new V(0,-.35,0)),top,size*(palmTree?.033:.08),size*.03,new Color(0x614530),4)
      const scale=palmTree?new V(.31,.26,.31):new V(.58,.48,.58)
      far.clump(top,scale.multiplyScalar(size),new Color(pick(crownColors,distant)),distant)
    }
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
  return [...patches.values()].map(({near,far})=>{
    // Hai khoảng vẽ trong một lưới, không thay đối tượng khi qua ranh giới.
    const start=near.positions.length/3
    for (const value of far.positions) near.positions.push(value)
    for (const value of far.colors) near.colors.push(value)
    const geometry=near.geometry()
    geometry.computeBoundingSphere()
    const limit=geometry.boundingSphere!
    geometry.setDrawRange(0,start)
    return {geometry,limit,start,length:far.positions.length/3}
  })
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
  const grove=useRef<Group>(null!)
  const threshold=quality==='high'?105:quality==='medium'?61:40
  useFrame(({camera,scene})=>{
    const far=scene.fog instanceof Fog?scene.fog.far:205
    for (let i=0;i<trees.length;i++) {
      const {geometry,limit,start,length}=trees[i]
      const d=camera.position.distanceTo(limit.center)-limit.radius
      grove.current.children[i].visible=d<far
      const coarse=d>threshold+(geometry.drawRange.start===0?4:0)
      geometry.setDrawRange(coarse?start:0,coarse?length:start)
    }
  })
  return (
    <group>
      <group ref={grove}>{trees.map(({geometry}, i) => (
        <mesh key={i} geometry={geometry} castShadow receiveShadow>
          <meshLambertMaterial vertexColors side={DoubleSide} />
        </mesh>
      ))}</group>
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
import { Box3, Fog, Sphere, Vector3, BufferAttribute, BufferGeometry, Color, Float32BufferAttribute, Group, MeshLambertMaterial } from 'three'
import { RigidBody, TrimeshCollider } from '@react-three/rapier'
import { bounds, heightAt, inField, onDeck, pathWidth, pathX, quarryDistance, randomSequence, smooth } from './terrain'
import { farIndices } from './terrainLod'
import { useGame } from './game'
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
  const chunks: {geometry:BufferGeometry; full:number; far:number}[] = []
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
      const full=cursor-first
      const far=farIndices(row-1,col-1,Math.min(rows.length-row,40),Math.min(stride-col,40),stride)
      const both=new Uint32Array(full+far.length)
      both.set(indices.subarray(first,cursor))
      both.set(far,full)
      g.setIndex(new BufferAttribute(both,1))
      g.setDrawRange(0,full)
      chunks.push({geometry:g,full,far:far.length})
    }
  }
  grid.setIndex(new BufferAttribute(indices,1))
  grid.computeVertexNormals()
  for (const {geometry:chunk} of chunks) {
    for (const key of ['position','color','normal']) chunk.setAttribute(key,grid.getAttribute(key))
    // Tính giới hạn riêng từ các đỉnh thực sự thuộc ô.
    const box = new Box3()
    const p = new Vector3()
    for (const k of chunk.index!.array) box.expandByPoint(p.fromArray(vertices,k*3))
    chunk.boundingBox=box
    chunk.boundingSphere = box.getBoundingSphere(new Sphere())
  }
  return { chunks, vertices, indices, material: new MeshLambertMaterial({ vertexColors:true,flatShading:true }) }
}

export function Ground() {
  const { chunks, vertices, indices, material } = useMemo(landscape, [])
  const group = useRef<Group>(null!)
  const quality=useGame(s=>s.quality)
  const threshold=quality==='high'?122:quality==='medium'?69:49
  useFrame(({ camera,scene }) => {
    const far=scene.fog instanceof Fog ? scene.fog.far : 211
    group.current.children.forEach((mesh,i)=>{
      const chunk=chunks[i], g=chunk.geometry
      const distance=g.boundingBox!.distanceToPoint(camera.position)
      mesh.visible=distance<far+4
      if (!mesh.visible) return
      const coarse=distance>threshold+(g.drawRange.start===0?5:0)
      g.setDrawRange(coarse?chunk.full:0, coarse?chunk.far:chunk.full)
    })
  })
  return <>
    <group ref={group}>
      {chunks.map(({geometry:g}) => <mesh key={g.uuid} geometry={g} material={material} receiveShadow />)}
    </group>
    <RigidBody type="fixed" colliders={false}>
      <TrimeshCollider args={[vertices, indices]} />
    </RigidBody>
  </>
}
````

### src/Hud.tsx

````tsx
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import {
  ArrowUp, BookMarked, BookOpen, Check, ChevronLeft, Footprints, Map as MapIcon, MapPin, Mouse, Pause, Play, RotateCcw,
  Compass as Explore, CircleStop, Zap, Settings2, Volume2, VolumeX, X,
} from 'lucide-react'
import { Activities, DayButton, RaceHUD, RaceIntro, RaceOptions, RidingStatus } from './ActivityUI'
import { labels, readings } from './performance'
import { heat, raceLength } from './activities'
import { Encounter, Journal, Prompt } from './Journal'
import { chapterById, taskName } from './story'
import { connectAudio } from './audio'
import { Atlas, MiniMap } from './Map'
import { placeById } from './trails'
import { autoSave, handleKeys, input, location, turn, useGame, view } from './game'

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
  const { running, toggleRun, mode, toggleRide } = useGame()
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
    {mode==='foot' ? <>
    <button className="run" aria-pressed={running}
      onPointerDown={e => { if (e.button === 0) toggleRun() }}
      onClick={e => { if (e.detail === 0) toggleRun() }}>
      <Footprints />Chạy
    </button>
    <button className="jump" onPointerDown={() => { input.jump = true }}><ArrowUp />Nhảy</button>
    </> : <>
      {mode!=='race' && <button className="run" onClick={toggleRide}>
        <Footprints/>{mode==='bike'?'Xuống xe':'Lên bờ'}
      </button>}
      <button className="jump" onPointerDown={e=>{
        e.currentTarget.setPointerCapture(e.pointerId)
        input.action=true
      }} onLostPointerCapture={()=>{input.action=false}} onPointerUp={()=>{input.action=false}}>
        {mode==='race'?<><Zap/>Tăng tốc</>:<><CircleStop/>{mode==='boat'?'Dừng':'Phanh'}</>}
      </button>
    </>}
  </div>
}

function Keys({ children, name }: { children: ReactNode; name: string }) {
  return <span><span className="keys">{children}</span>{name}</span>
}

function Hints() {
  const {running,mode}=useGame()
  if (mode!=='foot') return <div className="hints">
    <Keys name="Tiến · Lùi"><kbd>W</kbd><kbd>S</kbd></Keys>
    <Keys name="Rẽ"><kbd>A</kbd><kbd>D</kbd></Keys>
    <Keys name={mode==='bike'?'Phanh':'Dừng'}><kbd>Space</kbd></Keys>
    <Keys name={mode==='bike'?'Xuống xe':'Lên bờ'}><kbd>B</kbd></Keys>
  </div>
  return <div className="hints">
    <Keys name="Di chuyển">{['W','A','S','D'].map(letter => <kbd key={letter}>{letter}</kbd>)}</Keys>
    <Keys name={running ? 'Tắt chạy' : 'Bật chạy'}><kbd className={running ? 'enabled' : ''}>Shift</kbd></Keys>
    <Keys name="Nhảy"><kbd>Space</kbd></Keys>
    <Keys name="Xoay góc nhìn"><Mouse size={20} strokeWidth={1.85} /></Keys>
  </div>
}

function Meter() {
  const [sample,setSample]=useState(()=>({...readings}))
  const quality=useGame(s=>s.quality)
  useEffect(()=>{
    const interval=setInterval(()=>setSample({...readings}),500)
    return ()=>clearInterval(interval)
  },[])
  return <div className="fps-meter" aria-label="Hiệu năng">
    <b className={sample.fps && sample.fps<30?'slow':''}>{sample.fps||'…'} FPS</b>
    {sample.ms>0 && <span>{sample.ms} ms</span>}<span>{labels[quality]}</span>
  </div>
}

export function Hud() {
  const { ready, reached, panel, open, showKeys, target, area, tracked, pages, mode, meter } = useGame()
  useEffect(handleKeys, [])
  useEffect(connectAudio, [])
  useEffect(autoSave, [])
  if (!ready) return null
  if (panel) return <Menu />
  if (mode==='race') return <main className="hud racing">{meter && <Meter/>}<RaceHUD/><TouchControls/></main>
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
      <button className="icon" aria-label="Sổ tay khám phá" title="Sổ tay khám phá (J)" onClick={() => open('journal')}><BookMarked /></button>
      <button className="icon settings" aria-label="Cài đặt" title="Cài đặt" onClick={() => open('settings')}><Settings2 /></button>
      <button className="icon" aria-label="Tạm dừng" title="Tạm dừng (Esc)" onClick={() => open('pause')}><Pause fill="currentColor" size={20} /></button>
    </nav>
    <DayButton/>
    {meter && <Meter/>}
    {mode!=='foot'?<RidingStatus/>:<button className="objective" onClick={()=>open('journal')} title="Nhật ký nhiệm vụ (J)">
      <Diamond reached={reached} />
      <div>
        <h2>{tracked ? chapterById[tracked].title : target.name}</h2>
        <p>{tracked ? taskName(target.id) : reached ? 'Đã đến nơi' : target.alias}</p>
        <div className="progress-pages"><BookOpen size={13}/> {pages.length}/7 trang <kbd>J</kbd></div>
      </div>
    </button>}
    <Prompt/>
    {mode!=='boat' && !reached && <div id="destination"><Diamond /><span /></div>}
    <MiniMap />
    {showKeys && <Hints />}
    <TouchControls />
  </main>
}

const titles = {
  activities:'Hoạt động và thời gian',raceIntro:'Đua bò Bảy Núi',result:'Kết quả cuộc đua',
  pause: 'Tạm dừng', guide: 'Sổ hướng dẫn', settings: 'Cài đặt', map: 'Bản đồ Thất Sơn', arrived: 'Điểm ngắm cảnh', reset:'Chơi lại từ đầu?',
}
function Menu() {
  const { panel, open, restart, preset, setQuality, meter, setMeter, showKeys, volume, muted, setVolume, saving, newGame, mode } = useGame()
  const dialog = useRef<HTMLDialogElement>(null!)
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])
  if (!panel) return null
  return <dialog ref={dialog} className={'panel ' + panel} aria-labelledby="title" onCancel={e => e.preventDefault()}
    onClick={e => { if (e.target === e.currentTarget) open(null) }}>
    {panel==='map' ? <Atlas /> : panel==='journal'? <Journal/> : panel==='encounter'? <Encounter/> : <div className="paper">
      {panel !== 'pause' && panel !== 'arrived' && panel!=='result' &&
        <button className="back" aria-label="Quay lại" onClick={() => open(panel==='raceIntro'?'activities':'pause')}><ChevronLeft /></button>}
      <button className="close" aria-label="Đóng" onClick={() => open(null)}><X /></button>
      <div className="book-title">Thất Sơn Huyền Bí</div>
      <h2 id="title">{panel==='result' && heat.rival<raceLength?'Bạn về nhất!':titles[panel]}</h2>
      <div className="divider"><em /></div>
      {panel==='activities' && <Activities/>}
      {panel==='raceIntro' && <RaceIntro/>}
      {panel==='result' && <div className="menu-items"><RaceOptions result/></div>}
      {panel === 'pause' && <div className="menu-items">
        <button className="primary" onClick={() => open(null)}><Play fill="currentColor" /> Tiếp tục</button>
        {mode==='race'?<RaceOptions/>:<>
        <button onClick={() => open('activities')}><Explore/>Hoạt động và thời gian</button>
        <button onClick={() => open('map')}><MapPin />Bản đồ Thất Sơn</button>
        <button onClick={() => open('journal')}><BookMarked />Sổ tay khám phá</button>
        <button onClick={() => open('guide')}><BookOpen />Sổ hướng dẫn</button>
        <button onClick={() => open('settings')}><Settings2 />Cài đặt</button>
        <button onClick={restart}><RotateCcw />Về đầu đường mòn</button>
        <small className="save-status">{saving?'Tự động lưu trên trình duyệt này':'Không thể lưu. Tiến trình chỉ giữ trong phiên này.'}</small>
        <button className="erase" onClick={()=>open('reset')}>Chơi lại từ đầu</button>
        </>}
      </div>}
      {panel === 'reset' && <>
        <p>Chơi lại sẽ xóa các trang nhật ký, kỷ vật, ghi chép, kỷ lục đua bò, thời gian và vị trí đã lưu trên trình duyệt này. Cài đặt đồ họa và âm thanh vẫn được giữ.</p>
        <button className="primary" onClick={()=>open('pause')}>Giữ hành trình hiện tại</button>
        <button className="text-action erase" onClick={newGame}>Xóa tiến trình và chơi lại</button>
      </>}
      {panel === 'guide' && <>
        <p>Tôi về An Giang với cuốn nhật ký thiếu trang của ông nội. Thầy An ở đầu đường lên núi Cấm có thể giúp tôi tìm trang đầu tiên.</p>
        <p>Mở bản đồ tròn, chọn Bảy núi hoặc Cảnh quan rồi chọn một địa danh. Dùng Đặt đích để đi theo vạch vàng hoặc Đến gần để chuyển nhanh đến đầu lối tham quan.</p>
        <p>Nhấn vào tên nhiệm vụ để mở sổ tay. Tìm hai kỷ vật trên mỗi núi rồi giải câu đố ở đỉnh. Các trang có thể tìm theo thứ tự bất kỳ.</p>
        <p>Nhấn đồng hồ để chọn xe máy, chèo xuồng, đua bò hoặc đổi giờ và mùa. Lên bờ hay xuống xe trước khi trò chuyện và tìm kỷ vật.</p>
        <dl className="controls">
          <dt>Hoạt động · Giờ và mùa</dt><dd>V</dd>
          <dt>Lên, xuống xe · Lên bờ</dt><dd>B</dd>
          <dt>Lái · Phanh</dt><dd>W A S D · Space</dd>
          <dt>Tương tác · Sổ tay</dt><dd>F · J</dd>
          <dt>Di chuyển</dt><dd>W A S D hoặc phím mũi tên</dd>
          <dt>Bật/tắt chạy</dt><dd>Nhấn Shift một lần</dd>
          <dt>Nhảy</dt><dd>Space</dd>
          <dt>Xoay · Thu phóng</dt><dd>Kéo chuột hoặc Q/E · Lăn chuột</dd>
          <dt>Bản đồ · Hướng dẫn</dt><dd>M · H</dd>
          <dt>Tạm dừng · Ẩn phím</dt><dd>Esc · K</dd>
          <dt>Về đầu đường mòn</dt><dd>R</dd>
        </dl>
        <p className="touch-guide">Chạm nút hiện ra khi đến gần để trò chuyện, nhặt kỷ vật hoặc mở trang giấy. Kéo cần trái để di chuyển. Chạm Chạy một lần để bật, chạm lại để đi bộ. Chạm Nhảy để bật lên. Vuốt vùng trống để xoay góc nhìn.</p>
        <small>Nhân vật và câu chuyện là hư cấu. Địa hình và kiến trúc đã được cách điệu. Hãy tôn trọng bà con Khmer, Kinh, Chăm, Hoa và giữ yên tĩnh ở nơi thờ tự.</small>
      </>}
      {panel === 'settings' && <>
        <section className="graphics-config">
        <h3>Chất lượng đồ họa</h3>
        <div className="quality profiles">
          {(['auto','low','medium','high'] as const).map(key=><button key={key} aria-pressed={preset === key}
            onClick={() => setQuality(key)}>{preset===key && <Check size={15}/>}{labels[key]}</button>)}
        </div>
        <p>{preset==='auto' ? 'Tự điều chỉnh bóng đổ, tầm nhìn và độ phân giải để hướng tới 30 FPS.'
          : preset==='low' ? 'Tắt bóng động, giảm mật độ cỏ, tầm nhìn và độ phân giải.'
          : preset==='medium' ? 'Bóng động và cỏ ở cự ly gần, phù hợp với màn hình nhỏ.'
          : 'Bóng động sắc nét, thảm cỏ xa hơn và độ phân giải cao.'}</p>
        <label className="meter-choice"><input type="checkbox" checked={meter}
          onChange={e=>setMeter(e.currentTarget.checked)}/> Hiện FPS khi chơi</label>
        </section>
        <section className="audio-config">
        <h3>Âm thanh</h3>
        <div className="sound-control">
          <button aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'} onClick={() => setVolume(muted ? volume : 0)}>
            {muted ? <VolumeX size={21}/> : <Volume2 size={21}/>}
          </button>
          <input aria-label="Âm lượng" type="range" min="0" max="100" value={muted ? 0 : volume}
            onChange={e => setVolume(e.currentTarget.valueAsNumber)} />
          <output>{muted ? 0 : volume}%</output>
        </div>
        <label className="hint-choice"><input type="checkbox" checked={showKeys}
          onChange={() => useGame.setState({ showKeys: !showKeys })} /> Hiện phím điều khiển</label>
        </section>
      </>}
      {panel === 'arrived' && <>
        <p>Tôi đã tới nơi ông kể. Nhìn xuống con đường nhỏ quanh co giữa những tán thốt nốt, tôi chợt nhớ những buổi chiều ông chở tôi về nhà.</p>
        <p>Từ chiếc ghế gỗ bên đường, tôi nhìn thấy tháp chùa thấp thoáng trên cao. Đi tiếp thôi.</p>
      </>}
      {['settings','guide','arrived'].includes(panel) && <button className="primary" onClick={() => open(null)}>Tiếp tục khám phá</button>}
    </div>}
  </dialog>
}
````

### src/Journal.tsx

````tsx
import { useEffect, useState } from 'react'
import {
  ArrowRight, BookOpen, BookMarked, Check, CheckCircle2, Circle, Compass, CookingPot,
  Feather, Footprints, Gem, Lightbulb, LockKeyhole, MapPin, MessageCircle, Navigation,
  NotebookPen, RotateCcw, Sparkles, X,
} from 'lucide-react'
import { useGame } from './game'
import { placeById, places } from './trails'
import { chapters, chapterById, ending, isDone, nextTask, notes, objectives, people,
  spotById, spots, taskName } from './story'
import { Panorama } from './Panorama'
import './journal.css'

function Close() {
  return <button className="close" aria-label="Đóng" onClick={()=>useGame.getState().open(null)}><X size={22}/></button>
}
function Painting({id}:{id:string}) {
  return <div className="painting"><Panorama id={id}/></div>
}
function Diary({id}:{id:string}) {
  const {pages}=useGame()
  return <div className="diary">
    <div className="ink"><Feather size={16}/> Nhật ký của ông · Hư cấu</div>
    <p>{chapterById[id].page}</p>
    {pages.length===chapters.length && <div className="finale">
      <h3>Đủ bảy trang · Ngày trở về</h3><p>{ending}</p>
    </div>}
  </div>
}

function Steps({id}:{id:string}) {
  const game=useGame()
  const next=nextTask(game,id)
  return <ol className="steps">{objectives[id].map(step=>{
    const done=isDone(game,step)
    const Icon=done?CheckCircle2:step===next?Compass:Circle
    return <li key={step} className={done?'checked':step===next?'current':''}>
      <Icon size={16}/>{taskName(step)}
    </li>
  })}</ol>
}

const tabs=[
  {label:'Nhiệm vụ',icon:NotebookPen},
  {label:'Địa danh',icon:MapPin},
  {label:'Món ăn',icon:CookingPot},
  {label:'Chuyện kể',icon:MessageCircle},
  {label:'Kỷ vật',icon:Gem},
]

function Entries({tab}:{tab:number}) {
  const {visited,met,found,navigate}=useGame()
  const entries=tab===1 ? places.map(p=>({
    id:p.id, name:p.name, tag:p.alias, text:notes[p.id], known:visited.includes(p.id),
  })) : tab===4 ? spots.filter(s=>s.action==='pick').map(s=>({
    id:s.id,name:s.name,tag:s.alias,text:s.clue, known:found.includes(s.id),
  })) : people.map(p=>({
    id:p.role, name:tab===2?p.dish:p.name, tag:tab===2?p.name:p.work,
    text:tab===2?p.taste:p.lines.join(' '), known:met.includes(p.role),
  }))
  const {label,icon:Icon}=tabs[tab]
  const unlocked=entries.filter(e=>e.known)
  return <div className="entries">
    <div className="entry-heading"><h3>{label} · {unlocked.length}/{entries.length}</h3>
      <span>{tab===3?'Lời kể hư cấu của nhân vật':'Ghi chép trong chuyến đi'}</span></div>
    <div className="entry-cards">
      {[...unlocked,...entries.filter(e=>!e.known)].map(e=><article key={e.id} className={e.known?'':'locked'}>
        <div className="ink">{e.known?<Icon size={16}/>:<LockKeyhole size={14}/>}{e.tag}</div>
        <h4>{e.known || tab===1 ? e.name : tab===4?'Kỷ vật chưa tìm thấy':tab===2?'Món ăn chưa biết':'Chưa nghe kể'}</h4>
        {e.known && <p>{e.text}</p>}
        {tab===1 && <button onClick={()=>navigate(placeById[e.id])}>Chỉ đường <ArrowRight size={14}/></button>}
      </article>)}
    </div>
  </div>
}

export function Journal() {
  const game=useGame()
  const [tab,setTab]=useState(0)
  const latest=game.pages.at(-1)
  const [id,select]=useState(game.tracked ?? spotById[game.target.id]?.chapter ??
    chapters.find(c=>!game.pages.includes(c.id))?.id ?? latest ?? 'cam')
  const active=chapterById[id]
  const done=game.pages.includes(id)
  return <div className="notebook">
    <div className="book-head">
      <BookMarked size={25}/><h2 id="title">Sổ tay khám phá</h2>
      <span><Feather size={15}/>{game.pages.length}/7 trang</span><Close/>
    </div>
    <div className="book-tabs">{tabs.map(({label,icon:Icon},i)=>
      <button key={label} aria-pressed={tab===i} onClick={()=>setTab(i)}><Icon size={17}/>{label}</button>
    )}</div>
    {tab===0 ? <div className="chapters">
      <div className="chapter-index">
        {chapters.map((c,i)=><button key={c.id} aria-pressed={c.id===id} onClick={()=>select(c.id)}>
          <b>{game.pages.includes(c.id)?<Check size={15}/>:i+1}</b>
          <span>{placeById[c.id].alias}<small>{c.title}</small></span>
          {game.tracked===c.id && <Compass size={17}/>}
        </button>)}
      </div>
      <select className="chapter-picker" aria-label="Chọn nhiệm vụ" value={id} onChange={e=>select(e.target.value)}>
        {chapters.map((c,i)=><option key={c.id} value={c.id}>{i+1}. {placeById[c.id].alias} · {c.title} {game.pages.includes(c.id)?'✓':''}</option>)}
      </select>
      <div className="chapter-detail" key={id}>
        <div className="chapter-scroll">
          <Painting id={id}/>
          <div className="chapter-text">
            <div className="ink">{placeById[id].name} · {done?'Đã tìm thấy trang':game.tracked===id?'Đang theo dõi':'Nhiệm vụ chính'}</div>
            <h3>{active.title}</h3>
            {done?<Diary id={id}/>:<><p>{active.aim}</p><Steps id={id}/></>}
          </div>
        </div>
        {!done && <div className="journal-actions">
          <button onClick={()=>game.track(id)}><Footprints size={17}/>Theo dõi</button>
          <button onClick={()=>game.track(id,true)}><Navigation size={17}/>Đến gần</button>
        </div>}
      </div>
    </div> : <Entries tab={tab} key={tab}/>}
  </div>
}

function Riddle({id}:{id:string}) {
  const {question,options,solution,hint,finds}=chapterById[id]
  const [answer,setAnswer]=useState<number[]>([])
  const [mistake,setMistake]=useState(false)
  const [showHint,setShowHint]=useState(false)
  const {solve}=useGame()
  const sequence=solution.length>1
  function choose(i:number) {
    const next=sequence && !mistake ? [...answer,i] : [i]
    setAnswer(next)
    setMistake(next.length===solution.length && !solve(next))
  }
  return <>
    <p className="question">{question}</p>
    {sequence && <small>Chạm từng ô theo thứ tự bạn chọn.</small>}
    <div className="choices">
      {options.map((option,i)=>{
        const index=answer.indexOf(i)
        return <button key={i} disabled={!mistake && index!==-1}
          className={index===-1?'':mistake?'missed':'chosen'} onClick={()=>choose(i)}>
          <b>{sequence ? index!==-1?index+1:'·' : String.fromCharCode(65+i)}</b>{option}
        </button>
      })}
    </div>
    {mistake && <p className="wrong" role="status">Chưa đúng rồi. {sequence?'Chọn lại từ đầu nhé.':'Thử đáp án khác nhé.'}</p>}
    <div className="clue-buttons">
      <button aria-expanded={showHint} onClick={()=>setShowHint(!showHint)}><Lightbulb size={16}/>{showHint?'Ẩn gợi ý':'Gợi ý'}</button>
      {sequence && <button onClick={()=>{setAnswer([]);setMistake(false)}}><RotateCcw size={15}/>Xếp lại</button>}
    </div>
    {showHint && <div className="clues"><strong>{hint}</strong>{finds.map(([kind,name,text])=>
      <p key={kind}><b>{name}</b> · {text}</p>)}</div>}
  </>
}

export function Encounter() {
  const game=useGame()
  const spot=spotById[game.encounter!]!
  const {person,chapter:id}=spot
  const done=game.pages.includes(id)
  const next=nextTask(game,id)
  const solved=!person && done
  const title=person?.name ?? (solved ? chapters.length===game.pages.length?'Ngày trở về':'Tìm thấy trang nhật ký' :
    next===id?chapterById[id].title:'Trang giấy còn niêm phong')
  return <div className="conversation" key={title}>
    <Painting id={id}/><Close/>
    <div className="dialogue">
      <div className="ink">{person ? <MessageCircle size={16}/> : <Feather size={16}/>}
        {person?person.work+' · Lời kể hư cấu':placeById[id].alias+' · '+(solved?game.pages.length+'/7 trang':'Câu đố của ông')}</div>
      <h2 id="title">{title}</h2>
      {person ? <>
        {person.lines.map(line=><p key={line}>{line}</p>)}
        <div className="recorded"><BookOpen size={18}/><span>Đã ghi vào sổ tay · {person.dish}</span></div>
        <button className="primary" onClick={()=>done?game.open(null):game.track(id)}>
          {done?'Chào tạm biệt':'Theo dấu ông'}<ArrowRight size={17}/>
        </button>
      </> : solved ? <>
        <Diary id={id}/>
        <button className="primary" onClick={()=>game.open('journal')}><BookOpen size={18}/>Mở sổ tay</button>
        <button className="text-action" onClick={()=>game.open(null)}>Tiếp tục khám phá</button>
      </> : next!==id ? <>
        <p>Trang giấy có nét chữ của ông. Mình cần tìm đủ manh mối để đọc được lời nhắn.</p>
        <Steps id={id}/>
        <button className="primary" onClick={()=>game.track(id)}>Theo dõi nhiệm vụ <ArrowRight size={17}/></button>
      </> : <Riddle id={id}/>}
    </div>
  </div>
}

export function Prompt() {
  const {nearby,interact,notice,found}=useGame()
  const spot=nearby && spotById[nearby]
  useEffect(()=>{
    if (!notice) return
    const timer=setTimeout(()=>useGame.setState({notice:''}),2400)
    return ()=>clearTimeout(timer)
  },[notice])
  if (spot) {
    const Icon=spot.person?MessageCircle:spot.action==='page'?Feather:Sparkles
    return <button className="interaction" onClick={interact}
      onPointerDown={e=>{if (e.pointerType==='touch' && !e.isPrimary) interact()}}>
      <kbd>F</kbd><Icon size={19}/>
      {spot.person?'Trò chuyện · '+spot.name:spot.action==='page'?'Mở trang nhật ký':'Nhặt · '+spot.name}
    </button>
  }
  if (notice) return <div className="interaction collected" role="status"><CheckCircle2 size={18}/>{notice}{found.some(id=>spotById[id]?.name===notice) && <> · {found.length}/14</>}</div>
  return null
}
````

### src/Keepsake.tsx

````tsx
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Group, Mesh, Vector3 as V } from 'three'
import { Batch } from './Flora'

export type RelicKind = 'leaf' | 'pencil' | 'goldFlower' | 'flower' | 'feather' | 'boat' | 'compass' | 'shell' | 'page'

const tau = Math.PI * 2
const polar = (a: number, r = 1, z = 0) => new V(Math.cos(a)*r, Math.sin(a)*r, z)
const gold = new Color('#ffc152'), cream = new Color('#fff2bf'), copper = new Color('#984821')
const red = new Color('#d82824'), ink = new Color('#553b30')

// Ghép các mảng màu và nét trang trí thành một lưới cho mỗi loại kỷ vật.
function line(g: Batch, color: Color, radius: number, ...points: V[]) {
  for (let i = 1; i < points.length; i++) g.stem(points[i-1], points[i], radius, radius, color, 4)
}

function leaf(g: Batch, feather: boolean) {
  const palette = (feather ? [0x19488c, 0x258bd4, 0x40ddf9, 0xa0f5ff]
    : [0x126146, 0x279a4a, 0x85cb43, 0xc4ed61]).map(c => new Color(c))
  const center = (t: number) => new V(20*t - 11 + (feather ? -8 : 4)*Math.sin(t*Math.PI), -31+80*t, 4)
  const edge = (t: number, s: number) => {
    const width = (feather ? 14+s*3 : 25) * Math.max(0,Math.sin(Math.PI*t))**.72
    return center(t).add(new V(s*width, -s*width*.22, -width*.32))
  }
  line(g, feather ? cream : gold, 1.9, new V(-18,-47,5), center(0))
  const count = feather ? 11 : 6
  for (let i = 0; i < count; i++) {
    const t = i/count, u = (i+1)/count
    const a = center(t), b = center(u)
    line(g, cream, 1.5-t, a, b)
    for (const s of [-1,1]) {
      const c = edge(t,s), d = edge(u,s)
      if (feather && i > 0 && (i + s) % 3 === 0) c.lerp(a,.57)
      const shade = s < 0 ? 2 : 0
      if (i > 0) g.face(a,c,d,palette[shade],1 + .08*(i%2))
      if (i < count-1) g.face(a,d,b,palette[shade+1],1 - .09*(i%2))
      if (!feather && i < count-1 && i > 0) {
        line(g, palette[3], .7, a.clone().add(new V(0,0,.9)), d.lerp(a,.12).add(new V(0,0,.9)))
      }
    }
  }
}

function pencil(g: Batch) {
  const shaft = (a: number, b: number, lower: number, upper: number, color: Color) =>
    g.stem(new V(0,a,0), new V(0,b,0), lower, upper, color)
  shaft(-50,-44,.1,2.7,ink)
  shaft(-44,-29,2.7,8,new Color('#ffd190'))
  shaft(-29,31,8,8,red)
  shaft(31,34,8.8,8.8,gold)
  shaft(34,40,8,8,copper)
  shaft(35,39,8.3,8.3,gold)
  shaft(40,49,7.9,7.9,new Color('#ff8e8a'))
  shaft(49,50,7.9,.1,new Color('#ffb1a5'))
  line(g, cream, .85, new V(-3,-27,7.1), new V(-3,29,7.1))
  for (let i=0; i<3; i++) shaft(15+i*4,16.5+i*4,8.25,8.25,gold)
}

function flower(g: Batch, yellow=false) {
  const dark = new Color(yellow ? '#d0710f' : '#b01b54')
  const blush = new Color(yellow ? '#ffbb15' : '#ff6796')
  const pale = new Color(yellow ? '#ffeb75' : '#ffcacc')
  for (let i=0; i<12; i++) {
    const angle = tau*i/6 + (i>=6 ? tau/12 : 0)
    const len = i>=6 ? 32 : 48
    const base = new V(0,0,i>=6 ? 6 : -1), ridge = polar(angle,len*.61,base.z+6)
    const tip = polar(angle,len,base.z+11)
    for (const s of [-1,1]) {
      const wing = polar(angle+s*.49,len*.7,base.z+2)
      g.face(base,ridge,wing,i>=6 ? blush : dark)
      g.face(wing,ridge,tip,s===1 || i>=6 ? pale : blush)
    }
  }
  g.stem(new V(0,0,6),new V(0,0,16),13,11,gold,10)
  for (let i=0; i<10; i++) g.face(polar(tau*i/10,11,16),polar(tau*(i+1)/10,11,16),new V(0,0,21),i%2 ? gold : cream)
}

function boat(g: Batch) {
  const white = new Color('#fffcea'), sky = new Color('#7ed0ea'), blue = new Color('#33689a')
  const tip = new V(0,27,0)
  for (const s of [-1,1]) {
    const nose = new V(50*s,8,0), keel = new V(27*s,-20,1)
    for (const h of [-1,1]) {
      const seam = new V(0,-6,17*h)
      g.face(tip,new V(27*s,0,0),seam,s<0 ? white : sky)
      g.face(nose,seam,new V(0,-20,12*h),s<0 ? sky : white)
      g.face(nose,keel,new V(0,-20,12*h),s<0 ? blue : sky)
      line(g,blue,.85,nose,seam)
    }
    g.face(nose,new V(0,-20,12),new V(0,-20,-12),blue)
  }
  line(g,red,1.4,new V(-9,-12,16),new V(0,-15,16),new V(9,-12,16))
}

function compass(g: Batch) {
  const face = new Color('#123c48')
  g.stem(new V(0,0,-7),new V(0,0,5),41,43,copper,24)
  g.stem(new V(0,0,5),new V(0,0,9),43,40,gold,24)
  for (let i=0; i<24; i++) {
    const angle = tau*i/24
    const a = polar(angle,40,9), b = polar(angle+tau/24,40,9)
    const c = polar(angle,35,9), d = polar(angle+tau/24,35,9)
    g.face(a,b,c,cream)
    g.face(b,d,c,gold)
    g.face(c,d,new V(0,0,9),face)
    g.face(polar(angle-.05,33,10),polar(angle+.05,33,10),polar(angle,i%6===0 ? 19 : 28,10),gold)
  }
  const east = polar(-.45,8,11), west = polar(Math.PI-.45,8,11)
  for (const s of [-1,1]) {
    const tip = polar(Math.PI/2-.45,31*s,11), pin = new V(0,0,17)
    g.face(tip,pin,east,s===1 ? red : cream)
    g.face(tip,pin,west,s===1 ? red : cream,.63)
  }
  g.stem(new V(0,0,14),new V(0,0,18),5,4,gold,10)
  g.stem(new V(0,0,18),new V(0,0,19),4,.1,cream,10)
  for (let i=0; i<12; i++) {
    const loop = (a: number) => polar(a,8).add(new V(0,47,0))
    line(g,gold,2.6,loop(i*tau/12),loop((i+1)*tau/12))
  }
}

// Vỏ xoắn ốc nở dần. Ở miệng vỏ, đoạn cuối cong về phía người xem.
function shell(g: Batch) {
  const colors = [0xfeb980,0xffdc9f,0xb95428,0xf09c61,0xffebb0].map(c=>new Color(c))
  const ring = (n: number, k: number) => {
    const t = (n-48)*tau/22, angle = t-1.24, radius = 32*Math.exp(.17*t)
    const arc = tau*k/10, bend = Math.max(0,n-44)/4
    return polar(angle,radius*(1+.5*Math.cos(arc)),radius*(.5*Math.sin(arc)+.25*bend*bend))
      .addScaledVector(polar(angle+Math.PI/2),-radius*.42*bend*Math.sin(arc))
  }
  for (let n=0; n<48; n++) for (let k=0; k<10; k++) {
    const a = ring(n,k), b = ring(n+1,k), c = ring(n+1,k+1), d = ring(n,k+1)
    const color = n%5===0 ? copper : colors[k%5]
    g.face(a,b,c,color)
    g.face(a,c,d,color)
    if (n===47) {
      line(g,cream,2.2,b,c)
      g.face(b,c,polar(-1.42,31,3),ink)
    }
  }
}

function page(g: Batch) {
  const paper = new Color('#ffdc93')
  const quad = (x: number, y: number, w: number, h: number, z: number, color: Color) => {
    const a = new V(x,y,z), b = new V(x+w,y,z), c = new V(x+w,y+h,z), d = new V(x,y+h,z)
    g.face(a,b,c,color)
    g.face(c,d,a,color)
  }
  quad(-38,-47,73,92,-4,copper)
  quad(-36,-44,73,92,-2,paper)
  quad(-32,-40,65,84,0,cream)
  g.face(new V(15,44,1),new V(33,26,1),new V(15,26,3),gold)
  line(g,copper,1.3,new V(-24,33,1), new V(-12,33,1))
  for (let row=0; row<4; row++) {
    const y = 19-8*row
    for (let j=0; j<(row===3 ? 3 : 5); j++) {
      const x = -24+10*j
      line(g,ink,.98,new V(x,y,1),new V(x+4,y+2+(row+j)%3,1),new V(x+5,y,1),new V(x+9,y+1,1))
    }
  }
  for (const y of [-20,-16]) line(g,red,2,new V(-38,y,3),new V(37,y+4,3))
  const knot = new V(9,-15,7)
  for (const s of [-1,1]) {
    line(g,red,2.2,knot,new V(9+13*s,-9,8),new V(9+15*s,-17,8),knot)
    line(g,red,2.5,knot,new V(9+4*s,-25,8),new V(9+10*s,-33+5*s,7))
  }
  g.stem(new V(9,-15,7),new V(9,-15,11),4,.2,gold)
}

const models: Partial<Record<RelicKind,BufferGeometry>> = {}
function model(kind: RelicKind) {
  if (models[kind]) return models[kind]
  const g = new Batch()
  if (kind==='leaf' || kind==='feather') leaf(g,kind==='feather')
  else if (kind==='goldFlower') flower(g,true)
  else ({ pencil, flower, boat, compass, shell, page })[kind](g)
  const geometry = g.geometry()
  geometry.rotateZ(kind==='pencil' ? -.56 : kind==='leaf' ? -.37 : kind==='page' ? .11 : 0)
  geometry.center()
  geometry.computeBoundingBox()
  const size = geometry.boundingBox!.getSize(new V())
  const span = kind==='page' ? .515 : kind==='leaf' || kind==='pencil' ? .43 : .47
  const scale = span / Math.max(size.x,size.y)
  geometry.scale(scale,scale,scale)
  models[kind] = geometry
  return geometry
}

// Một lớp màu đỉnh trong suốt tạo cả quầng sáng lẫn các đốm sao bốn cánh.
function makeGlow(rare: boolean) {
  const geometry = new BufferGeometry(), positions: number[] = [], colors: number[] = []
  const vertex = (p: V, color: Color, alpha: number) => {
    positions.push(p.x,p.y,p.z)
    colors.push(color.r,color.g,color.b,alpha)
  }
  for (let i=0; i<48; i++) {
    const a=tau*i/48, b=tau*(i+1)/48
    vertex(new V(),gold,.81)
    vertex(polar(a,.51),gold,0)
    vertex(polar(b,.51),gold,0)
    if (rare) {
      vertex(polar(a,.356),cream,.87)
      vertex(polar(b,.351),cream,.87)
      vertex(polar(a,.345),gold,.55)
    }
  }
  for (let i=0; i<(rare ? 9 : 6); i++) {
    const center = polar(i*2.4,.3+.027*(i%4))
    const tip = (k:number) => polar(k*tau/8, (k%2 ? .009 : .035)*(1-.18*(i%3))).add(center)
    for (let j=0; j<8; j++) {
      vertex(center,cream,1)
      vertex(tip(j),cream,.96)
      vertex(tip(j+1),gold,.92)
    }
  }
  geometry.setAttribute('position',new Float32BufferAttribute(positions,3))
  geometry.setAttribute('color',new Float32BufferAttribute(colors,4))
  return geometry
}
const glow = makeGlow(false), rareGlow = makeGlow(true)

export function Keepsake({ kind }: { kind: RelicKind }) {
  const root = useRef<Group>(null!), body = useRef<Mesh>(null!), light = useRef<Mesh>(null!)
  const rare = kind==='page'
  useFrame(({ camera, clock }) => {
    if (!root.current.parent?.visible) return
    const t = clock.elapsedTime + kind.charCodeAt(1)
    root.current.position.y = .85 + .055*Math.sin(t*2.4)
    // Giữ mặt chính dễ thấy khi người chơi đi vòng qua kỷ vật.
    root.current.quaternion.copy(camera.quaternion)
    body.current.rotation.set(.12*Math.sin(t),.46*Math.sin(t*1.23),.065*Math.cos(t))
    light.current.rotation.z = t*.46
    light.current.scale.setScalar(1+.085*Math.sin(t*3.3))
  })
  return <group ref={root} position-y={.85}>
    <mesh ref={body} geometry={model(kind)}>
      <meshLambertMaterial vertexColors side={DoubleSide} emissive="#301c08" />
    </mesh>
    <mesh ref={light} geometry={rare ? rareGlow : glow} position-z={-.17}>
      <meshBasicMaterial vertexColors transparent depthWrite={false} />
    </mesh>
  </group>
}
````

### src/Locals.tsx

````tsx
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BufferAttribute, BufferGeometry, Color, CylinderGeometry, Group, Mesh, Quaternion,
  SphereGeometry, Vector3,
} from 'three'

type Role = 'monk' | 'herbalist' | 'sugar' | 'boat'
type Point = [number, number, number]
type Ring = [y: number, radiusX: number, radiusZ: number, z?: number, x?: number]
const tau = 2 * Math.PI
const dark = '#37252a'
const gold = '#ffcb68'
const colors = {
  monk:      { skin: '#db9462', cloth: '#b45528', trim: '#e28a37', hair: '#614439', phase: .3 },
  herbalist: { skin: '#dc9267', cloth: '#644073', trim: '#d585a4', hair: '#42313b', phase: 2.4 },
  sugar:     { skin: '#e89b6b', cloth: '#f6c46c', trim: '#a54238', hair: '#34262a', phase: 5.7 },
  boat:      { skin: '#c27a4e', cloth: '#286677', trim: '#5a9c9d', hair: '#393135', phase: 4.1 },
}

// Mỗi người chỉ cần ba lưới, các nếp áo và đạo cụ dùng chung màu đỉnh.
class Shape {
  positions: number[] = []
  colors: number[] = []

  private surface(tint: string, shape: BufferGeometry) {
    const p = shape.getAttribute('position'), c = new Color(tint)
    const index = shape.getIndex()
    for (let i = 0; i < (index?.count ?? p.count); i++) {
      const j = index ? index.getX(i) : i
      this.positions.push(p.getX(j), p.getY(j), p.getZ(j))
      this.colors.push(c.r, c.g, c.b)
    }
    shape.dispose()
  }

  oval(tint: string, center: Point, size: Point, n = 8, tilt = 0) {
    this.surface(tint, new SphereGeometry(1, n, 6).scale(...size).rotateZ(tilt).translate(...center))
  }

  stem(tint: string, a: Point, b: Point, r: number, end = r, n = 8) {
    const dir = new Vector3(...b).sub(new Vector3(...a))
    const axis = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.clone().normalize())
    const p = new Vector3(...a).addScaledVector(dir, .5)
    this.surface(tint, new CylinderGeometry(end, r, dir.length(), n).applyQuaternion(axis).translate(p.x, p.y, p.z))
  }

  rings(tint: string, sections: Ring[], n = 12) {
    const c = new Color(tint)
    const circles = sections.map(([y, rx, rz, z = 0, x = 0]) =>
      Array.from({length: n}, (_, i): Point => {
        const a = tau * i / n
        return [x + rx * Math.cos(a), y, z + rz * Math.sin(a)]
      }))
    const tri = (a: Point, b: Point, d: Point) => {
      this.positions.push(...a, ...b, ...d)
      for (let i = 0; i < 3; i++) this.colors.push(c.r, c.g, c.b)
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      for (let k = 1; k < circles.length; k++) {
        const a = circles[k - 1], b = circles[k]
        tri(a[i], b[i], a[j])
        tri(a[j], b[i], b[j])
      }
      const bottom = circles[0], top = circles[circles.length - 1]
      if (i && j) {
        tri(bottom[0], bottom[i], bottom[j])
        tri(top[0], top[j], top[i])
      }
    }
  }

  geometry(pivot = 0) {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.positions), 3))
    g.setAttribute('color', new BufferAttribute(new Float32Array(this.colors), 3))
    g.translate(0, -pivot, 0)
    g.computeVertexNormals()
    return g
  }
}

function portrait(role: Role) {
  const head = new Shape()
  const { skin, hair } = colors[role]
  const woman = role === 'herbalist' || role === 'sugar'
  head.oval(skin, [0, .164, 0], [.175, .195, .172], 16)
  head.oval(skin, [0, .105, -.171], [.021, .023, .017])
  for (const side of [-1, 1]) {
    head.oval(skin, [.166*side, .116, .005], [.032, .051, .035])
    head.stem(hair, [.039*side, .186, -.168], [.1*side, .181, -.142], .011, .007)
    head.oval(dark, [.066*side, .141, -.159], [.015, .022, .011])
    head.oval('#fff3d5', [.063*side, .149, -.169], [.005, .006, .004], 5)
    head.stem('#853f30', [0, .062, -.141], [.035*side, .073, -.145], .005, .004)
    if (woman) {
      head.oval('#dc7957', [.103*side, .102, -.128], [.027, .012, .011])
      head.oval(gold, [.176*side, .077, -.011], [.012, .015, .012])
    }
    if (role === 'boat') {
      head.oval(hair, [.035*side, .082, -.149], [.044, .011, .011], 8, -.16*side)
    }
  }
  if (role === 'monk') return head.geometry()

  head.oval(hair, [0,.184,.065], [.193,.196,.153], 14)
  for (const s of [-1, 1]) {
    head.oval(hair, [.147*s,.191,-.065], [.042,.117,.054], 8, -.21*s)
    head.oval(hair, [.083*s,.28,-.07], [.106,.083,.092], 10, -.44*s)
  }
  if (role === 'sugar') {
    head.oval(hair, [0,.347,.132], [.099,.091,.098], 10)
    head.rings('#9b3e34', [[.271,.191,.201,.031],[.309,.183,.185,.036]], 16)
    head.rings('#f4ae70', [[.279,.192,.201,.031],[.287,.191,.2,.031]], 16)
    head.oval('#d96244', [-.159,.31,-.06], [.049,.03,.039])
    head.oval('#df794a', [-.193,.288,-.033], [.029,.046,.028], 8, -.6)
  } else if (role === 'herbalist') {
    head.oval(hair, [0,.082,.166], [.105,.101,.085])
    const brim = .264
    head.rings('#8a4927', [[brim-.014,.408,.408],[brim,.412,.412]], 28)
    head.rings('#ecc67b', [[brim,.412,.412],[.5,.017,.017]], 28)
    for (const r of [.1,.22,.34,.392]) {
      const h = brim + (.412-r)*.598
      head.rings('#d99a52', [[h,r+.002,r+.002],[h+.005,r-.005,r-.005]], 28)
    }
    for (const s of [-1,1]) {
      head.stem('#883557', [.24*s,.257,-.026], [.105*s,.008,-.083], .011)
      head.stem('#883557', [.105*s,.008,-.083], [0,-.027,-.097], .011)
    }
  } else {
    head.rings('#d79846', [[.235,.329,.34],[.264,.324,.33],[.286,.21,.21],[.417,.184,.18],[.445,.155,.152]], 20)
    head.rings('#604339', [[.279,.216,.216],[.319,.21,.208]], 20)
    head.rings('#efbd65', [[.24,.331,.341],[.251,.33,.338]], 20)
  }
  return head.geometry()
}

function lowerBody(role: Role) {
  const { skin, cloth } = colors[role]
  const lower = new Shape()
  for (const s of [-1,1]) {
    const x = s*.116, z = s*.034
    lower.oval('#49302a', [x,.027,z-.035], [.098,.027,.163], 10)
    lower.oval(skin, [x,.056,z-.035], [.089,.044,.152], 10)
    lower.oval('#79482f', [x,.073,z-.078], [.096,.037,.046])
    lower.stem(skin, [x,.067,z], [x,.22,z], .061)
    if (role !== 'monk') {
      lower.rings(role === 'boat' ? '#2c4456' : '#303042', [
        [.132,.106,.113,z,x],[.392,.097,.112,z*.65,x],[.744,.122,.133,0,x*.86],[.826,.118,.144,0,x*.81],
      ])
    }
  }
  if (role === 'monk') {
    lower.rings('#89411e', [[.131,.293,.207],[.42,.26,.174],[.888,.217,.153]], 16)
    lower.rings(cloth, [[.214,.286,.21],[.485,.268,.193],[.865,.222,.155]], 16)
    for (const s of [-1, 0, 1])
      lower.stem('#a84d21', [s*.15,.223,-.189 + .017*Math.abs(s)], [s*.086,.84,-.148], .017, .009)
  }
  return lower.geometry()
}

// Giỏ tre đan cầm trước người, lá xòe quanh miệng giỏ.
function basket(body: Shape) {
  const z = -.35
  body.rings('#965028', [[.785,.136,.103,z],[.819,.174,.128,z],[1.018,.219,.163,z]], 16)
  for (let i = 0; i < 7; i++) {
    const y = .827 + .03*i, rx = .179+i*.0069, rz = .132+i*.0054
    body.rings(i%2 ? '#d48939' : '#e49e47', [[y,rx,rz,z],[y+.019,rx+.004,rz+.004,z]],16)
  }
  for (let i = 0; i < 16; i++) {
    const c = Math.cos(tau*i/16), s = Math.sin(tau*i/16)
    body.stem('#f6b95d', [.17*c,.813,z+.128*s], [.217*c,1.025,z+.163*s], .006)
  }
  body.rings('#794425', [[1.022,.228,.175,z],[1.047,.226,.173,z]],16)
  for (let i = 0; i < 13; i++) {
    const a = tau*i/13, x = Math.sin(a), y = 1.119 + .048*Math.cos(i*5)
    const b = z + .096*Math.cos(a)
    body.stem('#70872e', [.064*x,1.023,z], [.18*x,y,b], .007)
    body.oval(['#4f893e','#9eb942','#3f722f'][i%3], [.142*x,y,b], [.037,.116,.029], 6, -.84*x)
    if (i%4 === 2) body.oval('#ffca52', [.184*x,y+.054,b], [.03,.029,.032], 6)
  }
}

function upperBody(role: Role) {
  const body = new Shape()
  const { skin, cloth, trim } = colors[role]
  const monk = role === 'monk'
  body.stem(skin,[0,1.206,0],[0,1.396,0],.088)
  body.rings(cloth, [
    [.692,.238,.169],[.882,.207,.152],[1.072,.213,.153],[1.203,.246,.141],[1.263,.208,.126],[1.294,.106,.093],
  ], 16)
  if (monk) {
    body.rings(trim, [[1.195,.234,.153],[1.255,.201,.156],[1.311,.121,.102]], 16)
    body.stem('#9b461f', [-.166,1.252,-.092],[.128,1.043,-.125],.036)
    body.stem(trim, [-.18,1.226,-.095],[.124,.999,-.132],.035)
    body.rings('#98401d', [[.83,.226,.167],[.918,.223,.165]])
  } else {
    for (let i = 0; i < 5; i++)
      body.oval(gold,[0,.914 + .074*i,-.152],[.012,.012,.009],6)
    body.rings(trim, [[1.246,.133,.124],[1.304,.128,.11]])
    if (role === 'herbalist') {
      body.rings('#318476', [[.81,.23,.169],[.921,.216,.158]])
      body.rings('#87c68c', [[.846,.228,.168],[.861,.227,.167]])
      basket(body)
    } else if (role === 'sugar') {
      body.rings(trim, [[.59,.254,.184],[.91,.216,.163]])
      body.rings('#e2774a', [[.63,.255,.185],[.659,.252,.184],[.67,.251,.183]])
      for (const s of [-1,1])
        body.stem(trim,[s*.165,1.25,-.091],[s*.09,1.082,-.138],.022)
      body.rings('#ae4937', [[.884,.19,.043,-.132],[1.128,.118,.032,-.135]])
      // Muôi gỗ có bầu tròn và cán dài.
      body.stem('#7c3b1f',[.213,.857,-.303],[.376,1.294,-.337],.021,.016)
      body.oval('#b26a32',[.384,1.315,-.337],[.074,.096,.038],10,-.35)
      body.oval('#70341e',[.385,1.323,-.359],[.058,.074,.023],10,-.35)
    } else {
      body.rings('#f5dca1',[[1.233,.167,.16],[1.27,.183,.168],[1.316,.129,.117]])
      body.stem('#f0d79f',[-.116,1.267,-.128],[-.128,.945,-.15],.046)
      for (let i=0; i<4; i++)
        body.stem('#2a4c50',[-.127,.965+i*.063,-.15],[-.126,.982+i*.063,-.15],.048)
      // Mái chèo dựng sát chân, tay giữ ngay giữa cán.
      body.stem('#824125',[.365,.184,-.231],[.365,1.511,-.231],.023)
      body.stem('#b1743e',[.304,1.511,-.231],[.426,1.511,-.231],.024)
      body.rings('#c57d3e', [
        [.019,.068,.021,-.231,.365],[.082,.094,.023,-.231,.365],
        [.342,.082,.028,-.231,.365],[.453,.024,.023,-.231,.365],
      ])
      body.stem('#945129',[.365,.028,-.253],[.365,.41,-.253],.007)
    }
  }

  for (const s of [-1,1]) {
    const shoulder: Point = [s*.214,1.203,.004]
    const elbow: Point = [s*.285,.96,-.025]
    let hand: Point
    if (monk) hand = [s*.043,1.008+s*.026,-.213]
    else if (role === 'herbalist') hand = [s*.192,.949,-.318]
    else if (role === 'boat' && s === 1) hand = [.365,1.102,-.231]
    else if (role === 'sugar' && s === 1) hand = [.261,.991,-.31]
    else hand = [-.252,.696,-.106]
    body.oval(cloth,shoulder,[.091,.094,.099])
    body.stem(cloth,shoulder,elbow,.089,monk ? .11 : .077)
    body.oval(cloth,elbow,monk ? [.112,.118,.115] : [.079,.082,.08])
    const cuff = elbow.map((v,i) => v + (hand[i]-v)*(monk ? .77 : .25)) as Point
    body.stem(cloth,elbow,cuff,monk ? .113 : .081,monk ? .103 : .079)
    if (!monk) body.oval(trim,cuff,[.081,.045,.084])
    body.stem(skin,cuff,hand,.064,.043)
    body.oval(skin,hand,monk ? [.087,.047,.044] : [.058,.074,.057])
    body.oval(skin,[hand[0]-s*.04,hand[1]+.018,hand[2]-.022],[.028,.036,.03])
  }
  return body.geometry(.78)
}

export function Local({ role }: { role: Role }) {
  const [legs, torso, face] = useMemo(() => [lowerBody(role), upperBody(role), portrait(role)], [role])
  const chest = useRef<Group>(null!)
  const head = useRef<Mesh>(null!)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime + colors[role].phase
    chest.current.rotation.x = .012 * Math.sin(t*1.8)
    head.current.rotation.y = .105 * Math.sin(t*.92)
    head.current.rotation.x = -.045 + .04 * Math.sin(t*1.8+.7)
  })
  return <group>
    <mesh geometry={legs} castShadow receiveShadow><meshStandardMaterial vertexColors /></mesh>
    <group ref={chest} position-y={.78}>
      <mesh geometry={torso} castShadow receiveShadow><meshStandardMaterial vertexColors /></mesh>
      <mesh ref={head} geometry={face} position-y={.54} castShadow receiveShadow>
        <meshStandardMaterial vertexColors />
      </mesh>
    </group>
  </group>
}
````

### src/Map.tsx

````tsx
import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ChevronRight, Eye, Footprints, Landmark, Mountain, Navigation, Trees, Waves, Wheat, X } from 'lucide-react'
import { location, useGame } from './game'
import { bounds } from './terrain'
import { width, height, path } from './chart'
import { chartImage } from './mapSource'
import { spotById } from './story'
import { distance, placeById, places, routeTo, type Place, type Point } from './trails'
import './map.css'

const icons = { peak:Mountain, temple:Landmark, water:Waves, field:Wheat, forest:Trees, view:Eye }

function paintMap(canvas: HTMLCanvasElement, full: boolean, route:Point[], target:Place, reached:boolean) {
  const chart=chartImage()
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
  if (useGame.getState().season==='flood') {
    ctx.fillStyle='#4aa7a0'
    for (const top of [116,150]) {
      ctx.fillRect(20,top,132,28)
      ctx.fillStyle='#b9ebce'
      for (let i=0;i<23;i++) ctx.fillRect(23+(i*41)%122,top+2+(i*7)%24,4,.8)
      ctx.fillStyle='#4aa7a0'
    }
  }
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
  const { open,target,reached:arrived,mode,season }=useGame()
  const reached=arrived || mode==='boat'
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
  },[target,reached,season])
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
  const home=placeById[spotById[target.id]?.home ?? target.id]
  const [selected,select]=useState(home.id==='view'?places[0]:home)
  const [mountains,setMountains]=useState(home.id==='view'||home.kind==='peak')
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
    select(group.find(p=>p===home)??group[0])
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

### src/OxTeam.tsx

````tsx
import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BoxGeometry, BufferAttribute, BufferGeometry, Color, CylinderGeometry, DynamicDrawUsage, Group, IcosahedronGeometry,
  InstancedMesh, MathUtils, Mesh, MeshStandardMaterial, Object3D, Quaternion, Sphere, SphereGeometry, Vector3,
} from 'three'
import { joint, pair } from './Traveler'

type Point = [number, number, number]
type Motion = { speed: number; paused: boolean }
type Coat = { hide: string; shade: string; face: string; cloth: string; trim: string; dark: string }
const sides = [-1, 1]
const tau = Math.PI*2
const black = '#37282a', gold = '#ffc943', skin = '#de905c', wood = '#92502b', rope = '#e5ae5b'
const offset = .61, driverZ = 2.28

// Gộp chi tiết tĩnh theo bộ phận. Các đoạn chân cùng loại được vẽ chung bằng instancing.
class Part {
  private xyz: number[] = []
  private rgb: number[] = []

  private add(color: string, g: BufferGeometry) {
    const c = new Color(color), p = g.getAttribute('position')
    for (let i = 0; i < (g.index?.count ?? p.count); i++) {
      const k = g.index?.getX(i) ?? i
      this.xyz.push(p.getX(k), p.getY(k), p.getZ(k))
      this.rgb.push(c.r, c.g, c.b)
    }
    g.dispose()
  }

  oval(color: string, p: Point, scale: Point, tilt = 0, n = 8) {
    this.add(color, new SphereGeometry(1, n, 6).scale(...scale).rotateX(tilt).translate(...p))
  }

  box(color: string, p: Point, size: Point, tilt = 0) {
    this.add(color, new BoxGeometry(...size).rotateX(tilt).translate(...p))
  }

  stick(color: string, a: Point, b: Point, r: number, tip = r, n = 7) {
    const start = new Vector3(...a)
    const line = new Vector3(...b).sub(start)
    const middle = start.addScaledVector(line, .5)
    const shaft = new CylinderGeometry(tip, r, line.length(), n)
    shaft.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0,1,0), line.normalize()))
    this.add(color, shaft.translate(middle.x, middle.y, middle.z))
  }

  // Các lát cắt từ ức đến mông, xếp dọc trục thân bò.
  body(color: string, sections: [z:number, y:number, rx:number, ry:number][]) {
    const c = new Color(color)
    const rings = sections.map(([z,y,rx,ry]) => Array.from({ length:12 }, (_,i): Point =>
      [rx*Math.cos(tau*i/12), y+ry*Math.sin(tau*i/12), z]))
    const triangle = (a:Point, b:Point, d:Point) => {
      this.xyz.push(...a,...b,...d)
      for (let i=0;i<3;i++) this.rgb.push(c.r,c.g,c.b)
    }
    for (let i=0;i<12;i++) {
      const j = (i+1)%12
      for (let k=1;k<rings.length;k++) {
        const a = rings[k-1], b = rings[k]
        triangle(a[i],a[j],b[i])
        triangle(a[j],b[j],b[i])
      }
      const front = rings[0], rear = rings[rings.length-1]
      if (i && j) {
        triangle(front[0],front[j],front[i])
        triangle(rear[0],rear[i],rear[j])
      }
    }
  }

  geometry(y = 0, z = 0) {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.xyz),3))
    g.setAttribute('color', new BufferAttribute(new Float32Array(this.rgb),3))
    g.translate(0,-y,-z)
    g.computeVertexNormals()
    return g
  }
}

function torso({ hide, shade, face, cloth, trim }: Coat) {
  const body = new Part()
  body.body(hide, [
    [-.82,1.09,.168,.225],[-.63,1.03,.327,.37],[-.39,1.025,.345,.41],
    [-.05,.978,.367,.405],[.25,.99,.327,.365],[.46,1.051,.346,.364],
    [.625,1.036,.336,.359],[.748,1.028,.28,.285],[.813,1.05,.159,.205],
  ])
  // U vai, nếp da cổ và bắp đùi.
  body.oval(face,[0,1.346,-.453],[.235,.229,.259],-.15,10)
  body.stick(hide,[0,1.038,-.618],[0,1.285,-.985],.303,.18,10)
  body.oval(shade,[0,.936,-.798],[.1,.168,.266],.526)
  for (const s of sides) {
    body.oval(hide,[s*.192,.959,.55],[.181,.34,.231],-.15)
    body.oval(hide,[s*.19,1,-.525],[.162,.292,.193],.2)
    body.stick(cloth,[s*.176,1.33,-.808],[s*.25,.99,-.761],.037)
    body.stick(cloth,[s*.25,.99,-.761],[0,.782,-.837],.039)
    for (let i=0;i<3;i++) {
      const x = s*(.234-.067*i), y = .992-.056*i
      body.oval(gold,[x,y,-.804],[.038,.042,.044],0,6)
      body.stick(i%2 ? trim : cloth,[x,y,-.806],[x,y-.129,-.846],.012,.043)
    }
  }
  return body.geometry(1.04)
}

function head({ face, hide, shade, cloth, trim }: Coat) {
  const p = new Part()
  p.oval(face,[0,1.276,-1.12],[.22,.248,.207],.08,12)
  p.stick(hide,[0,1.312,-1.19],[0,1.073,-1.41],.168,.115,10)
  p.oval('#af7458',[0,1.044,-1.43],[.148,.097,.118],.4,10)
  p.oval(shade,[0,.985,-1.365],[.119,.061,.092])
  p.stick(trim,[0,1.5,-1.128],[0,1.259,-1.296],.031)
  for (const s of sides) {
    const base: Point = [s*.132,1.429,-1.088]
    const mid: Point = [s*.361,1.605,-1.048]
    const tip: Point = [s*.408,1.772,-1.099]
    p.stick('#c2915f',base,mid,.082,.048)
    p.stick('#704936',mid,tip,.051,.026)
    p.stick(black,tip,[s*.377,1.907,-1.159],.027,.002)
    p.stick(cloth,[s*.185,1.47,-1.079],[s*.259,1.527,-1.067],.082,.067)
    p.stick(gold,[s*.233,1.508,-1.072],[s*.252,1.522,-1.07],.074,.071)
    p.stick(shade,[s*.13,1.322,-1.069],[s*.395,1.234,-.991],.079,.016)
    p.stick('#c08065',[s*.18,1.32,-1.116],[s*.353,1.253,-1.049],.037,.008)
    p.oval(black,[s*.159,1.298,-1.261],[.032,.036,.033])
    p.oval('#fff2d0',[s*.171,1.313,-1.285],[.009,.01,.009],0,5)
    p.oval('#51332e',[s*.068,1.066,-1.524],[.029,.019,.016],0,6)
    p.stick(cloth,[s*.165,1.393,-1.233],[0,1.376,-1.336],.025)
    p.stick(wood,[s*.201,1.39,-1.095],[s*.162,1.087,-1.391],.016)
    p.stick(cloth,[s*.16,1.087,-1.39],[0,1.151,-1.463],.019)
    p.oval(gold,[s*.164,1.097,-1.384],[.026,.027,.027],0,6)
  }
  p.oval(gold,[0,1.371,-1.347],[.056,.062,.022])
  p.oval(cloth,[0,1.375,-1.365],[.028,.038,.016])
  return p.geometry(1.268,-.94)
}

function tail({ shade }: Coat) {
  const p = new Part()
  p.stick(shade,[0,0,0],[0,-.222,.135],.035,.024)
  p.stick(shade,[0,-.218,.134],[0,-.642,.184],.024,.018)
  p.stick('#533936',[0,-.59,.173],[0,-.765,.159],.027,.049)
  p.stick('#392d2a',[0,-.754,.16],[0,-.857,.134],.049,.008)
  return p.geometry()
}

const upperLength = .495, lowerLength = .475
function limbs({ hide, shade, face }: Coat) {
  const parts = [new Part(), new Part(), new Part(), new Part()]
  const [fore, rear, shin, hoof] = parts
  fore.stick(hide,[0,.021,0],[0,-upperLength,0],.114,.061)
  fore.oval(hide,[0,-.115,0],[.118,.21,.123])
  rear.oval(hide,[0,-.079,-.035],[.141,.236,.165],.21)
  rear.stick(hide,[0,-.115,-.036],[0,-upperLength,0],.121,.057)
  shin.oval(face,[0,0,0],[.068,.082,.07])
  shin.stick(face,[0,0,0],[0,-lowerLength,0],.058,.037)
  shin.stick(shade,[0,-.34,0],[0,-lowerLength,0],.045,.049)
  shin.oval(shade,[0,-.422,0],[.054,.065,.055])
  for (const s of sides)
    hoof.stick('#493632',[s*.034,-.085,-.031],[s*.025,.018,0],.044,.031,6)
  return parts.map(p => p.geometry())
}

// Ách gỗ nối đôi bò với thanh kéo giữa và bàn bừa phía sau.
function rigging({ cloth, trim }: Coat, p: Part) {
  p.stick(wood,[-1.236,1.435,-.783],[1.236,1.435,-.783],.065,.065,10)
  p.stick(wood,[0,1.455,-.77],[0,.125,2.27],.055,.078,8)
  for (const s of sides) {
    p.stick(wood,[0,.435,1.535],[s*.774,.119,2.295],.042)
    p.box('#633b2c',[s*.677,.109,2.27],[.136,.124,.495])
    p.stick(trim,[1.1*s,1.435,-.783],[1.233*s,1.435,-.783],.072)
    p.oval(gold,[1.235*s,1.435,-.783],[.043,.073,.074])
    for (const x of [.073,.317,.898]) {
      p.stick(rope,[s*(x-.05),1.435,-.783],[s*(x+.05),1.435,-.783],.072)
      p.stick(cloth,[s*(x-.028),1.435,-.783],[s*(x+.028),1.435,-.783],.075)
      if (x>.1) p.stick(wood,[s*x,1.487,-.783],[s*x,1.01,-.822],.023)
    }
    // Tua trang trí hai đầu ách.
    p.oval(cloth,[1.071*s,1.389,-.784],[.067,.067,.067])
    p.stick(cloth,[s*1.071,1.395,-.78],[s*1.106,1.086,-.672],.018,.053)
    p.stick(gold,[s*1.101,1.126,-.687],[s*1.105,1.102,-.68],.052,.055)
    p.stick('#663b29',[s*.317,1.43,-.783],[s*.23,1.107,1.725],.011)
  }
  for (let i=0;i<3;i++) p.box(i===1 ? '#c48847' : '#a26134',[0,.147,2.109+.161*i],[1.924,.088,.149])
  for (let i=-7;i<=7;i++) p.stick('#643c2a',[i*.125,.154,2.133],[i*.125,-.042,2.22],.022,.015)
  p.box(cloth,[0,.153,2.518],[1.92,.093,.025])
  for (const s of sides) p.box(trim,[s*.814,.155,2.534],[.082,.097,.01])
  return p.geometry()
}

function driver({ cloth, trim, dark }: Coat) {
  const legs = new Part(), body = new Part(), scarf = new Part()
  const pants = '#20374a', cream = '#ffebbd'
  for (const s of sides) {
    const hip: Point = [s*.105,.827,driverZ]
    const knee: Point = [s*.215,.56,driverZ-.22+s*.076]
    const ankle: Point = [s*.272,.288,driverZ+s*.09]
    legs.stick(pants,hip,knee,.126,.096)
    legs.oval(pants,knee,[.102,.105,.104])
    legs.stick(pants,knee,ankle,.092,.067)
    legs.stick('#376379',[s*.25,.383,driverZ-.081+s*.086],[s*.257,.348,driverZ-.047+s*.087],.084)
    legs.oval('#563732',[ankle[0],.236,ankle[2]-.041],[.081,.058,.138])
    const shoulder: Point = [s*.201,1.223,2.129]
    const elbow: Point = [s*.319,1.063,1.948]
    const hand: Point = [s*.23,1.107,1.725]
    body.stick(cream,shoulder,elbow,.103,.081)
    body.oval(cream,shoulder,[.112,.106,.108])
    body.stick(skin,elbow,hand,.071,.046)
    body.oval(skin,hand,[.057,.069,.061])
    body.oval(trim,elbow,[.086,.085,.084])
    body.stick(dark,[s*.244,1.102,1.77],[s*.258,1.093,1.8],.059)
  }
  legs.oval(pants,[0,.8,driverZ],[.221,.121,.153])
  body.stick(cloth,[0,.786,2.315],[0,1.239,2.136],.204,.233,12)
  body.stick(dark,[0,.842,2.289],[0,.908,2.263],.218,.221,12)
  body.stick(trim,[0,.864,2.283],[0,.884,2.273],.222,.223,12)
  body.stick(skin,[0,1.202,2.143],[0,1.357,2.091],.093)
  body.oval(trim,[0,1.279,2.146],[.206,.081,.195])
  // Viền áo và biểu tượng hai đỉnh núi trên lưng.
  for (const s of sides) {
    body.stick(dark,[s*.172,1.216,2.288],[s*.145,.927,2.419],.023)
    body.stick(trim,[s*.115,1.021,2.469],[s*.046,1.124,2.423],.015)
    body.stick(trim,[s*.046,1.124,2.423],[0,1.053,2.456],.015)
    body.stick(trim,[s*.1,.982,2.487],[0,.982,2.496],.009)
  }
  body.oval(gold,[0,1.165,2.422],[.025,.025,.014])
  body.oval(skin,[0,1.463,2.061],[.163,.183,.158],-.18,12)
  body.oval(black,[0,1.49,2.122],[.18,.182,.148],-.23,10)
  for (const s of sides) {
    body.oval(skin,[s*.159,1.439,2.068],[.03,.044,.034])
    body.oval(black,[s*.069,1.464,1.922],[.013,.02,.011],0,6)
    body.stick(cloth,[s*.193,1.584,2.04],[s*.089,1.331,1.976],.011)
  }
  body.oval('#ad5036',[0,1.386,1.918],[.03,.007,.01])
  body.stick(dark,[0,1.534,2.078],[0,1.558,2.078],.371,.37,24)
  body.stick('#efb660',[0,1.556,2.078],[0,1.788,2.078],.371,.013,24)
  for (const r of [.122,.207,.29,.349]) {
    const y = 1.556 + (.371-r)*.648
    body.stick('#d28c40',[0,y,2.078],[0,y+.005,2.078],r+.003,r-.004,24)
  }
  body.stick(trim,[0,1.763,2.078],[0,1.802,2.078],.056,.015,16)
  for (const s of sides) {
    scarf.stick(cloth,[0,0,0],[s*.081,-.052,.291],.029,.045)
    scarf.stick(trim,[s*.069,-.045,.258],[s*.075,-.048,.276],.046)
  }
  return { legs, body:body.geometry(.817,driverZ), scarf:scarf.geometry() }
}

function buildTeam(rival: boolean) {
  const coat: Coat = rival
    ? { hide:'#d69359', shade:'#884a2d', face:'#bf7441', cloth:'#1386a4', trim:'#a2edee', dark:'#183c5b' }
    : { hide:'#fff1cc', shade:'#d3ae80', face:'#ebd5ad', cloth:'#da3723', trim:'#ffcc46', dark:'#842720' }
  const root = new Group()
  const material = new MeshStandardMaterial({ vertexColors:true, roughness:.92 })
  const attach = (parent: Object3D, geometry: BufferGeometry, position: Point) => {
    const mesh = new Mesh(geometry,material)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.position.set(...position)
    parent.add(mesh)
    return mesh
  }
  const putBody = pair(root,torso(coat),material,2.3)
  const putFace = pair(root,head(coat),material,2.8)
  const putTail = pair(root,tail(coat),material,2.6)
  const cattle = sides.map(side => ({
    body:joint(offset*side,1.04,0), face:joint(0,.228,-.94), tailMesh:joint(0,.269,.724),
  }))
  const [fore, rear, shins, hooves] = limbs(coat).map((g,i) => {
    const mesh = new InstancedMesh(g, material, i<2?4:8)
    mesh.castShadow = mesh.receiveShadow = true
    // Ma trận đổi mỗi khung hình, dùng giới hạn chung bao trọn cả hai con bò.
    mesh.instanceMatrix.setUsage(DynamicDrawUsage)
    mesh.boundingSphere = new Sphere(new Vector3(0,.64,0),1.85)
    root.add(mesh)
    return mesh
  })
  const rider = driver(coat)
  // Hai chân người điều khiển đứng cố định trên bừa, có thể gộp vào cùng lưới.
  const harrow = attach(root, rigging(coat,rider.legs), [0,0,0])
  const driverBody = attach(harrow,rider.body,[0,.817,driverZ])
  const scarf = attach(driverBody,rider.scarf,[-.15,.451,.004])
  const mud = new InstancedMesh(new IcosahedronGeometry(1),new MeshStandardMaterial({roughness:1}),48)
  mud.instanceMatrix.setUsage(DynamicDrawUsage)
  mud.frustumCulled = false
  mud.count = 0
  root.add(mud)
  const drops = Array.from({length:48}, (_,i) => {
    mud.setColorAt(i,new Color(['#84482b','#dca463','#a5693d','#f4c687'][i%4]))
    return {x:0, y:0, z:0, vx:0, vy:0, vz:0, radius:0}
  })
  const pose = new Object3D()
  function place(batch: InstancedMesh, i:number, x:number, y:number, z:number, angle:number, scale=1) {
    pose.position.set(x,y,z)
    pose.scale.set(1,scale,1)
    pose.rotation.set(angle,0,0)
    pose.updateMatrix()
    batch.setMatrixAt(i,pose.matrix)
  }
  let nextDrop = 0
  function splash(x:number, z:number, pace:number) {
    for (let k=0;k<3;k++) {
      const a = drops[nextDrop]
      nextDrop = (nextDrop+1) % drops.length
      a.x=x
      a.y=.04
      a.z=z
      a.vx=(Math.random()-.5)*3
      a.vy=(1.2 + Math.random()*2.15)*(.56+.44*pace)
      a.vz=1+Math.random()*1.5
      a.radius=.02+Math.random()*.04
    }
  }
  function animateMud(dt:number, speed:number) {
    let count = 0
    for (const a of drops) {
      if (a.y<=0) continue
      a.x += dt*a.vx
      a.y += dt*a.vy - 4.905*dt*dt
      a.vy -= dt*9.81
      a.z += dt*(speed+a.vz)
      pose.position.set(a.x,a.y,a.z)
      pose.rotation.set(-.69,0,0)
      pose.scale.set(a.radius*.82,a.radius,a.radius*1.63)
      pose.updateMatrix()
      mud.setMatrixAt(count++,pose.matrix)
    }
    mud.count=count
    if (count) mud.instanceMatrix.needsUpdate=true
  }

  // Giai đoạn trụ ngắn dần khi tăng tốc. Hai chân sau đạp trước, sau đó hai chân trước
  // tiếp đất. Giải góc của hai đoạn chân từ vị trí móng để giữ móng trên mặt ruộng.
  const previous = new Float32Array(8)
  let phase = rival ? .42 : 0, clock = rival ? 2.1 : 0
  function animate(speed:number,dt:number) {
    const stride = Math.min(speed/1.4,1)
    const run = MathUtils.smoothstep(speed,2,8)
    const rate = (.92 + .124*speed)*stride
    const contact = speed>0 ? Math.min(.5, .92*rate/speed) : .5
    const reach = rate>0 ? Math.min(.46,.5*speed*contact/rate) * stride : 0
    clock += dt
    phase = (phase+rate*dt)%1
    for (let i=0;i<2;i++) {
      const { body, face, tailMesh } = cattle[i]
      const cycle = phase + i*.063
      const angle = tau*cycle
      const bob = .004*Math.sin(2.42*clock+i)-stride*(.018+.026*run)*Math.cos(2*angle-1.8)
      const pitch = .067 * run * Math.sin(angle-.8)
      body.position.y = 1.04+bob
      body.rotation.x = pitch
      face.rotation.x = .04*Math.sin(1.76*clock+i)+stride*(.082*Math.sin(angle+.3)-.078)
      face.rotation.y = .043*Math.cos(1.44*clock+i)
      tailMesh.rotation.x = -.24 - stride*(.42+.15*Math.sin(angle))
      tailMesh.rotation.z = .24*Math.sin(clock*3.67+i*1.9) + stride*.16*Math.sin(angle)
      const transform = putBody(i,body)
      putFace(i,face,transform)
      putTail(i,tailMesh,transform)
      for (let j=0;j<4;j++) {
        const front = j<2, sign = front ? 1 : -1
        const side = j%2, index = i*4+j
        const x = body.position.x+sides[side]*.192
        const z = front ? -.493 : .532
        const y = body.position.y-.104-z*Math.sin(pitch)
        const step = (cycle+1 - side*(.5-.354*run) - (front ? .25+.19*run : 0)) % 1
        const flight = Math.max(0,(step-contact)/(1-contact))
        const lift = Math.sin(flight*Math.PI)*stride
        const swing = flight ? -Math.cos(flight*Math.PI) : 1-2*step/contact
        const forward = reach*swing + lift*(front ? -.127 : .126)
        const toe = lift*(front ? -.91 : -.55)
        const ankle = .09+lift*(.151+.183*run)
        const dy = y-ankle
        const length = Math.hypot(dy,forward)
        const stretch = Math.max(1, length/(upperLength+lowerLength))
        const L = length/stretch
        const base = Math.atan2(forward,dy)
        const thigh = base+sign*Math.acos(Math.min(1,(L*L+upperLength**2-lowerLength**2)/(2*L*upperLength)))
        const shin = base-sign*Math.acos(Math.min(1,(L*L+lowerLength**2-upperLength**2)/(2*L*lowerLength)))
        place(front?fore:rear,i*2+side,x,y,z,thigh,stretch)
        place(shins,index,x,y-upperLength*stretch*Math.cos(thigh),z-upperLength*stretch*Math.sin(thigh),shin,stretch)
        place(hooves,index,x,ankle,z-forward,toe)
        if (speed>1 && previous[index]<contact && step>=contact) splash(x,z-forward,run)
        previous[index] = step
      }
    }
    fore.instanceMatrix.needsUpdate = rear.instanceMatrix.needsUpdate = true
    shins.instanceMatrix.needsUpdate = hooves.instanceMatrix.needsUpdate = true
    harrow.position.y = stride*.01*(1+Math.sin(tau*phase*3))
    driverBody.rotation.x = -.031 * Math.sin(clock*1.85) - stride*(.09 + .056*Math.sin(phase*tau*2))
    driverBody.rotation.z = .081*stride*Math.sin(phase*tau+.44)
    scarf.rotation.x = .36-.44*stride+.19*Math.sin(5*clock+phase*tau)
    scarf.rotation.y = -.31+.217*Math.cos(clock*6.12)
    animateMud(dt,speed)
  }
  animate(0,0)
  function dispose() {
    const seen = new Set<BufferGeometry>()
    root.traverse(child=>{
      if (child instanceof Mesh) seen.add(child.geometry)
      if (child instanceof InstancedMesh) child.dispose()
    })
    for (const g of seen) g.dispose()
    material.dispose()
    mud.material.dispose()
  }
  return { root, animate, dispose }
}

export function OxTeam({ rival, motion }: { rival: boolean; motion: Motion }) {
  const team = useMemo(() => buildTeam(rival), [rival])
  useEffect(() => team.dispose, [team])
  useFrame((_,delta) => {
    if (!motion.paused) team.animate(MathUtils.clamp(motion.speed,0,15),Math.min(delta,.1))
  })
  return <primitive object={team.root} />
}
````

### src/Paddies.tsx

````tsx
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  Box3, Color, DoubleSide, DynamicDrawUsage, Fog, Frustum, Group, InstancedBufferAttribute,
  InstancedMesh, Matrix4, Mesh, Object3D, Sphere, Vector3 as V,
} from 'three'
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

// Gộp chi tiết ở cuối để đổi tầm vẽ mà không thay lưới hay thêm lượt vẽ.
function layers(base: Batch, trim: Batch) {
  const simple = base.positions.length/3
  base.positions = base.positions.concat(trim.positions)
  base.colors = base.colors.concat(trim.colors)
  return { beds:base.geometry(), simple }
}

const cellSize = 8, columns = Math.ceil((152-20)/cellSize), rowsPerPlot = 4
const valuesPerPlant = 8

function paddyBeds(north: boolean) {
  const g = new Batch(), glints = new Batch(), blades = new Batch()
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
  if (north) ditch(20,143,152,144)
  else ditch(20,150,152,151)
  for (const z of north ? [116,129,143] : [151,165,178]) bank(point(20,z),point(152,z))
  const firstZ = north ? 116 : 151
  const cells = Array.from({length:columns*rowsPerPlot}, ():number[] => [])
  for (const [z1,z2,edges,types] of plots) {
    if (north !== (z1 < 147)) continue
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
          const sz = z + rnd()*.08, light = .83 + rnd()*.32
          const cell = Math.floor((sx-20)/cellSize) + columns*Math.floor((sz-firstZ)/cellSize)
          cells[cell].push(sx,sz,height,Math.cos(yaw),Math.sin(yaw),color.r*light,color.g*light,color.b*light)
          if (sprout || (row++ + i) % 3 === 0) {
            const root = point(sx,z)
            const edge = circle(yaw, sprout ? 0.059 : 0.1)
            const tip = point(sx,z,(sprout ? 0.77 : 0.62)*height)
            blades.face(root.clone().add(edge),root.clone().sub(edge),tip.addScaledVector(edge,1.7),color,scale)
            if (!sprout) blades.face(root.clone().add(edge),root.sub(edge),tip.addScaledVector(edge,-3.4),color,scale*0.95)
          }
        }
      }
    }
  }
  return { ...layers(g,blades), sparkles:glints.geometry(), firstZ, cells:cells.map(c=>new Float32Array(c)) }
}

function ricePlant(lite: boolean) {
  const g = new Batch(), rnd = randomSequence(4250)
  for (let i = 0; i < (lite ? 6 : 10); i++) {
    const a = i * 2.4
    const edge = circle(a+1.57,0.052)
    const root = circle(a,0.091)
    const end = circle(a,0.33 + rnd()*0.11,0.51 + rnd()*0.42)
    g.face(root.clone().add(edge),root.clone().sub(edge),end,new Color(0xb6fa8a),0.75 + rnd()*0.44)
  }
  for (let i = 0; i < (lite ? 2 : 3); i++) {
    const a = i * turn/(lite ? 2 : 3)
    const edge = circle(a+1.57,0.038), base = circle(a,0.096,0.06)
    const joint = circle(a,0.16,0.86 + rnd()*0.18)
    const grain = circle(a,0.27,joint.y-0.045)
    g.face(base.clone().add(edge),base.clone().sub(edge),joint,new Color(0xfcfdcc))
    quad(g,joint,grain.clone().add(edge),circle(a,0.34,joint.y-0.18),grain.clone().sub(edge),new Color(0xffedb1),1.48)
  }
  return g.geometry()
}

function Rice({ data, visible }: { data: ReturnType<typeof paddyBeds>; visible: boolean }) {
  const mesh = useRef<InstancedMesh>(null!)
  const quality = useGame(s => s.quality)
  const lite = quality === 'low'
  const radius = lite ? 10 : quality === 'medium' ? 14 : 18
  const geometry = useMemo(() => ricePlant(lite), [lite])
  const last = useRef(new V(Infinity,0,0))
  const previous = useRef(new V())
  const width = useRef(0)
  const capacity = Math.ceil(15*(radius+.7)**2)
  useEffect(() => () => geometry.dispose(), [geometry])
  useLayoutEffect(() => {
    last.current.x = Infinity
    const m = mesh.current
    m.instanceMatrix.setUsage(DynamicDrawUsage)
    m.instanceColor ??= new InstancedBufferAttribute(new Float32Array(capacity*3),3)
    m.instanceColor.setUsage(DynamicDrawUsage)
  }, [capacity, visible])
  useFrame(({camera}) => {
    if (!visible) return
    const p = camera.position, m = mesh.current
    const projection = camera.projectionMatrix.elements[0]
    const view = camera.matrixWorld.elements
    const facing = -(previous.current.x*view[8]+previous.current.y*view[9]+previous.current.z*view[10])
    if (last.current.distanceToSquared(p)<1.4 && facing>.99 && width.current===projection) return
    previous.current.set(-view[8],-view[9],-view[10])
    last.current.copy(p)
    width.current=projection
    const { cells, firstZ } = data
    const x1=Math.max(0,Math.floor((p.x-20-radius)/cellSize))
    const x2=Math.min(columns-1,Math.floor((p.x-20+radius)/cellSize))
    const z1=Math.max(0,Math.floor((p.z-firstZ-radius)/cellSize))
    const z2=Math.min(rowsPerPlot-1,Math.floor((p.z-firstZ+radius)/cellSize))
    const matrix=m.instanceMatrix.array, color=m.instanceColor!.array
    const dy=ground+.44-p.y
    // Chừa khoảng cho góc xoay và chuyển động giữa hai lần cập nhật.
    const slope=1/projection+.19
    let count = 0
    for (let iz=z1; iz<=z2; iz++) for (let ix=x1; ix<=x2; ix++) {
      const plants=cells[ix+iz*columns]
      for (let j=0; j<plants.length; j+=valuesPerPlant) {
        const dx=plants[j]-p.x, dz=plants[j+1]-p.z
        const d2=dx*dx+dz*dz
        if (d2>radius*radius) continue
        const depth=-(dx*view[8]+dy*view[9]+dz*view[10])
        if (depth < -2 || Math.abs(dx*view[0]+dy*view[1]+dz*view[2])>Math.max(0,depth)*slope+3) continue
        const fade = smooth(radius, radius*.6, Math.sqrt(d2))
        // Chỉ ghi góc xoay quanh trục Y, độ cao và vị trí lên ma trận đơn vị.
        const k=count*16
        matrix[k]=matrix[k+10]=plants[j+3]
        matrix[k+2]=-plants[j+4]
        matrix[k+8]=plants[j+4]
        matrix[k+5]=plants[j+2]*(.1+.9*fade)
        matrix[k+12]=plants[j]
        matrix[k+14]=plants[j+1]
        color[count*3]=plants[j+5]
        color[count*3+1]=plants[j+6]
        color[count*3+2]=plants[j+7]
        count++
      }
    }
    m.count = count
    m.visible = count>0
    if (!count) return
    for (const attr of [m.instanceMatrix, m.instanceColor!]) {
      attr.clearUpdateRanges()
      attr.addUpdateRange(0,count*attr.itemSize)
      attr.needsUpdate = true
    }
  })
  return <instancedMesh ref={mesh} args={[geometry,undefined,capacity]} frustumCulled={false} receiveShadow>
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

function details(race: boolean) {
  const g = new Batch(), trim = new Batch(), rnd = randomSequence(651)
  const grass = [new Color(0x799633),new Color(0xa4ba2d),new Color(0x396b2f)]
  const earth = new Color(0x876338)
  for (const {x,z} of palms) {
    if (race && z < 142) continue
    trim.clump(point(x,z),point(0.72,0.57,0.23),earth,rnd)
    for (let j = 0; j < 12; j++) {
      const a = j * 2.4, root = point(x,z).add(circle(a,0.22,0.1))
      const edge = circle(a+1.57,0.095)
      const tip = root.clone().add(circle(a,0.26,0.17 + rnd()*0.33))
      trim.face(root.clone().add(edge),root.sub(edge),tip,grass[j%3])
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
        trim.face(p.clone().add(edge),p.sub(edge),tip,grass[j%3])
      }
    }
  }
  for (const {x,z,side} of huts) {
    if (race && z < 142) continue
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
    if (race && z < 142) continue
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
    trim.clump(a,point(0.11,0.23,0.116),white,rnd)
    trim.clump(head,point(0.066,0.086,0.074),white,rnd)
    const neck = point(x,z+0.08*sign,0.6)
    trim.stem(a,neck,0.07,0.04,white,4)
    trim.stem(neck,head,0.04,0.05,white,4)
    trim.stem(head,point(x,z+0.52*sign,0.69),0.039,0.003,new Color(0xe39317),4)
    for (const j of [-1,1]) trim.stem(a,point(x+0.054*j,z),0.012,0.008,grey,3)
  }
  return layers(g,trim)
}

// Giữ dáng thân và phiến lá hình quạt khi thân cây chỉ còn vài điểm ảnh.
function distantPalm() {
  const g = new Batch()
  const crown = circle(turn*randomSequence(170)(),6.6*.075,6.6)
  g.stem(point(0,0,-.38),crown,.161,.111,new Color(0x644532),5)
  const tint = [new Color(0x3b713b),new Color(0x4b7c31),new Color(0x558934)]
  for (let i=0;i<19;i++) {
    const yaw = i*2.39996, pitch = -1.06+2.6*i/19
    const dir = circle(yaw,Math.cos(pitch),Math.sin(pitch))
    const axis = circle(yaw+turn/4,.96)
    const tip = crown.clone().addScaledVector(dir,1.9)
    tip.y -= .22
    const base = crown.clone().addScaledVector(dir,.31)
    const side = crown.clone().addScaledVector(dir,1.4)
    side.y -= .26
    for (const sign of [-1,1]) {
      const edge = side.clone().addScaledVector(axis,sign)
      g.face(base,edge,tip,tint[i%3],.76+.03*i)
      g.face(crown,base,edge.clone().lerp(base,.78),tint[i%3])
    }
  }
  return g.geometry()
}

function PalmRows({ race }: { race: boolean }) {
  const near = useRef<InstancedMesh>(null!), far = useRef<InstancedMesh>(null!)
  const quality = useGame(s => s.quality)
  const detail = quality==='high' ? 100 : quality==='medium' ? 53 : 32
  const { full, lite, trees, frustum, frame } = useMemo(() => {
    const g = new Batch()
    palm(g,new V(),6.6,randomSequence(170),false)
    const trees = palms.map(({x,z,h,yaw})=>{
      const model = new Object3D()
      model.position.set(x,0,z)
      model.scale.setScalar(h/6.6)
      model.rotation.y = yaw
      model.updateMatrix()
      return { matrix:model.matrix, z, bounds:new Sphere(point(x,z,ground+h*.6),h*.76), lod:-1 }
    })
    return { full:g.geometry(), lite:distantPalm(), trees, frustum:new Frustum(), frame:new Matrix4() }
  }, [])
  useEffect(() => () => { full.dispose(); lite.dispose() }, [full,lite])
  useFrame(({camera,scene}) => {
    const fog = scene.fog instanceof Fog ? scene.fog.far : 205
    frustum.setFromProjectionMatrix(frame.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    let changed = false
    for (const tree of trees) {
      const d2 = tree.bounds.center.distanceToSquared(camera.position)
      const visible = !(race && tree.z<142) && d2<(fog+tree.bounds.radius)**2 &&
        ((quality!=='low' && d2<22*22) || frustum.intersectsSphere(tree.bounds))
      const lod = !visible ? 0 : d2<detail*detail ? 1 : 2
      if (lod===tree.lod) continue
      tree.lod = lod
      changed = true
    }
    if (!changed) return
    const first=near.current, second=far.current
    first.count=second.count=0
    for (const {lod,matrix} of trees) {
      if (lod===1) first.setMatrixAt(first.count++,matrix)
      if (lod===2) second.setMatrixAt(second.count++,matrix)
    }
    first.visible = !!first.count
    second.visible = !!second.count
    first.instanceMatrix.needsUpdate = second.instanceMatrix.needsUpdate = true
  })
  return <>
    <instancedMesh ref={near} args={[full,undefined,palms.length]} frustumCulled={false} castShadow receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </instancedMesh>
    <instancedMesh ref={far} args={[lite,undefined,palms.length]} frustumCulled={false}>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </instancedMesh>
  </>
}

// Ruộng mùa nước nổi và sân bừa dùng chung mặt nước phẳng, khác màu bùn,
// hướng gợn và thảm cây. Các dải màu chạy dọc hướng đua trên trục X.
function waterBed(north: boolean, race: boolean) {
  const bed = new Batch(), light = new Batch(), trim = new Batch()
  const rand = randomSequence(race ? 777 : north ? 812 : 196)
  const level = race ? .06 : .135
  const low = north ? 116 : 150, high = race ? 139 : north ? 144 : 178
  const base = new Color(race ? 0x996139 : 0x35847c)
  const pale = new Color(race ? 0xd6a978 : 0x77bfac)
  const white = new Color(race ? 0xffdfab : 0xe3fff5)
  const bank = new Color(0x779338)
  const at = (x: number, z: number, lift = 0) => point(x,z,level+lift)

  // Các ô lệch nhau nhưng mọi đỉnh đều nằm cùng cao độ.
  const rows = race ? 16 : 12
  let previous: V[] = []
  for (let j=0; j<=rows; j++) {
    const strip: V[] = []
    for (let i=0; i<=22; i++) {
      const x = 20+i*6 + (i===0 || i===22 ? 0 : (rand()-.5)*3.7)
      const z = low+(high-low)*j/rows + (j===0 || j===rows ? 0 : (rand()-.5)*1.13)
      strip.push(at(x,z))
      if (!j || !i) continue
      const center = Math.min(Math.abs(z-123),Math.abs(z-132))
      const depth = race ? .28+.43*smooth(.3,3.7,center) : .5+.23*Math.sin(i*.65+j)
      const tint = base.clone().lerp(pale,depth+rand()*.1)
      bed.face(previous[i-1],strip[i-1],strip[i],tint)
      bed.face(previous[i-1],strip[i],previous[i],tint,.92+rand()*.15)
    }
    previous = strip
  }
  // Bờ rìa không lấn ra đoạn đường khô giữa hai hàng thốt nốt.
  for (const z of [low, high])
    quad(bed,at(20,z),at(152,z),point(152,z),point(20,z),base)
  for (const x of [20,152])
    quad(bed,at(x,low),at(x,high),point(x,high),point(x,low),base)
  if (race) {
    quad(bed,at(20,139),at(20,139.3,.09),at(152,139.3,.09),at(152,139),bank)
    quad(bed,at(20,139.3,.09),point(20,143),point(152,143),at(152,139.3,.09),bank,.87)
    quad(bed,at(20,143),at(20,144),at(152,144),at(152,143),new Color(0x69ada5))
  }
  for (let i=0; i<580; i++) {
    const x = 21+rand()*130, z = low+.45+rand()*(high-low-.9)
    const length = Math.min(x-20,152-x,.31+rand()**2*(race ? 3.4 : 1.96))
    const w = .024+rand()*(race ? .093 : .07)
    const tint = i%3 === 0 ? base : pale
    const y = .003+rand()*.004
    const a = at(x-length,z,y), b = at(x+.21*length,z+w,y)
    const c = at(x+length,z+.014,y), d = at(x-.33*length,z-w,y)
    quad(bed,a,b,c,d,tint,.88+rand()*.21)
    if (i%2 === 0)
      light.face(at(x-.46*length,z,.012),at(x,z+.046,.012),at(x+.51*length,z,.012),white)
  }
  for (let i=0; i<68; i++) {
    const x = 21+rand()*130, z = low+.61+rand()*(high-low-1.22)
    const start = turn*rand(), r = .23+rand()*.36
    const p = (a:number, radius:number) => at(x+Math.cos(a)*radius,z+Math.sin(a)*radius,.013)
    for (let j=0; j<7; j++) {
      const a = start+.44*j
      quad(light,p(a,r),p(a,r+.034),p(a+.44,r+.027),p(a+.44,r),white,.68)
    }
  }

  if (!race) {
    const leaf = new Color(0x79ad41), reed = new Color(0x447c36), pollen = new Color(0xffcb48)
    const petals = [new Color(0xf79caa),new Color(0xffe0bb),new Color(0xf98fb2)]
    // Thủy sinh tụ thành đám, để lộ các khoảng nước và đàn cò trên ruộng.
    for (let i=0; i<89; i++) {
      const x = 21.1+rand()*129.8
      const z = i%3 ? (north ? high-1.33 : low+1.33) + (rand()-.5)*.58 : low+1.08+rand()*(high-low-2.16)
      for (let k=0; k<6; k++) {
        const center = at(x+(rand()-.5)*1.48,z+(rand()-.5)*1.05,.014+rand()*.022)
        const radius = .087+.159*rand()
        const tint = leaf.clone().lerp(reed,rand())
        for (let j=0; j<8; j++) {
          const a = turn*j/9 + k
          trim.face(center, center.clone().add(circle(a+.7,radius,.023)),
            center.clone().add(circle(a,radius,.023)),tint, .85+rand()*.25)
        }
        if (k===1 && i%2) {
          const bud = center.clone().add(point(0,0,.131))
          trim.stem(center,bud,.011,.008,reed,4)
          for (let j=0; j<7; j++) {
            const a = turn*j/7
            const edge = circle(a+1.57,.052)
            const mid = bud.clone().add(circle(a,.075,.036))
            quad(trim,bud,mid.clone().sub(edge),bud.clone().add(circle(a,.137,.136)),mid.add(edge),petals[j%3])
          }
          trim.clump(bud,point(.059,.059,.047),pollen,rand)
        }
      }
      if (i%3===1) continue
      for (let k=0; k<20; k++) {
        const a = k*2.4, p = at(x,z,-.05).add(circle(a,.27*rand()))
        const tip = p.clone().add(circle(a,.149+rand()*.42,.24+rand()*.62))
        const wing = circle(a+1.57,.038)
        trim.face(p.clone().add(wing),p.clone().sub(wing),tip,k%3===0 ? leaf : reed, .76+rand()*.53)
        if (k%9===0) trim.stem(tip,tip.clone().add(circle(a,.037,.126)),.017,.011,pollen,4)
      }
    }
  }
  return { ...layers(bed,trim), sparkles:light.geometry() }
}

function Surface({ data, visible, north }: { data: ReturnType<typeof waterBed>; visible: boolean; north: boolean }) {
  const quality = useGame(s => s.quality)
  const detail = quality === 'low' ? 36 : quality === 'medium' ? 56 : 95
  const glints = useRef<Mesh>(null!)
  useEffect(() => () => {
    data.beds.dispose()
    data.sparkles.dispose()
  },[data])
  useFrame(({camera,clock}) => {
    if (!visible) return
    const {x,z} = camera.position
    const d2 = Math.max(0,Math.abs(x-86)-66)**2+Math.max(0,Math.abs(z-(north?130:164))-14)**2
    data.beds.setDrawRange(0,d2<detail*detail ? Infinity : data.simple)
    glints.current.visible = d2<Math.min(70,detail)**2
    if (glints.current.visible) glints.current.position.x = Math.sin(clock.elapsedTime*1.2)*.13
  })
  return <group visible={visible}>
    <mesh geometry={data.beds} receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </mesh>
    <mesh ref={glints} geometry={data.sparkles}>
      <meshBasicMaterial vertexColors side={DoubleSide} transparent opacity={.57} depthWrite={false} forceSinglePass />
    </mesh>
  </group>
}

function Flooded({ north, race }: { north: boolean; race: boolean }) {
  const data = useMemo(() => waterBed(north,race), [north,race])
  return <Surface data={data} visible north={north} />
}

function Plot({ north, flood, race }: { north: boolean; flood: boolean; race: boolean }) {
  // Giữ sẵn hàng lúa để ra khỏi cuộc đua không phải tạo lại từng bụi.
  const dry = useMemo(() => paddyBeds(north), [north])
  return <>
    <Surface data={dry} north={north} visible={!flood && !race} />
    <group visible={!flood && !race}>
      <Rice data={dry} visible={!flood && !race} />
    </group>
    {(race || flood) && <Flooded north={north} race={race} />}
  </>
}

export function Paddies() {
  const root = useRef<Group>(null!)
  const race = useGame(s => s.mode === 'race')
  const flood = useGame(s => s.season === 'flood')
  const quality = useGame(s => s.quality)
  const buildings = useMemo(() => details(race), [race])
  const view = useMemo(() => new Frustum(), [])
  const frame = useMemo(() => new Matrix4(), [])
  const bounds = useMemo(() => new Box3(point(15,111,ground-1),point(157,183,ground+13)), [])
  useEffect(() => () => buildings.beds.dispose(), [buildings])
  useFrame(({ camera,scene }) => {
    const {x,z} = camera.position
    const d2 = Math.max(0,Math.abs(x-86)-66)**2 + Math.max(0,Math.abs(z-147)-31)**2
    const far = scene.fog instanceof Fog ? scene.fog.far : 205
    const detail = quality === 'low' ? 33 : quality === 'medium' ? 48 : 89
    root.current.visible = d2 < far*far && (d2<22*22 ||
      view.setFromProjectionMatrix(frame.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)).intersectsBox(bounds))
    buildings.beds.setDrawRange(0,d2 < detail*detail ? Infinity : buildings.simple)
  })
  return <group ref={root} position-y={ground}>
    <Plot north flood={flood} race={race} />
    <Plot north={false} flood={flood} race={false} />
    <mesh geometry={buildings.beds} castShadow receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </mesh>
    <PalmRows race={race} />
  </group>
}
````

### src/Panorama.tsx

````tsx
import { useId } from 'react'

// Màu trời, chân trời và vị trí mặt trời của từng tranh trong sổ tay.
const skies: Record<string, [string, string, number, number]> = {
  cam: ['#72b2ac', '#ffdb96', 213, 67],
  dai: ['#8fcac4', '#f4eeb1', 397, 47],
  coto: ['#63becb', '#fff1bf', 317, 63],
  tuong: ['#ecac9f', '#ffe1ad', 213, 66],
  nuoc: ['#db7756', '#ffdf86', 253, 84],
  nguho: ['#6aabb1', '#ffe2a1', 275, 44],
  ket: ['#80b8ad', '#f8d68b', 346, 60],
}

function Sky({ id, sky }: { id: string; sky: string }) {
  const [top, horizon, x, y] = skies[id]
  const dusk = id === 'nuoc'
  return <>
    <defs>
      <linearGradient id={sky} x2="0" y2="1">
        <stop stopColor={top} />
        <stop offset="1" stopColor={horizon} />
      </linearGradient>
    </defs>
    <path d="M0 0H600V200H0Z" fill={horizon} />
    <path d="M0 0H600V130H0Z" fill={`url(#${sky})`} />
    <g fill="#fff4c0">
      <circle cx={x} cy={y} r={54} opacity=".13" />
      <circle cx={x} cy={y} r={40} opacity=".21" />
      <circle cx={x} cy={y} r={dusk ? 32 : 26} />
      <path opacity=".54" d="M-5 26L48 24 72 18 93 21 132 20 151 25 213 28 128 30ZM385 37L441 33 462 26 490 28 515 22 565 31 605 30V40L466 38ZM298 17L335 13 360 16 403 17 316 19Z" />
      <path opacity=".65" d="M3 54L133 50 152 54 244 57 127 58ZM390 58L428 54 490 55 464 58ZM186 75L276 74 238 77Z" />
    </g>
    <g fill={dusk ? '#b5694c' : '#438085'}>
      <path opacity=".36" d="M0 81L61 36 94 46 133 69 152 65 209 97 243 83 270 90 320 72 341 73 358 59 419 88 476 64 521 71 561 41 600 49V127H0Z" />
      <path opacity=".6" d="M0 51L52 73 108 79 147 91 215 108 302 98 334 102 390 80 422 84 454 69 493 53 529 74 574 60 600 53V134H0Z" />
      <path opacity=".84" d="M0 78L77 62 105 88 138 89 194 109 248 112 320 119 388 102 455 97 503 78 544 79 600 51V135H0Z" />
    </g>
    <g fill="#184a47" transform={`translate(${x > 300 ? x-78 : x+76} ${Math.max(25,y-20)})`}>
      <path d="M-15 -4Q-7 -6 0 0Q6 -9 14 -8Q6 -6 1 4Q-4 -2 -15 -4ZM16 -14Q21 -15 25 -12Q30 -17 34 -16Q29 -14 25 -9Q22 -12 16 -14ZM-36 10Q-30 8 -26 12Q-22 5 -15 6Q-22 9 -26 15Q-31 11 -36 10Z" />
    </g>
  </>
}

function Water({ name, x }: { name: string; x: number }) {
  return <>
    <defs>
      <linearGradient id={name} x2="0" y2="1">
        <stop stopColor="#89cead" />
        <stop offset=".42" stopColor="#32aa99" />
        <stop offset="1" stopColor="#116771" />
      </linearGradient>
    </defs>
    <path fill={`url(#${name})`} d="M0 118H600V200H0Z" />
    <path fill="#125358" opacity=".4" d="M0 118H222L164 123 202 127 90 128 160 137 72 149 159 157 0 162ZM600 118H365L459 121 426 127 551 135 414 144 535 149 600 163Z" />
    <path fill="#fff6bd" opacity=".83" transform={`translate(${x} 120)`} d="M-38 0H35L16 2 28 4 -26 6 -15 3ZM-19 9L49 10 -41 13ZM-55 20L15 16 30 19ZM-6 27L55 25 38 28ZM-49 38L16 35 -16 39Z" />
    <path fill="#e5f6ce" opacity=".72" d="M28 144L165 142 99 145ZM159 130L227 129 178 131ZM380 134L455 131 426 134ZM181 164L267 163 217 166ZM322 175L422 172 398 175ZM292 189L396 187 351 191Z" />
  </>
}

function Grove({ x, y, size=1, pink=false }: { x: number; y: number; size?: number; pink?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path fill={pink ? '#ac5260' : '#164944'} d="M-54 0L-59 -17 -44 -35 -29 -32 -22 -51 -2 -57 14 -47 22 -29 34 -34 55 -19 51 1 32 11 -9 14Z" />
    <path fill={pink ? '#ea8987' : '#347256'} d="M-59 -17L-44 -35 -29 -32 -11 -11 -30 -5ZM-29 -32L-22 -51 -2 -57 14 -47 22 -29 1 -18ZM16 -20L34 -34 55 -19 41 -9Z" />
    <path fill={pink ? '#ffc1a6' : '#7e9f54'} d="M-29 -32L-22 -51 -2 -57 9 -50 -10 -38ZM-57 -19L-44 -35 -29 -32ZM16 -20L34 -34 44 -27Z" />
  </g>
}

function Tower({ x, y, scale }: { x: number; y: number; scale: number }) {
  return <g transform={`translate(${x} ${y})scale(${scale})`}>
    <path d="M-4 -93L0 -120 4 -93Z" fill="#874127"/>
    <circle cy="-109" r="3" fill="#ffca55" />
    {[5,4,3,2,1,0].map(i => <g key={i} transform={`translate(0 ${-i*16})scale(${1-.086*i} 1)`}>
      <path fill="#ffe6a5" d="M-22 -17H22V0H-22Z" />
      <path fill="#b46038" d="M7 -17H22V0H7Z" />
      <path fill="#763328" d="M-14 0V-8Q-11 -13 -8 -8V0ZM-3 0V-8Q0 -13 3 -8V0ZM11 0V-7Q14 -12 17 -7V0Z" />
      <path fill="#a03725" d="M-32 -20Q-27 -12 0 -25Q27 -12 32 -20L27 -13H-27Z" />
      <path fill="#f8a936" d="M-33 -22Q-27 -13 0 -24Q-28 -10 -33 -22ZM-30 -16H30L27 -14H-27Z" />
    </g>)}
  </g>
}

function PagodaHill() {
  return <>
    <path fill="#285d50" d="M0 79L102 96 170 127 267 137 397 121 494 97 600 86V200H0Z" />
    <path fill="#95b571" d="M0 115L128 131 199 149 347 123 397 111 600 111V200H0Z" />
    <Grove x={472} y={120} size={1.05} />
    <Grove x={307} y={129} size={.61} />
    <Tower x={326} y={128} scale={.57} />
    <Tower x={430} y={117} scale={.51} />
    <Tower x={379} y={124} scale={.91} />
    <path fill="#bd6735" d="M301 124L414 119 459 124V132H301Z" />
    <path fill="#ffda80" d="M305 124L414 119 453 123 345 128Z" />
    <path fill="#3a7756" d="M118 200L339 130 453 127 502 99 600 75V200Z" />
    <path fill="#e6a55a" d="M378 126L321 143 340 154 248 200H145L308 153 297 144Z" />
    <path fill="#ffdb83" d="M378 126L305 144 322 153 196 200H145L308 153 297 144Z" />
    <Grove x={65} y={163} size={1.63} />
    <Grove x={139} y={185} size={.76} />
    <Grove x={485} y={168} size={.83} />
    <Grove x={568} y={165} size={1.44} />
    <path fill="#103e3e" d="M0 136L89 161 110 181 195 200H0ZM298 200L427 163 552 152 600 135V200Z" />
  </>
}

function Herb({ x, y, scale }: { x: number; y: number; scale: number }) {
  return <g transform={`translate(${x} ${y})scale(${scale})`}>
    <path fill="#437841" d="M0 0Q-36 -8 -57 -50Q-25 -49 0 -5Q12 -55 54 -50Q38 -21 0 0ZM0 -9L-7 -80 -2 -78Z" />
    <path fill="#83ab48" d="M-57 -50L-4 -7Q-28 -48 -57 -50ZM0 -5L54 -50Q17 -51 0 -5Z" />
    <path fill="#ffbd4f" d="M-7 -71L-22 -91 -8 -84 -7 -107 1 -86 15 -98 6 -77 -4 -68Z" />
    <path fill="#e66932" d="M-7 -71L-16 -86 -7 -79 -1 -93 1 -79 8 -83 -3 -66Z" />
  </g>
}

function LongRidge() {
  return <>
    <path fill="#246256" d="M0 91L78 74 110 76 177 46 202 49 226 41 282 58 333 63 352 74 415 92 493 96 558 127H0Z" />
    <path fill="#609560" d="M0 91L78 74 110 76 177 46 202 49 226 41 282 58 333 63 352 74 415 92 303 75 224 53 153 71 116 89Z" />
    <path fill="#487f52" d="M72 124L177 46 148 83ZM157 125L226 41 216 86ZM260 94L267 55 313 75ZM313 75L415 92 491 125Z" />
    <path fill="#a9b954" d="M0 150L180 117 310 103 453 125 600 102V200H0Z" />
    <path fill="#759348" d="M0 155L152 124 305 126 200 135 0 200ZM293 200L432 134 600 110V200Z" />
    <path fill="#f7cc73" d="M135 200L328 146 246 124 302 104 261 123 378 146 250 200Z" />
    <Grove x={17} y={145} size={1.6} />
    <Grove x={544} y={137} size={1.23} />
    <path fill="#123f3a" d="M0 101L88 138 126 179 214 200H0ZM341 200L430 165 532 157 600 92V200Z" />
    <Herb x={42} y={218} scale={1.24} /><Herb x={118} y={214} scale={.71} />
    <Herb x={481} y={212} scale={.85} /><Herb x={553} y={210} scale={1.16} />
  </>
}

function Cliff({ mirror=false }: { mirror?: boolean }) {
  return <g transform={mirror ? 'translate(600 0) scale(-.78 1)' : undefined}>
    <path fill="#596160" d="M0 38L65 48 95 65 130 58 155 77 199 80 203 102 239 119 192 128 101 127 0 159Z" />
    <path fill="#c18d62" d="M0 38L65 48 95 65 53 70 61 118 19 136ZM94 67L130 58 155 77 127 83 125 109 110 125ZM156 92L199 80 203 102 194 126 182 112Z" />
    <path fill="#f2c182" d="M0 38L65 48 95 65 37 64ZM94 67L130 58 155 77 129 71ZM143 79L199 80 165 96Z" />
    <path fill="#8b755d" d="M0 81L37 64 61 118 50 147 0 163ZM78 137L88 100 110 125ZM127 83L155 77 182 112 161 128 143 119Z" />
    <path fill="#3c5351" d="M0 145L64 111 92 116 120 137 182 128 58 149 0 175ZM180 112L214 105 239 119 199 119Z" />
    <path fill="#e6ad70" d="M24 133L64 111 92 116 55 121ZM180 112L214 105 223 110Z" />
    <Grove x={13} y={50} size={.97} /><Grove x={116} y={65} size={.36} />
    <Grove x={166} y={81} size={.29} />
  </g>
}

function QuarryLake() {
  return <>
    <Cliff /><Cliff mirror />
    <path fill="#1e746b" d="M0 167L115 140 222 134 137 141 165 147 65 152 130 164 0 183ZM600 150L456 126 516 130 447 147 532 145 488 158 600 175Z" />
    <path fill="#15605c" d="M0 106L62 147 111 175 208 200H0ZM600 100L538 171 402 200H600Z" />
    <Grove x={53} y={170} size={1.11} /><Grove x={557} y={180} size={1.13} />
    <path fill="#f5b034" d="M0 182L19 168 62 162 87 184 114 177 139 200H0ZM482 200L500 173 529 172 542 183 586 152 600 158V200Z" />
    <path fill="#a94d2d" d="M0 182L62 162 34 184 90 180 139 200H0ZM482 200L529 172 542 183 600 158V200Z" />
  </>
}

function Lotus({ x, y, size }: { x: number; y: number; size: number }) {
  return <g transform={`translate(${x} ${y})scale(${size})`}>
    <path fill="#13544d" d="M-45 4Q-32 -11 32 -7L12 0 46 -3Q57 14 0 13Q-39 13 -45 4Z" />
    <path fill="#7aa95b" d="M-45 4Q-32 -11 32 -7L12 0 46 -3Q34 4 -45 4Z" />
    <path fill="#f6939d" d="M0 0Q-26 -5 -30 -23L-20 -18 -21 -34 -6 -25 0 -45 8 -24 22 -34 19 -17 31 -23Q28 -2 0 0Z" />
    <path fill="#ffe6cb" d="M0 -5Q-10 -14 -6 -25L0 -45 8 -24Q8 -16 0 -5ZM0 -1Q-12 -5 -21 -34Q-5 -23 0 -1ZM0 0Q3 -22 22 -34Q14 -10 0 0Z" />
    <path fill="#d84e6a" d="M0 0L-30 -23 -3 -10 0 -18 4 -10 31 -23 12 -3Z" />
  </g>
}

function BlossomPond() {
  return <>
    <path fill="#1b544c" d="M0 113L78 104 141 120 46 127 132 151 0 166ZM600 105L465 117 416 130 574 136 481 148 600 177Z" />
    <path fill="#493832" d="M498 130L527 74 473 45 364 59 408 45 313 34 450 32 497 31 532 49 558 0H600L554 64 573 135Z" />
    <path fill="#764236" d="M509 123L533 70 462 37 379 52 452 31 494 31 538 51 566 0H584L547 67Z" />
    <Grove x={462} y={23} pink size={1.18} /><Grove x={363} y={39} pink size={1.08} />
    <Grove x={302} y={46} pink size={.58} /><Grove x={441} y={65} pink size={.65} />
    <Grove x={581} y={66} pink size={1.48} /><Grove x={505} y={22} pink size={1.07} />
    <Grove x={15} y={67} pink size={1.61} /><Grove x={88} y={43} pink size={.92} />
    <path fill="#ffb3a4" d="M292 65Q307 67 298 74ZM374 98L381 87 384 92ZM341 149L356 147 348 152ZM108 105L115 90 119 100ZM225 163L243 161 231 166ZM311 113L326 112 320 117Z" />
    <path fill="#18584a" d="M0 138L54 173 116 200H0ZM425 200L510 161 600 147V200Z" />
    <Lotus x={302} y={136} size={.41} /><Lotus x={426} y={160} size={.79} />
    <Lotus x={146} y={177} size={1.09} /><Lotus x={74} y={190} size={.7} />
    <Lotus x={511} y={192} size={1.25} />
  </>
}

function Palm({ x, y, s }: { x: number; y: number; s: number }) {
  return <g fill="#283b31" transform={`translate(${x} ${y})scale(${s})`}>
    <path d="M-6 0Q1 -51 -2 -99H3Q7 -41 4 0Z" />
    {[0,38,74,116,150,213,250,291,325].map((a,i) =>
      <path key={a} transform={`translate(0 -97) rotate(${a}) scale(${i%3===0 ? 1 : .8})`}
        d="M0 0L-4 -12 -12 -18 -16 -30 -8 -24 -10 -34 -4 -30 -1 -41 4 -29 11 -36 9 -26 17 -28 9 -16 3 -11Z" />)}
    <path d="M-18 -104L0 -119 20 -101 12 -89 1 -80 -12 -90Z" />
  </g>
}

function PaddySunset() {
  return <>
    <path fill="#66522d" d="M0 88L166 117 250 123 371 109 438 112 600 74V143H0Z" />
    <path fill="#ffcc57" d="M0 123H600V200H0Z" />
    <path fill="#df8832" d="M0 139L132 133 55 122H0ZM226 124L116 159H0V148ZM263 125L292 159 427 159ZM391 127L566 153 600 129ZM130 200L279 151 355 179 270 200Z" />
    <path fill="#9a692b" d="M0 172L107 169 249 130 125 169 383 160 279 126 401 159 600 156 600 161 414 164 549 200H510L392 165 70 181 0 200Z" />
    <path fill="#fff199" d="M0 130L142 126H0ZM103 148L264 137 187 146ZM328 143L505 135 580 140ZM277 178L381 170 437 185 305 190Z" />
    <path fill="#47372a" d="M377 122V101L412 80 442 103V131H438V119H424V131H421V119H382V127H378Z" />
    <path fill="#9d4e25" d="M367 105L395 79 437 81 454 102H420L399 87 386 105Z" />
    <path fill="#ffd070" d="M401 108H407V116H401ZM388 106H395V112H388Z" />
    <Palm x={359} y={129} s={.41} /><Palm x={471} y={140} s={.79} />
    <Palm x={555} y={155} s={1.29} />
    <Palm x={196} y={137} s={.41} /><Palm x={141} y={147} s={.78} />
    <Palm x={65} y={163} s={1.29} />
    <path fill="#664922" d="M0 124L36 164 31 148 82 175 112 150 105 172 160 161 122 184 52 200H0ZM411 200L473 180 469 167 493 174 555 151 538 166 600 115V200Z" />
  </>
}

function Pool({ x, y, size }: { x: number; y: number; size: number }) {
  return <g transform={`translate(${x} ${y})scale(${size})`}>
    <path fill="#5e5740" d="M-49 -2L-38 -15 13 -19 34 -14 52 -2 45 13 -8 20 -44 12Z" />
    <path fill="#e5bf78" d="M-49 -2L-38 -15 13 -19 34 -14 52 -2 38 9 -9 14 -43 7Z" />
    <path fill="#145e66" d="M-39 -1L-28 -10 9 -13 32 -8 40 0 24 7 -6 10 -30 5Z" />
    <path fill="#48b498" d="M-36 2L-18 -5 18 -7 37 1 24 7 -6 10 -30 5Z" />
    <path fill="#fcf3b9" d="M-18 0L21 -3 11 0ZM-3 3L20 2 7 5ZM-15 -8L-13 -13 -11 -8 -6 -7 -11 -6 -13 -1 -15 -6 -20 -7Z" />
  </g>
}

function FivePools() {
  return <>
    <path fill="#436655" d="M0 89L94 69 147 93 299 114 420 84 531 87 600 73V190H0Z" />
    <path fill="#a98858" d="M0 114L78 87 190 114 269 105 305 94 383 104 479 98 551 114 600 89V200H0Z" />
    <path fill="#d6ac71" d="M64 129L190 114 269 105 305 94 383 104 489 117 423 131 344 126 296 139 154 146ZM133 187L237 149 350 140 427 145 560 175 451 171 378 189 206 191Z" />
    <path fill="#886447" d="M0 156L176 138 111 108 108 129 53 117ZM279 138L328 143 373 132 340 151 216 185 284 154ZM320 200L468 162 502 184 513 200Z" />
    <Pool x={161} y={121} size={.89} /><Pool x={295} y={112} size={.84} />
    <Pool x={425} y={123} size={1} /><Pool x={215} y={166} size={1.34} />
    <Pool x={374} y={163} size={1.41} />
    <Grove x={33} y={130} size={1.28} /><Grove x={562} y={128} size={1.37} />
    <path fill="#254a37" d="M0 111L64 146 133 176 160 200H0ZM421 200L511 160 527 128 600 112V200Z" />
    <Herb x={78} y={215} scale={.64} /><Herb x={530} y={214} scale={.78} />
  </>
}

function Trams({ mirror=false }: { mirror?: boolean }) {
  return <g transform={mirror ? 'translate(600 0)scale(-1 1)' : undefined}>
    <path fill="#326b53" d="M0 109L49 102 107 126 195 122 252 118 216 127 133 139 180 155 46 166 111 183 136 200H0Z" />
    <path fill="#90af4e" d="M19 128L89 135 205 123 253 118 196 131 135 137 95 151 162 158 21 166 112 179 144 200H19Z" />
    {[231,185,124,35].map((x, i) => <g key={x} transform={`translate(${x} ${121+i*17}) scale(${(.45+i*.36)*(mirror?1.08:1)})`}>
      <path fill="#74694b" d="M-12 0L-4 -14 -6 -57 -34 -88 -24 -86 -4 -67 -2 -99 5 -85 4 -56 26 -83 31 -80 5 -47 3 -12 14 3 0 -3Z" />
      <path fill="#dbca8e" d="M-4 -14L-6 -57 -34 -88 -3 -60 1 -10 -9 0ZM4 -56L26 -83 7 -56Z" />
      <Grove x={0} y={-80} size={1.03} />
      <Grove x={34} y={-70} size={.6} />
    </g>)}
    <path fill="#144a40" d="M0 105L20 163 45 144 36 173 88 143 60 180 99 173 134 200H0Z" />
  </g>
}

function ForestCanal() {
  return <>
    <path fill="#547a5f" d="M103 116L193 57 228 47 234 40 268 39 302 58 305 68 281 61 267 68 263 88 304 118Z" />
    <path fill="#8b9d63" d="M188 64L234 40 268 39 302 58 273 50 239 65 231 82 201 88Z" />
    <Trams /><Trams mirror />
    <path fill="#105458" opacity=".6" d="M195 159L374 156 427 171 380 167 404 177 273 174Z" />
    <path fill="#703c25" d="M206 141Q266 158 383 144L356 163 244 162Z" />
    <path fill="#db8b3e" d="M206 141Q266 158 383 144L375 151 254 154 219 149Z" />
    <path fill="#244c48" d="M303 148L294 133 298 117 303 110 312 111 314 121 327 138 325 147Z" />
    <path fill="#642e1c" d="M300 117L300 108 312 104 312 118Z" />
    <path fill="#ffdc87" d="M282 111L305 94 326 111Z" />
    <path fill="#e77237" d="M299 120L314 117 322 145 296 143Z" />
    <path d="M336 116L379 175M307 123L328 137 343 127" fill="none" stroke="#552e22" strokeWidth="3" />
    <path fill="#ffdf9c" d="M349 174L405 178 379 179ZM215 172L260 176 178 175Z" />
  </>
}

const landscapes = {
  cam: PagodaHill, dai: LongRidge, coto: QuarryLake, tuong: BlossomPond,
  nuoc: PaddySunset, nguho: FivePools, ket: ForestCanal,
}

export function Panorama({ id }: { id: string }) {
  const key = Object.hasOwn(landscapes, id) ? id as keyof typeof landscapes : 'cam'
  const uid = useId()
  const Scene = landscapes[key]
  return <svg viewBox="0 0 600 200" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true">
    <Sky id={key} sky={uid+'sky'} />
    {['coto','tuong','ket'].includes(key) && <Water name={uid+'water'} x={skies[key][2]} />}
    <Scene />
  </svg>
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
import { actionRange, closestSpot, people, spotById } from './story'
import { bikeRestricted, boatPosition, clamp, steer, type Mode } from './activities'
import { calendar, floodLevel } from './calendar'
import { Ride } from './Rides'
import { Traveler } from './Traveler'
import { footfall, motorSound } from './audio'
import { bounds, bridgeX, floorAt, heightAt, khmer, onDeck, post, start, statue, tower } from './terrain'
import { areaAt, deck, distance as separation, places } from './trails'
import { paddyObstacles } from './Paddies'
import { quarryObstacles } from './Quarry'
import { summitObstacles } from './Summits'
import { defaults, input, location, origin, useGame, view } from './game'
import { trunks } from './Flora'
import { ForestObstacles, railing } from './Scenery'

const radius = 0.315, half = 0.49, offset = radius + half
const spawnY = floorAt(origin.x,origin.z)
const spawn: [number, number, number] = [origin.x, spawnY + offset + .08, origin.z]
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
    {people.map(({role,position:{x,z}})=><CylinderCollider key={role} args={[.82,.26]} position={[x,floorAt(x,z)+.82,z]}/>)}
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
  const mode=useGame(s=>s.mode)
  const lastCamera=useMemo(()=>({pivot:new Vector3(Infinity,0,0),yaw:0,pitch:0,distance:0,range:0}),[])
  const { world, rapier } = useRapier()
  const body = useRef<RapierRigidBody>(null)
  const shape = useRef<RapierCollider>(null)
  const model = useRef<Group>(null)
  const shadow = useRef<ShadowType>(null!)
  const { drive, riding, motion, pivot, ray, velocity, controller, follow, sight, down } = useMemo(() => {
    const controller = world.createCharacterController(0.017)
    controller.enableSnapToGround(0.32)
    controller.setMaxSlopeClimbAngle(Math.PI * 0.29)
    controller.setMinSlopeSlideAngle(Math.PI * 0.30)
    return {
      controller, down:new rapier.Ray(new Vector3(),new Vector3(0,-1,0)), sight: new rapier.Ray(new Vector3(), new Vector3()), pivot: new Vector3(), ray: new Vector3(), velocity: new Vector3(),
      drive: { speed:0, heading:origin.yaw, mode:'foot' as Mode },
      riding: { speed:0, steer:0, throttle:0, pitch:0, paused:false },
      motion: { speed: 0, grounded: false, vertical: 0, paused: false, jumped: false },
      follow: { range: 5.6, y: spawnY, facing: -origin.yaw, coyote: 0, buffer: 0, ready: false },
    }
  }, [world, rapier])
  useEffect(() => () => { world.removeCharacterController(controller) }, [controller, world])

  useBeforePhysicsStep(() => {
    const player = body.current, collider = shape.current
    const state=useGame.getState()
    const {mode,waterway}=state
    if (!player || !collider || state.panel || mode==='race') return
    const water=calendar.season==='flood' ? floodLevel : 0
    if (mode!==drive.mode) {
      Object.assign(drive,{mode,speed:0,heading:view.yaw})
      Object.assign(riding,{speed:0,steer:0,throttle:0,pitch:0})
      velocity.set(0,0,0)
      follow.facing=-view.yaw
      motion.speed=follow.buffer=0
      motion.jumped=false
      if (mode==='bike') view.pitch=Math.max(view.pitch,.105)
    }
    if (input.reset || input.transfer) {
      const place = input.transfer
      const dest = place?.approach ?? start
      const look = place?.look ?? place
      const yaw = look ? Math.atan2(look.x-dest.x, dest.z-look.z) : 0
      const pitch = mode==='boat' ? .21 : place?.id === 'tapa' ? 0.155 : place?.kind === 'temple' ? -0.108 : defaults.pitch
      const y = mode==='boat' ? water : floorAt(dest.x,dest.z)
      input.reset = false
      input.transfer = null
      drive.heading=yaw
      drive.speed=0
      Object.assign(view, defaults, { yaw, pitch, distance:mode==='boat'?6.65:defaults.distance })
      Object.assign(follow, { y, range: defaults.distance, facing: -yaw, coyote: 0, buffer: 0 })
      velocity.set(0, 0, 0)
      const arrival = { ...dest, y:y + offset + (mode==='boat'?0:place ? 0.34 : 0.04) }
      player.setTranslation(arrival, true)
      player.setNextKinematicTranslation(arrival)
      motion.speed = 0
      motion.grounded = false
      motion.jumped = false
      return
    }
    const dt = 1 / 60
    const held = (a: string, b = '') => Number(input.keys.has(a) || input.keys.has(b))
    view.yaw += (held('KeyE') - held('KeyQ')) * 2.35 * dt
    const right = held('KeyD', 'ArrowRight') - held('KeyA', 'ArrowLeft') + input.stickX
    const forward = held('KeyW', 'ArrowUp') - held('KeyS', 'ArrowDown') - input.stickY
    const p = player.translation()
    if (mode==='foot') {
      const speed = (state.running ? 7 : 3.55) / Math.max(1, Math.hypot(right, forward))
      const sin = Math.sin(view.yaw), cos = Math.cos(view.yaw)
      const ax = (right * cos + forward * sin) * speed, az = (right * sin - forward * cos) * speed
      velocity.x = MathUtils.damp(velocity.x, ax, 19, dt)
      velocity.z = MathUtils.damp(velocity.z, az, 19, dt)
      if (ax || az) {
        const target = Math.atan2(-ax, -az) - follow.facing
        follow.facing += Math.atan2(Math.sin(target), Math.cos(target)) * 0.23
      }
    } else {
      const brake=input.action || input.keys.has('Space')
      const before=drive.heading
      steer(drive,mode,forward,right,brake,dt)
      riding.steer=clamp(right,-1,1)
      riding.throttle=brake ? 0 : clamp(forward,-1,1)
      follow.facing=-drive.heading
      view.yaw+=drive.heading-before
      if (Math.abs(drive.speed)>.4 && !held('KeyE','KeyQ')) {
        const diff=drive.heading-view.yaw
        view.yaw+=Math.atan2(Math.sin(diff),Math.cos(diff))*.055
      }
      if (mode==='boat') {
        const next=boatPosition(waterway,p,drive.heading,drive.speed*dt)
        player.setNextKinematicTranslation({...next,y:water+offset})
        motion.grounded=true
        motion.speed=separation(next,p)/dt
        return
      }
      const dx=Math.sin(drive.heading), dz=-Math.cos(drive.heading)
      velocity.x=dx*drive.speed
      velocity.z=dz*drive.speed
      const rise=heightAt(p.x+dx*.6,p.z+dz*.6)-heightAt(p.x-dx*.6,p.z-dz*.6)
      riding.pitch=MathUtils.damp(riding.pitch,clamp(Math.atan2(rise,1.2),-.76,.76),12,dt)
    }
    follow.coyote = motion.grounded ? 0.1 : follow.coyote - dt
    follow.buffer = input.jump ? 0.14 : follow.buffer - dt
    input.jump = false
    if (follow.coyote > 0 && follow.buffer > 0) {
      velocity.y = 7.25
      motion.jumped = true
      footfall('jump')
      follow.buffer = follow.coyote = 0
    } else velocity.y = motion.grounded ? -1.6 : Math.max(-28, velocity.y - 20 * dt)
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
    } else if (floorAt(p.x + delta.x, nextZ) < water+.24) {
      // Nếu nước dâng khi nhân vật đang ở sát mép, vẫn cho phép đi ngược lên bờ.
      const limit=Math.min(water+.24,floorAt(p.x,p.z))
      if (floorAt(p.x + delta.x, p.z) < limit) delta.x = 0
      if (floorAt(p.x + delta.x, nextZ) < limit) delta.z = 0
    }
    controller.computeColliderMovement(collider, delta)
    const step = controller.computedMovement()
    const x = MathUtils.clamp(p.x + step.x, bounds.west + 2, bounds.east - 2)
    const z = MathUtils.clamp(p.z + step.z, bounds.north + 2, bounds.south - 2)
    if (mode==='bike') {
      const notice=bikeRestricted({x,z})
      if (notice) {
        state.toggleRide()
        useGame.setState({notice})
        return
      }
    }
    player.setNextKinematicTranslation({ x, y: p.y + step.y, z })
    motion.grounded = controller.computedGrounded() && velocity.y <= 0
    if (motion.grounded && motion.jumped) {
      motion.jumped = false
      footfall('land')
    }
    motion.speed = Math.hypot(step.x, step.z) / dt
    motion.vertical = velocity.y
    if (p.y < -2 || !Number.isFinite(p.y)) input.reset = true
  })

  useFrame(({ camera }, frameTime) => {
    riding.paused = motion.paused = useGame.getState().panel !== null
    if (!model.current || motion.paused || mode==='race') return
    location.speed=riding.speed=motion.speed
    if (mode === 'bike') motorSound(riding.speed, riding.throttle)
    const dt = Math.min(frameTime, 0.08)
    model.current.rotation.y = follow.facing
    model.current.getWorldPosition(pivot)
    const { x, y, z } = pivot
    const jumpHeight = motion.grounded ? 0 : Math.max(0, y - floorAt(x,z))
    shadow.current.position.y = 0.033 - jumpHeight
    shadow.current.material.opacity = 0.53 / (1 + jumpHeight * 2)
    follow.y = MathUtils.damp(follow.y, y, motion.grounded ? 23 : 10, dt)
    const { yaw, pitch, distance } = view
    const altitude = (mode==='boat'?1.02:1.4) + distance * 0.144
    pivot.y = follow.y + altitude - Math.max(0, 4.6 - follow.range) * 0.23
    ray.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
    // Vật cản là tĩnh. Không dò lại cả tia khi người chơi đứng yên.
    if (lastCamera.pivot.distanceToSquared(pivot)>.000001 || lastCamera.yaw!==yaw ||
        lastCamera.pitch!==pitch || lastCamera.distance!==distance) {
      sight.origin=pivot
      sight.dir=ray
      const hit=world.castRay(sight,distance,true,rapier.QueryFilterFlags.ONLY_FIXED)
      const range=cameraRange(pivot,ray,hit?Math.max(1.1,hit.timeOfImpact-.26):distance)
      lastCamera.pivot.copy(pivot)
      Object.assign(lastCamera,{yaw,pitch,distance,range})
    }
    follow.range=Math.min(lastCamera.range,MathUtils.damp(follow.range,lastCamera.range,10,dt))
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
    if (state.mode==='boat') return
    if (state.visited.length < places.length) {
      const nearby = places.filter(p=>!state.visited.includes(p.id) && separation(p,location) < 3)
      if (nearby.length) state.visit(nearby.map(p=>p.id))
    }
    const current=useGame.getState()
    if (current.target!==state.target || current.panel) return
    const nearest=current.mode==='foot'?closestSpot(current,location,current.target.id)?.id ?? null:null
    if (current.nearby!==nearest) useGame.setState({nearby:nearest})
    const reached=meters < (current.tracked && spotById[current.target.id] ? actionRange : 3)
    if (reached!==current.reached) useGame.setState({reached})
  })
  return <RigidBody ref={body} position={spawn} type="kinematicPosition" colliders={false}>
    <CapsuleCollider ref={shape} args={[half, radius]} />
    <group ref={model} position-y={-offset} visible={mode!=='race'}>
      {mode==='foot' ? <Traveler motion={motion} onStep={() => footfall('step', motion.speed)} /> :
        mode!=='race' && <Ride mode={mode} motion={riding}/>}
      <Shadow ref={shadow} visible={mode!=='boat'} position-y={0.033} scale={[1.1, 0.8, 1]} color="#39200d" opacity={0.53} />
    </group>
  </RigidBody>
}
````

### src/Quarry.tsx

````tsx
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BufferGeometry, Color, DoubleSide, Fog, Float32BufferAttribute, Group, IcosahedronGeometry,
  Mesh, type MeshLambertMaterial,
} from 'three'
import { floodLevel } from './calendar'
import { useGame } from './game'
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
  g.computeVertexNormals()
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
  const flood = useGame(s => s.season === 'flood')
  const level = flood ? floodLevel : 0
  const group = useRef<Group>(null!)
  const ripples = useRef<Mesh<BufferGeometry,MeshLambertMaterial>>(null!)
  const reeds = useRef<Mesh>(null!)
  useFrame(({camera,clock,scene})=>{
    const d=(camera.position.x-cx)**2+(camera.position.z-cz)**2
    group.current.visible = d < (scene.fog instanceof Fog ? scene.fog.far+40 : 240)**2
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
    <mesh geometry={water} position-y={level} receiveShadow>
      <meshLambertMaterial vertexColors color={flood ? '#c0eaff' : '#fff'} />
    </mesh>
    <mesh geometry={stone} receiveShadow castShadow><meshLambertMaterial vertexColors side={DoubleSide} /></mesh>
    <mesh geometry={plants} ref={reeds}><meshLambertMaterial vertexColors side={DoubleSide} /></mesh>
    <mesh geometry={glints} ref={ripples} position-y={level} receiveShadow>
      <meshLambertMaterial vertexColors transparent depthWrite={false} />
    </mesh>
  </group>
}
````

### src/Race.tsx

````tsx
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useBeforePhysicsStep } from '@react-three/rapier'
import {
  BoxGeometry, CanvasTexture, Color, DoubleSide, Fog, Group, InstancedMesh, Matrix4, Mesh,
  SRGBColorSpace, Vector3 as V,
} from 'three'
import { gates, heat, playerLane, raceLength, raceStart, raceStep, rivalLane } from './activities'
import { input, location, useGame } from './game'
import { randomSequence } from './terrain'
import { Batch } from './Flora'
import { OxTeam } from './OxTeam'

const floor=2.26, end=raceStart+raceLength, mid=(playerLane+rivalLane)/2
const gold=new Color('#ffbd28'), bamboo=new Color('#966334'), red=new Color('#e53922')
const colors=[red,gold,new Color('#108780'),new Color('#e96926'),new Color('#f6ecc2')]

// Xếp lưới khán giả theo chiều chạy. Mỗi khung hình chỉ cần đổi khoảng đỉnh được vẽ.
function crowd(sections: Batch[]) {
  const all = new Batch(), offsets = [0]
  for (const section of sections) {
    all.positions.push(...section.positions)
    all.colors.push(...section.colors)
    offsets.push(all.positions.length/3)
  }
  const geometry=all.geometry()
  function span(first:number, last:number) {
    const count = offsets[last]-offsets[first]
    geometry.setDrawRange(offsets[first],count)
    return count>0
  }
  return { geometry, span }
}

function festival() {
  const g=new Batch(), rnd=randomSequence(652)
  const full=Array.from({length:16},()=>new Batch()), far=Array.from({length:16},()=>new Batch())
  const pants=new Color('#3c4858'), skin=new Color('#ba7044'), straw=new Color('#f1cc85'), palm=new Color('#d8965e')
  for (const z of [117,mid,138]) {
    const outer=z!==mid
    for (let i=0;i<=16;i++) {
      const x=22+8*i
      const high=outer && i%2===0
      const h=high?4.3:.92
      g.stem(new V(x,-.15,z),new V(x,h,z),.074,.045,bamboo)
      g.stem(new V(x,h-.18,z),new V(x,h+.05,z),.068,.068,red)
      if (i===16) break
      g.stem(new V(x,.68,z),new V(x+8,.68,z),.026,.026,colors[4])
      if (high) {
        const top=(k:number)=>new V(x+k,4.16-.015*k*(16-k),z)
        for (let k=0;k<16;k++) {
          const a=top(k), b=top(k+1)
          g.stem(a,b,.018,.018,bamboo,3)
          const tip=top(k+.66)
          tip.y-=.82+rnd()*.36
          tip.z+=.22
          g.face(a,b,tip,colors[(k+i)%5])
        }
      }
      if (!outer || rnd()<.2) continue
      for (let k=0;k<5;k++) {
        const px=x+1+1.3*k, pz=z+(z<mid?-1:1)*(1.2+rnd()*.85)
        const h=1.36+rnd()*.4, shirt=colors[Math.floor(rnd()*5)]
        const near=full[i], lite=far[i]
        const feet=new V(px,-.05,pz), hips=new V(px,.78,pz), chest=new V(px,.7,pz)
        const shoulder=new V(px,h-.18,pz), face=new V(px,h,pz)
        const brim=new V(px,h+.12,pz), tip=new V(px,h+.41,pz)
        near.stem(feet,hips,.23,.17,pants)
        near.stem(chest,shoulder,.25,.255,shirt)
        near.clump(face,new V(.17,.21,.17),skin,rnd)
        near.stem(brim,tip,.4,.02,straw)
        lite.stem(feet,hips,.23,.17,pants,3)
        lite.stem(chest,shoulder,.25,.255,shirt,4)
        lite.stem(shoulder,brim,.145,.171,skin,3)
        lite.stem(brim,tip,.4,.02,straw,4)
        for (const side of [-1,1]) {
          const hand=new V(px+.39*side,h-.44+rnd()*.85,pz+.03)
          const arm=new V(px,h-.34,pz)
          near.stem(arm,hand,.087,.065,shirt)
          near.clump(hand,new V(.075,.091,.078),palm,rnd)
          lite.stem(arm,hand,.087,.065,shirt,3)
        }
      }
    }
  }
  for (const z of [117,138]) {
    g.stem(new V(end,0,z),new V(end,6.8,z),.235,.175,red)
    for (let y=1;y<7;y++) g.stem(new V(end,y,z),new V(end,y+.2,z),.25,.25,gold)
  }
  g.stem(new V(end,6.1,116),new V(end,6.1,139),.18,.18,bamboo)
  for (let j=0;j<42;j++) for (let i=0;i<2;i++) {
    const corner=(a:number,b:number)=>new V(end+(i+a)*.5,.025,117+(j+b)*.5)
    const c=(i+j)%2?new Color('#1a392d'):colors[4]
    g.face(corner(0,0),corner(0,1),corner(1,0),c)
    g.face(corner(0,1),corner(1,1),corner(1,0),c)
  }
  return { field:g.geometry(), near:crowd(full), far:crowd(far) }
}

function finishSign() {
  const canvas=document.createElement('canvas')
  canvas.width=1024
  canvas.height=128
  const ctx=canvas.getContext('2d')!
  ctx.fillStyle='#a82518'
  ctx.fillRect(0,0,1024,128)
  ctx.strokeStyle=ctx.fillStyle='#ffe387'
  ctx.lineWidth=5
  ctx.strokeRect(6,6,1012,116)
  ctx.font='bold 64px "Be Vietnam Pro", sans-serif'
  ctx.textAlign='center'
  ctx.fillText('◆   ĐUA BÒ BẢY NÚI   ◆',512,88)
  const map=new CanvasTexture(canvas)
  map.colorSpace=SRGBColorSpace
  return map
}

// Mỗi cặp cọc và hai lá cờ là một mẫu dùng chung cho mọi cổng.
function gateFrame() {
  const g = new Batch(), yellow = new Color('#ffd342'), orange = new Color('#ffac17')
  for (const side of [-1,1]) {
    const z=side*1.82
    g.stem(new V(0,0,z),new V(0,2,z),.082,.054,yellow,6)
    const flag=new BoxGeometry(.09,.83,.37).rotateX(-side*.38).translate(0,1.86,z)
    const p=flag.getAttribute('position'), index=flag.getIndex()!
    const vertex=(i:number)=>new V().fromBufferAttribute(p,index.getX(i))
    for (let i=0;i<index.count;i+=3) g.face(vertex(i),vertex(i+1),vertex(i+2),orange)
    flag.dispose()
  }
  return g.geometry()
}

function Course() {
  const { field,near,far } = useMemo(festival,[])
  const quality = useGame(s => s.quality)
  const sign = useMemo(finishSign,[]), frame = useMemo(gateFrame,[])
  const detailed = useRef<Mesh>(null!), distant = useRef<Mesh>(null!)
  const arches = useRef<InstancedMesh>(null!), gems = useRef<InstancedMesh>(null!), strips = useRef<InstancedMesh>(null!)
  const matrix = useMemo(()=>new Matrix4(),[])
  const previous=useRef(-1)
  useEffect(()=>()=>{
    field.dispose()
    near.geometry.dispose()
    far.geometry.dispose()
    frame.dispose()
    sign.dispose()
  },[field,near,far,frame,sign])
  useFrame(({size,scene})=>{
    const x=raceStart+heat.run-(size.width/size.height>1.15 ? 9.55 : 10.6)
    const range=scene.fog instanceof Fog ? scene.fog.far : 205
    const detail=quality==='high' ? range : Math.min(range,quality==='medium' ? 55 : 32)
    const first=Math.max(0,Math.min(16,Math.floor((x-22-(quality==='low'?2:12))/8)))
    const split=Math.max(first,Math.min(16,Math.ceil((x+detail-22)/8)))
    const last=Math.max(split,Math.min(16,Math.ceil((x+range-22)/8)))
    detailed.current.visible=near.span(first,split)
    distant.current.visible=far.span(split,last)

    const bar=arches.current, mark=gems.current, patch=strips.current
    const changed=previous.current!==heat.gate
    let count=0
    for (let i=heat.gate; i<gates.length; i++) {
      const x=raceStart+gates[i].at, z=playerLane+gates[i].offset
      if (changed) {
        bar.setMatrixAt(count,matrix.makeTranslation(x,0,z))
        patch.setMatrixAt(count,matrix.makeRotationX(-Math.PI/2).setPosition(x,.033,z))
      }
      mark.setMatrixAt(count++,matrix.makeRotationY(Math.PI/4).setPosition(x,2.62+.12*Math.sin(heat.time*4+i),z))
    }
    if (changed) {
      previous.current=heat.gate
      bar.visible=mark.visible=patch.visible=count>0
      bar.count=mark.count=patch.count=count
      bar.instanceMatrix.needsUpdate=patch.instanceMatrix.needsUpdate=true
    }
    mark.instanceMatrix.needsUpdate=true
  })
  return <group position-y={floor}>
    <mesh geometry={field} castShadow receiveShadow><meshLambertMaterial vertexColors side={DoubleSide}/></mesh>
    <mesh ref={detailed} geometry={near.geometry} castShadow receiveShadow><meshLambertMaterial vertexColors side={DoubleSide}/></mesh>
    <mesh ref={distant} geometry={far.geometry}><meshLambertMaterial vertexColors side={DoubleSide}/></mesh>
    <mesh position={[end-.15,5.45,mid]} rotation-y={-Math.PI/2}>
      <planeGeometry args={[16,2]}/><meshBasicMaterial map={sign}/>
    </mesh>
    <instancedMesh ref={arches} args={[frame,undefined,gates.length]} frustumCulled={false}>
      <meshBasicMaterial vertexColors side={DoubleSide}/>
    </instancedMesh>
    <instancedMesh ref={gems} args={[undefined,undefined,gates.length]} frustumCulled={false}>
      <octahedronGeometry args={[.42]}/>
      <meshStandardMaterial color="#ffcf35" emissive="#eb8f0a" emissiveIntensity={.82} flatShading/>
    </instancedMesh>
    <instancedMesh ref={strips} args={[undefined,undefined,gates.length]} frustumCulled={false}>
      <planeGeometry args={[1.35,3.64]}/>
      <meshBasicMaterial color="#ffe33e" transparent opacity={.55}/>
    </instancedMesh>
  </group>
}

export function Race() {
  const team=useRef<Group>(null!), opponent=useRef<Group>(null!)
  const [own,rival]=useMemo(()=>[{speed:0,paused:false},{speed:0,paused:false}],[])
  useBeforePhysicsStep(()=>{
    const state=useGame.getState()
    if (state.panel || state.mode!=='race') return
    const keys=input.keys
    const turn=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'))+input.stickX
    const push=input.action || keys.has('Space') || keys.has('KeyW') || keys.has('ArrowUp')
    raceStep(heat,turn,push,1/60)
    if (heat.finished) state.finishRace()
  })
  useFrame(({camera,size})=>{
    const x=raceStart+heat.run, z=playerLane+heat.offset
    own.paused=rival.paused=!!useGame.getState().panel
    own.speed=heat.speed
    rival.speed=heat.rivalSpeed
    team.current.position.set(x,floor,z)
    team.current.rotation.y=-Math.PI/2-.117*heat.sideSpeed
    opponent.current.position.set(raceStart+heat.rival,floor,rivalLane)
    location.x=x
    location.y=floor
    location.z=z
    location.yaw=Math.PI/2
    const wide=size.width/size.height>1.15
    const side=wide?2.9:.32
    camera.position.set(x-(wide?9.55:10.6),floor+(wide?4.6:5.4),z+side)
    camera.lookAt(x+5.6,floor+.69,playerLane+side+(wide?.43:.82)*heat.offset)
    camera.updateMatrixWorld()
  })
  return <>
    <Course/>
    <group ref={team}><OxTeam rival={false} motion={own}/></group>
    <group ref={opponent} rotation-y={-Math.PI/2}><OxTeam rival motion={rival}/></group>
  </>
}
````

### src/Rides.tsx

````tsx
import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BufferAttribute, BufferGeometry, DoubleSide, DynamicDrawUsage, Group, InstancedMesh, MathUtils,
  Mesh, MeshBasicMaterial, MeshStandardMaterial, Quaternion, TorusGeometry, Vector3,
} from 'three'
import { createRig, joint, pair, Part } from './Traveler'

export type RideMode = 'bike' | 'boat'
export type RideMotion = {
  speed: number
  steer: number
  throttle: number
  pitch: number
  paused: boolean
}
type P = [number, number, number]
type Rig = ReturnType<typeof createRig>
type Side = Rig['sides'][number]
const turn = Math.PI * 2
const red = '#ce3829', ruby = '#92281c', cream = '#ffe6ae', gold = '#efaa47'
const chrome = '#b6c6c2', steel = '#596463', dark = '#252d33'
const rim = '#60301f', timber = '#ab5b2e', honey = '#df944a', jade = '#16736c'

// Tìm vị trí khuỷu tay trong hệ trục của ngực để cả hai bàn tay luôn
// bám đúng tay lái hoặc cán dầm. Các véc-tơ được dùng lại qua các khung hình.
function armSolver({ hips, chest }: Rig) {
  const down = new Vector3(0,-1,0)
  const axis = new Vector3(), first = new Vector3(), second = new Vector3()
  const inverse = new Quaternion()
  return ({ s, shoulder, elbow }: Side, hand: Vector3) => {
    axis.copy(hand).sub(hips.position).applyQuaternion(inverse.copy(chest.quaternion).invert())
      .sub(shoulder.position)
    const distance = MathUtils.clamp(axis.length(), .04, .5249)
    axis.normalize()
    const along = (distance*distance + .27**2 - .255**2) / (2*distance)
    const away = Math.sqrt(Math.max(0, .27**2 - along*along))
    first.set(.68*s,-1,.4)
    first.addScaledVector(axis, -first.dot(axis)).setLength(away).addScaledVector(axis, along)
    second.copy(axis).multiplyScalar(distance).sub(first)
    shoulder.quaternion.setFromUnitVectors(down, first.normalize())
    elbow.quaternion.setFromUnitVectors(down, second.normalize())
      .premultiply(inverse.copy(shoulder.quaternion).invert())
  }
}

function leg({ s, hip, knee, foot }: Side, thigh: number, bend: number, spread: number) {
  hip.rotation.set(thigh, 0, s*spread, 'ZXY')
  knee.rotation.x = -bend
  foot.rotation.set(bend-thigh, -.06*s, -s*spread)
}

const radius = .286
function wheel() {
  const part = new Part()
  // Lốp, hai vành, nan hoa đan chéo và một miếng phản quang trên nan.
  part.add(dark, new TorusGeometry(.239,.047,8,28).rotateY(Math.PI/2))
  part.add(chrome, new TorusGeometry(.2,.016,6,28).rotateY(Math.PI/2))
  part.rod(steel,[-.051,0,0],[.051,0,0],.068,12)
  for (const s of [-1,1]) {
    part.add('#53514a',new TorusGeometry(.226,.005,4,28).rotateY(Math.PI/2),[.045*s,0,0])
    part.rod(chrome,[.051*s,0,0],[.056*s,0,0],.051,12)
  }
  for (let i=0; i<20; i++) {
    const a = i*turn/20, s = i%2 ? 1 : -1
    part.rod(chrome,[.034*s,.06*Math.cos(a+.48*s),.06*Math.sin(a+.48*s)],
      [0,.196*Math.cos(a),.196*Math.sin(a)],.004,4)
  }
  part.box(gold,[0,.169,0],[.02,.022,.055])
  return part.geometry()
}

function fender(part: Part, z: number, start: number, end: number) {
  const point = (x: number, r: number, a: number): P =>
    [x,radius + Math.cos(a)*r,z + Math.sin(a)*r]
  for (let i=0; i<14; i++) {
    const a = start + (end-start)*i/14, b = start + (end-start)*(i+1)/14
    part.quad(red,point(-.046,.337,a),point(.046,.337,a),point(.046,.337,b),point(-.046,.337,b))
    for (const s of [-1,1]) {
      part.quad(red,point(.046*s,.337,a),point(.077*s,.312,a),point(.077*s,.312,b),point(.046*s,.337,b))
      part.quad(cream,point(.077*s,.312,a),point(.077*s,.302,a),point(.077*s,.302,b),point(.077*s,.312,b))
    }
  }
}

function bikeBody() {
  const body = new Part()
  fender(body,.585,-.9,1.59)
  // Khung võng, yếm trước sơn màu kem và vỏ hông.
  body.rod(ruby,[0,.282,-.082],[0,.83,-.48],.061)
  body.loft(cream,[[.257,.093,.04,-.151],[.337,.106,.049,-.164],[.5,.135,.046,-.251],
    [.606,.17,.046,-.349],[.704,.167,.066,-.392],[.854,.093,.071,-.461]],12,.55)
  body.loft(red,[[.25,.095,.143,.018],[.416,.147,.188,.087],[.583,.151,.298,.211],
    [.667,.136,.353,.279]],12,.62)
  body.loft('#4a2b25',[[.642,.145,.378,.293],[.697,.152,.39,.293],[.733,.136,.375,.293]],16,.54)
  body.loft('#985535',[[.673,.154,.391,.293],[.71,.152,.393,.293],[.744,.123,.368,.293]],16,.54)
  body.loft('#efb873',[[.683,.155,.393,.293],[.693,.155,.393,.293]],16,.54)
  body.box('#452b28',[0,.72,.368],[.307,.056,.041])
  // Lốc máy, thanh gác chân và ống xả bên phải.
  body.box(steel,[0,.253,-.048],[.241,.193,.235])
  body.rod(chrome,[-.14,.275,.028],[.14,.275,.028],.099,12)
  body.rod(steel,[-.226,.154,-.145],[.226,.154,-.145],.021)
  for (let i=0; i<5; i++) body.box(chrome,[0,.204+.028*i,-.156],[.263,.015,.084])
  body.rod(steel,[.081,.191,-.133],[.152,.16,.206],.027)
  body.rod(chrome,[.152,.16,.206],[.152,.271,.778],.058,12)
  body.rod(steel,[.152,.271,.778],[.152,.274,.79],.052,12)
  body.rod(dark,[.152,.274,.79],[.152,.277,.795],.033,10)
  body.box('#504e46',[-.087,.283,.305],[.062,.104,.575])
  for (const s of [-1,1]) {
    body.rod(dark,[.143*s,.154,-.145],[.246*s,.154,-.145],.028,8)
    body.rod(steel,[.08*s,.285,.011],[.082*s,.286,.589],.027)
    body.rod(chrome,[.099*s,.286,.585],[.118*s,.615,.445],.023)
    for (let j=0; j<5; j++) {
      body.rod(dark,[.11*s,.425+j*.031,.526-j*.013],[.11*s,.439+j*.031,.52-j*.013],.035)
    }
    body.oval(cream,[.135*s,.495,.161],[.035,.091,.161])
    body.rod(gold,[.17*s,.479,.083],[.17*s,.521,.223],.011)
    body.rod(chrome,[.125*s,.612,.471],[.152*s,.733,.649],.014)
    body.rod(chrome,[.152*s,.733,.649],[.152*s,.733,.85],.014)
    body.rod(steel,[0,.598,.8],[.157*s,.598,.8],.018)
    body.oval('#ff9417',[.157*s,.598,.804],[.044,.038,.047])
    body.oval('#ffe59b',[.157*s,.607,.843],[.023,.017,.01])
  }
  // Giá chở hàng, đèn hậu và tấm chắn bùn.
  for (let i=0;i<4;i++) body.rod(chrome,[-.153,.733,.692+i*.053],[.153,.733,.692+i*.053],.011)
  body.box(ruby,[0,.597,.735],[.174,.107,.214])
  body.box('#592329',[0,.608,.832],[.184,.097,.084])
  body.box('#f74623',[0,.618,.862],[.158,.062,.055])
  body.box('#ffad69',[0,.634,.892],[.12,.008,.005])
  body.box(dark,[0,.406,.888],[.142,.234,.034])
  body.box(cream,[0,.461,.911],[.169,.118,.016])
  for (const s of [-1,1]) body.oval(steel,[s*.063,.503,.92],[.007,.007,.004])
  body.oval(red,[.031,.475,.921],[.013,.013,.003])
  for (const s of [-1,1]) body.rod(jade,[.044*s,.442,.921],[0,.481,.921],.006)
  body.rod(jade,[-.056,.432,.921],[.056,.432,.921],.005)
  body.box('#ac261c',[0,.364,.907],[.094,.026,.012])
  return body
}

const columnZ = -.47
function handlebar() {
  const fork = new Part()
  fender(fork,-.115,-1.21,1.51)
  fork.rod(red,[0,.705,-.037],[0,1.005,0],.076)
  fork.rod(chrome,[-.254,1.011,.081],[.254,1.011,.081],.02)
  for (const s of [-1,1]) {
    fork.rod(chrome,[.077*s,radius,-.115],[.077*s,.735,-.034],.027)
    fork.rod(red,[.077*s,.6,-.06],[.077*s,.822,0],.043)
    fork.rod(dark,[.233*s,1.011,.081],[.375*s,1.011,.112],.026,10)
    fork.rod(chrome,[.233*s,1.011,.081],[.37*s,1.025,.021],.009)
    fork.rod(chrome,[.222*s,1.011,.081],[.35*s,1.202,-.023],.009)
    fork.oval(dark,[.362*s,1.219,-.024],[.066,.048,.023])
    fork.oval('#b7e3e6',[.362*s,1.219,-.011],[.058,.04,.015])
    fork.oval(gold,[.159*s,.983,-.026],[.042,.038,.044])
  }
  fork.oval(red,[0,1.005,.002],[.163,.106,.117],12)
  fork.rod(chrome,[0,1.006,-.061],[0,1.006,-.117],.093,16)
  fork.rod('#fff3c8',[0,1.006,-.119],[0,1.006,-.135],.078,16)
  fork.oval(dark,[0,1.064,.069],[.086,.039,.066])
  fork.oval(cream,[0,1.071,.075],[.072,.034,.054])
  return fork
}

function motorbike(root: Group, rider: Rig, paint: MeshStandardMaterial) {
  const { hips, chest, head, ribbon, sides } = rider
  const steering = new Group(), hand = new Vector3(), reach = armSolver(rider)
  steering.position.z = columnZ
  root.add(steering,rider.root)
  bikeBody().mesh(paint,root,[0,0,0])
  handlebar().mesh(paint,steering,[0,0,0])
  const putWheel = pair(root,wheel(),paint,1)
  const rear = joint(0,radius,.585), front = joint(0,radius,-.115)
  hips.position.set(0,.821,.094)
  let t = 0, lean = 0, speed = 0, direction = 1
  return (m: RideMotion, dt: number) => {
    t += dt
    lean = MathUtils.damp(lean,m.steer,9,dt)
    speed = MathUtils.damp(speed,m.speed,14,dt)
    const rolling = MathUtils.smoothstep(speed,.12,1.35)
    const fast = MathUtils.smoothstep(speed,1,11)
    root.rotation.set(m.pitch ?? 0,0,.057*(1-rolling)-.264*lean*fast)
    steering.rotation.y = -lean*(.204-.114*fast)
    if (m.throttle) direction = Math.sign(m.throttle)
    rear.rotation.x = (rear.rotation.x - dt*m.speed*direction/radius) % turn
    front.rotation.x = rear.rotation.x
    steering.updateMatrix()
    putWheel(0,rear)
    putWheel(1,front,steering.matrix)
    chest.rotation.x = -.201 - .085*fast + .01*Math.sin(t*2)
    head.rotation.set(.11 + fast*.054,-.18*lean,.07*fast*lean)
    ribbon.rotation.set(-.72-.68*rolling+.097*Math.sin(t*14),.22*lean,-1.05+.4*fast)
    for (const side of sides) {
      // Khi dừng, người lái chống chân trái xuống đường.
      const up = side.s === -1 ? rolling : 1
      leg(side,.09+.91*up,.12+1.082*up,.21-.043*up)
      hand.set(.307*side.s,1.011,.097).applyQuaternion(steering.quaternion).add(steering.position)
      reach(side,hand)
    }
    rider.syncPose()
  }
}

// Mặt cắt xuồng theo trục dọc. Các giá trị là khoảng dọc, nửa bề ngang và cao độ mạn.
const frames = [
  [-1.755,.027,.38],[-1.48,.202,.291],[-1.18,.345,.251],[-.72,.453,.224],
  [0,.505,.217],[.68,.475,.228],[1.15,.39,.245],[1.49,.278,.282],[1.745,.128,.328],
]

function skiff() {
  const hull = new Part()
  const side = (i: number, s: number, level: number, inset = 0): P => {
    const [z,w,h] = frames[i]
    return [s*(w*(.65+.35*level)-inset),-.19+(h+.19)*level,z]
  }
  // Bọc cả hai mặt ván, chừa gờ gỗ và nẹp xanh trên miệng xuồng.
  for (let i=1; i<frames.length; i++) {
    for (const s of [-1,1]) {
      for (const [lo,hi,color] of [[0,.4,rim],[.4,.63,timber],[.63,.82,'#bb6c34'],
        [.82,.93,jade],[.93,1,honey]] as const) {
        hull.quad(color,side(i-1,s,lo),side(i,s,lo),side(i,s,hi),side(i-1,s,hi))
      }
      hull.quad(i%2 ? timber : '#af612e',side(i-1,s,.4,.018),side(i,s,.4,.018),
        side(i,s,1,.018),side(i-1,s,1,.018))
      hull.rod(rim,side(i-1,s,1),side(i,s,1),.024)
      hull.rod(honey,side(i-1,s,.82),side(i,s,.82),.007)
      if (i<8) hull.rod(rim,side(i,s,.42,.033),side(i,s,.997,.034),.019,5)
    }
    hull.quad(rim,side(i-1,-1,0),side(i-1,1,0),side(i,1,0),side(i,-1,0))
    if (i<=2 || i>=7) {
      hull.quad(i%2 ? honey : timber,side(i-1,-1,1),side(i-1,1,1),side(i,1,1),side(i,-1,1))
    }
    // Sàn ghép dọc cong theo bề ngang của xuồng.
    for (let j=-3; j<3; j++) {
      const edge = (k: number, col: number): P => [col*frames[k][1]*.274,.071,frames[k][0]]
      hull.quad(j%2 ? '#a05a33' : '#b76937',edge(i-1,j),edge(i-1,j+1),edge(i,j+1),edge(i,j))
    }
  }
  for (const i of [0,8]) {
    hull.quad(jade,side(i,-1,0),side(i,1,0),side(i,1,1),side(i,-1,1))
    hull.rod(rim,side(i,-1,1),side(i,1,1),.022)
  }
  hull.rod(rim,[0,.29,-1.54],[0,.402,-1.54],.028)
  hull.rod(honey,[-.08,.402,-1.54],[.08,.402,-1.54],.019)
  for (let j=0; j<3; j++) {
    hull.add(cream,new TorusGeometry(.108-j*.022,.012,5,16).rotateX(Math.PI/2-.14),[0,.296,-1.353])
  }
  // Ba băng ghế, chốt gỗ và đòn đỡ.
  for (const [z,width,height] of [[-.887,.77,.218],[.27,.931,.301],[.978,.775,.229]]) {
    for (const s of [-1,1]) {
      hull.box(rim,[s*width*.372,(height+.07)/2,z],[.052,height-.07,.157])
      hull.box(honey,[0,height,z+s*.054],[width,.057,.105])
      hull.rod(rim,[s*width*.372,height,z],[s*width*.372,height+.03,z],.012)
    }
  }
  // Chiếc giỏ đan nhỏ ở đuôi xuồng giữ hoa quả và bọc lá.
  hull.loft('#8e4a21',[[.074,.175,.15,.649,-.105],[.286,.21,.177,.649,-.105]],12)
  for (let i=0;i<6;i++) {
    const y=.089+i*.037, r=.18+i*.007
    hull.loft(i%2 ? '#d48837' : '#ecad57',[[y,r,.86*r,.649,-.105],[y+.026,r+.005,.86*r+.005,.649,-.105]],12)
  }
  for (let i=0;i<8;i++) {
    const a=i*turn/8
    hull.rod('#733822',[-.105+.18*Math.cos(a),.083,.649+.151*Math.sin(a)],
      [-.105+.216*Math.cos(a),.3,.649+.186*Math.sin(a)],.009)
    hull.oval(i%3===0 ? '#7e9733' : '#eda630',[-.105+.134*Math.cos(a),.293,.649+.115*Math.sin(a)],[.052,.053,.052])
  }
  hull.oval('#ffca54',[-.103,.318,.638],[.084,.071,.086])
  hull.box('#648345',[.205,.138,.62],[.179,.122,.198])
  hull.box(cream,[.205,.138,.62],[.018,.127,.202])
  hull.box(cream,[.205,.138,.62],[.183,.13,.018])
  return hull
}

function paddle() {
  const oar = new Part()
  oar.rod(honey,[0,0,0],[0,-1.265,0],.023,8)
  oar.rod(rim,[-.084,0,0],[.084,0,0],.026,8)
  oar.loft(timber,[[-1.595,.068,.015],[-1.554,.104,.022],[-1.279,.085,.023],[-1.091,.022,.022]],10,.6)
  oar.loft(jade,[[-1.498,.103,.024],[-1.436,.099,.025]],10,.6)
  oar.rod(honey,[0,-1.105,.008],[0,-1.445,.019],.015,6)
  return oar
}

// Tất cả vệt nước nằm trong một lưới mờ, trượt từ mũi ra sau theo quãng đường.
function wake(root: Group) {
  const geometry = new BufferGeometry()
  const positions = new BufferAttribute(new Float32Array(2*20*6*3),3).setUsage(DynamicDrawUsage)
  geometry.setAttribute('position',positions)
  const foam = new MeshBasicMaterial({ color: '#d5fff0', transparent: true, depthWrite: false, side: DoubleSide })
  foam.forceSinglePass = true
  const spray = new Mesh(geometry,foam)
  spray.frustumCulled = false
  root.add(spray)
  let distance = 0
  return (speed: number, direction: number, dt: number) => {
    distance = (distance + dt*speed*.25)%1
    spray.visible = speed>.06
    if (!spray.visible) return
    spray.rotation.y = direction<0 ? Math.PI : 0
    foam.opacity = .48*Math.min(1,speed/2)
    let i=0
    for (const s of [-1,1]) {
      for (let j=0;j<20;j++) {
        const f = (distance+j*.15+(s+1)*.074)%1, z = -1.2+f*3.97
        const x = s*(.38+.695*f+.066*Math.sin(j*17))
        const length = (.09+.086*Math.cos(j*19))*Math.sin(Math.PI*f)
        const w = .025*Math.sin(f*Math.PI)
        positions.setXYZ(i++,x-s*length*.3,.023,z-length)
        positions.setXYZ(i++,x-w,.023,z)
        positions.setXYZ(i++,x+w,.023,z)
        positions.setXYZ(i++,x-w,.023,z)
        positions.setXYZ(i++,x+w,.023,z)
        positions.setXYZ(i++,x+s*length*.38,.023,z+length)
      }
    }
    positions.needsUpdate = true
  }
}

function rowboat(root: Group, rider: Rig, paint: MeshStandardMaterial) {
  const hull = new Group(), hand = new Vector3(), reach = armSolver(rider)
  const { hips, chest, head, ribbon, sides } = rider
  hull.add(rider.root)
  root.add(hull)
  skiff().mesh(paint,hull,[0,0,0])
  const oar = paddle().mesh(paint,hull,[0,0,0])
  const ripple = wake(root)
  hips.position.set(0,.416,.27)
  for (const side of sides) leg(side,1.556,.65,.126)
  rider.syncPose()
  let t=0, phase=0, force=0, turnRate=0, direction=1
  return (m: RideMotion, dt: number) => {
    t += dt
    turnRate = MathUtils.damp(turnRate,m.steer,5,dt)
    force = MathUtils.damp(force, Math.max(Math.abs(m.throttle), Math.abs(turnRate)*.62), 6,dt)
    if (m.throttle) direction = Math.sign(m.throttle)
    phase = (phase + direction*dt*turn*(.65 + .057*m.speed)) % turn
    const swing = Math.cos(phase)*force, pull = Math.sin(phase)*force
    const lift = Math.max(0,-pull)
    hull.position.y = .013*Math.sin(t*2.44) - .008*pull
    hull.rotation.set(.012*Math.sin(t*1.5)+.021*swing,0,.016*Math.sin(t*1.84)-.04*turnRate-.036*pull)
    chest.rotation.set(-.094-.079*swing,.286*swing,-.051*pull)
    head.rotation.set(.048+.042*swing,-.216*swing-.12*turnRate,.033*pull)
    ribbon.rotation.set(-.89-.29*force+.09*Math.sin(t*6),.08*pull,-1.05+.13*Math.sin(t*3))
    // Lúc kéo, lá dầm chìm vào nước. Lúc vươn tay, lá dầm nhấc sang bên.
    oar.position.set(.025,1.064-.054*pull,-.124+.02*swing)
    oar.rotation.set(.455*swing-.44*(1-force),0,.617+.307*lift+.206*(1-force))
    for (const side of sides) {
      hand.set(0,side.s===1 ? -.523 : 0,0).applyQuaternion(oar.quaternion).add(oar.position)
      reach(side,hand)
    }
    rider.syncPose(false)
    ripple(m.speed,direction,dt)
  }
}

function buildRide(mode: RideMode) {
  const root = new Group(), rider = createRig(mode==='bike')
  const paint = new MeshStandardMaterial({vertexColors:true, roughness:.7, side:DoubleSide})
  const update = mode==='bike' ? motorbike(root,rider,paint) : rowboat(root,rider,paint)
  update({speed:0,steer:0,pitch:0,throttle:0,paused:false},0)
  return {root, update}
}

export function Ride({ mode, motion }: { mode: RideMode; motion: RideMotion }) {
  const ride = useMemo(()=>buildRide(mode),[mode])
  useEffect(()=>()=>{
    const materials = new Set<MeshStandardMaterial | MeshBasicMaterial>()
    ride.root.traverse(obj=>{
      if (obj instanceof InstancedMesh) obj.dispose()
      if (obj instanceof Mesh) {
        obj.geometry.dispose()
        materials.add(obj.material)
      }
    })
    materials.forEach(material=>material.dispose())
  },[ride])
  useFrame((_,dt)=>{
    if (!motion.paused) ride.update(motion,Math.min(.1,dt))
  })
  return <primitive object={ride.root} />
}
````

### src/Scenery.tsx

````tsx
import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { TrimeshCollider } from '@react-three/rapier'
import { Color, DynamicDrawUsage, Fog, Frustum, InstancedBufferAttribute, Matrix4, Sphere, InstancedMesh, Object3D, Vector3 } from 'three'
import { Waypost } from './Structures'
import { KhmerTemple, Maitreya, VanLinh } from './Temples'
import { Paddies } from './Paddies'
import { Quarry } from './Quarry'
import { Summits } from './Summits'
import { Wetland } from './Wetland'
import { floodLevel } from './calendar'
import { useGame } from './game'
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

// Hai bộ đệm dùng lại cho mọi cụm cây. Trình điều khiển chỉ nhận các thân và
// tán lọt vào vùng nhìn có đệm, các thân chìm trong sương được bỏ trước tán.
function treePool() {
  const colors = ['#599444', '#35744b', '#437936', '#306451', '#7b9b31', '#568939', '#97a938']
  const west = ['#23644c','#49733b','#277356','#3e6452','#598342','#318563','#7c9a3a']
  const east = ['#5e833b','#618338','#477540','#97ab3c','#6d913b','#3f7f44','#a8ae35']
  const m=new Object3D(), n=forest.trees.length
  const crowns=new Float32Array(16*n), trunks=new Float32Array(16*n), tones=new Float32Array(3*n)
  const color=new Color()
  const bins=new Map<number,{sphere:Sphere; ids:number[]}>()
  for (const [i,{x,z,h,scale,yaw,depth,tilt,tone}] of forest.trees.entries()) {
    const a=Math.floor(x/32),b=Math.floor(z/32),key=a*100+b
    let bin=bins.get(key)
    if (!bin) {
      bin={sphere:new Sphere(new Vector3(16+32*a,16,16+32*b),36),ids:[]}
      bins.set(key,bin)
    }
    bin.ids.push(i)
    m.position.set(x,h+scale*.43,z)
    m.scale.set(.15*scale,2.6*scale,.15*scale)
    m.rotation.set(0,yaw,0)
    m.updateMatrix()
    m.matrix.toArray(trunks,i*16)
    m.position.y+=scale*1.12
    m.scale.set(scale*1.23,scale*depth,scale)
    m.rotation.z=tilt
    m.updateMatrix()
    m.matrix.toArray(crowns,i*16)
    color.set((x < -125 ? west : x > 130 ? east : colors)[tone]).toArray(tones,i*3)
  }
  return {crowns,trunks,tones,bins:[...bins.values()]}
}

function Grove() {
  const canopy=useRef<InstancedMesh>(null!), stems=useRef<InstancedMesh>(null!)
  const {crowns,trunks,tones,bins}=useMemo(treePool,[])
  const cache=useMemo(()=>({
    center:new Vector3(Infinity,0,0), facing:new Vector3(), forward:new Vector3(), far:0, width:0,
    frustum:new Frustum(), projection:new Matrix4(), tree:new Sphere(new Vector3(),1),
  }),[])
  useLayoutEffect(()=>{
    canopy.current.instanceColor=new InstancedBufferAttribute(new Float32Array(tones.length),3)
    for (const a of [canopy.current.instanceColor,canopy.current.instanceMatrix,stems.current.instanceMatrix])
      a.setUsage(DynamicDrawUsage)
  },[tones])
  useFrame(({camera,scene})=>{
    const far=scene.fog instanceof Fog ? scene.fog.far : 204
    const eye=camera.position, width=camera.projectionMatrix.elements[0]
    camera.getWorldDirection(cache.forward)
    if (cache.center.distanceToSquared(eye)<5 && cache.facing.dot(cache.forward)>.999 &&
        Math.abs(cache.far-far)<2 && cache.width===width) return
    cache.center.copy(eye)
    cache.facing.copy(cache.forward)
    cache.far=far
    cache.width=width
    const {frustum,tree,projection}=cache
    frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    const leaves=canopy.current.instanceMatrix, bark=stems.current.instanceMatrix, tint=canopy.current.instanceColor!
    let count=0,wood=0
    for (const {sphere,ids} of bins) {
      if (eye.distanceToSquared(sphere.center)>(far+sphere.radius)**2 || !frustum.intersectsSphere(sphere)) continue
      for (const id of ids) {
        const offset=id*16
        tree.center.fromArray(crowns,offset+12)
        const d=eye.distanceToSquared(tree.center)
        if (d>(far+5)**2) continue
        tree.radius=6.5+.05*Math.sqrt(d)
        if (!frustum.intersectsSphere(tree)) continue
        const stem=d<(far*.86)**2
        for (let k=0;k<16;k++) {
          leaves.array[16*count+k]=crowns[offset+k]
          if (stem) bark.array[16*wood+k]=trunks[offset+k]
        }
        for (let k=0;k<3;k++) tint.array[3*count+k]=tones[3*id+k]
        count++
        if (stem) wood++
      }
    }
    canopy.current.count=count
    stems.current.count=wood
    for (const attr of [leaves,tint,bark]) {
      const n=attr===bark?wood:count
      if (!n) continue
      attr.clearUpdateRanges()
      attr.addUpdateRange(0,n*attr.itemSize)
      attr.needsUpdate=true
    }
  })
  return <>
    <instancedMesh args={[undefined,undefined,forest.trees.length]} ref={canopy} frustumCulled={false}>
      <icosahedronGeometry args={[1,0]}/>
      <meshLambertMaterial flatShading/>
    </instancedMesh>
    <instancedMesh args={[undefined,undefined,forest.trees.length]} ref={stems} frustumCulled={false}>
      <cylinderGeometry args={[.76,1,1,4,1,true]}/>
      <meshLambertMaterial color="#57432a"/>
    </instancedMesh>
  </>
}

function Lake() {
  const flood = useGame(s => s.season === 'flood')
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
  return <group position={[lake.x, flood ? floodLevel : 0, lake.z]}>
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[58, 70]} />
      <meshLambertMaterial color={flood ? '#2a98a8' : '#38b8b3'} />
    </mesh>
    <instancedMesh args={[undefined, undefined, 370]} ref={ripples} receiveShadow>
      <circleGeometry args={[1, 5]} />
      <meshLambertMaterial color="#b8f8e6" transparent opacity={0.64} depthWrite={false} />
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
    <Grove/>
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
import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  AdditiveBlending, BackSide, BufferGeometry, Color, DirectionalLight, DoubleSide,
  Float32BufferAttribute, Fog, Group, HemisphereLight, IcosahedronGeometry, Mesh,
  PCFSoftShadowMap, Points, PointsMaterial, Vector3,
} from 'three'
import { viewRange } from './performance'
import { calendar } from './calendar'
import { location, useGame } from './game'
import { randomSequence, smooth } from './terrain'

// Các màu vật liệu và ánh sáng dùng không gian tuyến tính của Three.js.
const palette = (night: string, amber: string, noon: string) =>
  [new Color(night), new Color(amber), new Color(noon)] as const
const colors = {
  haze: palette('#374e73', '#f2bb8f', '#c5e1d9'),
  far: palette('#273d64', '#c68470', '#9ac2ce'),
  mid: palette('#203355', '#935e62', '#68aab6'),
  near: palette('#132744', '#5b4657', '#4a9199'),
  cloudTop: palette('#2a4166', '#ffb770', '#fffcee'),
  cloudBase: palette('#172b4e', '#ae6072', '#ffdfbf'),
  fog: palette('#344e70', '#f9bb8a', '#9bdae4'),
  light: palette('#95c6ff', '#ffac66', '#fff2ce'),
  above: palette('#98baf2', '#ffddbd', '#fff9f3'),
  below: palette('#696aa8', '#d8a691', '#efd8bb'),
}

// Bình minh khoảng 6 giờ, hoàng hôn khoảng 18 giờ trong trò chơi.
function daylight() {
  const angle = (calendar.hour - 6) * Math.PI / 12
  const altitude = Math.sin(angle)
  return {
    altitude, east: Math.cos(angle),
    dawn: smooth(-.27, .025, altitude),
    day: smooth(.025, .50, altitude),
    mist: calendar.season === 'flood' ? 1 : 0,
  }
}
function tint(out: Color, stops: typeof colors.fog, dawn: number, day: number) {
  out.copy(stops[0]).lerp(stops[1], dawn).lerp(stops[2], day)
}

const skyVertex = `
varying vec3 vDirection;
void main() {
  vDirection = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`
// Bầu trời vẽ trực tiếp trên màn hình, giữ bảng màu sRGB của cảnh ban đầu.
const skyFragment = `
uniform vec3 disc;
uniform vec3 phase;
varying vec3 vDirection;
void main() {
  float dawn = phase.x, day = phase.y, mist = phase.z;
  vec3 d = normalize(vDirection);
  float a = distance(d, disc);
  vec3 edge = mix(vec3(.35,.39,.55), vec3(1.,.71,.42), dawn);
  vec3 low = mix(vec3(.085,.17,.33), vec3(.96,.455,.34), dawn);
  vec3 high = mix(vec3(.013,.028,.114), vec3(.18,.20,.43), dawn);
  edge = mix(edge, vec3(1.,.905,.70), day);
  low = mix(low, vec3(.46,.814,.94), day);
  high = mix(high, vec3(.095,.452,.811), day);
  vec3 sky = mix(edge, low, smoothstep(-.055,.24,d.y));
  sky = mix(sky, high, smoothstep(.09,.68,d.y));
  sky = mix(sky, vec3(.58,.71,.78), .19 * mist * day);
  vec3 halo = mix(vec3(.05,.15,.28),vec3(.63,.198,.006),dawn);
  vec3 glow = mix(vec3(.36,.46,.57),vec3(.51,.255,-.125),dawn);
  sky += halo * exp(-a*3.) + glow * exp(-a*11.);
  float radius = mix(.031,.045,dawn) - .008*day;
  vec3 light = mix(vec3(.86,.96,1.), vec3(1.,.996,.8), dawn);
  sky = mix(sky, light + vec3(0.,.004,.185)*day, 1.-smoothstep(radius-.001,radius+.002,a));
  gl_FragColor = vec4(sky, 1.);
}`

// Một lưới chung cho ba lớp núi và mây. Mỗi đỉnh lưu chỉ số lớp và độ pha màu,
// đổi theo giờ bằng bảng màu gửi tới bộ đổ bóng.
const ridgeVertex = `
attribute vec2 layer;
uniform vec3 ridge[4];
uniform vec3 haze;
uniform vec3 cloudBase;
varying vec3 vTint;
void main() {
  vTint = mix(ridge[int(layer.x)], layer.x < 3. ? haze : cloudBase, layer.y);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`
const ridgeFragment = `
varying vec3 vTint;
void main() {
  gl_FragColor = vec4(vTint, 1.);
  #include <colorspace_fragment>
}`

function panorama(lite:boolean) {
  const random = randomSequence(61)
  const geometry = new BufferGeometry()
  const positions: number[] = [], layers: number[] = []
  for (let band = 0; band < 3; band++) {
    const n = 420, r = 330 - band * 47
    const point = (a: number, y: number, blend: number) => {
      positions.push(r * Math.sin(a), y, -r * Math.cos(a))
      layers.push(band, blend)
    }
    const ridge = (i: number) => {
      const a = i * Math.PI * 2 / n
      const h = 0.21 - 0.029 * band + 0.051 * Math.sin(a * 8 + band * 4)
        + 0.048 * Math.sin(a * 16 - band * 5) + 0.012 * Math.sin(a * 39 + band)
        + 0.004 * Math.cos(95 * a) + 0.004 * Math.sin(a * 146)
      return { a, h: h * r }
    }
    for (let i = 0; i < n; i++) {
      const a = ridge(i), b = ridge(i+1)
      const c = random() * 0.018 + 0.03
      point(a.a, a.h, c)
      point(a.a, -24, 1)
      point(b.a, -24, 1)
      point(b.a, -24, 1)
      point(b.a, b.h, c)
      point(a.a, a.h, c)
    }
  }
  const puff = new IcosahedronGeometry(1, lite?0:1).getAttribute('position')
  for (let i = 0; i < 38; i++) {
    const a = i * 2.4
    const cx = 392 * Math.sin(a), cz = -392 * Math.cos(a)
    const base = 52 + random() * 131
    const cy = Math.cos(a) > 0.944 && Math.sin(a) < 0.08 ? base - 50 : base
    const width = 21 + random() * 38
    for (let j = 0; j < 9; j++) {
      const t = j / 4 - 1, dx = width * t, h = (1 - Math.abs(t)) * 0.68 + 0.26
      const ry = width * (0.15 + random() * 0.45) * h
      const rx = width * (0.27 + random() * 0.42)
      for (let k = 0; k < puff.count; k++) {
        const px = dx + puff.getX(k) * rx, pz = puff.getZ(k) * rx
        const y = Math.max(-4 - ry * 0.11, puff.getY(k) * ry + ry * 0.24)
        positions.push(cx + px * Math.cos(a) - pz * Math.sin(a), cy + y, cz + px * Math.sin(a) + pz * Math.cos(a))
        layers.push(3, 1 - smooth(-5, 13, y))
      }
    }
  }
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('layer', new Float32BufferAttribute(layers, 2))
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
    group.current.visible = calendar.hour > 5.75 && calendar.hour < 18.25
    if (!group.current.visible) return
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

function stars() {
  const random = randomSequence(947)
  const xyz: number[] = [], rgb: number[] = []
  for (let i = 0; i < 1850; i++) {
    const y = .16 + random() * .84, a = random() * 2 * Math.PI
    const r = 488 * Math.sqrt(1 - y*y)
    xyz.push(r*Math.sin(a), 488*y, r*Math.cos(a))
    const v = .08 + .85 * random() ** 3
    rgb.push(v, v, Math.min(1,v*1.35))
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(xyz, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(rgb, 3))
  return geometry
}

export function Sky() {
  const group = useRef<Group>(null!)
  const lights = useRef<Points<BufferGeometry, PointsMaterial>>(null!)
  const lite=useGame(s=>s.quality!=='high')
  const hills=useMemo(()=>panorama(lite),[lite])
  const starField=useMemo(stars,[])
  const sky = useMemo(() => ({
    disc: {value:new Vector3()}, phase: {value:new Vector3()},
  }), [])
  const layers = useMemo(() => ({
    ridge: {value:[new Color(), new Color(), new Color(), new Color()]},
    haze: {value:new Color()}, cloudBase: {value:new Color()},
  }), [])

  useFrame(({ camera }) => {
    group.current.position.copy(camera.position)
    const { altitude, east, day, dawn, mist } = daylight()
    // Chuyển giữa hai thiên thể sau các lớp núi, chỉ cần vẽ một quầng sáng.
    const moonX = .225 + .2*east, sunX = -.25*east
    const moonY = .113 - .285*altitude
    const sunY = .235 + .18*altitude + .13*altitude*altitude
    sky.disc.value.set(moonX+(sunX-moonX)*dawn, moonY+(sunY-moonY)*dawn, -1).normalize()
    sky.phase.value.set(dawn, day, mist)
    const [far, mid, near, top] = layers.ridge.value
    tint(layers.haze.value, colors.haze, dawn, day)
    tint(layers.cloudBase.value, colors.cloudBase, dawn, day)
    tint(top, colors.cloudTop, dawn, day)
    tint(far, colors.far, dawn, day)
    tint(mid, colors.mid, dawn, day)
    tint(near, colors.near, dawn, day)
    if (mist) {
      far.lerp(layers.haze.value,.25)
      mid.lerp(layers.haze.value,.14)
      near.lerp(layers.haze.value,.08)
    }
    lights.current.visible = altitude < -.08
    lights.current.material.opacity = (1-smooth(-.38,-.08,altitude)) * (.9 - .23*mist)
  })
  return <>
    <group ref={group}>
      <mesh renderOrder={9}>
        <sphereGeometry args={[540, 32, 16]} />
        <shaderMaterial uniforms={sky} vertexShader={skyVertex} fragmentShader={skyFragment} side={BackSide} depthWrite={false} />
      </mesh>
      <mesh geometry={hills} renderOrder={8}>
        <shaderMaterial uniforms={layers} vertexShader={ridgeVertex} fragmentShader={ridgeFragment} side={DoubleSide} />
      </mesh>
      <points ref={lights} geometry={starField}>
        <pointsMaterial size={1.55} sizeAttenuation={false} vertexColors fog={false}
          transparent blending={AdditiveBlending} depthWrite={false} />
      </points>
    </group>
    <Swallows />
  </>
}

export function Sun() {
  const light = useRef<DirectionalLight>(null!)
  const ambient = useRef<HemisphereLight>(null!)
  const quality = useGame(s => s.quality)
  const size = quality === 'high' ? 2048 : 512
  const gl = useThree(s => s.gl)
  useLayoutEffect(() => {
    gl.shadowMap.enabled = quality !== 'low'
    gl.shadowMap.type = PCFSoftShadowMap
    const shadow = light.current.shadow
    shadow.map?.dispose()
    shadow.map = null
    shadow.mapSize.set(size, size)
  }, [gl, quality, size])
  useFrame(({ scene }) => {
    const { altitude, east, dawn, day, mist } = daylight()
    const sun = light.current, sky = ambient.current
    const x = Math.round(location.x), z = Math.round(location.z - 5)
    const y = Math.round(location.y)
    sun.position.set(x - 37*east, y + 17 + 20*Math.abs(altitude), z - 16)
    sun.target.position.set(x, y, z)
    sun.target.updateMatrixWorld()
    tint(sun.color, colors.light, dawn, day)
    tint(sky.color, colors.above, dawn, day)
    tint(sky.groundColor, colors.below, dawn, day)
    sun.intensity = (.87 + .89*dawn + .7*day) * (1-.13*mist)
    sky.intensity = 1.12 + .28*dawn + .49*day
    if (scene.fog instanceof Fog) {
      tint(scene.fog.color, colors.fog, dawn, day)
      scene.fog.far = viewRange(quality,159 + 22*dawn + 22*day - 24*mist)
    }
  })
  return <>
    <hemisphereLight ref={ambient} args={['#fff9f3', '#efd8bb', 1.89]} />
    <directionalLight ref={light} color="#fff2ce" intensity={2.46} castShadow={quality !== 'low'}
      shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={20} shadow-camera-bottom={-20}
      shadow-camera-near={1} shadow-camera-far={85} shadow-bias={-0.00032} shadow-normalBias={0.018} />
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
import { CanvasTexture, Color, Fog, DoubleSide, Group, SRGBColorSpace, Vector3 as V } from 'three'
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
  useFrame(({camera,scene})=>{
    ref.current.visible=(camera.position.x-x)**2+(camera.position.z-z)**2<(scene.fog instanceof Fog ? scene.fog.far+8 : 205)**2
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
  BoxGeometry, BufferAttribute, BufferGeometry, Color, CylinderGeometry, DynamicDrawUsage, Group, InstancedMesh,
  MathUtils, Matrix4, Mesh, MeshStandardMaterial, Object3D, Quaternion, Sphere, SphereGeometry, Vector3,
} from 'three'

type Motion = { speed: number; grounded: boolean; vertical: number; paused: boolean }
type Point = [number, number, number]
type Section = [height: number, width: number, depth: number, z?: number, x?: number]
const TAU = Math.PI * 2
const skin = '#eaa070', shirt = '#fff0cb', scarf = '#e73c2b', leather = '#743c27'
const pants = '#28495a', brass = '#ffd17c', hair = '#30232a'

// Gộp mọi chi tiết cùng chuyển động vào một lưới, dùng chung vật liệu tô màu đỉnh.
export class Part {
  private xyz: number[] = []
  private rgb: number[] = []

  add(color: string, shape: BufferGeometry, [x, y, z]: Point = [0,0,0]) {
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

  quad(color: string, a: Point, b: Point, c: Point, d: Point) {
    const { r, g, b: blue } = new Color(color)
    this.xyz.push(...a, ...b, ...c, ...a, ...c, ...d)
    for (let i = 0; i < 6; i++) this.rgb.push(r, g, blue)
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

  geometry() {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.xyz), 3))
    g.setAttribute('color', new BufferAttribute(new Float32Array(this.rgb), 3))
    g.computeVertexNormals()
    return g
  }

  mesh(material: MeshStandardMaterial, parent: Object3D, pos: Point) {
    const mesh = new Mesh(this.geometry(), material)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.position.set(...pos)
    parent.add(mesh)
    return mesh
  }
}

export function joint(x: number, y: number, z: number) {
  const node = new Object3D()
  node.position.set(x,y,z)
  return node
}

// Dùng chung một lưới cho hai bộ phận giống nhau. Bán kính tính trong
// hệ trục của nhóm cha và bao cả hai bộ phận ở mọi tư thế.
export function pair(parent: Object3D, geometry: BufferGeometry, material: MeshStandardMaterial, radius: number) {
  const batch = new InstancedMesh(geometry, material, 2)
  batch.instanceMatrix.setUsage(DynamicDrawUsage)
  batch.boundingSphere = new Sphere(new Vector3(),radius)
  batch.castShadow = batch.receiveShadow = true
  parent.add(batch)
  const transform = new Matrix4()
  return (i: number, node: Object3D, base?: Matrix4) => {
    node.updateMatrix()
    const pose = base ? transform.multiplyMatrices(base,node.matrix) : node.matrix
    batch.setMatrixAt(i,pose)
    batch.instanceMatrix.needsUpdate = true
    return pose
  }
}

function faceAndHat(helmet: boolean) {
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
    const strap = helmet ? '#3a2930' : '#973336'
    head.rod(strap, [(helmet ? .202 : .215)*s, helmet ? .135 : .235, -.02], [.094*s, .007, -.074], helmet ? .016 : .011)
    head.rod(strap, [.094*s, .007, -.074], [0, -.012, -.09], helmet ? .016 : .011)
  }
  for (let i = -2; i <= 2; i++) {
    head.oval('#39272a', [i*.06, .077 + Math.abs(i)*.012, .135 - i*i*.012], [.052, .089, .047])
  }

  if (helmet) {
    head.loft('#283b37', [[.162,.222,.233,.014],[.213,.23,.239,.014]], 16)
    head.loft('#167069', [[.197,.23,.243,.014],[.267,.219,.236,.016],
      [.343,.176,.193,.013],[.39,.101,.126,.012],[.407,.047,.065]], 16)
    head.loft('#ffcf78', [[.223,.231,.244,.014],[.239,.229,.244,.014]], 16)
    head.oval('#134841', [0,.204,-.187], [.213,.019,.117], 14)
    for (const s of [-1,1]) {
      head.oval('#25433f', [.188*s,.14,.012], [.036,.083,.093])
      head.oval(brass, [.223*s,.153,-.018], [.008,.023,.023])
    }
    return head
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
export function createRig(helmet = false) {
  const material = new MeshStandardMaterial({ vertexColors: true, roughness: .88 })
  const pelvis = new Part()
  pelvis.oval(pants, [0,.034,0], [.195,.121,.14])
  const root = new Group()
  const hips = pelvis.mesh(material, root, [0,.821,0])
  const chest = shirtAndPack().mesh(material, hips, [0,0,0])
  const head = faceAndHat(helmet).mesh(material, chest, [0,.565,0])
  const tail = new Part()
  tail.loft(scarf, [[-.38,.056,.009,.064], [-.241,.065,.014,.01], [-.112,.049,.014,.024], [0,.032,.013]])
  tail.loft('#ffbd54', [[-.351,.06,.012,.053], [-.336,.062,.013,.047]])
  tail.loft('#be2924', [[-.286,.046,.01,-.015,.073], [-.142,.044,.01,-.038,.032], [0,.03,.013]])
  const ribbon = tail.mesh(material, chest, [-.158,.54,.14])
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
  const sleeve = new Part()
  sleeve.rod(skin, [0,-.279,0], [0,-.146,0], .059)
  sleeve.loft(shirt, [[-.21,.091,.093], [-.091,.104,.111], [.022,.094,.095], [.064,.046,.061]])
  sleeve.rod('#e5c995', [0,-.217,0], [0,-.18,0], .101, 10)

  const putThigh = pair(hips,thigh.geometry(),material,.62)
  const putShin = pair(hips,shin.geometry(),material,.94)
  const putShoe = pair(hips,shoe.geometry(),material,1.08)
  const putSleeve = pair(chest,sleeve.geometry(),material,.86)
  const sides = [-1, 1].map(s => {
    const hip = joint(.104*s,0,0)
    const knee = joint(0,-legLength,0)
    const foot = joint(0,-legLength,0)
    foot.rotation.y = -.088 * s

    // Hai cẳng tay có vòng tay và hướng ngón cái riêng.
    const arm = new Part()
    arm.loft(skin, [[-.221,.041,.047], [-.048,.063,.065], [.019,.056,.056], [.049,.03,.032]])
    arm.oval(skin, [0,-.255,0], [.05,.075,.064])
    arm.oval(skin, [-.021*s,-.23,-.046], [.023,.04,.03])
    arm.rod(s === -1 ? leather : '#db5033', [0,-.208,0], [0,-.179,0], .059, 10)
    const shoulder = joint(.207*s,.441,0)
    chest.add(shoulder)
    const elbow = arm.mesh(material, shoulder, [0,-.27,0])
    return { s, hip, knee, foot, shoulder, elbow }
  })
  function syncPose(updateLegs = true) {
    for (let i=0; i<2; i++) {
      const { hip, knee, foot, shoulder } = sides[i]
      if (updateLegs) {
        const thighMatrix = putThigh(i,hip)
        const shinMatrix = putShin(i,knee,thighMatrix)
        putShoe(i,foot,shinMatrix)
      }
      putSleeve(i,shoulder)
    }
  }
  syncPose()
  return { root, hips, chest, head, ribbon, sides, material, syncPose }
}

// Một vòng chạy của một chân. Mỗi hàng cách nhau 1/10 vòng, theo thứ tự
// tầm với trước hông (m), độ nhấc đế giày (m), góc mũi giày (rad).
// Chân trụ trong 20% đầu vòng. Sau khi đạp đất, gót co lên rồi gối dẫn bước.
const runCycle = [
  [.246, 0, .075], [-.08, 0, 0], [-.408, 0, -.67],
  [-.478, .244, -1.19], [-.403, .41, -1.37], [-.251, .393, -1.12],
  [-.027, .254, -.78], [.164, .215, -.49], [.307, .174, -.205], [.36, .138, .085],
]

// Nội suy Catmull–Rom khép kín để tốc độ chân không bị ngắt khi sang vòng.
function sampleRun(phase: number, channel: number) {
  const n = runCycle.length
  const i = Math.floor(phase*n), t = phase*n - i
  const a = runCycle[(i+n-1)%n][channel], b = runCycle[i][channel]
  const c = runCycle[(i+1)%n][channel], d = runCycle[(i+2)%n][channel]
  return b + .5*t*(c-a + t*(2*a-5*b+4*c-d + t*(3*(b-c)+d-a)))
}

export function Traveler({ motion, onStep }: { motion: Motion; onStep?: () => void }) {
  const rig = useMemo(createRig, [])
  const state = useRef({ time: 0, phase: .88, walk: 0, run: 0, air: 0 })
  useEffect(() => () => {
    rig.root.traverse(obj => {
      if (obj instanceof Mesh) obj.geometry.dispose()
      if (obj instanceof InstancedMesh) obj.dispose()
    })
    rig.material.dispose()
  }, [rig])

  useFrame((_, delta) => {
    if (motion.paused) return
    const dt = Math.min(delta, .1)
    const { hips, chest, head, ribbon, sides } = rig
    const anim = state.current
    const speed = Math.min(motion.speed, 7)
    anim.time += dt
    anim.walk = MathUtils.damp(anim.walk, Math.min(speed/1.8, 1), 14, dt)
    anim.run = MathUtils.damp(anim.run, MathUtils.smoothstep(speed, 3.55, 6.5), 13, dt)
    anim.air = MathUtils.damp(anim.air, motion.grounded ? 0 : 1, 19, dt)
    // Hai chân chạm đất lệch nửa vòng. Bắt đúng lần vượt mốc kể cả ở FPS thấp.
    if (motion.grounded && speed > .05) {
      const next = anim.phase + dt * (.85 + speed*.18) * Math.min(speed/1.8, 1)
      if (speed > .3 && anim.air < .35 && Math.floor(next*2) !== Math.floor(anim.phase*2)) onStep?.()
      anim.phase = next % 1
    } else if (anim.walk < .01) anim.phase = .88

    const { phase, walk, run, air, time } = anim
    const stride = walk * (1-air), sprint = run * stride
    const angle = phase*TAU
    const swing = Math.cos(angle) * stride
    const drive = Math.cos(angle + .1*TAU*run) * stride
    const breath = Math.sin(time*2.6)
    const bounce = Math.cos(2*(angle - .1*TAU))
    hips.position.y = MathUtils.lerp(.821 - .044*swing*swing, .79 - .06*bounce, sprint) + air*.025
    hips.position.x = (.021 - .009*run) * stride * Math.cos(angle - .18*TAU)
    hips.rotation.y = .11*drive*run
    chest.position.y = .006*breath
    chest.rotation.set(-.018 - .07*walk - (.20+.027*bounce)*sprint - air*.035,
      -(.115+.175*run)*drive, (.027+.034*run)*stride*Math.sin(angle))
    head.rotation.set(-.048 + .018*breath + .196*sprint, .11*Math.sin(time*.86)*(1-walk)+.12*drive, -chest.rotation.z*.6)
    ribbon.rotation.set(-.65-.76*walk+.09*Math.sin(time*5)+.135*sprint*Math.sin(2*angle),
      .042*Math.cos(time*6)+.22*drive*run, -1.07+.16*Math.sin(time*3)+.47*sprint)

    // Động học nghịch giúp bàn chân trụ đặt đúng mặt đất trong từng bước đi.
    for (const {s, hip, knee, foot, shoulder, elbow} of sides) {
      const step = swing*s
      const lift = Math.max(0, -Math.sin(angle)*s) * stride
      const cycle = (phase + (s === 1 ? 0 : .5)) % 1
      const toe = (.15*step - .56*lift)*(1-run) + sampleRun(cycle, 2)*sprint - air*(s === 1 ? 1 : .31)
      const forward = (.255*step - .11*lift)*(1-run) + sampleRun(cycle, 0)*sprint + air*(s === 1 ? -.235 : .24)
      // Khi nhón gót, cổ chân chuyển quanh mũi giày để đế không xuyên đất.
      const sole = .112*Math.cos(toe) + (toe < 0 ? -.19 : .092)*Math.sin(toe)
      const ankle = sole + .171*lift*(1-run) + Math.max(0, sampleRun(cycle, 1))*sprint + air*(s === 1 ? .145 : .246)
      const height = hips.position.y - ankle
      const bend = Math.acos(Math.min(1, Math.hypot(forward, height)/(2*legLength)))
      hip.rotation.x = Math.atan2(forward,height) + bend
      knee.rotation.x = -2*bend
      foot.rotation.x = toe - hip.rotation.x + 2*bend
      shoulder.rotation.x = -(.49+.44*run)*drive*s - .12 - .12*sprint + air*s*.72
      shoulder.rotation.z = s*(.18 + .03*breath + .07*sprint + air*(motion.vertical < 0 ? .86 : .44))
      elbow.rotation.x = .225 + .32*walk + .915*sprint - .19*drive*s*run + air*.46
    }
    rig.syncPose()
  })
  return <primitive object={rig.root} />
}
````

### src/Wetland.tsx

````tsx
import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, Float32BufferAttribute, Fog,
  Group, IcosahedronGeometry, Mesh, MeshLambertMaterial, OctahedronGeometry, SRGBColorSpace, Vector3,
} from 'three'
import { bridgeX, channelX, heightAt, randomSequence, tram, tramDistance } from './terrain'
import { floodLevel } from './calendar'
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

// Ba dải chỉ số nối tiếp nhau: hình khối chính, chi tiết vừa và chi tiết gần.
// Mỗi ô chỉ cần một bộ đỉnh và một lần vẽ, kể cả lúc đổi mức chi tiết.
type Tier = 0 | 1 | 2
class Patch {
  vertices: number[] = []
  colors: number[] = []
  color = new Color()
  indices: number[][] = [[],[],[]]

  face(tint: number, a: P, b: P, c: P, d?: P, tier: Tier = 0) {
    const color = this.color.setHex(tint)
    const i = this.vertices.length / 3
    this.vertices.push(...a, ...b, ...c)
    this.indices[tier].push(i,i+1,i+2)
    const r = Math.round(255*color.r), g = Math.round(255*color.g), blue = Math.round(255*color.b)
    this.colors.push(r,g,blue,r,g,blue,r,g,blue)
    if (d) {
      this.vertices.push(...d)
      this.colors.push(r,g,blue)
      this.indices[tier].push(i,i+2,i+3)
    }
  }

  pole(tint: number, a: P, b: P, ra: number, rb = ra, n = 4, tier: Tier = 0) {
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
      this.face(tint,start,p,q,end,tier)
      start = p
      end = q
    }
  }

  clump(tint: number, [x,y,z]: P, rx: number, ry: number, rz: number, tier: Tier = 0, small = false) {
    const shape = small || rx < .14 ? reduced : full
    const point = (i: number): P => [x+rx*shape.getX(i),y+ry*shape.getY(i),z+rz*shape.getZ(i)]
    for (let i = 0; i < shape.count; i += 3) this.face(tint,point(i),point(i+1),point(i+2),undefined,tier)
  }

  geometry() {
    const g = new BufferGeometry()
    const [base, mid, near] = this.indices
    g.setIndex(base.concat(mid,near))
    g.userData.ends = [base.length, base.length+mid.length, g.index!.count]
    g.setAttribute('position', new Float32BufferAttribute(this.vertices,3))
    g.setAttribute('color', new BufferAttribute(new Uint8Array(this.colors),3,true))
    g.computeVertexNormals()
    // Mỗi thành phần của màu và pháp tuyến chỉ chiếm một byte.
    const raw = g.getAttribute('normal').array
    const normals = new Int8Array(raw.length)
    for (let i=0;i<raw.length;i++) normals[i] = Math.round(127*raw[i])
    g.setAttribute('normal',new BufferAttribute(normals,3,true))
    g.computeBoundingSphere()
    return g
  }
}

// Tạo thảm bèo và các khoảng nước hở ở đúng tọa độ của luồng xuồng.
function waterTexture() {
  const rnd = randomSequence(286)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 768
  const ctx = canvas.getContext('2d')!
  ctx.scale(canvas.width / width, canvas.height / length)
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
  g.pole(close ? bark : 0xbda97d,foot,fork,r,r*0.65,close ? 5 : 3)
  if (close) {
    // Lớp vỏ sáng tách thành mảng, gốc sẫm màu ở mực nước.
    g.pole(0x655539,foot,shift(foot,lean*0.17,1,0),r*1.65,r*1.12,5,1)
    for (let i = 0; i < 14; i++) {
      const f = 0.13+rand()*0.73, a = rand()*turn, radius = r*(1.035-0.35*f)
      const p: P = [x+lean*f,foot[1]+(fork[1]-foot[1])*f,z+f*(fork[2]-z)]
      const at = radial(p,a,radius,0)
      const edge = radial(p,a+0.49,radius,0.2)
      g.face(i%3 ? 0xc2a47b : 0xfff4ce,at,edge,shift(at,0.06,0.22+rand()*0.73,0.05),undefined,2)
    }
  }
  for (let i = 0; i < (close ? 4 : 2); i++) {
    const a = i*2.4+lean*2, reach = 1.1 + rand()*2.5
    const branch = radial(fork,a,reach,(0.32 + 0.13*rand())*h)
    const color = choose(rand,leaves)
    const tier = i < (close ? 2 : 1) ? 0 : 1
    g.pole(bark,fork,branch,r*0.63,r*0.15,3,tier)
    const s = 1.9 + rand()*1.8
    g.clump(color,branch,s,s*0.65,s*1.23,tier,!close || i>1)
    if (close) {
      const twig = radial(branch,a+1.4,1.7,0.25-rand()*1.55)
      g.clump(choose(rand,leaves),twig,s*0.66,s*0.51,s*0.55,2,true)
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
    g.pole(0x845e38,radial([x,0,z],a,0.98,-0.05),[x,0.52,z],0.052,0.19,3,2)
  }
  for (let i=0;i<4;i++) {
    const a = i*2.4+dir
    const bough = radial(fork,a,1.9,1.65+rand())
    const tier = i%2 ? 1 : 0
    g.pole(0xf0d8a7,fork,bough,0.146,0.051,4,tier)
    g.clump(i%2 ? 0x306f3c : 0x438540,bough,2.6,1.85,2.3,tier)
  }
  const start = dir < 0 ? fork : elbow
  const tip = shift(start,dir*(dir<0 ? 3.3 : 2.9),0.65,-0.46)
  g.pole(0xbd955a,start,tip,0.16,0.059,6)
  for (let i=0;i<8;i++) {
    const f = i/7
    const end = shift(tip,dir*(f*2.9-2.2),rand()*1.1,(i%2 ? 1 : -1)*(1.6*rand()+0.45))
    const tint = choose(rand,[0x3a8442,0x8eb53f,0x4a942d,0x387835,0x679f2d])
    const tier = i%3 ? 1 : 0
    g.pole(0x956c43,tip,end,0.06,0.025,3,tier)
    g.clump(tint,end,1.13,0.78,1.05,tier,i%3!==0)
    for (let j=0;j<7;j++) {
      const a = j*turn/7
      const stem = radial(end,a,0.7,-0.28)
      const dl = dir>0 ? 0.75 : 0.49
      g.face(tint,stem,radial(stem,a+0.3,0.48,-0.23),radial(stem,a,0.68,-dl-rand()*0.4),radial(stem,a-0.3,0.48,-0.23),j%3 ? 2 : 1)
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
      g.face(tint,q,radial(edge,a+1,0.083,0.17),end,radial(edge,a-1,0.083,0.17),j%2 ? 2 : 1)
    }
    if (k===0) {
      const stem = radial(q,rand()*turn,0.2,1.03)
      g.pole(0x5c9939,q,stem,0.017,0.017,3,1)
      g.pole(0x915927,stem,shift(stem,0,0.25,0),0.044,0.044,3,1)
    }
  }
}

function lotus(g: Patch, x: number, z: number, rand: Random) {
  for (let j = 0; j < 7; j++) {
    const c = radial([x,0.025+rand()*0.04,z],j*2.4,rand()*1.1,0)
    const r = 0.16 + rand()*0.26
    const tint = choose(rand,[0x348953,0x1b7754,0x63ac55,0x448c4c])
    const leaf = (i: number) => radial(c,j+i*0.76,r,0.04+0.07*Math.sin(i*0.76))
    for (let i = 0; i < 8; i++) g.face(tint,c,leaf(i),leaf(i+1),undefined,j<3 ? 1 : 2)
  }
  const tip: P = [x,0.31+rand()*0.43,z]
  g.pole(0x71a846,[x,0,z],tip,0.018)
  for (let k = 0; k < 12; k++) {
    const a = k * 2.4, r = k < 7 ? 0.25 : 0.15
    const b = radial(tip,a-0.64,r*0.59,0.08), c = radial(tip,a+0.64,r*0.59,0.08)
    const p = radial(tip,a,r,k<7 ? 0.16 : 0.24)
    g.face(k%2 ? 0xec3872 : 0xff7e9f,tip,b,c,undefined,k<7 ? 0 : 2)
    g.face(k%2 ? 0xff97b5 : 0xffcee2,b,p,c,undefined,k<7 ? 0 : 2)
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
      g.face(plank,deck(lo,-w,1.4),deck(lo,w,1.4),deck(lo,w,1.31),deck(lo,-w,1.31),1)
      const u = rnd()*2-1
      g.face(plank,deck(lo+0.06,u-0.44,1.402),deck(lo+0.085,u-0.22,1.402),deck(lo+0.09,u+0.41,1.402),undefined,2)
    }
    for (const side of [-1,1]) {
      const dx = 1.49*side
      g.face(plank,deck(z,dx,1.4),deck(z,dx,1.22),deck(z+2,dx,1.22),deck(z+2,dx,1.4))
      g.pole(0x774223,deck(z,dx,-0.25),deck(z,dx,2.28),0.146,0.105,5)
      g.clump(0xf2bf78,deck(z,dx,2.28),0.12,0.028,0.12,1)
      for (const y of [2.04,2.16]) g.pole(0xe7ba78,deck(z,dx,y),deck(z,dx,y+0.044),0.123,0.123,5,2)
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

function marsh() {
  const rand = randomSequence(9407)
  // Chia hai bờ theo chiều dọc để bộ lọc vùng nhìn bỏ được rừng sau lưng.
  const shores = Array.from({length: 4},() => new Patch())
  const details = Array.from({length: 8},() => new Patch())
  const tile = (z: number) => details[Math.min(7,Math.max(0, Math.floor((z+76)/18)))]
  // Tách hoa, lá sen và cò ven luồng khỏi thân tràm, chân cầu và lau sậy bám đất.
  const floating = Array.from({length: 4},() => new Patch())
  const raft = (z: number) => floating[Math.floor((z+76)/36)]
  for (let i = 0; i < 435; i++) {
    const z = cz+(rand()-0.5)*2*tram.rz
    const x = cx+(rand()-0.5)*2*tram.rx
    const d = x-channelX(z)
    if (tramDistance(x,z)>0.945 || heightAt(x,z)>0.05 || (d > -6 && d < 10)) continue
    const close = Math.abs(d)<16
    const shore = (d < 0 ? 0 : 2) + (z < cz ? 0 : 1)
    paperbark(close ? tile(z) : shores[shore],x,z,rand,close)
  }
  for (let z=-76; z<68; z+=18) boardwalk(tile(z),z,z+18,rand)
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
    if (Math.abs(z-cz+6) > 3.2 || x<channelX(z)) lotus(raft(z),x,z,rand)
    if (i%4===0) lotus(raft(z),channelX(z)+7.07,z,rand)
  }
  for (const z of [-42,-11,-6,16,31,34]) {
    const side = z%2 || z===-6 ? 1 : -1
    egret(raft(z),channelX(z)-side*3.13,z,side)
  }
  const boat = new Patch()
  sampan(boat)
  const core = tile(-6)
  const foot: P = [deckX(-6)+2.6,0,-6]
  core.pole(0x81401f,foot,shift(foot,0,3.71,0),0.17,0.139,8)
  core.clump(0xca8b48,shift(foot,0,3.71,0),0.146,0.055,0.146)
  for (const y of [2.4,2.46,2.52,3.49,3.55,3.61]) {
    core.pole(0xe6b868,shift(foot,0,y,0),shift(foot,0,y+0.05,0),0.165,0.165,8)
  }
  const glints = new Patch()
  for (let i = 0; i < 220; i++) {
    const z = cz+(rand()-0.5)*102
    const p: P = [channelX(z)+(rand()-0.5)*5,0.023,z]
    const r = 0.09+rand()*0.55
    glints.face(0xc8f6df,shift(p,-r,0,0),shift(p,0,0,-0.045),shift(p,r,0,0),shift(p,0,0,0.045))
  }
  const banks = shores.map(g=>g.geometry()), accents = details.map(g=>g.geometry())
  const rafts = floating.map(g=>g.geometry()), moored = boat.geometry(), sparkle = glints.geometry()
  const map = waterTexture(), sign = forestSign()
  const paint = new MeshLambertMaterial({ vertexColors:true, side:DoubleSide,
    polygonOffset:true, polygonOffsetFactor:-1, polygonOffsetUnits:-1 })
  return { banks, accents, rafts, moored, sparkle, map, sign, paint, dispose() {
    for (const asset of [...banks,...accents,...rafts,moored,sparkle,map,sign,paint]) asset.dispose()
  } }
}

const detailRanges = {
  low: { near:0, mid:32, floating:36 },
  medium: { near:18, mid:40, floating:52 },
  high: { near:40, mid:68, floating:78 },
}

function rangeLimit(fog: unknown) {
  return fog instanceof Fog ? Math.min(192, fog.far + 76) : 192
}

function WaterAndTrees() {
  const quality = useGame(s => s.quality)
  const flood = useGame(s => s.season === 'flood')
  const sailing = useGame(s => s.mode === 'boat' && s.waterway === 'trasu')
  const level = flood ? floodLevel : 0
  const data = useMemo(marsh,[])
  const { banks,accents,rafts,moored,sparkle,map,sign,paint } = data
  const group = useRef<Group>(null!)
  const ripples = useRef<Mesh>(null!)
  useEffect(() => () => data.dispose(),[data])
  useFrame(({camera,clock,scene}) => {
    const d = (camera.position.x-cx)**2 + (camera.position.z-cz)**2
    group.current.visible = d < rangeLimit(scene.fog)**2
    if (!group.current.visible) return
    ripples.current.position.x = 0.32*Math.sin(clock.elapsedTime*0.76)
    ripples.current.visible = d < 90**2
    const { near,mid,floating } = detailRanges[quality]
    const far = scene.fog instanceof Fog ? scene.fog.far : 203
    for (const mesh of group.current.children) {
      if (!(mesh instanceof Mesh) || !mesh.userData.tile) continue
      const { center, radius } = mesh.geometry.boundingSphere
      const distance = camera.position.distanceToSquared(center)
      const limit = mesh.userData.tile === 'raft' ? floating : far+radius
      mesh.visible = distance < limit**2
      if (!mesh.visible) continue
      const shore = mesh.userData.tile === 'shore'
      const tier = distance < near**2 ? 2 : distance < (shore ? mid+16 : mid)**2 ? 1 : 0
      mesh.geometry.setDrawRange(0, mesh.geometry.userData.ends[tier])
      mesh.castShadow = quality !== 'low' && !shore && distance < 44**2
    }
  })
  return <group ref={group}>
    <mesh position={[cx,level,cz]} rotation-x={-Math.PI/2} receiveShadow>
      <planeGeometry args={[width,length]} />
      <meshLambertMaterial map={map} color={flood ? '#d1f3ff' : '#fff'} />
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
    {banks.map(g => <mesh key={g.uuid} geometry={g} material={paint} userData={{tile:'shore'}} />)}
    {accents.map(g => <mesh key={g.uuid} geometry={g} material={paint} userData={{tile:'canal'}} receiveShadow />)}
    {rafts.map(g => <mesh key={g.uuid} geometry={g} material={paint} position-y={level} userData={{tile:'raft'}} receiveShadow />)}
    <mesh geometry={moored} material={paint} position-y={level} visible={!sailing} castShadow receiveShadow />
    <mesh geometry={sparkle} ref={ripples} position-y={level} receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} transparent opacity={0.55} depthWrite={false} />
    </mesh>
  </group>
}

export function Wetland() {
  const [loaded,setLoaded] = useState(false)
  useFrame(({camera,scene}) => {
    if (!loaded && (camera.position.x-cx)**2+(camera.position.z-cz)**2<rangeLimit(scene.fog)**2) setLoaded(true)
  })
  return loaded ? <WaterAndTrees /> : null
}
````

### src/World.tsx

````tsx
import { Suspense, useEffect, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { Vector3 } from 'three'
import { Discoveries } from './Discoveries'
import { calendar, tick } from './calendar'
import { adapt, autoLevels, newBudget, pixelRatio, readings } from './performance'
import { Race } from './Race'
import { Sky, Sun } from './Sky'
import { Ground } from './Ground'
import { Player, Obstacles } from './Player'
import { Flora } from './Flora'
import { Scenery } from './Scenery'
import { location, useGame } from './game'
import { floorAt, spawnY } from './terrain'

function FrameBudget() {
  const preset=useGame(s=>s.preset)
  const budget=useMemo(()=>({...newBudget(),level:useGame.getState().level}),[preset])
  const sample=useMemo(()=>({last:0,frames:0,elapsed:0}),[preset])
  useFrame(()=>{
    const {ready,panel,meter}=useGame.getState()
    if (!ready || panel || document.hidden || (!meter && preset!=='auto')) {
      sample.last=sample.frames=sample.elapsed=0
      return
    }
    const now=performance.now()
    const prev=sample.last
    sample.last=now
    const dt=now-prev
    if (!prev || dt>1000) return
    sample.frames++
    sample.elapsed+=dt
    if (sample.elapsed<1000) return
    const fps=sample.frames*1000/sample.elapsed
    Object.assign(readings,{fps:Math.round(fps),ms:Math.round(1000/fps)})
    sample.frames=sample.elapsed=0
    if (preset==='auto' && adapt(budget,fps)) {
      useGame.setState({level:budget.level,quality:autoLevels[budget.level].quality})
    }
  })
  return null
}

function Clock() {
  useFrame((_,dt)=>{
    const state=useGame.getState()
    if (!state.ready || state.panel) return
    tick(calendar,Math.min(dt,.15))
    if (state.season!==calendar.season) useGame.setState({season:calendar.season})
  },-2)
  return null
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

export function World({ onCanvasReady }: { onCanvasReady: () => void }) {
  const quality = useGame(s => s.quality)
  const racing = useGame(s => s.mode==='race')
  const paused = useGame(s => !!s.panel)
  const preset=useGame(s=>s.preset)
  const level=useGame(s=>s.level)
  const ratio=()=>pixelRatio(preset,level,window.innerWidth,window.innerHeight,window.devicePixelRatio)
  const [dpr,setRatio]=useState(ratio)
  useEffect(()=>{
    const resize=()=>setRatio(ratio())
    resize()
    window.addEventListener('resize',resize)
    return ()=>window.removeEventListener('resize',resize)
  },[preset,level])
  return <Canvas onCreated={onCanvasReady} shadows flat dpr={dpr} frameloop={paused ? 'demand' : 'always'}
    camera={{ fov: 58, near: 0.05, far: 620, position: [0, spawnY + 3, 43.6] }}
    gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}>
    <color attach="background" args={['#9ed7dc']} />
    <fog attach="fog" args={['#9bdae4', 11, 203]} />
    <Suspense fallback={null}>
      <Physics timeStep={1 / 60} updatePriority={-1} paused={paused} colliders={false}>
        <Ground />
        <Obstacles />
        <Player />
        {racing && <Race/>}
      </Physics>
      <Clock />
      <FrameBudget/>
      <Sky />
      <Sun />
      <Scenery />
      <Discoveries />
      <Flora quality={quality} />
      <Waypoint />
    </Suspense>
  </Canvas>
}
````

### src/activities.ts

````ts
import { bridgeX, channelX, heightAt, khmer, onDeck, quarryDistance, statue, tower } from './terrain.ts'
import { distance, type Point } from './trails.ts'

export type Mode='foot'|'bike'|'boat'|'race'
export type Waterway='trasu'|'tapa'
export const clamp=(x:number,a:number,b:number)=>Math.min(b,Math.max(a,x))
export const raceExit={x:29,z:147}
export const raceStart=29, raceLength=112, playerLane=123, rivalLane=132
export const gates=[-1.7,1.9,-1.4,1.85,-1.2].map((offset,i)=>({offset,at:18+i*20}))
export const gateRadius=1.25
export const boatStarts={
  trasu:{x:channelX(36),z:36,yaw:0},
  tapa:{x:-76,z:140,yaw:-Math.PI/2},
}
export function landing(place:Waterway,z:number) {
  if (place==='tapa') return {x:-61,z:141}
  const pier=clamp(z,-50,44)
  return {x:bridgeX(pier),z:pier}
}
export function bikeRestricted(p:Point) {
  if (onDeck(p.x,p.z)) return 'Cầu gỗ dành cho người đi bộ'
  if (distance(p,tower)<15 || distance(p,statue)<12 || distance(p,khmer)<14)
    return 'Xin xuống xe ở khu vực thờ tự'
  return ''
}

export type Drive = { speed:number; heading:number }
export function steer(drive:Drive,mode:'bike'|'boat',forward:number,turn:number,brake:boolean,dt:number) {
  const motor=mode==='bike'
  const throttle=clamp(forward,-1,1)
  const target=brake ? 0 : throttle*(motor?(forward<0?4:15):(forward<0?2.4:5.6))
  const gain=brake ? 12 : !forward ? (motor?2.3:1.5) : motor?2:2.6
  drive.speed+=(target-drive.speed)*(1-Math.exp(-gain*dt))
  drive.heading+=clamp(turn,-1,1)*(motor?2.05:1.68)*dt
}

// Bảo vệ cả mũi lẫn đuôi, không cho xuồng xuyên vách đá hay lấn lên cầu gỗ.
export function boatPosition(waterway:Waterway,from:Point,heading:number,step:number) {
  const dx=Math.sin(heading)*step, dz=-Math.cos(heading)*step
  if (waterway==='trasu') {
    const z=clamp(from.z+dz,-53,45)
    const mid=channelX(z)
    const bend=mid-channelX(from.z)
    const x=clamp(from.x+dx+bend,mid-2.05,mid+1.4)
    return {x,z}
  }
  const clear=(p:Point)=>quarryDistance(p.x,p.z)<.84 && heightAt(p.x,p.z)<-.4
  const next={x:from.x+dx,z:from.z+dz}
  if (clear(next)) return next
  const across={x:from.x,z:next.z}
  if (clear(across)) return across
  const along={x:next.x,z:from.z}
  return clear(along)?along:{x:from.x,z:from.z}
}

export function newHeat() {
  return {
    countdown:3,time:0,run:0,rival:0,offset:0,sideSpeed:0,speed:0,rivalSpeed:0,
    energy:1,cleared:0,gate:0,boost:false,flash:0,hit:false,finished:false,
  }
}
export type Heat=ReturnType<typeof newHeat>
export const heat=newHeat()

// Hai làn riêng. Cổng đúng nhịp hồi lực và cú rẽ muộn sẽ làm mất đà.
export function raceStep(r:Heat,turn:number,push:boolean,dt:number) {
  if (r.finished) return
  if (r.countdown>0) {
    r.countdown=Math.max(0,r.countdown-dt)
    return
  }
  r.time+=dt
  r.flash=Math.max(0,r.flash-dt)
  r.sideSpeed+=(clamp(turn,-1,1)*4.9-r.sideSpeed)*(1-Math.exp(-12*dt))
  r.offset=clamp(r.offset+dt*r.sideSpeed,-2.55,2.55)
  r.boost=push && r.energy>0
  r.energy=clamp(r.energy+(r.boost?-.21:push?0:.075)*dt,0,1)
  const pace=r.boost?13.6:8.6
  r.speed+=(pace-r.speed)*(1-Math.exp(-2.6*dt))
  r.run=Math.min(raceLength,r.run+r.speed*dt)
  const marker=gates[r.gate]
  if (marker && r.run>=marker.at) {
    r.gate++
    r.hit=Math.abs(r.offset-marker.offset)<=gateRadius
    r.flash=.9
    if (r.hit) {
      r.cleared++
      r.energy=Math.min(1,r.energy+.3)
    } else r.speed*=.43
  }
  r.rivalSpeed+=(10.7+.5*Math.sin(r.time*2)-r.rivalSpeed)*(1-Math.exp(-2.5*dt))
  r.rival=Math.min(raceLength,r.rival+r.rivalSpeed*dt)
  r.finished=r.run>=raceLength
}
````

### src/activity.css

````css
.day-button {
  position:absolute; top:calc(var(--top) + 62px); right:var(--right); display:flex;
  align-items:center; gap:7px; color:#fff6d9; padding:7px 10px 7px 13px; border-radius:30px;
  border:1px solid #f6db9fb8; font-size:12px; font-weight:600; line-height:1.4;
  box-shadow:0 3px 7px #0f271c44; background:linear-gradient(100deg,#102e2acf,#143d32ce)
}
.day-button:hover { background:#204b3b }
.day-button svg,.day-button b { color:var(--gold) }
.day-button b,.aboard p,.timing,.day-pick b,.result-box { font-variant-numeric:tabular-nums }
.day-button kbd,.aboard kbd { min-width:19px; height:19px; font-size:11px; padding:0 4px; border-width:1px }
.day-button em { width:4px; height:4px; margin:0 2px }
.aboard svg { flex-shrink:0 }
.panel.activities { width:min(528px,94vw) }
.activities .divider { margin-block:13px 17px }
.excursions { display:grid; grid-template-columns:1fr 1fr; gap:9px }
.excursions button {
  isolation:isolate; position:relative; overflow:hidden; display:grid; justify-items:start; text-align:left;
  border-radius:12px; padding:14px; color:#fff8db; font-size:16px; font-weight:600; line-height:1.22;
  background:linear-gradient(135deg,var(--shade) 20%,var(--light)); box-shadow:inset 0 0 0 1px #042f2421;
}
.excursions button:before,.excursions button:after {
  content:''; position:absolute; pointer-events:none; z-index:-1
}
.excursions button:before {
  width:42px; height:42px; background:#ffe1a3b0; right:17px; top:12px; border-radius:50%;
  box-shadow:0 0 0 9px #fff2be18,0 0 0 20px #fff2be10; transition:transform .25s
}
.excursions button:after {
  inset:0; background:linear-gradient(170deg,transparent,var(--shade) 90%),var(--shade);
  opacity:.82; clip-path:polygon(0 28%,19% 43%,33% 32%,49% 50%,65% 40%,74% 29%,88% 45%,100% 37%,100% 100%,0 100%)
}
.excursions button:hover:before { transform:translateY(-6px) }
.excursions button:disabled { filter:grayscale(.75); cursor:default }
.excursions .road { --shade:#783d2a; --light:#ec9556 }
.excursions .field { --shade:#874820; --light:#dcaf31 }
.excursions .grove { --shade:#10473a; --light:#89b96b }
.excursions .lake { --shade:#154255; --light:#4cbbc0 }
.excursions svg { height:29px; width:29px; color:#ffe2a0; margin-bottom:14px; stroke-width:1.7 }
.excursions small { color:inherit; font-size:12px; margin-top:4px; font-weight:400 }
.day-pick { display:flex; align-items:center; justify-content:space-between; margin-top:21px }
.day-pick b,.personal-best { color:#855c24; font-size:12px; font-weight:600 }
.quality.times { margin:10px 0 6px }
.quality.times button { font-size:12px; flex-direction:column; min-height:60px }
.quality.seasons { margin:0 0 12px }
.activities .primary { margin-top:14px }
.race-illustration {
  color:#fff8da; background:linear-gradient(110deg,#913716,#c67c25); display:flex; gap:11px;
  justify-content:center; align-items:center; padding:13px; border-radius:12px
}
.personal-best { margin-top:12px }
.result-box { display:grid; justify-items:center; gap:6px; margin-bottom:10px }
.result-box svg { width:38px; color:#b66b19 }
.result-box strong { font:700 34px var(--serif) }
.result-box b { color:#9f5c10 }
.race-pause { position:absolute; right:var(--right); top:var(--top) }
.timing {
  width:min(420px,calc(100% - 145px)); position:absolute; left:50%; top:var(--top); transform:translateX(-50%);
  background:#102f2cef; padding:10px 22px 13px; border-radius:16px; border:1px solid #ffe7ac96;
  box-shadow:0 5px 16px #102d2845; font-weight:600; font-size:14px; color:#fffbeb
}
.race-top,.endurance { display:flex; justify-content:space-between; align-items:center; gap:10px }
.race-top strong { color:var(--gold); font-size:20px }
.race-line { position:relative; height:4px; border-radius:2px; margin:12px 3px 16px; background:#fff6d448 }
.race-line i {
  position:absolute; top:50%; width:12px; height:12px; border:2px solid #ffefd2; background:#3bc8b6;
  box-shadow:0 1px 4px #18201280; border-radius:50%; transform:translate(-50%,-50%)
}
.race-line i+i { width:14px; height:14px; background:#e54d29; border-color:var(--gold) }
.endurance { color:var(--gold); font-size:13px }
.endurance div { flex:1; height:8px; background:#fffbeb29; border-radius:10px }
.endurance i { display:block; background:linear-gradient(90deg,#ffb335,#ffe69d); height:100%; border-radius:inherit }
.countdown,.race-flash {
  position:absolute; top:27%; left:50%; transform:translateX(-50%); color:#fff4c8;
  font:700 clamp(32px,5vw,65px) var(--serif); text-shadow:0 3px 3px #672a09,0 4px 12px #210f07da; white-space:nowrap
}
.race-flash {
  top:calc(var(--top) + 117px); background:#142d24cc; border-radius:30px; font:600 15px 'Be Vietnam Pro',sans-serif;
  padding:8px 17px; text-shadow:inherit; color:#ffdf83
}
.race-hints { right:50%; transform:translateX(50%); white-space:nowrap }
@media(pointer:coarse),(max-width:760px) {
  .day-button { top:calc(var(--top) + 153px); right:auto; left:var(--left); min-height:37px; padding:6px 12px }
  .day-button kbd,.aboard kbd { display:none }
  .day-button { font-size:11px; gap:5px }
  .timing { padding:9px 14px; font-size:13px }
  .race-top strong { font-size:16px }
  .race-flash { top:calc(var(--top) + 99px); font-size:13px }
}
@media(max-width:540px) {
  .day-button { top:calc(var(--top) + 137px) }
  .timing { left:var(--left); transform:none; width:calc(100% - 85px) }
  .activities h2 { font-size:22px }
  .excursions { gap:6px }
  .excursions button { padding:11px; font-size:14px }
  .excursions svg { height:25px; width:25px; margin-bottom:11px }
  .excursions small,.quality.times button,.day-pick b,.quality.seasons button { font-size:11px }
  .quality.times button { padding:1px; line-height:1.2 }
  .activities .paper { padding-inline:17px }
  .race-top,.endurance { font-size:12px }
}
@media(max-height:500px) {
  .day-button { top:calc(var(--top) + 135px); min-height:32px; padding:5px 8px; font-size:10px }
  .day-button span { display:none }
  .timing { width:min(310px,65vw); padding:6px 13px }
  .race-line { margin:7px 3px 9px }
  .race-top,.endurance { font-size:11px }
  .race-flash { top:calc(var(--top) + 72px); font-size:11px; padding:5px 11px }
}
@media(min-width:550px) and (max-height:550px) {
  .panel.activities { width:min(810px,96vw); max-height:calc(100dvh - 12px) }
  .activities .paper {
    display:grid; grid-template-columns:1fr 1fr; grid-template-rows:auto auto auto auto auto auto;
    gap:6px 14px; padding:14px 20px 18px
  }
  .activities .book-title,.activities .divider { display:none }
  .activities button.back { display:none }
  .activities .close { top:9px; right:9px }
  .activities h2 { grid-column:span 2; padding:4px; font-size:20px; margin-bottom:4px }
  .activities .excursions { grid-row:2 / 7; gap:6px }
  .activities .excursions button { font-size:13px; align-content:center; padding:9px }
  .activities .excursions small { font-size:10px; margin-top:3px }
  .activities .excursions svg { margin-bottom:6px; width:22px; height:22px }
  .activities .excursions button:before { width:26px; height:26px; right:12px }
  .activities .day-pick,.activities .quality,.activities .primary { margin:0 }
  .day-pick h3 { font-size:13px }
  .day-pick b { font-size:11px }
  .activities .times button { min-height:49px; font-size:10px; line-height:1.15; padding:2px }
  .activities .seasons button,.activities .primary { min-height:37px; font-size:12px }
  .activities small { font-size:11px; line-height:1.3 }
}
@media(max-width:365px) {
  .touch .run { right:calc(var(--right) + 54px); bottom:calc(var(--bottom) + 77px) }
  .excursions button { font-size:13px }
}
@media(max-width:549px) and (max-height:670px) {
  .panel.activities { max-height:calc(100dvh - 12px) }
  .activities .paper { padding:18px 16px }
  .activities .book-title { display:none }
  .activities h2 { font-size:18px; margin:3px 24px }
  .activities .divider { margin:9px 0 12px }
  .activities .excursions button { padding:9px }
  .activities .excursions small { font-size:10px }
  .activities .excursions svg { margin-bottom:5px; width:21px; height:21px }
  .activities .day-pick { margin-top:13px }
  .activities .times button { min-height:50px; font-size:10px }
  .activities .seasons { margin-bottom:7px }
  .activities .primary { margin-top:10px }
  .activities .paper>small { font-size:11px }
}
````

### src/audio.ts

````ts
import { location, useGame } from './game'
import { onDeck } from './terrain'

// Tạo sẵn vài biến thể tiếng đế giày. Có một tiếng chạm ngắn, sau đó là
// tiếng sỏi vụn hoặc cộng hưởng của tấm ván. Chỉ cấp phát bộ đệm khi mở âm thanh.
function sole(ctx: AudioContext, wood: boolean) {
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * .24), ctx.sampleRate)
  const samples = buffer.getChannelData(0)
  const pitch = .93 + Math.random() * .14
  let low = 0, mid = 0, grain = 0
  for (let i = 0; i < samples.length; i++) {
    const t = i / ctx.sampleRate
    const n = Math.random() * 2 - 1
    low += (n - low) * .045
    mid += (n - mid) * .34
    if (Math.random() < .003) grain = Math.random()
    grain *= .993
    const phase = Math.PI * 2 * t * pitch
    const impact = Math.sin(phase * (94 + 64 * Math.exp(-45*t))) * .25 + low * 1.6
    const surface = wood
      ? .24 * Math.sin(phase * 261) + .12 * Math.sin(phase * 496) + mid * .5
      : (mid - low) * (.21 + grain * .7)
    samples[i] = Math.min(1, t * 500) * (
      impact * Math.exp(-30*t) + surface * Math.exp((wood ? -29 : -18)*t)
    )
  }
  return buffer
}

function makeEngine(ctx: AudioContext) {
  const master = ctx.createGain()
  master.gain.value = 0
  master.connect(ctx.destination)
  // Làm dịu tiếng sỏi và tiếng gõ ván riêng cho bước đi bộ.
  const softSteps = ctx.createBiquadFilter()
  softSteps.type = 'lowpass'
  softSteps.frequency.value = 1400
  softSteps.Q.value = -3
  softSteps.connect(master)
  const dirt = Array.from({ length: 4 }, () => sole(ctx, false))
  const planks = Array.from({ length: 3 }, () => sole(ctx, true))
  let index = 0
  const request = new AbortController()
  async function loadLoop(name: string, ready: (buffer: AudioBuffer) => void) {
    const response = await fetch(import.meta.env.BASE_URL + name, { signal: request.signal })
    if (!response.ok) return
    const buffer = await ctx.decodeAudioData(await response.arrayBuffer())
    if (!request.signal.aborted) ready(buffer)
  }
  function startLoop(buffer: AudioBuffer, level: number, fade: number, rate = 1) {
    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true
    source.playbackRate.value = rate
    const gain = ctx.createGain()
    gain.gain.value = 0
    gain.gain.setTargetAtTime(level, ctx.currentTime, fade)
    source.connect(gain).connect(master)
    source.onended = () => { source.disconnect(); gain.disconnect() }
    source.start()
    return { source, gain, rate, level }
  }
  let motorBuffer: AudioBuffer | undefined
  let motor: ReturnType<typeof startLoop> | undefined
  function syncMotor() {
    const { ready, mode, panel, muted } = useGame.getState()
    if (ready && mode === 'bike' && !panel && !muted && !document.hidden) {
      if (motorBuffer && !motor) motor = startLoop(motorBuffer, .30, .045, .88)
    } else if (motor) {
      motor.gain.gain.setTargetAtTime(0, ctx.currentTime, .018)
      motor.source.stop(ctx.currentTime + .1)
      motor = undefined
    }
  }
  function rev(speed: number, throttle: number) {
    if (!motor) return
    // Tay ga phản hồi ngay, vận tốc giữ tiếng máy khi xe còn trôi.
    const travel = Math.min(1, speed / 15)
    const gas = throttle < 0 ? -throttle * .4 : throttle
    const rate = .88 + .91 * travel + .33 * gas
    const level = .30 + .17 * travel + .19 * gas
    if (Math.abs(motor.rate - rate) < .01 && Math.abs(motor.level - level) < .005) return
    motor.rate = rate
    motor.level = level
    motor.source.playbackRate.setTargetAtTime(rate, ctx.currentTime, .1)
    motor.gain.gain.setTargetAtTime(level, ctx.currentTime, .09)
  }
  // Tải độc lập để lỗi ở một tệp không làm mất các âm thanh còn lại.
  void loadLoop('an-giang.mp3', buffer => startLoop(buffer, .82, .4)).catch(() => {})
  void loadLoop('xe-may.mp3', buffer => {
    motorBuffer = buffer
    syncMotor()
  }).catch(() => {})

  function play(kind: 'step' | 'jump' | 'land', speed: number) {
    const { panel, running } = useGame.getState()
    if (ctx.state !== 'running' || panel || document.hidden) return
    const bank = onDeck(location.x, location.z) ? planks : dirt
    const source = ctx.createBufferSource()
    source.buffer = bank[index++ % bank.length]
    const gain = ctx.createGain()
    const level = kind === 'land' ? .98 : kind === 'jump' ? .42 : .39 + Math.min(7, speed) * .05
    const walking = kind === 'step' && !running
    if (walking) {
      const now = ctx.currentTime
      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(level * .25, now + .012)
    } else gain.gain.value = level
    source.playbackRate.value = (kind === 'land' ? .76 : kind === 'jump' ? 1.38 : 1) * (.94 + Math.random() * .12)
    source.connect(gain).connect(walking ? softSteps : master)
    source.start()
  }
  function update() {
    const { muted, volume, panel, ready } = useGame.getState()
    const audible = ready && !muted && !document.hidden && (!panel || panel === 'settings')
    master.gain.setTargetAtTime(audible ? volume / 100 : 0, ctx.currentTime, .025)
    syncMotor()
    if (document.hidden && ctx.state === 'running') void ctx.suspend().catch(() => {})
    else if (audible && ctx.state !== 'running') void ctx.resume().catch(() => {})
  }
  return { play, rev, update, ctx, close() { request.abort(); void ctx.close().catch(() => {}) } }
}

let engine: ReturnType<typeof makeEngine> | undefined
export function motorSound(speed: number, throttle: number) {
  engine?.rev(speed, throttle)
}

export function footfall(kind: 'step' | 'jump' | 'land', speed = 0) {
  if (!useGame.getState().muted) engine?.play(kind, speed)
}

export function connectAudio() {
  // Việc mở AudioContext phải nằm trong thao tác của người chơi, nhất là trên iOS.
  function unlock() {
    if (!window.AudioContext || useGame.getState().muted || engine?.ctx.state === 'running') return
    try {
      engine ??= makeEngine(new AudioContext())
      engine.update()
    } catch { /* Thiết bị không hỗ trợ âm thanh vẫn chơi được. */ }
  }
  const gestures = ['pointerdown', 'keydown', 'touchend', 'click']
  for (const event of gestures) window.addEventListener(event, unlock, true)
  const unsubscribe = useGame.subscribe((current, previous) => {
    if (previous.muted && !current.muted) unlock()
    if (current.mode !== previous.mode || current.volume !== previous.volume || current.muted !== previous.muted ||
        current.panel !== previous.panel || current.ready !== previous.ready) engine?.update()
  })
  function visibility() { engine?.update() }
  document.addEventListener('visibilitychange', visibility)
  return () => {
    unsubscribe()
    for (const event of gestures) window.removeEventListener(event, unlock, true)
    document.removeEventListener('visibilitychange', visibility)
    engine?.close()
    engine = undefined
  }
}
````

### src/calendar.ts

````ts
export type Season = 'dry' | 'flood'
export type Calendar = { hour:number; season:Season }
export const calendar:Calendar = { hour:8, season:'dry' }
export const daySeconds=720
export const floodLevel=.47

// Một ngày chơi dài 12 phút. Hai mùa luân phiên vào nửa đêm.
export function tick(time:Calendar,seconds:number) {
  const total=time.hour+seconds*24/daySeconds
  if (Math.floor(total/24)%2===1) time.season=time.season==='dry'?'flood':'dry'
  time.hour=total%24
}
export function clockText(hour:number) {
  const minutes=Math.floor(hour*60)%1440
  return String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0')
}
export function seasonName(season:Season) {
  return season==='dry'?'Mùa khô':'Mùa nước nổi'
}
export function parseWorld(raw:string|null) {
  const time:Calendar={hour:8,season:'dry'}
  let best=0
  try {
    const v=JSON.parse(raw||'null')
    if (Number.isFinite(v?.hour) && v.hour>=0 && v.hour<24) time.hour=v.hour
    if (v?.season==='flood') time.season='flood'
    if (Number.isFinite(v?.best) && v.best>0 && v.best<120) best=v.best
  } catch { /* Tách thời tiết khỏi dữ liệu sổ tay. */ }
  return {time,best}
}
````

### src/chart.ts

````ts
import { bounds, channelX, heightAt, inField, randomSequence, tramDistance } from './terrain'
import { trails, type Point } from './trails'

export const width = bounds.east - bounds.west
export const height = bounds.south - bounds.north
const pixels = 2
const ramps = ['#d9d586','#c6cc79','#aac474','#90b263','#78a35d','#67985a','#568b54','#497f50','#387650','#326c4b','#2f664e']

export function path(ctx:CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D, points:Point[]) {
  ctx.beginPath()
  for (const p of points) ctx.lineTo(p.x,p.z)
}

// Vẽ nền một lần. Vị trí và lộ trình được cập nhật trên một lớp riêng.
export function drawChart(canvas:HTMLCanvasElement|OffscreenCanvas) {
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
}
````

### src/chart.worker.ts

````ts
import { drawChart } from './chart'

const surface=new OffscreenCanvas(1,1)
drawChart(surface)
const bitmap=surface.transferToImageBitmap()
globalThis.postMessage(bitmap,{transfer:[bitmap]})
````

### src/game.ts

````ts
import { bikeRestricted, boatStarts, heat, landing, newHeat, raceExit, type Mode, type Waterway } from './activities'
import { calendar, parseWorld, type Season } from './calendar'
import { initialQuality, type Preset, type Quality } from './performance'
import { create } from 'zustand'
import { floorAt, start } from './terrain'
import { chapters, closestSpot, correctAnswer, emptyProgress, goalFor, nextTask, spotById, type Progress } from './story'
import { decode, encode, fresh, slot } from './save'
import { distance, placeById, type Place } from './trails'

export type Panel = 'pause' | 'guide' | 'map' | 'settings' | 'arrived' | 'journal' | 'encounter' | 'reset' | 'activities' | 'raceIntro' | 'result' | null
export type { Quality } from './performance'
export const touchDevice = () => matchMedia('(pointer: coarse)').matches
const key = 'that-son:settings:1'
const volumeKey = 'that-son:sound:1'
function readSound() {
  try {
    const config = JSON.parse(localStorage.getItem(volumeKey) || 'null')
    if (Number.isInteger(config?.volume) && config.volume > 0 && config.volume <= 100)
      return { volume: config.volume as number, muted: config.muted === true }
  } catch { /* Dùng âm lượng mặc định nếu không đọc được cài đặt. */ }
  return { volume: 65, muted: false }
}
function readMeter() {
  try { return localStorage.getItem('that-son:fps')==='on' } catch { return false }
}
function readQuality(): Preset {
  try {
    const value = localStorage.getItem(key)
    if (value === 'auto' || value === 'low' || value === 'medium' || value === 'high') return value
  } catch { /* Chơi tiếp nếu trình duyệt chặn lưu trữ. */ }
  return touchDevice() ? 'auto' : 'high'
}

const preset=readQuality()
export const defaults = { yaw: 0, pitch: 0.025, distance: 5.35 }
function restore() {
  try { return decode(localStorage.getItem(slot)) } catch { return fresh() }
}
const worldSlot='that-son:world:1'
function restoreWorld() {
  try { return parseWorld(localStorage.getItem(worldSlot)) } catch { return parseWorld(null) }
}
const world=restoreWorld()
Object.assign(calendar,world.time)
const saved=restore()
export const origin=saved.position
export const view = { ...defaults, yaw:origin.yaw, pitch:origin.pitch }
export const input = {
  transfer: null as Place | null, keys: new Set<string>(), stickX: 0, stickY: 0, jump: false, action:false, reset: false,
}
export function clearInput() {
  input.keys.clear()
  input.stickX = input.stickY = 0
  input.jump = input.action = false
}

const initial = saved.tracked ? goalFor(nextTask(saved,saved.tracked)!) : placeById[saved.destination]
export const location = {
  speed:0, x:origin.x, y:floorAt(origin.x,origin.z), z:origin.z, yaw:view.yaw, meters:Math.round(distance(origin,initial)),
}

type Game = Progress & {
  mode:Mode
  waterway:Waterway
  best:number
  record:boolean
  season:Season
  changeWorld:(hour:number,season:Season)=>void
  board:(waterway:Waterway)=>void
  toggleRide:()=>void
  startRace:()=>void
  finishRace:()=>void
  leaveRace:()=>void
  tracked:string|null
  nearby:string|null
  encounter:string|null
  notice:string
  saving:boolean
  track:(chapter:string, travel?:boolean)=>void
  interact:()=>void
  solve:(answer:number[])=>boolean
  visit:(ids:string[])=>void
  newGame:()=>void
  panel: Panel
  ready: boolean
  running: boolean
  toggleRun: () => void
  muted: boolean
  volume: number
  setVolume: (value: number) => void
  quality: Quality
  preset: Preset
  level: number
  meter:boolean
  setMeter:(enabled:boolean)=>void
  reached: boolean
  area: string
  target: Place
  navigate: (target: Place, travel?: boolean) => void
  showKeys: boolean
  open: (panel: Panel) => void
  setQuality: (preset: Preset) => void
  restart: () => void
}

export const useGame = create<Game>((set, get) => ({
  ...readSound(),
  mode:'foot', waterway:'trasu', best:world.best, record:false, season:calendar.season,
  changeWorld(hour,season) {
    Object.assign(calendar,{hour,season})
    set({season,panel:null})
  },
  board(waterway) {
    clearInput()
    const {x,z,yaw}=boatStarts[waterway]
    input.reset=false
    input.transfer={ ...placeById[waterway], approach:{x,z}, look:{x:x+Math.sin(yaw), z:z-Math.cos(yaw)} }
    set({mode:'boat',waterway,panel:null,nearby:null,notice:'',reached:false})
  },
  toggleRide() {
    const {mode,waterway}=get()
    if (mode==='race' || input.transfer || input.reset) return
    clearInput()
    if (mode==='boat') {
      input.transfer={ ...placeById[waterway], approach:landing(waterway,location.z) }
    }
    const notice=mode==='foot' ? bikeRestricted(location) : ''
    set({mode:mode==='foot' && !notice?'bike':'foot',panel:null,nearby:null,notice})
  },
  startRace() {
    clearInput()
    input.reset=false
    input.transfer=null
    Object.assign(heat,newHeat())
    set({mode:'race',panel:null,record:false,nearby:null,notice:'',reached:false})
  },
  finishRace() {
    const best=get().best
    const record=!best || heat.time<best
    clearInput()
    set({panel:'result',record,best:record?heat.time:best})
  },
  leaveRace() {
    clearInput()
    input.transfer={...placeById.rice,approach:raceExit}
    set({mode:'foot',panel:null,record:false})
  },
  setVolume(value) {
    const sound = { volume: value > 0 ? Math.min(100, Math.round(value)) : get().volume, muted: value <= 0 }
    set(sound)
    try { localStorage.setItem(volumeKey, JSON.stringify(sound)) } catch { /* Giữ trong phiên. */ }
  },
  running: false,
  toggleRun: () => set(state => ({ running: !state.running })),
  panel: null, ready: false, quality: initialQuality(preset), preset, level:0, meter:readMeter(), reached: false, showKeys: true,
  target:initial, tracked:saved.tracked, area:'cam', visited:saved.visited, found:saved.found,
  pages:saved.pages, met:saved.met, saving:true, nearby:null, encounter:null, notice:'',
  track(chapter,travel=false) {
    const id=nextTask(get(),chapter)
    if (!id) return
    const target=goalFor(id)
    clearInput()
    input.reset=false
    input.transfer=travel ? target : null
    set({ mode:travel?'foot':get().mode, target, tracked:chapter, panel:null, reached:false, nearby:null })
  },
  visit(ids) {
    const state=get()
    const visited=[...new Set([...state.visited,...ids])]
    const arrived=state.target.id==='view' && ids.includes('view')
    const changes=advance(state,{ visited })
    if (arrived) {
      clearInput()
      if (!changes.target) changes.reached=true
    }
    set({ ...changes, panel:arrived?'arrived':state.panel })
  },
  interact() {
    const state=get()
    if (state.mode!=='foot' || state.panel || !state.ready || input.reset || input.transfer) return
    const current=closestSpot(state,location,state.target.id)
    if (!current || current.id!==state.nearby) return
    const id=current.id
    if (current.action==='pick') {
      const found=[...state.found,id]
      set({ ...advance(state,{found}), nearby:null, notice:current.name })
      return
    }
    clearInput()
    const met=current.person && !state.met.includes(id) ? [...state.met,id] : state.met
    set({ ...advance(state,{met}), encounter:id, panel:'encounter', notice:'' })
  },
  solve(answer) {
    const state=get()
    const id=state.encounter
    if (!id || state.panel!=='encounter' || spotById[id]?.action!=='page' ||
        nextTask(state,id)!==id || !correctAnswer(id,answer)) return false
    const pages=[...state.pages,id]
    const next=chapters.find(chapter=>!pages.includes(chapter.id))
    const target=next ? goalFor(nextTask({...state,pages},next.id)!) : placeById[id]
    set({ pages, target, tracked:next?.id??null, reached:!next, nearby:null })
    return true
  },
  newGame() {
    clearInput()
    input.reset=true
    input.transfer=null
    Object.assign(calendar,{hour:8,season:'dry'})
    set({ mode:'foot', best:0, season:'dry', ...emptyProgress(), target:goalFor('monk'), tracked:'cam', panel:null, reached:false,
      notice:'', encounter:null, nearby:null, running:false })
  },
  navigate(target, travel=false) {
    clearInput()
    input.reset = false
    input.transfer = travel ? target : null
    set({ mode:travel?'foot':get().mode, target, tracked:null, panel:null, reached:false, nearby:null })
  },
  open(panel) {
    if (get().panel==='result') return get().leaveRace()
    clearInput()
    set({ panel, notice:'' })
  },
  setMeter(meter) {
    try { localStorage.setItem('that-son:fps',meter?'on':'off') } catch { /* Giữ trong phiên */ }
    set({meter})
  },
  setQuality(preset) {
    if (get().preset===preset) return
    try { localStorage.setItem(key, preset) } catch { /* Chỉ lưu trong phiên hiện tại. */ }
    set({ preset, quality:initialQuality(preset), level:0 })
  },
  restart() {
    clearInput()
    input.reset = true
    input.transfer = null
    set({ mode:'foot', panel: null, reached: false, tracked:null, target:placeById.view, nearby:null, notice:'' })
  },
}))

// Đổi hướng chỉ khi bước đang theo dõi đã hoàn thành. Giữ nguyên đích đặt tay trên bản đồ.
function advance(state:Game,updates:Partial<Progress>):Partial<Game> {
  const merged={...state,...updates}
  const next=state.tracked && nextTask(merged,state.tracked)
  if (next && next!==state.target.id) return { ...updates, target:goalFor(next), reached:false }
  return updates
}

export function autoSave() {
  let previous='', lastWorld=''
  function save() {
    const state=useGame.getState()
    if (!state.ready) return
    const dest=input.transfer
    const pos=dest?.approach ?? location
    const point=input.reset ? start : state.mode==='boat' ? landing(state.waterway,pos.z) :
      state.mode==='race' ? raceExit : pos
    const look=dest?.look ?? dest
    const yaw=input.reset?0:state.mode==='race'?Math.PI/2:state.mode==='boat'?boatStarts[state.waterway].yaw:look?Math.atan2(look.x-point.x,point.z-look.z):view.yaw
    const position={ x:point.x, z:point.z, yaw, pitch:input.reset?defaults.pitch:view.pitch }
    const raw=encode(state,state.tracked,state.target.id,position)
    const environment=JSON.stringify({...calendar,best:state.best})
    try {
      if (raw!==previous) {
        localStorage.setItem(slot,raw)
        previous=raw
      }
      if (environment!==lastWorld) {
        localStorage.setItem(worldSlot,environment)
        lastWorld=environment
      }
      if (!state.saving) useGame.setState({saving:true})
    } catch {
      if (state.saving) useGame.setState({saving:false})
    }
  }
  const unsubscribe=useGame.subscribe((a,b)=>{
    if (a.visited!==b.visited || a.found!==b.found || a.met!==b.met || a.pages!==b.pages ||
        a.season!==b.season || a.mode!==b.mode || a.target!==b.target || a.tracked!==b.tracked || a.panel!==b.panel || a.ready!==b.ready) save()
  })
  const timer=window.setInterval(save,1800)
  window.addEventListener('pagehide',save)
  document.addEventListener('visibilitychange',save)
  return ()=>{
    unsubscribe()
    clearInterval(timer)
    window.removeEventListener('pagehide',save)
    document.removeEventListener('visibilitychange',save)
  }
}

export function turn(dx: number, dy: number) {
  view.yaw += dx * 0.005
  view.pitch = Math.min(1.04, Math.max(-0.26, view.pitch + dy * 0.004))
}

export function handleKeys() {
  const move = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE',
    'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight', 'Space']
  function keydown(e: KeyboardEvent) {
    if (e.metaKey || e.altKey || e.ctrlKey) return
    const { ready, mode, panel, open, restart, showKeys, toggleRide } = useGame.getState()
    if (!ready) return
    if (e.code === 'Escape' && !e.repeat) {
      open(panel ? null : 'pause')
      return
    }
    if (mode!=='race' && !e.repeat && ['KeyM','KeyH','KeyJ','KeyV'].includes(e.code)) {
      const name = e.code==='KeyV' ? 'activities' : e.code === 'KeyM' ? 'map' : e.code==='KeyJ' ? 'journal' : 'guide'
      open(panel === name ? null : name)
    }
    if (panel) return
    if (e.code==='KeyB' && !e.repeat) toggleRide()
    if (e.code==='KeyF' && !e.repeat) useGame.getState().interact()
    if (mode==='foot' && (e.code === 'ShiftLeft' || e.code === 'ShiftRight') && !e.repeat) {
      useGame.getState().toggleRun()
      return
    }
    if (mode!=='race' && e.code === 'KeyR' && !e.repeat) restart()
    if (e.code === 'KeyK' && !e.repeat) useGame.setState({ showKeys: !showKeys })
    if (move.includes(e.code)) {
      e.preventDefault()
      if (mode==='foot' && !e.repeat && e.code === 'Space') input.jump = true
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

### src/journal.css

````css
.hud .objective { text-align: left; text-shadow: inherit }
.objective:hover h2 { color: #fff2b1 }
.progress-pages { display:flex; align-items:center; gap:6px; margin-top:6px; color:#ffe2a6; font-size:12px; font-weight:600 }
.progress-pages kbd { height:18px; min-width:17px; margin-left:3px; font-size:10px; padding:0 3px; border-width:1px; opacity:.85 }
.interaction {
  position:absolute; bottom:15%; left:50%; transform:translateX(-50%); display:flex; align-items:center;
  gap:10px; min-height:48px; padding:9px 20px; max-width:88vw; border-radius:30px;
  font-weight:600; font-size:15px; color:#ffe39d; background:#11372ff0;
  box-shadow:0 4px 14px #18342270, inset 0 0 0 3px #113a33, inset 0 0 0 4px #ffdc8a48;
  border:1px solid #ffda87; white-space:nowrap;
}
.interaction:hover { background:#27523b }
.interaction kbd { background:#ffdc88; border-color:#fff0c3; color:#17342b }
.interaction.collected { color:#fff6d5; font-size:14px; pointer-events:none }
.save-status { margin-top:6px; text-align:center }
.panel .erase { color:#933919; font-size:13px; border:none; min-height:32px }
dialog.panel.journal, dialog.panel.encounter {
  background:#fdf8e9; border:1px solid #f5dca0; width:min(920px,94vw); max-height:94dvh;
}
dialog.panel.journal { overflow:hidden; height:min(702px,94dvh) }
.notebook { display:flex; flex-direction:column; height:100% }
.book-head { display:flex; align-items:center; gap:11px; padding:17px 62px 17px 25px; color:#ffe4a6; background:#143f36 }
.book-head h2 { font-size:25px; color:#fffaea }
.book-head span { display:flex; align-items:center; gap:7px; margin-left:auto; font-size:13px; font-weight:600 }
.panel .book-head .close { color:#fff9dc; top:12px; right:12px }
.panel .book-head .close:hover { color:#ffda76 }
.book-tabs { display:flex; gap:6px; padding:0 20px; border-bottom:1px solid #e3d8bc; background:#f7efd9 }
.book-tabs button {
  display:flex; align-items:center; justify-content:center; gap:7px; padding:14px 3px 11px;
  flex:1; font-weight:600; color:#6c684e; border-bottom:3px solid transparent;
}
.book-tabs button[aria-pressed=true] { color:#185345; border-color:#337560 }
.book-tabs button:hover { color:#a56420 }
.chapters { display:flex; flex:1; min-height:0 }
.chapter-index { width:32%; overflow-y:auto; padding:16px 12px; border-right:1px solid #e3d8bc; background:#faf3e1 }
.chapter-index button {
  display:flex; align-items:center; gap:11px; width:100%; padding:8px 12px; height:calc(100% / 7);
  min-height:60px; border-radius:11px; font-size:15px; font-weight:600; text-align:left; line-height:1.4;
}
.chapter-index button:hover { background:#f1e5c4 }
.chapter-index button[aria-pressed=true] { background:#f5e1ae; box-shadow:inset 0 0 0 1px #d9b467 }
.chapter-index button>b, .choices b {
  display:grid; place-items:center; border-radius:50%; border:1px solid #c9af72; color:#86612a;
  flex-shrink:0; width:30px; height:30px; font-size:14px; font-weight:600;
}
.chapter-index button[aria-pressed=true]>b, .choices .chosen b { color:#fff4ca; background:#185140; border-color:#185140 }
.chapter-index small { font-weight:400; font-size:12px; margin-top:3px }
.chapter-index button>svg { margin-left:auto; color:#926316; flex-shrink:0 }
.chapter-picker { display:none }
.chapter-detail { flex:1; min-width:0; min-height:0; display:flex; flex-direction:column }
.chapter-scroll, .entries { overflow-y:auto; flex:1; overscroll-behavior:contain }
.chapter-scroll, .entries, .chapter-index, dialog.encounter { scrollbar-width:thin; scrollbar-color:#bead83 transparent }
.painting { height:clamp(120px,21dvh,190px); width:100%; overflow:hidden }
.painting svg { display:block }
.chapter-text { padding:18px 28px }
.ink { display:flex; align-items:center; gap:7px; font-size:12px; color:#846022; font-weight:600 }
.panel.journal h3, .dialogue h2 { font:700 26px/1.3 var(--serif); letter-spacing:-.03em; margin-top:5px }
.panel.journal p { margin:7px 0 10px; line-height:1.6 }
.steps { list-style:none; padding:0; display:grid; gap:4px; margin:13px 0 0 }
.steps li { display:flex; align-items:center; gap:9px; color:#726f59; line-height:1.5; padding:1px 0 }
.steps li svg { flex-shrink:0 }
.steps .checked { color:#34725e }
.steps .current { color:#8a5416; font-weight:600 }
.journal-actions { display:flex; gap:10px; padding:13px 28px 18px; background:#fdf8e9; border-top:1px solid #e9ddbd }
.journal-actions button {
  font-weight:600; display:flex; flex:1; gap:7px; align-items:center; justify-content:center;
  border:1px solid #265642; border-radius:10px; min-height:43px;
}
.journal-actions button:hover { background:#f2e5c4 }
.journal-actions button+button { background:#1d513f; color:#fff6da }
.journal-actions button+button:hover { background:#316a4e }
.diary { margin:17px 0 0; border-top:1px solid #d9c79d; padding-top:15px }
.diary p { font: 500 17px/1.75 var(--serif); color:#4a4734 }
.finale { border-radius:12px; padding:14px 17px; margin-top:16px; background:#f7eac5 }
.panel .finale h3 { font:700 20px var(--serif); color:#875922 }
.entries { padding:18px 26px 26px }
.entry-heading { display:flex; align-items:center; gap:4px 12px; flex-wrap:wrap; margin-bottom:16px }
.entry-heading span { font-size:12px; margin-left:auto; color:#846531 }
.entry-cards { display:grid; grid-template-columns:1fr 1fr; gap:13px }
.entry-cards article { border-radius:13px; border:1px solid #dfd2ac; padding:16px 19px; background:#fffdf4 }
.entry-cards .locked { background:#f4efdf; color:#6b6755; border-style:dashed }
.entry-cards h4 { font:700 19px var(--serif); letter-spacing:-.02em; margin-top:6px }
.entry-cards article button, .clue-buttons button, .text-action {
  display:flex; align-items:center; gap:6px; color:#235740; font-size:13px; font-weight:600; min-height:36px;
}
.entry-cards article button:hover, .text-action:hover, .clue-buttons button:hover { text-decoration:underline }
dialog.panel.encounter { width:min(490px,92vw); overscroll-behavior:contain }
.conversation { position:relative }
.conversation .painting { height:clamp(104px,20vh,163px) }
.panel .conversation .close { border-radius:50%; width:36px; height:36px; background:#123b34de; color:#fff3d1 }
.dialogue { padding:21px 28px 24px }
.dialogue .primary { margin-top:19px }
.dialogue p { margin:11px 0; line-height:1.68 }
.recorded { display:flex; align-items:center; gap:9px; font-size:13px; color:#38644e; background:#eaf0d9; padding:10px 12px; border-radius:8px }
.recorded svg { flex-shrink:0 }
.choices { display:grid; gap:8px; margin:12px 0 4px }
.choices button { display:flex; gap:12px; align-items:center; background:#fffdf6; border:1px solid #ded0aa; padding:8px 13px; border-radius:9px; text-align:left }
.choices button:hover { background:#fbefcd }
.choices .chosen { background:#e4eed8; border-color:#59906e }
.choices .missed { border-color:#cc955f }
.choices b { width:25px; height:25px; font-size:12px }
.dialogue .wrong { color:#a43f23; font-size:13px; margin:9px 0 3px }
.clue-buttons { display:flex; gap:18px }
.text-action { margin:6px auto 0 }
.clues { font-size:13px; color:#6e531d; padding:12px 16px; background:#f6eccf; border-radius:9px }
.clues p { margin:6px 0 }
@media(pointer:coarse),(max-width:760px) {
  .progress-pages kbd,.interaction kbd { display:none }
  .progress-pages { margin-top:3px; font-size:10px }
  .objective { max-width:calc(100vw - 125px); padding-right:20px }
  .interaction { gap:7px; min-height:43px; font-size:13px; bottom:calc(var(--bottom) + 145px); padding:7px 15px }
}
@media(max-width:735px),(max-height:530px) {
  .book-head { padding:11px 47px 11px 15px; gap:8px }
  .book-head h2 { font-size:19px }
  .book-head span { font-size:11px; gap:4px }
  .book-head>svg { width:19px }
  .panel .book-head .close { top:4px; right:4px }
  .book-tabs { padding:0 6px; gap:0 }
  .book-tabs button { flex-direction:column; padding:7px 0 5px; font-size:11px; gap:2px }
  .chapters { flex-direction:column }
  .chapter-index { display:none }
  .chapter-picker {
    display:block; align-self:stretch; font:600 13px 'Be Vietnam Pro',sans-serif; min-height:39px;
    padding:0 12px; margin:10px 14px; width:calc(100% - 28px); border-radius:9px;
    background:#fbf2db; border:1px solid #d4bc84; color:#224734;
  }
  .chapter-text, .entries, .dialogue { padding:15px 18px }
  .panel.journal h3, .dialogue h2 { font-size:22px }
  .journal-actions { padding:10px 15px }
  .entry-cards { grid-template-columns:1fr }
  .entry-heading span { margin-left:0; width:100% }
  .painting { height:auto; aspect-ratio:3 }
  .diary p { font-size:16px }
}
@media(max-height:530px) and (orientation:landscape) {
  .interaction { bottom:var(--bottom); font-size:12px; max-width:52vw; white-space:normal; padding:5px 12px }
  .book-head { padding-block:7px }
  .panel .book-head .close { top:0 }
  .book-tabs button { flex-direction:row; gap:5px; padding:6px 0 }
  .chapters { flex-direction:row }
  .chapter-index { display:block; width:35%; padding:7px }
  .chapter-index button { min-height:50px; gap:8px; padding:6px; font-size:12px }
  .chapter-index small { font-size:10px }
  .chapter-picker { display:none }
  .chapter-text { padding:10px 14px }
  .journal-actions { padding:6px 12px }
  .journal-actions button { min-height:36px; font-size:12px }
  .conversation .painting, .chapter-scroll .painting { display:none }
  .dialogue .ink { padding-right:34px }
  .dialogue { padding:16px 20px }
  .dialogue p { margin:8px 0 }
  .choices { gap:5px }
  .choices button { padding:6px 12px }
  .dialogue .primary { margin-top:12px }
}
@media(max-width:360px) {
  .book-head>svg,.book-head span svg { display:none }
  .book-head h2 { font-size:16px }
  .book-tabs button { font-size:10px }
  .interaction { font-size:12px }
}
````

### src/loading.css

````css
/* Hiển thị ngay từ HTML trong lúc tải React, Three.js và bộ vật lý. */
#splash {
  position: fixed; inset: 0; z-index: 20; isolation: isolate; overflow: hidden; text-align: center;
  background: linear-gradient(#092a38, #266269 28%, #e8b275 53%, #f5bd75 68%, #092527 80%);
  color: #fff6d2; font: 400 15px 'Be Vietnam Pro', sans-serif;
  transition: opacity .44s ease;
}
#splash.done { opacity: 0; pointer-events: none }
#splash::before {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(ellipse 44% 37% at 50% 59%, #ffda88, #ffc1703b 63%, transparent);
}
#splash::after {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(ellipse 73% 68%, transparent 45%, #071e2694), linear-gradient(transparent 70%,#061d22a3);
}
.dawn {
  position: absolute; top: 54%; left: 50%; transform: translate(-50%,-50%);
  width: min(31vw,19vh); aspect-ratio: 1; border-radius: 50%; background: linear-gradient(#fff9cb,#ffda85);
  box-shadow: 0 0 0 1.8vh #fff7c513, 0 0 0 4.2vh #ffdf9f0e, 0 0 10vh 5vh #ffd58299;
}
#splash svg { position: absolute; height: 63%; bottom: 0; left: 50%; transform: translateX(-50%); width: 100% }
#splash .hills { min-width: 125vh }
#splash .palms { min-width: 84vh }
.flock { animation: breeze 6s ease-in-out infinite alternate }
.shimmer { animation: sparkle 2.3s ease-in-out infinite alternate }
@keyframes breeze { to { transform: translate(3.5%, -5%) } }
@keyframes sparkle { to { opacity: .58; transform: translateX(8px) } }
.splash-title, .loading-status { position: absolute; width: 100%; z-index: 1 }
.splash-title { top: 24%; transform: translateY(-50%); text-shadow: 0 4px 12px #07333ab3 }
.splash-title div {
  display: flex; justify-content: center; align-items: center; gap: 1.5em;
  color: #ffda91; font-size: clamp(11px, 1vw, 17px); letter-spacing: .4em; font-weight: 600; text-transform: uppercase;
}
.splash-title i { width: 5em; height: 1px; position: relative; background: linear-gradient(90deg, transparent, #ffdf91) }
.splash-title i:last-child { transform: rotate(180deg); margin-left: -.4em }
.splash-title i::after, #meter div::after {
  content: ''; position: absolute; width: 7px; height: 7px; background: #ffdc88;
  top: 50%; right: 0; transform: translate(50%,-50%) rotate(45deg);
}
#splash h1 {
  font: 700 min(8.95vw, 10.5vh, 98px)/1.3 'Lora Variable', Georgia, serif; letter-spacing: -.046em;
  color: #fff2c5; margin: .17em 0 0; text-shadow: 0 .04em #7249267d, 0 .08em .36em #193d3da8;
}
.loading-status { bottom: max(9%, env(safe-area-inset-bottom)); font-size: clamp(12px,1vw,16px) }
#loading-label { margin: 1.45em auto 0; max-width: 90vw; text-shadow: 0 2px 4px #061e21 }
#meter { width: min(65vw,370px); height: 3px; margin: auto; background: #fff2b73f; border-radius: 2px }
#meter div {
  position: relative; width: 5%; height: 100%; transition: width .36s ease-out;
  background: linear-gradient(to right,#d79f53,#ffe797); box-shadow: 0 0 12px #ffc54873;
}
#meter div::after { background: #fff3c4; border: 2px solid #f3c86b; box-shadow: 0 0 14px #ffbe53 }
#retry { background: #ffe498; color: #13332c; padding: 9px 20px; margin-top: 12px; border-radius: 30px }
@media (max-aspect-ratio: 4/5) {
  #splash .hills { min-width: 160vw; height: 57%; bottom: 2.5% }
  #splash .palms { min-width: 107vw; height: 45%; bottom: 8%; overflow: visible }
  #splash { background: linear-gradient(#0a2c39, #28626a 31%, #f5b774 57%, #092527 75%) }
  .splash-title { top: 25% }
  #splash h1 { max-width: 7em; font-size: min(14vw,10vh); margin: .42em auto 0; line-height: 1.09 }
  .loading-status { bottom: max(11%, env(safe-area-inset-bottom)) }
}
@media (max-height: 460px) {
  .loading-status { bottom: max(6%, env(safe-area-inset-bottom)) }
  #loading-label { margin-top: .85em }
  .splash-title { top: 22% }
}
@media (prefers-reduced-motion: reduce) {
  .flock, .shimmer { animation: none }
  #splash, #meter div { transition: none }
}
````

### src/main.tsx

````tsx
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/lora'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/600.css'
import './style.css'
import { useGame } from './game'
import { prepareChart } from './mapSource'

const splash = document.getElementById('splash')!
const meter = document.getElementById('meter')!
const label = document.getElementById('loading-label')!
const retry = document.getElementById('retry')!

function progress(value: number, message: string) {
  meter.setAttribute('aria-valuenow', String(value))
  meter.firstElementChild!.setAttribute('style', 'width:' + value + '%')
  label.textContent = message
}

function failed(error: unknown) {
  console.error(error)
  if (!splash.isConnected) return
  meter.hidden = true
  label.textContent = 'Không thể mở trò chơi. Hãy kiểm tra kết nối và hỗ trợ WebGL 2.'
  retry.hidden = false
  retry.onclick = () => window.location.reload()
}

async function start() {
  prepareChart()
  progress(24, 'Đang chuẩn bị hành trình…')
  const [{ World }, { Hud }] = await Promise.all([import('./World'), import('./Hud')])
  progress(58, 'Đang dựng bảy ngọn núi…')
  const unsubscribe = useGame.subscribe(({ ready }) => {
    if (!ready) return
    unsubscribe()
    // Chờ khung hình đầu tiên được vẽ xong trước khi mở màn.
    requestAnimationFrame(() => {
      progress(100, 'Sẵn sàng khám phá')
      window.setTimeout(() => {
        splash.classList.add('done')
        window.setTimeout(() => splash.remove(), 480)
      }, Math.max(380, 1650 - performance.now()))
    })
  })
  const root = createRoot(document.getElementById('root')!, { onUncaughtError: failed })
  root.render(<>
    <World onCanvasReady={() => progress(80, 'Đang mở đường lên núi Cấm…')} />
    <Hud />
  </>)
}
void start().catch(failed)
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

### src/mapSource.ts

````ts
import { drawChart } from './chart'

let chart:HTMLCanvasElement|ImageBitmap|undefined
let worker:Worker|undefined

function stop() {
  worker?.terminate()
  worker=undefined
}

// Vẽ nền bản đồ trong lúc mô-đun 3D và vật lý tải. Không chặn khởi động
// nếu thiết bị thiếu OffscreenCanvas hoặc trình duyệt hạn chế Worker.
export function prepareChart() {
  if (typeof OffscreenCanvas==='undefined' || typeof Worker==='undefined') return
  try {
    worker=new Worker(new URL('./chart.worker.ts',import.meta.url),{type:'module'})
    worker.onmessage=({data}:MessageEvent<ImageBitmap>)=>{
      if (chart) data.close()
      else chart=data
      stop()
    }
    worker.onerror=event=>{
      event.preventDefault()
      stop()
    }
  } catch { stop() }
}

export function chartImage() {
  if (!chart) {
    stop()
    chart=document.createElement('canvas')
    drawChart(chart)
  }
  return chart
}
````

### src/performance.ts

````ts
// Chỉ mức Tự động đổi cấu hình trong khi chơi. Giữ nguyên mức người chơi đặt tay.
export type Quality = 'low' | 'medium' | 'high'
export type Preset = Quality | 'auto'
export const labels = { auto:'Tự động', low:'Thấp', medium:'Vừa', high:'Cao' }
export const initialQuality = (preset:Preset):Quality => preset==='auto'?'medium':preset
export const autoLevels = [
  { quality:'medium', dpr:1 },
  { quality:'low', dpr:.9 },
  { quality:'low', dpr:.75 },
  { quality:'low', dpr:.6 },
] as const
export const newBudget=()=>({level:0, slow:0, fast:0, hold:0})

// Hạ sau hai giây chậm liên tục. Chỉ tăng lại khi dư hiệu năng đủ lâu.
// Nếu vừa tăng đã phải hạ ngay, kéo dài thời gian chờ cho lần thử tiếp theo.
export function adapt(budget:ReturnType<typeof newBudget>,fps:number) {
  if (budget.hold>0) budget.hold--
  budget.slow=fps<32 ? budget.slow+1 : 0
  budget.fast=fps>=49 && !budget.hold ? budget.fast+1 : 0
  const before=budget.level
  if (budget.slow>=2 && before<autoLevels.length-1) {
    budget.level++
    budget.hold=budget.hold>0?45:8
  } else if (budget.fast>=10 && before>0) {
    budget.level--
    budget.hold=6
  }
  if (before===budget.level) return false
  budget.slow=budget.fast=0
  return true
}

export function pixelRatio(preset:Preset,level:number,width:number,height:number,deviceRatio:number) {
  const max=preset==='auto' ? autoLevels[level].dpr : {low:.76,medium:1,high:1.5}[preset]
  // Giới hạn tổng số điểm ảnh 3D trên màn hình lớn. Giao diện HTML luôn sắc nét.
  const pixels=preset==='high'?3200000:preset==='medium'?1250000:preset==='low'?620000:850000
  return Math.min(deviceRatio,max,Math.sqrt(pixels/Math.max(1,width*height)))
}

export function viewRange(quality:Quality,base:number) {
  return base*({high:1, medium:.85, low:.7}[quality])
}

export const readings={fps:0,ms:0}
````

### src/save.ts

````ts
import { bounds, floorAt, start } from './terrain.ts'
import { emptyProgress, knownIds, nextTask, type Progress } from './story.ts'

export const slot = 'that-son:journey:1'
export type Position = { x:number; z:number; yaw:number; pitch:number }
export type Journey = Progress & {
  position: Position
  tracked: string|null
  destination: string
}
export function fresh():Journey {
  return { ...emptyProgress(), position:{...start,yaw:0,pitch:.025}, tracked:'cam', destination:'view' }
}

function safePosition(value:Position) {
  if (!value || ![value.x,value.z,value.yaw,value.pitch].every(Number.isFinite)) return false
  return value.x>=bounds.west+2 && value.x<=bounds.east-2 && value.z>=bounds.north+2 &&
    value.z<=bounds.south-2 && floorAt(value.x,value.z)>.18 && Math.abs(value.yaw)<1e6 &&
    value.pitch>=-.26 && value.pitch<=1.04
}

export function decode(raw:string|null):Journey {
  const data=fresh()
  if (!raw) return data
  try {
    const record=JSON.parse(raw)
    if (record?.version!==1) return data
    for (const key of Object.keys(knownIds) as (keyof Progress)[]) {
      if (!Array.isArray(record[key])) continue
      data[key]=knownIds[key].filter(id=>record[key].includes(id))
    }
    // Chỉ khôi phục những trang đã hoàn thành đủ các bước trước đó.
    data.pages=data.pages.filter(id=>!nextTask(data,id))
    if (safePosition(record.position)) {
      const { x,z,yaw,pitch }=record.position
      data.position={x,z,yaw,pitch}
    }
    data.tracked=knownIds.pages.includes(record.tracked) && !data.pages.includes(record.tracked)
      ? record.tracked : null
    if (knownIds.visited.includes(record.destination)) data.destination=record.destination
    else if (!data.tracked && !data.pages.length) data.tracked='cam'
    return data
  } catch { return fresh() }
}

export function encode(p:Progress,tracked:string|null,destination:string,position:Position) {
  return JSON.stringify({version:1, visited:p.visited, met:p.met, found:p.found, pages:p.pages,
    tracked,destination,position})
}
````

### src/story.ts

````ts
import { bridgeX, pathX, start } from './terrain.ts'
import { distance, placeById, places, type Place, type Point } from './trails.ts'
import type { RelicKind } from './Keepsake'

// Mọi nhân vật, lời thoại, kỷ vật và trang nhật ký dưới đây đều là hư cấu.
export type Role = 'monk' | 'herbalist' | 'sugar' | 'boat'
type Person = {
  role: Role
  name: string
  work: string
  chapter: string
  home: string
  position: Point
  lines: string[]
  dish: string
  taste: string
}
export const people: Person[] = [
  {
    role:'monk', name:'Thầy An', work:'Sư thầy', chapter:'cam', home:'view', position:{x:1.42,z:30},
    lines:[
      'Con mang cuốn sổ bìa xanh của ông về rồi à? Hồi con còn nhỏ, ông hay ngồi ở ghế gỗ trên kia, vẽ những gì hai ông cháu nhìn thấy.',
      'Ông từng mời thầy miếng bánh bò thốt nốt. Trong sổ, ông vẽ cả những lỗ nhỏ trên mặt bánh. Con thử ghé chỗ ngắm cảnh, rồi tìm bút và lá ép dọc đường lên đỉnh nhé.',
    ],
    dish:'Bánh bò thốt nốt', taste:'Thầy An nhớ miếng bánh vàng xốp, thơm ngọt. Ông còn vẽ cả những lỗ nhỏ li ti trên lát bánh.',
  },
  {
    role:'herbalist', name:'Dì Sáu', work:'Người hái thuốc', chapter:'dai', home:'dai', position:{x:-193.6,z:-51.9},
    lines:[
      'Dì còn giữ tờ giấy ông con dùng để vẽ lá. Mình chỉ ngắm cây ven lối thôi nghen, đừng tự hái cây lạ.',
      'Bữa đó dì mang xôi đậu xanh lên dốc. Ông gói phần con trong lá, đặt bông hoa lên trên rồi kẹp một chiếc lông chim vào quai giỏ. Con nhớ thứ tự ấy nhé.',
    ],
    dish:'Xôi đậu xanh', taste:'Dì Sáu gói xôi nóng trong lá. Khi mở gói, hơi nóng làm nhòe cả mắt kính của ông.',
  },
  {
    role:'sugar', name:'Cô Ba', work:'Người nấu đường thốt nốt', chapter:'nuoc', home:'rice', position:{x:63.2,z:148.22},
    lines:[
      'Nghe mùi ngọt là con tìm tới bếp cô liền, y như hồi nhỏ. Hôm ấy con lấy bút đỏ vẽ ba cái hũ lên mảnh giấy gói đường.',
      'Hũ có nắp xanh nằm giữa. Hũ vẽ lá ở bên trái hũ xanh, còn hũ vẽ hoa ở phía kia. Ông cất mảnh giấy ấy trên đường lên núi Nước.',
    ],
    dish:'Chè thốt nốt', taste:'Trong chén chè cô Ba múc cho hai ông cháu có những miếng thốt nốt mát và mềm, nước đường màu hổ phách.',
  },
  {
    role:'boat', name:'Chú Tư', work:'Người lái xuồng', chapter:'ket', home:'trasu', position:{x:bridgeX(7.5)+.89,z:7.5},
    lines:[
      'Chú nhận ra chiếc khăn đỏ đó. Lần ông cháu mình qua rừng tràm, con cứ áp vỏ ốc vào tai, nghe tiếng gì rồi cũng bảo là tiếng sóng.',
      'Ăn xong tô bún cá, con gấp xuồng giấy. Ông đánh dấu hướng về bằng một mũi tên trên la bàn. Lối từ cầu gỗ lên núi Két nằm về phía bắc.',
    ],
    dish:'Bún cá', taste:'Chú Tư kể về bữa sáng bên bến. Ông gắp miếng cá vào tô của cháu, còn cháu nhường ông nhúm rau thơm.',
  },
]

type Find = [kind: Exclude<RelicKind,'page'>, name: string, clue: string]
type Chapter = {
  id: string
  title: string
  aim: string
  visit?: string
  finds: [Find,Find]
  question: string
  options: string[]
  solution: number[]
  hint: string
  page: string
}
export const chapters: Chapter[] = [
  {
    id:'cam', title:'Dấu chân ông nội', visit:'view',
    aim:'Tìm lại nét vẽ đầu tiên của ông, từ lời thầy An đến chiếc ghế gỗ bên sườn núi.',
    finds:[['pencil','Bút chì đỏ','Trên thân bút khắc hai chữ “vẽ lá”.'],['leaf','Lá ép trong sổ','Mép lá in một đường chì đỏ.']],
    question:'Ông viết “Càng vẽ đường dài, thân mình càng ngắn”. Ông đang tả vật nào?',
    options:['Chiếc lá ép','Cây bút chì','Con đường mòn'], solution:[1], hint:'Tìm vật đã để lại đường viền đỏ trên chiếc lá.',
    page:'Con hỏi đường về nhà xa bao nhiêu. Ông đưa con cây bút chì, bảo vẽ từ chiếc ghế này về đến cửa bếp. Đường con vẽ vòng vèo, ghé từng nhà một. Ông thích con đường dài ấy.',
  },
  {
    id:'dai', title:'Chiếc giỏ lên rừng',
    aim:'Gặp dì Sáu bên đường dài. Những món nhỏ trên quai giỏ sẽ giúp mình nhớ cách ông gói quà.',
    finds:[['goldFlower','Hoa vàng bằng giấy','Dì đặt hoa lên gói lá.'],['feather','Lông chim xanh','Chiếc lông chim được cài sau cùng.']],
    question:'Xếp ba dấu hiệu theo thứ tự dì Sáu và ông đã đặt vào giỏ.',
    options:['Lông chim','Lá gói xôi','Hoa vàng'], solution:[1,2,0], hint:'Ông gói xôi trước, cài chiếc lông chim cuối cùng.',
    page:'Dì Sáu bật cười khi thấy ông nhặt một chiếc lông chim. Ông bảo, để con biết có một con chim đã bay qua đây. Tối đó con đem khoe cả nhà rằng ông đã gói cho con một khoảng trời.',
  },
  {
    id:'coto', title:'Mặt hồ trong túi áo', visit:'tapa',
    aim:'Ghé bờ hồ Tà Pạ, rồi lần theo dấu chiếc xuồng giấy trong bản vẽ núi Cô Tô.',
    finds:[['boat','Xuồng giấy màu ngà','Bên mạn xuồng có vẽ một ngọn núi lộn ngược.'],['shell','Vỏ ốc vân nâu','Ông ghi “Một ngọn núi dưới chân mình”.']],
    question:'Đứng bên hồ, ông thấy hai đỉnh núi chạm nhau ở chân. Đỉnh ở dưới tan đi khi có gió. Vì sao?',
    options:['Mây trôi qua đỉnh','Ông gấp đôi tờ giấy','Đó là bóng núi trên mặt hồ'], solution:[2], hint:'Gió làm mặt nước gợn sóng.',
    page:'Hôm ấy túi áo ông có một con thuyền giấy. Con xin thả nó xuống hồ rồi lại thôi, sợ giấy ướt. Về nhà, con vẽ thêm nước quanh thuyền. Cả mặt hồ theo ông về trong túi áo.',
  },
  {
    id:'tuong', title:'Cánh hoa bên lối nhỏ', visit:'khmer',
    aim:'Dừng chân ở lối ngoài chùa Khmer. Tìm hai kỷ vật trên núi Tượng để ghép lại câu thơ.',
    finds:[['leaf','Lá xanh hình tim','Nửa dòng thơ “Lá xanh…”'],['flower','Cánh hoa hồng','Cuối dòng có hai chữ “cánh hồng”.']],
    question:'Ghép lại dòng thơ của ông. Dòng thơ mở đầu bằng màu lá và kết thúc bằng màu hoa.',
    options:['Lá xanh','cánh hồng','nâng nhẹ'], solution:[0,2,1], hint:'Bắt đầu bằng “Lá xanh”, kết bằng “cánh hồng”.',
    page:'Qua lối ngoài chùa, con khẽ kéo tay ông để cả hai đi chậm lại. Một cánh hoa vừa rơi trên lá. Con ghé tai ông đọc một câu thơ ngắn. Cả buổi chiều ông chỉ nhớ giọng con thì thầm.',
  },
  {
    id:'nuoc', title:'Ba hũ đường',
    aim:'Hỏi cô Ba ở hàng thốt nốt về bức vẽ trên giấy gói đường, rồi theo lối lên núi Nước.',
    finds:[['pencil','Bút màu mòn đầu','Trên nhãn có ba ô, ô giữa màu xanh.'],['flower','Hoa trên giấy gói','Hũ vẽ lá ở bên trái hũ xanh.']],
    question:'Có ba hũ xếp liền nhau. Hũ nắp xanh ở giữa, hũ vẽ lá ở bên trái. Hũ vẽ hoa ở đâu?',
    options:['Bên phải','Ở giữa','Bên trái'], solution:[0], hint:'Chỉ còn một chỗ trống sau khi xếp hũ lá và hũ nắp xanh.',
    page:'Con canh cho ba cái hũ trên giấy cao bằng nhau. Cô Ba hỏi hũ nào ngọt nhất. Con chỉ cái hũ méo nhất vì trong đó có dấu tay của ông. Ông giữ tờ giấy ấy lâu hơn cả ba hũ đường.',
  },
  {
    id:'nguho', title:'Năm vòng nước', visit:'rice',
    aim:'Qua con đường giữa đồng lúa, tìm ký hiệu cho năm vũng nước trong trò đếm của ông.',
    finds:[['shell','Vỏ ốc năm vân','Các vân được tô xen kẽ màu nâu và trắng.'],['compass','La bàn khắc số','Mặt sau khắc các số 1, 3 và 5.']],
    question:'Trên bản vẽ năm vũng nước, ông đánh dấu vũng thứ nhất rồi cách một vũng lại đánh dấu. Có mấy dấu tất cả?',
    options:['Hai dấu','Ba dấu','Năm dấu'], solution:[1], hint:'Đếm cả dấu ở vũng đầu tiên và vũng thứ năm.',
    page:'Ông vẽ năm vòng nước vào sổ. Con nhảy cóc từ vòng này sang vòng kia bằng hai đầu ngón tay. Những vòng tròn mực tím ngày đó giờ đã nhòe, còn ngón tay con chắc đã dài bằng tay ông.',
  },
  {
    id:'ket', title:'Mũi xuồng chỉ lối',
    aim:'Tìm chú Tư trên cầu gỗ Trà Sư. Lần theo hướng chú chỉ tới mỏm đá núi Két.',
    finds:[['boat','Xuồng giấy gấp đôi','Mũi xuồng chỉ về phía bắc.'],['compass','La bàn nhỏ của ông','Trên vành có dòng chữ “Quay phải hai lần”.']],
    question:'Mũi xuồng hướng bắc. Sau mỗi lần rẽ phải một góc vuông, mũi xuồng chỉ hướng nào? Xếp từ lúc bắt đầu đến sau hai lần rẽ.',
    options:['Đông','Nam','Bắc'], solution:[2,0,1], hint:'Từ bắc, một lần rẽ phải sẽ hướng về phía mặt trời mọc.',
    page:'Chiếc la bàn con làm bằng bìa đâu chỉ đúng hướng. Mũi kim cứ nghiêng về phía ông. Ông cất nó chung với cuốn sổ. Có những ngày đi thật xa, người ta chỉ cần biết mình muốn về bên ai.',
  },
]
export const ending = 'Tôi xếp bảy trang giấy theo những nếp gấp cũ. Ở gáy sổ còn một khoảng trống vừa đủ cho một trang mới. Tôi viết dòng đầu tiên bằng nét chữ của mình. “Ông ơi, hôm nay con đã về.”'

export const notes: Record<string,string> = {
  cam:'Từ lối lên núi Cấm, tôi nhìn thấy tháp chùa giữa hai tầng mây.',
  dai:'Hoa vàng dọc sống núi Dài giống những chấm màu trên bản vẽ của ông.',
  coto:'Qua những tán lá cam, tôi nhớ màu nước hồ dưới chân núi Cô Tô.',
  tuong:'Những tán cây hồng làm tôi chậm bước trên đường lên núi Tượng.',
  nuoc:'Từ ngọn đồi thấp, hàng thốt nốt trông như một hàng bút chì.',
  nguho:'Tôi đếm những hốc đá đọng nước trên đỉnh núi Dài Năm Giếng.',
  ket:'Nhìn từ đường mòn, mỏm đá nhô ra như đang dõi theo con xuồng.',
  view:'Chiếc ghế gỗ trên đường lên núi Cấm là nơi tôi bắt đầu nhớ lại những chuyến đi cùng ông.',
  vanlinh:'Tôi đứng ngoài ngắm các mái tháp chùa Vạn Linh và khẽ bước để giữ yên tĩnh.',
  dilac:'Tôi dừng chân từ xa, ngước nhìn nụ cười của tượng Phật Di Lặc trên núi Cấm.',
  tapa:'Một khoảng nước xanh lọt giữa những vách đá. Tôi ngồi yên đợi bóng núi hiện lên.',
  khmer:'Tôi ngắm mái chùa từ lối vào, nhường đường và giữ im lặng.',
  rice:'Từ căn chòi nhỏ, một đàn cò trắng bay qua con đường giữa hai hàng thốt nốt.',
  trasu:'Dọc cầu gỗ qua rừng tràm, tôi nhìn thấy bèo xanh và chiếc xuồng nép bên bờ.',
}

export type Progress = { visited:string[]; met:string[]; found:string[]; pages:string[] }
export const emptyProgress = (): Progress => ({ visited:[], met:[], found:[], pages:[] })
export type Spot = Place & {
  chapter:string
  home:string
  action:'talk'|'pick'|'page'
  model?:RelicKind
  person?:Person
  clue?:string
}
export const spots:Spot[] = []
export const objectives:Record<string,string[]> = {}
for (const chapter of chapters) {
  const id = chapter.id, peak = placeById[id], from = peak.approach
  const route:string[] = []
  const person = people.find(p=>p.chapter === id)
  if (person) {
    const home = placeById[person.home]
    spots.push({ ...home, ...person.position, id:person.role, chapter:id, home:home.id, name:person.name,
      action:'talk', alias:person.work, person, approach:person.role==='monk'?start:home.approach, look:person.role==='monk'?{x:0,z:30}:home })
    route.push(person.role)
  }
  if (chapter.visit) route.push(chapter.visit)
  chapter.finds.forEach(([model,name,clue],i)=>{
    const t = i===0 ? .29 : .65
    const z = from.z + (peak.z-from.z)*t
    const x = id==='cam' ? pathX(z) : from.x + (peak.x-from.x)*t
    const token = id+'-'+i
    spots.push({ ...peak, x, z, id:token, name, chapter:id, home:id, model, clue, alias:peak.alias, action:'pick' })
    route.push(token)
  })
  spots.push({ ...peak, chapter:id, home:id, model:'page', action:'page' })
  objectives[id]=[...route,id]
}

export const spotById = Object.fromEntries(spots.map(s=>[s.id,s])) as Record<string,Spot | undefined>
export const chapterById = Object.fromEntries(chapters.map(c=>[c.id,c])) as Record<string,Chapter>
export const actionRange = 2.8
export function goalFor(id:string):Place {
  return spotById[id] ?? placeById[id]
}
export function taskName(id:string) {
  const spot=spotById[id]
  const name=goalFor(id).name
  const label=name[0].toLocaleLowerCase('vi')+name.slice(1)
  if (!spot) return 'Đến '+label
  if (spot.action==='talk') return 'Gặp '+label
  if (spot.action==='pick') return 'Nhặt '+spot.name.toLocaleLowerCase('vi')
  return 'Giải đố trên '+spot.alias.replace(/^Núi /, 'núi ')
}
export function correctAnswer(chapter:string,answer:number[]) {
  const solution=chapterById[chapter]?.solution
  return !!solution && solution.length===answer.length && solution.every((v,i)=>v===answer[i])
}
export function isDone(p:Progress,id:string) {
  const item=spotById[id]
  if (!item) return p.visited.includes(id)
  return (item.action==='pick'?p.found:item.action==='talk'?p.met:p.pages).includes(id)
}
export function nextTask(p:Progress,chapter:string) {
  return objectives[chapter].find(id=>!isDone(p,id))
}
export function closestSpot(p:Progress, point:Point, target:string) {
  let best:Spot|undefined, range=actionRange
  for (const spot of spots) {
    if (spot.action!=='talk' && isDone(p,spot.id)) continue
    const d=distance(point,spot)
    if (d>actionRange) continue
    if (spot.id===target) return spot
    if (d<range) { range=d; best=spot }
  }
  return best
}

export const knownIds = {
  visited:places.map(p=>p.id), met:people.map(p=>p.role),
  found:spots.filter(s=>s.action==='pick').map(s=>s.id), pages:chapters.map(c=>c.id),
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
.hud, .look { position: absolute; inset: 0; touch-action: none }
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
.sound-control { display: flex; align-items: center; gap: 12px; margin: 9px 0 18px; font-weight: 600 }
.sound-control button { display: grid; place-items: center; height: 40px; width: 40px; border: 1px solid #28402a33; border-radius: 50% }
.sound-control button:hover { background: #e8e7ce }
.sound-control input { accent-color: #214d3c; flex: 1; min-width: 0; height: 36px; cursor: pointer }
.sound-control output { width: 3.3em; text-align: right; font-variant-numeric: tabular-nums }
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
.touch .run[aria-pressed=true], kbd.enabled {
  color: #16372d; background: #ffdc88; border-color: #fff7d6;
  box-shadow: 0 0 0 3px #132e2cad, 0 1px 12px #ffcf7394;
}
@media(prefers-reduced-motion: reduce) {
  #destination .diamond { animation: none }
}
.meter-choice { display:flex; align-items:center; gap:8px; cursor:pointer; margin:10px 0 16px }
.meter-choice input { accent-color:#214d3c; width:17px; height:17px; margin:0 }
.profiles button:first-child { width:135% }
.fps-meter {
  position:absolute; right:var(--right); top:calc(var(--top) + 110px); padding:6px 10px;
  display:flex; align-items:center; gap:9px; background:#0d302cdb; border-radius:9px;
  font-size:12px; font-variant-numeric:tabular-nums; border:1px solid #fff1b659
}
.fps-meter b { color:#a6f2bf }
.fps-meter b.slow { color:#ffd27c }
.fps-meter span:last-child { color:var(--gold) }
.racing .fps-meter { top:calc(var(--top) + 60px) }
@media(pointer:coarse),(max-width:760px) {
  .fps-meter { top:calc(var(--top) + 179px); font-size:10px; padding:5px 8px; gap:6px }
  .fps-meter span:nth-child(2),.racing .fps-meter span { display:none }
}
@media(max-width:540px),(max-height:500px) {
  .fps-meter { top:calc(var(--top) + 148px) }
  .racing .fps-meter { top:calc(var(--top) + 50px); padding:5px }
  .profiles button { padding:0 2px; font-size:12px; gap:2px }
}
@media(max-width:365px) {
  .profiles button { font-size:11px }
  .profiles button svg { display:none }
  .fps-meter span { display:none }
}
@media(min-width:550px) and (max-height:550px) {
  .panel.settings { width:min(690px,96vw); max-height:calc(100dvh - 16px) }
  .settings .paper {
    display:grid; grid-template-columns:1.35fr 1fr; column-gap:24px;
    padding:18px 22px; align-items:start
  }
  .settings .book-title,.settings .divider { display:none }
  .settings h2 { grid-column:1/-1; font-size:21px; margin-bottom:16px }
  .settings .graphics-config { grid-row:2/4 }
  .settings .audio-config { min-width:0 }
  .settings .profiles { margin-block:10px; gap:3px }
  .settings .profiles button { font-size:12px; padding:0 3px }
  .settings .profiles button:first-child { width:150% }
  .settings p { font-size:12px; margin-block:7px }
  .settings .meter-choice { margin:8px 0 2px }
  .settings .primary { margin:0; align-self:end }
  .settings .sound-control { gap:6px; margin-bottom:9px }
  .settings .sound-control button { flex-shrink:0 }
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

### src/terrainLod.ts

````ts
// Mép ô vẫn dùng từng đỉnh của lưới vật lý, để hai mức chi tiết ghép kín.
// Bên trong, các khối 4×4 dùng một quạt tam giác, kể cả khối cuối bị lẻ.
export function farIndices(row:number,col:number,rows:number,cols:number,stride:number) {
  const out:number[]=[]
  const lastZ=row+rows,lastX=col+cols
  for (let z=row;z<lastZ;) {
    const endZ=lastZ-z<=5 ? lastZ : z+4
    for (let x=col;x<lastX;) {
      const endX=lastX-x<=5 ? lastX : x+4
      const center=Math.floor((z+endZ)/2)*stride+Math.floor((x+endX)/2)
      const a=z*stride+x,b=endZ*stride+x,c=endZ*stride+endX,d=z*stride+endX
      const edge=(from:number,to:number,step:number)=>{
        for (let i=from;i!==to;i+=step) out.push(center,i,i+step)
      }
      edge(a,b,x===col?stride:b-a)
      edge(b,c,endZ===lastZ?1:c-b)
      edge(c,d,endX===lastX?-stride:d-c)
      edge(d,a,z===row?-1:a-d)
      x=endX
    }
    z=endZ
  }
  return new Uint32Array(out)
}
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

### tests/activities.mjs

````js
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const server=await createServer({logLevel:'error',server:{host:'127.0.0.1',port:5193,hmr:false}})
const errors=[]
let browser
try {
  await server.listen()
  browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:640,height:360},hasTouch:true})
  page.setDefaultTimeout(20000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>{
    localStorage.setItem('that-son:settings:1','low')
    // Tiếng xe lặp dưới 12 giây, còn tiếng rừng dài 20 giây.
    window.bikeLoops=new Set()
    const proto=AudioBufferSourceNode.prototype
    const {start}=proto
    proto.start=function(...args) {
      start.apply(this,args)
      if (this.loop && this.buffer?.duration<12) {
        window.bikeLoops.add(this)
        this.addEventListener('ended',()=>window.bikeLoops.delete(this))
      }
    }
  })
  const tap=selector=>page.locator(selector).tap()
  const key=page.keyboard
  const button=name=>page.getByRole('button',{name,exact:true})
  const mode=name=>page.waitForFunction(m=>game.useGame.getState().mode===m && !game.input.transfer,name)
  const world=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('that-son:world:1')))
  async function boot() {
    await page.goto(server.resolvedUrls.local[0])
    await page.locator('.hud').waitFor({timeout:40000})
    await page.locator('#splash').waitFor({state:'detached'})
    await page.evaluate(async()=>{
      const load=file=>import(performance.getEntriesByType('resource').find(r=>r.name.includes('/src/'+file+'.ts')).name)
      window.game=await load('game')
      window.race=await load('activities')
      window.clock=await load('calendar')
      window.terrain=await load('terrain')
    })
  }
  await boot()
  const bikeLoops=count=>page.waitForFunction(n=>window.bikeLoops.size===n,count)
  const motorRate=(min,max)=>page.waitForFunction(([lo,hi])=>{
    const [source]=window.bikeLoops
    if (window.bikeLoops.size!==1 || source.context.state!=='running') return false
    const rate=source.playbackRate.value
    return rate>lo && rate<hi && rate
  },[min,max],{timeout:5000})
  await key.press('b')
  await mode('bike')
  await bikeLoops(1)
  const idle=await (await motorRate(0,1.2)).jsonValue()
  await key.down('w')
  await page.waitForFunction(()=>game.location.speed>5 && game.location.z<36)
  await motorRate(idle+.25,3)
  await key.down('Space')
  await page.waitForFunction(()=>game.location.speed<.2)
  await motorRate(0,idle+.1)
  await key.up('Space')
  await key.up('w')
  await key.press('Escape')
  await bikeLoops(0)
  await button('Tiếp tục').tap()
  await bikeLoops(1)
  await page.evaluate(()=>game.useGame.getState().setVolume(0))
  await bikeLoops(0)
  await page.evaluate(()=>game.useGame.getState().setVolume(65))
  await bikeLoops(1)
  const handle=await page.locator('.stick').boundingBox()
  await page.mouse.move(handle.x+handle.width/2,handle.y+8)
  await page.mouse.down()
  await page.waitForFunction(()=>game.location.speed>3)
  await motorRate(idle+.25,3)
  await page.mouse.up()
  await button('Xuống xe').tap()
  await mode('foot')
  await bikeLoops(0)
  console.log('Đã kiểm tra tiếng xe khi lên ga bằng phím và cần, phanh, tạm dừng, bật tắt âm thanh và xuống xe.')

  await tap('.day-button')
  await tap('.grove')
  await mode('boat')
  await bikeLoops(0)
  await key.down('w')
  await page.waitForFunction(()=>game.location.z<32 && game.location.z>0)
  await key.up('w')
  await key.press('v')
  await button('Đêm trăng').tap()
  await button('Mùa nước nổi').tap()
  await button('Áp dụng giờ và mùa').tap()
  await page.waitForFunction(()=>Math.abs(game.location.y-clock.floodLevel)<.02)
  const environment=await world()
  assert.equal(environment.season,'flood')
  assert.ok(environment.hour>=22 && environment.hour<23)
  await key.press('Escape')
  const before=await page.evaluate(()=>clock.calendar.hour)
  await page.waitForTimeout(400)
  assert.equal(await page.evaluate(()=>clock.calendar.hour),before)
  await boot()
  await mode('foot')
  assert.ok(await page.evaluate(()=>terrain.onDeck(game.location.x,game.location.z)))
  assert.equal(await page.evaluate(()=>clock.calendar.season),'flood')
  await key.press('b')
  await page.getByText('Cầu gỗ dành cho người đi bộ').waitFor()
  await mode('foot')
  console.log('Đã chèo ở Trà Sư, đổi mùa, dừng giờ và tải lại trên cầu.')

  await page.setViewportSize({width:390,height:844})
  await tap('.day-button')
  await tap('.lake')
  await mode('boat')
  const stick=await page.locator('.stick').boundingBox()
  await page.mouse.move(stick.x+stick.width/2,stick.y+8)
  await page.mouse.down()
  await page.waitForFunction(()=>game.location.x < -78)
  await page.mouse.up()
  await button('Lên bờ').tap()
  await mode('foot')
  await page.waitForFunction(()=>Math.abs(game.location.x+61)<.5 && game.location.y>1)
  await page.evaluate(()=>{ clock.calendar.hour=23.999 })
  await page.waitForFunction(()=>game.useGame.getState().season==='dry' && clock.calendar.hour<1)
  console.log('Đã lái xuồng bằng cần ở Tà Pạ, lên bờ và qua nửa đêm.')

  await tap('.day-button')
  await tap('.field')
  await button('Vào đường đua').tap()
  await mode('race')
  await page.waitForFunction(()=>race.heat.countdown<2.5)
  await tap('.race-pause')
  const countdown=await page.evaluate(()=>race.heat.countdown)
  await page.waitForTimeout(350)
  assert.equal(await page.evaluate(()=>race.heat.countdown),countdown)
  await button('Tiếp tục').tap()
  await key.press('m')
  assert.equal(await page.locator('dialog').count(),0)
  // Dùng phím để qua cổng. Kịch bản chỉ đọc vị trí và hướng dẫn của đường đua.
  await page.evaluate(()=>{
    let current=''
    function guide() {
      const {heat,gates}=race
      const dx=(gates[heat.gate]?.offset??0)-heat.offset
      const next=heat.finished || Math.abs(dx)<.35?'':dx<0?'KeyA':'KeyD'
      if (current!==next) {
        if (current) window.dispatchEvent(new KeyboardEvent('keyup',{code:current}))
        if (next) window.dispatchEvent(new KeyboardEvent('keydown',{code:next}))
        current=next
      }
      if (!heat.finished) requestAnimationFrame(guide)
    }
    guide()
  })
  await key.down('Space')
  await page.locator('.result-box').waitFor({timeout:60000})
  await key.up('Space')
  const record=await world()
  assert.ok(record.best>8 && record.best<11)
  assert.match(await page.locator('.result-box').innerText(),/5\/5 cổng vàng · Hạng nhất/)
  await button('Đua lại').tap()
  await page.waitForFunction(()=>race.heat.countdown>0 && race.heat.cleared===0)
  await tap('.race-pause')
  await button('Rời đường đua').tap()
  await mode('foot')
  await page.waitForFunction(()=>Math.abs(game.location.z-147)<.1)
  await boot()
  assert.equal(await page.evaluate(()=>game.useGame.getState().best),record.best)
  assert.equal(await page.evaluate(()=>game.useGame.getState().tracked),'cam')
  console.log('Đã thắng cuộc đua, qua 5 cổng, đua lại, thoát và khôi phục kỷ lục.')
  assert.deepEqual(errors,[])
} finally {
  await browser?.close()
  await server.close()
}
````

### tests/activities.test.mjs

````js
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { clockText, daySeconds, floodLevel, parseWorld, tick } from '../src/calendar.ts'
import {
  bikeRestricted, boatPosition, boatStarts, gates, landing, newHeat, raceLength, raceStep, steer,
} from '../src/activities.ts'
import { channelX, floorAt, heightAt, khmer, onDeck, quarryDistance, start, statue, tower } from '../src/terrain.ts'

test('Qua nửa đêm đổi mùa, hai ngày trọn vẹn giữ nguyên mùa', () => {
  const time = { hour: 23.5, season: 'dry' }
  tick(time, daySeconds / 24)
  assert.equal(clockText(time.hour), '00:30')
  assert.equal(time.season, 'flood')
  tick(time, 2 * daySeconds)
  assert.deepEqual(time, { hour: .5, season: 'flood' })
  tick(time, daySeconds)
  assert.equal(time.season, 'dry')
})

test('Khôi phục giờ, mùa và kỷ lục độc lập khi dữ liệu lưu bị lỗi', () => {
  const fallback = { time: { hour: 8, season: 'dry' }, best: 0 }
  for (const raw of [null, '{', '{"hour":24,"season":"rain","best":-1}']) assert.deepEqual(parseWorld(raw), fallback)
  const valid = { hour: 17.5, season: 'flood', best: 8.91 }
  assert.deepEqual(parseWorld(JSON.stringify(valid)), { time: { hour: 17.5, season: 'flood' }, best: 8.91 })
  assert.deepEqual(parseWorld('{"hour":"9","best":11}'), { ...fallback, best: 11 })
})

test('Lên bờ an toàn mùa nước nổi, xe máy tránh cầu và nơi thờ tự', () => {
  for (const place of ['trasu', 'tapa']) for (const z of [-53, 0, 45]) {
    const { x, z: shore } = landing(place, z)
    assert.ok(floorAt(x, shore) > floodLevel)
    assert.equal(onDeck(x, shore), place === 'trasu')
  }
  for (const site of [tower, statue, khmer, landing('trasu', 0)]) assert.ok(bikeRestricted(site))
  assert.equal(bikeRestricted(start), '')
})

test('Xe và xuồng tăng tốc dần, phanh dừng và lùi chậm hơn tiến', () => {
  for (const [mode, limit] of [['bike', 15], ['boat', 5.6]]) {
    const drive = { speed: 0, heading: 0 }
    for (let i = 0; i < 180; i++) {
      const prev = drive.speed
      steer(drive, mode, 1, 0, false, 1/60)
      assert.ok(drive.speed > prev && drive.speed <= limit)
    }
    assert.ok(drive.speed > .99 * limit)
    steer(drive, mode, 1, 0, true, .5)
    assert.ok(drive.speed >= 0 && drive.speed < .05)
    steer(drive, mode, -1, -1, false, 1)
    assert.ok(drive.speed < 0 && drive.speed > -limit && drive.heading < 0)
  }
})

test('Xuồng đi được và vẫn ở trong lòng hồ hoặc luồng nước khi chèo sát bờ', () => {
  for (const [place, origin] of Object.entries(boatStarts)) {
    const first = boatPosition(place, origin, origin.yaw, 1)
    assert.ok(place === 'trasu' ? first.z < origin.z : first.x < origin.x)
    for (let i = 0; i < 16; i++) {
      let p = origin
      for (let j = 0; j < 110; j++) {
        p = boatPosition(place, p, i*Math.PI/8, 1)
        assert.ok(heightAt(p.x, p.z) < -.4 && !onDeck(p.x, p.z))
        if (place === 'tapa') assert.ok(quarryDistance(p.x, p.z) < .84)
        else {
          const center = channelX(p.z)
          assert.ok(p.z >= -53 && p.z <= 45 && p.x >= center - 2.05 && p.x <= center + 1.4)
        }
      }
    }
  }
})

test('Đua bò qua đủ cổng thắng, bỏ lái hoặc trượt mọi cổng đều thua', () => {
  for (const aim of [1, 0, -1]) {
    const r = newHeat()
    raceStep(r, 1, true, 1)
    assert.ok(r.countdown > 0 && r.run === 0 && r.time === 0)
    for (let frame = 0; frame < 1800 && !r.finished; frame++) {
      const target = aim * (gates[r.gate]?.offset ?? 0)
      raceStep(r, Math.sign(target - r.offset), aim !== 0, 1/60)
      assert.ok(r.energy >= 0 && r.energy <= 1)
    }
    assert.ok(r.finished && r.run === raceLength && r.gate === gates.length)
    assert.equal(r.rival < raceLength, aim === 1)
    if (aim === 1) assert.equal(r.cleared, gates.length)
    if (aim === -1) assert.ok(r.cleared === 0 && r.energy === 0)
    const result = { ...r }
    raceStep(r, 1, true, 1/60)
    assert.deepEqual(r, result)
  }
})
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
  const page = await browser.newPage({ viewport: { width: 640, height: 360 }, hasTouch: true })
  const button = name => page.getByRole('button', { name, exact:true })
  page.on('pageerror', error => errors.push(error.stack ?? error.message))
  await page.addInitScript(() => {
    localStorage.setItem('that-son:settings:1', 'low')
    window.sounds = []
    const start = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (...args) {
      window.sounds.push(this.loop ? 'forest' : this.playbackRate.value < .85 ? 'land'
        : this.playbackRate.value > 1.2 ? 'jump' : 'step')
      return start.apply(this, args)
    }
  })
  await page.goto(url, { waitUntil: 'domcontentloaded' })
  await page.getByRole('progressbar').waitFor()
  await page.evaluate(async () => {
    const resource = performance.getEntriesByType('resource').find(r => r.name.includes('/src/game.ts'))
    if (!resource) throw new Error('Không tìm thấy mô-đun trạng thái trò chơi')
    window.game = await import(resource.name)
  })
  await page.waitForFunction(() => game.useGame.getState().ready)
  await page.locator('#splash').waitFor({ state: 'detached' })
  assert.deepEqual(await page.evaluate(() => window.sounds), [])
  const run = button('Chạy')
  await run.tap()
  assert.equal(await run.getAttribute('aria-pressed'), 'true')
  await run.tap()
  assert.equal(await run.getAttribute('aria-pressed'), 'false')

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
  await page.waitForFunction(() => ['forest', 'step', 'jump', 'land'].every(kind => window.sounds.includes(kind)))
  console.log('Đã thử màn hình tải, nút chạy cảm ứng và âm thanh khi đi, nhảy và tiếp đất.')

  await keys.press('Escape')
  const pause = page.getByRole('dialog', { name: 'Tạm dừng' })
  await pause.waitFor()
  const stopped = await position()
  await keys.down('w')
  await page.waitForTimeout(300)
  await keys.up('w')
  assert.deepEqual(await position(), stopped, 'Nhân vật vẫn di chuyển khi tạm dừng')
  await button('Cài đặt').tap()
  await button('Tắt âm thanh').tap()
  assert.equal(await page.getByRole('slider').inputValue(), '0')
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('that-son:sound:1')).muted), true)
  await button('Bật âm thanh').tap()
  assert.equal(await page.getByRole('slider').inputValue(), '65')
  await button('Tiếp tục khám phá').tap()
  await pause.waitFor({ state: 'hidden' })
  await keys.press('r')
  await page.waitForFunction(p => Math.hypot(game.location.x - p.x, game.location.z - p.z) < 0.1, start)
  console.log('Đã tạm dừng, tiếp tục và trở về đầu đường mòn.')

  await page.evaluate(() => { game.view.yaw = Math.atan2(10, 68) })
  await keys.down('Shift')
  await keys.down('Shift')
  await keys.up('Shift')
  assert.equal(await run.getAttribute('aria-pressed'), 'true', 'Giữ Shift không được đảo chế độ nhiều lần')
  await keys.down('w')
  await page.getByRole('dialog', { name: 'Điểm ngắm cảnh' }).waitFor({ timeout: 45000 })
  await keys.up('w')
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
    assert.equal(await run.getAttribute('aria-pressed'), 'true')
    await keys.down('w')
    await page.waitForFunction(() => game.useGame.getState().reached, null, { timeout:14000 })
    await keys.up('w')
    assert.ok(await page.evaluate(key => game.useGame.getState().visited.includes(key),id))
    console.log('Đã tới ' + name)
  }
  assert.equal(await page.evaluate(() => game.useGame.getState().visited.length), 14)
  await keys.press('Shift')
  assert.equal(await run.getAttribute('aria-pressed'), 'false')
} finally {
  await Promise.all([browser?.close(), server.close()])
  assert.deepEqual(errors, [], 'Có lỗi JavaScript trong trình duyệt')
}
console.log('Đã ghé đủ 14 mốc. Kiểm thử trình duyệt thành công.')
````

### tests/graphics.mjs

````js
import assert from 'node:assert/strict'
import { preview } from 'vite'
import { chromium } from 'playwright-core'

const server=await preview({logLevel:'error',preview:{host:'127.0.0.1',port:5197}})
let browser
try {
  browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{ if (r.status()>=400) errors.push(r.status()+' '+r.url()) })
  await page.addInitScript(()=>{
    // Tạo nhóm khung hình chậm có kiểm soát để thử logic hạ chất lượng.
    const frame=window.requestAnimationFrame.bind(window)
    window.requestAnimationFrame=fn=>frame(t=>{
      if (window.slow) setTimeout(()=>fn(performance.now()),56)
      else fn(t)
    })
  })
  const button=name=>page.getByRole('button',{name,exact:true})
  const settings=async()=>{
    await button('Tạm dừng').tap()
    await button('Cài đặt').tap()
  }
  const resume=()=>button('Tiếp tục khám phá').tap()
  const canvas=page.locator('#root canvas').first()
  const waitWidth=width=>page.waitForFunction(w=>Math.abs(document.querySelector('#root canvas').width-w)<=1,width)
  const boot=async()=>{
    await page.goto(server.resolvedUrls.local[0])
    await page.locator('.hud').waitFor({timeout:40000})
    await page.locator('#splash').waitFor({state:'detached'})
  }
  await boot()
  await settings()
  assert.equal(await button('Tự động').getAttribute('aria-pressed'),'true')
  await page.getByLabel('Hiện FPS khi chơi').check()
  await resume()
  await page.locator('.fps-meter').filter({hasText:/\d+ FPS/}).waitFor()
  await page.evaluate(()=>{window.slow=true})
  await waitWidth(234)
  assert.match(await page.locator('.fps-meter').innerText(),/Thấp/)
  await page.evaluate(()=>{window.slow=false})
  await settings()
  await button('Cao').tap()
  await resume()
  await waitWidth(585)
  await page.setViewportSize({width:844,height:390})
  await waitWidth(1266)
  await settings()
  await button('Vừa').tap()
  await resume()
  await waitWidth(844)
  await settings()
  await button('Thấp').tap()
  await resume()
  await waitWidth(641)
  await boot()
  await page.locator('.fps-meter').waitFor()
  await waitWidth(641)
  assert.ok(await canvas.isVisible())
  await settings()
  assert.equal(await button('Thấp').getAttribute('aria-pressed'),'true')
  await button('Tự động').tap()
  await page.getByLabel('Hiện FPS khi chơi').uncheck()
  await resume()
  await waitWidth(844)
  assert.equal(await page.locator('.fps-meter').count(),0)
  assert.deepEqual(errors,[])
  console.log('Bản tĩnh đã qua kiểm tra tự giảm tải, chỉnh tay, xoay dọc/ngang, FPS và lưu cài đặt.')
} finally {
  await browser?.close()
  await server.close()
}
````

### tests/journey.mjs

````js
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'
import { chapters } from '../src/story.ts'

const server=await createServer({logLevel:'error',server:{host:'127.0.0.1',port:5191,hmr:false}})
let browser
const errors=[]
try {
  await server.listen()
  browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:640,height:380},hasTouch:true})
  page.setDefaultTimeout(12000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>localStorage.setItem('that-son:settings:1','low'))
  async function boot() {
    await page.goto(server.resolvedUrls.local[0])
    await page.locator('.hud').waitFor({timeout:30000})
    await page.locator('#splash').waitFor({state:'detached'})
    await page.evaluate(async()=>{
      const module=performance.getEntriesByType('resource').find(item=>item.name.includes('/src/game.ts'))
      window.game=await import(module.name)
    })
  }
  const keys=page.keyboard
  const button=name=>page.getByRole('button',{name,exact:true})
  const record=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('that-son:journey:1')))
  const waitForTarget=id=>page.waitForFunction(key=>!game.input.transfer && game.useGame.getState().target.id===key,id)
  async function approach() {
    await keys.press('j')
    await button('Đến gần').tap()
    await page.waitForFunction(()=>!game.input.transfer && !game.useGame.getState().panel &&
      Math.hypot(game.location.x-game.useGame.getState().target.approach.x,
        game.location.z-game.useGame.getState().target.approach.z)<.45)
    await page.waitForTimeout(240)
  }
  // Hướng máy quay về mốc, sau đó di chuyển thật bằng phím W.
  async function walk(id,visit=false) {
    await waitForTarget(id)
    await page.evaluate(()=>{
      const {target}=game.useGame.getState()
      game.view.yaw=Math.atan2(target.x-game.location.x,game.location.z-target.z)
    })
    await keys.down('w')
    try {
      await page.waitForFunction(({id,visit})=>{
        const s=game.useGame.getState()
        return visit?s.visited.includes(id):s.nearby===id
      },{id,visit},{timeout:id==='view'?45000:12000})
    } catch (e) {
      console.error(id,await page.evaluate(()=>[game.location,game.useGame.getState().nearby,game.useGame.getState().target]))
      throw e
    } finally { await keys.up('w') }
    if (!visit) await keys.press('f')
  }
  await boot()
  await keys.press('Shift')
  // Đi thẳng lên đỉnh trước khi gặp nhân vật và nhặt đồ.
  await keys.press('m')
  await button('Chọn Ngọa Long Sơn').tap()
  await button('Đến gần').tap()
  await waitForTarget('dai')
  await page.waitForTimeout(300)
  await walk('dai')
  await page.getByRole('dialog',{name:'Trang giấy còn niêm phong'}).waitFor()
  assert.equal(await page.locator('.choices').count(),0)
  assert.equal((await record()).pages.length,0)
  await button('Theo dõi nhiệm vụ').tap()
  await waitForTarget('herbalist')
  await keys.press('j')
  await page.locator('.chapter-index button').first().tap()
  await button('Đến gần').tap()
  await waitForTarget('monk')
  await page.waitForTimeout(300)
  console.log('Trang chưa đủ manh mối vẫn đóng. Đã chuyển sang chương khác.')
  for (const [i,chapter] of chapters.entries()) {
    const {id,solution,visit}=chapter
    console.log('Bắt đầu',id)
    const npc=({cam:'monk',dai:'herbalist',nuoc:'sugar',ket:'boat'})[id]
    if (npc) {
      if (i) await approach()
      await walk(npc)
      await button('Theo dấu ông').tap()
      assert.ok((await record()).met.includes(npc))
    }
    if (visit && !(await record()).visited.includes(visit)) {
      if (i) await approach()
      await walk(visit,true)
      if (visit==='view') await button('Tiếp tục khám phá').tap()
    }
    if (i) await approach()
    for (let k=0;k<2;k++) {
      const key=id+'-'+k
      await walk(key)
      await page.waitForFunction(key=>game.useGame.getState().found.includes(key),key)
      if (i===0 && k===0) {
        const before=await record()
        await boot()
        assert.deepEqual((await record()).found,before.found)
        assert.ok(await page.evaluate(p=>Math.hypot(game.location.x-p.x,game.location.z-p.z)<.5,before.position))
        await keys.press('Shift')
      }
    }
    await walk(id)
    const choices=page.locator('.choices button')
    await choices.first().waitFor()
    if (!i || i===1) {
      await button('Gợi ý').tap()
      await page.locator('.clues').waitFor()
      for(let n=0;n<solution.length;n++) await choices.nth(n).tap()
      await page.locator('.wrong').waitFor()
      assert.equal((await record()).pages.length,i)
    }
    for(const option of solution) await choices.nth(option).tap()
    await page.locator('.diary').waitFor()
    const saved=await record()
    assert.deepEqual(saved.pages,chapters.slice(0,i+1).map(c=>c.id))
    assert.equal(saved.found.length,2*(i+1))
    await button('Tiếp tục khám phá').tap()
    console.log('Đã mở trang',i+1,chapter.title)
  }
  const end=await record()
  assert.equal(end.met.length,4)
  assert.equal(end.pages.length,7)
  await boot()
  assert.deepEqual((await record()).pages,end.pages)
  await button('Sổ tay khám phá').tap()
  await page.locator('.finale').waitFor()
  for (const [tab,count] of [['Địa danh',end.visited.length],['Món ăn',4],['Chuyện kể',4],['Kỷ vật',14]]) {
    await button(tab).tap()
    assert.equal(await page.locator('article:not(.locked)').count(),count)
  }
  await keys.press('Escape')
  await keys.press('r')
  assert.equal((await record()).pages.length,7)
  await button('Tạm dừng').tap()
  await button('Chơi lại từ đầu').tap()
  await button('Giữ hành trình hiện tại').tap()
  assert.equal((await record()).pages.length,7)
  await button('Chơi lại từ đầu').tap()
  await button('Xóa tiến trình và chơi lại').tap()
  const reset=await record()
  assert.deepEqual([reset.pages,reset.found,reset.visited,reset.met],[[],[],[],[]])
  assert.deepEqual(errors,[])
  console.log('Đạt 7/7 trang, đủ 14 kỷ vật, hội thoại, món ăn, lưu, tải lại và chơi lại.')
} finally {
  await Promise.all([browser?.close(),server.close()])
}
````

### tests/performance.mjs

````js
import assert from 'node:assert/strict'
import { preview } from 'vite'
import { chromium } from 'playwright-core'

// Chỉ gắn bộ đếm vào trình duyệt thử. Không sửa WebGL của người chơi.
const quality=process.env.QUALITY || 'medium'
const seconds=Number(process.env.SECONDS_PER_SCENE ?? 4)
assert.ok(['low','medium','high'].includes(quality))
assert.ok(seconds>=1 && seconds<=8)
const server=await preview({logLevel:'error',build:{outDir:process.env.DIST_DIR || 'dist'},
  preview:{host:'127.0.0.1',port:5195,open:false}})
let browser
try {
  browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:844,height:390},deviceScaleFactor:2,hasTouch:true,isMobile:true})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(50000)
  await page.addInitScript(quality=>{
    localStorage.setItem('that-son:settings:1',quality)
    localStorage.setItem('that-son:sound:1',JSON.stringify({volume:65,muted:true}))
    const counters={calls:0,tris:0,largest:[],frames:[],active:false}
    window.stats=counters
    const proto=WebGL2RenderingContext.prototype
    for (const name of ['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced']) {
      const original=proto[name]
      const indexed=name.includes('Elements'), instanced=name.endsWith('Instanced')
      proto[name]=function(...args) {
        if (counters.active) {
          const n=args[indexed?1:2]*(instanced?args.at(-1):1)
          counters.calls++
          if (args[0]===this.TRIANGLES) {
            counters.tris+=n/3
            if (n>15000) counters.largest.push(n/3)
          }
        }
        return original.apply(this,args)
      }
    }
    function loop() {
      if (counters.active && counters.calls) {
        counters.frames.push({t:performance.now(),calls:counters.calls,tris:counters.tris,largest:counters.largest})
        counters.calls=counters.tris=0
        counters.largest=[]
      }
      requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
  },quality)
  await page.goto(server.resolvedUrls.local[0],{waitUntil:'domcontentloaded'})
  await page.locator('.hud').waitFor()
  await page.locator('#splash').waitFor({state:'detached'})
  const env=await page.evaluate(()=>{
    const gl=document.querySelector('canvas').getContext('webgl2')
    const ext=gl.getExtension('WEBGL_debug_renderer_info')
    return {gpu:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),
      load:Math.round(performance.getEntriesByName('that-son-ready')[0]?.startTime ?? performance.now())}
  })
  console.log(browser.version(),quality,env)
  async function measure(scene,warmup=1800) {
    await page.waitForTimeout(warmup)
    const data=await page.evaluate(async duration=>{
      const s=window.stats
      s.frames=[]
      s.active=true
      await new Promise(resolve=>setTimeout(resolve,duration*1000))
      s.active=false
      const gl=document.querySelector('canvas').getContext('webgl2')
      return {frames:s.frames,pixels:[gl.drawingBufferWidth,gl.drawingBufferHeight]}
    },seconds)
    const {frames,pixels}=data
    assert.ok(frames.length>=3,'Không nhận được đủ khung hình ở '+scene)
    const dt=frames.slice(1).map((f,i)=>f.t-frames[i].t).sort((a,b)=>a-b)
    const avg=key=>Math.round(frames.reduce((v,f)=>v+f[key],0)/frames.length)
    const fps=1000*dt.length/(frames.at(-1).t-frames[0].t)
    console.log(JSON.stringify({scene,pixels,fps:+fps.toFixed(1),p95ms:+dt[Math.ceil(.95*dt.length)-1].toFixed(1),
      calls:avg('calls'),tris:avg('tris'),large:frames.at(-1).largest.sort((a,b)=>b-a).slice(0,10)}))
  }
  const tap=selector=>page.locator(selector).tap()
  await measure('Núi Cấm')
  await tap('.day-button')
  await tap('.grove')
  await page.keyboard.down('w')
  await measure('Trà Sư',1400)
  await page.keyboard.up('w')
  await tap('.day-button')
  await tap('.lake')
  await measure('Tà Pạ')
  await tap('.day-button')
  await tap('.field')
  await tap('.raceIntro .primary')
  await page.locator('.race-flash').waitFor()
  await measure('Đua bò',120)
  await tap('.race-pause')
  await page.getByText('Rời đường đua').tap()
  await measure('Đồng lúa')
  assert.deepEqual(errors,[])
} finally {
  await browser?.close()
  await server.close()
}
````

### tests/performance.test.mjs

````js
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { adapt, autoLevels, initialQuality, newBudget, pixelRatio, viewRange } from '../src/performance.ts'
import { farIndices } from '../src/terrainLod.ts'

test('Chế độ tự động lọc khung chậm đơn lẻ, hạ dần rồi tăng thận trọng',()=>{
  const b=newBudget()
  assert.equal(initialQuality('auto'),'medium')
  assert.equal(adapt(b,19),false)
  assert.equal(adapt(b,60),false)
  for(let i=1;i<autoLevels.length;i++){
    assert.equal(adapt(b,28),false)
    assert.equal(adapt(b,28),true)
    assert.equal(b.level,i)
    assert.equal(autoLevels[i].quality,'low')
  }
  for(let i=0;i<60;i++) assert.equal(adapt(b,22),false)
  for(let i=0;i<9;i++) assert.equal(adapt(b,55),false)
  assert.equal(adapt(b,55),true)
  for(let i=0;i<50;i++) adapt(b,60)
  assert.equal(b.level,0)
  for (const fps of [29,31,59,60,20,55,33,50]) {
    for(let i=0;i<80;i++){
      adapt(b,fps)
      assert.ok(b.level>=0 && b.level<autoLevels.length)
    }
  }
})

test('Cấu hình đặt tay giữ nguyên, ngân sách điểm ảnh không phụ thuộc hướng màn hình',()=>{
  for(const setting of ['low','medium','high']){
    assert.equal(initialQuality(setting),setting)
    assert.equal(pixelRatio(setting,0,844,390,3),pixelRatio(setting,3,390,844,3))
    assert.ok(pixelRatio(setting,0,844,390,1)<=1)
  }
  const dpr=pixelRatio('auto',0,2560,1440,3)
  assert.ok(dpr*dpr*2560*1440<=850001)
  for(const setting of ['auto','low','medium','high']) assert.ok(pixelRatio(setting,0,320,568,2)>0)
  assert.ok(viewRange('low',203)<viewRange('medium',203))
  assert.equal(viewRange('high',203),203)
})

test('Địa hình xa ít tam giác, giữ kín từng cạnh giáp lưới đầy đủ',()=>{
  const stride=333
  for(const rows of [40,30,6,5,2]) for(const cols of [40,12,7,5,2]){
    const tri=farIndices(80,120,rows,cols,stride)
    if(rows>=12 && cols>=12) assert.ok(tri.length<rows*cols*3)
    const edges=new Map()
    let area=0
    const edge=(a,b)=>{
      const key=Math.min(a,b)+'/'+Math.max(a,b)
      edges.set(key,(edges.get(key)??0)+1)
    }
    for(let i=0;i<tri.length;i+=3){
      const a=tri[i],b=tri[i+1],c=tri[i+2]
      const x=n=>n%stride-120, z=n=>Math.floor(n/stride)-80
      for(const n of [a,b,c]) assert.ok(x(n)>=0 && x(n)<=cols && z(n)>=0 && z(n)<=rows)
      const twice=(z(b)-z(a))*(x(c)-x(a))-(x(b)-x(a))*(z(c)-z(a))
      assert.ok(twice>0)
      area+=twice/2
      edge(a,b)
      edge(b,c)
      edge(c,a)
    }
    assert.equal(area,rows*cols)
    let border=0
    for(const [pair,count] of edges) {
      if(count===2) continue
      assert.equal(count,1)
      const [a,b]=pair.split('/').map(Number)
      assert.ok(b-a===1 || b-a===stride)
      border++
    }
    assert.equal(border,2*(rows+cols))
  }
})
````

### tests/save.test.mjs

````js
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { decode, encode, fresh } from '../src/save.ts'
import { knownIds, nextTask, objectives } from '../src/story.ts'
import { bounds, bridgeX, lake, start, taPa, tram } from '../src/terrain.ts'

const bridge = { x: bridgeX(-4), z: -4, yaw: 1.8, pitch: -.12 }
const read = data => decode(JSON.stringify({ version: 1, ...data }))

test('Mỗi hành trình mới có vị trí xuất phát và bộ sưu tập độc lập', () => {
  const initial = fresh()
  initial.position.x += 5
  initial.found.push('cam-0')
  initial.pages.push('cam')
  assert.deepEqual(fresh(), {
    position: { ...start, yaw: 0, pitch: .025 },
    visited: [], met: [], found: [], pages: [], tracked: 'cam', destination: 'view',
  })
})

test('Bản lưu rỗng, hỏng hoặc sai phiên bản trở về hành trình mới', () => {
  for (const raw of [null, '', ' ', '{', 'null', '[]', 'false', '{"version":1,',
    '{"version":"1","visited":["cam"]}', '{"version":2,"found":["ket-0"]}']) {
    assert.deepEqual(decode(raw), fresh())
  }
})

test('Lưu và phục hồi vị trí trên cầu, góc nhìn và đích đặt tay', () => {
  const progress = { visited: ['rice', 'trasu'], met: ['boat'], found: ['ket-1'], pages: [] }
  const raw = encode({ ...progress, panel: 'pause', running: true }, null, 'trasu', bridge)
  const expected = { ...progress, tracked: null, destination: 'trasu', position: bridge }
  assert.deepEqual(JSON.parse(raw), { version: 1, ...expected })
  assert.deepEqual(decode(raw), expected)
})

test('Lọc mã sai và trùng, giữ lại manh mối hợp lệ của chương đang theo dõi', () => {
  const saved = read({
    visited: ['tapa', 'tapa', 'monk', null, {}, 'constructor'],
    met: ['herbalist', 'herbalist', '__proto__', 'cam'],
    found: ['dai-1', 'dai-1', 'dai-2', 1, false],
    pages: ['tapa', 'dai', 'dai-1'], tracked: 'dai', destination: 'dai-0',
  })
  assert.deepEqual(saved.visited, ['tapa'])
  assert.deepEqual(saved.met, ['herbalist'])
  assert.deepEqual(saved.found, ['dai-1'])
  assert.deepEqual(saved.pages, [])
  assert.equal(saved.tracked, 'dai')
  assert.equal(nextTask(saved, saved.tracked), 'dai-0')
  assert.ok(knownIds.visited.includes(saved.destination))
  assert.deepEqual(read({ visited: 'cam', met: 7, found: {}, pages: null, tracked: 'view', destination: 'boat' }), fresh())
  const manual = read({ tracked: 'khong-co', destination: 'tapa' })
  assert.equal(manual.tracked, null)
  assert.equal(manual.destination, 'tapa')
})

test('Loại vị trí dưới nước, ngoài biên hoặc góc nhìn sai mà vẫn giữ tiến trình', () => {
  const invalid = [
    null, {}, { ...bridge, yaw: null }, { ...bridge, x: '5' },
    { ...bridge, x: bounds.west + 1 }, { ...bridge, x: bounds.east - 1 },
    { ...bridge, z: bounds.north + 1 }, { ...bridge, z: bounds.south - 1 },
    { ...bridge, yaw: 1e8 }, { ...bridge, yaw: -1e8 },
    { ...bridge, pitch: -.27 }, { ...bridge, pitch: 1.05 },
    ...[lake, taPa, tram].map(({ x, z }) => ({ ...bridge, x, z })),
  ]
  for (const position of invalid) {
    const restored = read({ position, found: ['coto-1'], tracked: 'coto' })
    assert.deepEqual(restored.position, fresh().position)
    assert.equal(restored.tracked, 'coto')
    assert.deepEqual(restored.found, ['coto-1'])
  }
})

test('Thiếu một bước thì chỉ loại trang của nhiệm vụ chưa đủ điều kiện', () => {
  for (const id of knownIds.pages) {
    for (const required of objectives[id].slice(0, -1)) {
      const partial = structuredClone(knownIds)
      for (const key of ['visited', 'met', 'found'])
        partial[key] = partial[key].filter(value => value !== required)
      const restored = read({ ...partial, tracked: id })
      assert.deepEqual(restored.pages, knownIds.pages.filter(page => page !== id))
      assert.equal(restored.tracked, id)
      assert.equal(nextTask(restored, id), required)
    }
  }
  const unsolved = read({ ...knownIds, pages: [], tracked: 'cam' })
  assert.deepEqual(unsolved.pages, [])
  assert.equal(nextTask(unsolved, 'cam'), 'cam')
})

test('Phục hồi đủ bảy trang, bỏ theo dõi chương đã xong và giữ kết quả qua lần lưu tiếp', () => {
  const saved = read({ ...knownIds, pages: [...knownIds.pages.toReversed(), 'cam'], tracked: 'ket',
    destination: 'ket', position: bridge })
  assert.equal(saved.pages.length, 7)
  assert.deepEqual(saved, { ...knownIds, position: bridge, tracked: null, destination: 'ket' })
  assert.deepEqual(decode(encode(saved, saved.tracked, saved.destination, saved.position)), saved)
})
````

### tests/story.test.mjs

````js
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { floorAt, peaks, start } from '../src/terrain.ts'
import { distance, placeById, places, routeTo, trailDistance } from '../src/trails.ts'
import {
  actionRange, chapterById, chapters, closestSpot, correctAnswer, emptyProgress, ending,
  goalFor, isDone, knownIds, nextTask, notes, objectives, people, spotById, spots, taskName,
} from '../src/story.ts'

test('Bảy núi có đủ trang nhật ký, 14 kỷ vật và bốn người kể chuyện', () => {
  assert.deepEqual(knownIds.pages.toSorted(), peaks.map(p => p.id).sort())
  assert.deepEqual(knownIds.met.toSorted(), ['boat', 'herbalist', 'monk', 'sugar'])
  assert.deepEqual(knownIds.visited.toSorted(), Object.keys(notes).sort())
  assert.equal(knownIds.found.length, 14)
  assert.equal(spots.length, 25)
  assert.equal(new Set(spots.map(s => s.id)).size, spots.length)
  assert.equal(new Set(chapters.map(c => c.page)).size, 7)
  assert.ok(ending.trim())
  for (const p of places) assert.ok(notes[p.id].trim())
  for (const p of people) {
    assert.ok(p.name && p.work && p.dish && p.taste && p.lines.length)
    assert.equal(spotById[p.role].person, p)
    assert.equal(spotById[p.role].action, 'talk')
  }
  for (const c of chapters) {
    assert.equal(chapterById[c.id], c)
    assert.ok(c.title && c.aim && c.page && c.question && c.hint)
    const route = objectives[c.id]
    assert.equal(route.at(-1), c.id)
    assert.equal(spotById[c.id].action, 'page')
    const items = spots.filter(s => s.chapter === c.id && s.action === 'pick')
    assert.equal(items.length, 2)
    for (const item of items) {
      assert.ok(item.model && item.name && item.clue)
      assert.ok(knownIds.found.includes(item.id) && route.includes(item.id))
    }
    if (c.visit) assert.ok(route.includes(c.visit) && placeById[c.visit])
    for (const p of people.filter(p => p.chapter === c.id)) assert.ok(route.includes(p.role))
    for (const id of route) {
      assert.equal(goalFor(id).id, id)
      assert.ok(taskName(id).trim())
    }
  }
})

test('Đường đi đến từng nhân vật, kỷ vật và trang sổ có nền khô hoặc cầu gỗ', () => {
  for (const s of spots) {
    assert.ok(placeById[s.home])
    assert.ok(trailDistance(s.x, s.z) < actionRange, s.name)
    for (const point of [s, s.approach]) assert.ok(floorAt(point.x, point.z) > .24, s.name)
    const route = routeTo(start, s)
    assert.ok(route.length > 1, s.name)
    assert.equal(distance(route.at(-1), s), 0)
    assert.ok(distance(route.at(-2), s) < actionRange, s.name)
    for (const point of route) assert.ok(floorAt(point.x, point.z) > .24, s.name)
  }
})

test('Chỉ tương tác trong tầm, không nhặt lại đồ và vẫn có thể gặp lại nhân vật', () => {
  const p = emptyProgress()
  for (const spot of spots) {
    const nearby = { x: spot.x + actionRange - .01, z: spot.z }
    const outside = { x: spot.x + actionRange + .01, z: spot.z }
    assert.equal(closestSpot(p, nearby, spot.id), spot)
    assert.notEqual(closestSpot(p, outside, spot.id), spot)
    const field = { talk: 'met', pick: 'found', page: 'pages' }[spot.action]
    p[field].push(spot.id)
    assert.ok(isDone(p, spot.id))
    assert.equal(closestSpot(p, spot, spot.id), spot.action === 'talk' ? spot : undefined)
  }
  assert.deepEqual(emptyProgress(), { visited: [], met: [], found: [], pages: [] })
})

test('Còn thiếu một manh mối thì nhiệm vụ chỉ đúng bước cần làm trước câu đố', () => {
  for (const { id } of chapters) {
    const p = { ...structuredClone(knownIds), pages: [] }
    assert.equal(nextTask(p, id), id)
    assert.equal(isDone(p, id), false, 'Ghé đỉnh không tự mở trang sổ')
    for (const step of objectives[id].slice(0, -1)) {
      const incomplete = structuredClone(p)
      for (const field of ['visited', 'met', 'found']) {
        incomplete[field] = incomplete[field].filter(item => item !== step)
      }
      assert.equal(nextTask(incomplete, id), step)
    }
  }
})

test('Mỗi núi đều có thể làm trước hoặc sau bất kỳ nhóm núi nào khác', () => {
  // Duyệt đủ 128 tập con của bảy chương, đảo thứ tự thu thập kỷ vật.
  for (let mask = 0; mask < 2 ** chapters.length; mask++) {
    const p = emptyProgress()
    for (const [i, c] of chapters.entries()) {
      if (!(mask & (1 << i))) continue
      p.found.push(...spots.filter(s => s.chapter === c.id && s.action === 'pick').map(s => s.id).reverse())
      if (c.visit) p.visited.push(c.visit)
      p.met.push(...people.filter(person => person.chapter === c.id).map(person => person.role))
      assert.equal(nextTask(p, c.id), c.id)
      p.pages.push(c.id)
    }
    for (const { id } of chapters)
      assert.equal(nextTask(p, id), p.pages.includes(id) ? undefined : objectives[id][0])
  }
})

test('Câu đố chỉ nhận đáp án đầy đủ, đúng lựa chọn và đúng thứ tự', () => {
  assert.equal(correctAnswer('khong-ton-tai', []), false)
  for (const { id, options, solution } of chapters) {
    assert.ok(solution.length > 0 && new Set(solution).size === solution.length)
    assert.ok(solution.every(i => Number.isInteger(i) && options[i]?.trim()))
    assert.equal(correctAnswer(id, [...solution]), true)
    assert.equal(correctAnswer(id, solution.slice(1)), false)
    assert.equal(correctAnswer(id, [...solution, 0]), false)
    assert.equal(correctAnswer(id, [-1, ...solution.slice(1)]), false)
    if (solution.length > 1) assert.equal(correctAnswer(id, solution.toReversed()), false)
    else for (const i of options.keys()) assert.equal(correctAnswer(id, [i]), i === solution[0])
  }
})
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
  "version": "0.5.1",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "that-son-huyen-bi",
      "version": "0.5.1",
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
