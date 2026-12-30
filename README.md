# Thất Sơn Huyền Bí · Giai đoạn 13

## Bản 0.13.0 · Một ngày ở sân nhà

### Làm vườn và chăm gà

- Nhấn **N** hoặc chọn **Hoạt động → Nhà mình**. Chọn **Đến ngay** rồi chọn **Luống bắp** hoặc **Chuồng gà**. Nhấn **F** khi tới nơi.
- Chọn luống và việc cần làm. Nhân vật bước đến luống, cúi gieo hạt, nghiêng bình tưới hoặc bẻ bắp bỏ giỏ. Đất sẫm lại sau khi tưới. Bắp chín sau 24 giây chơi, tưới một lần rút ngắn 8 giây.
- Ở chuồng, chọn **Cho ăn** để rải bắp vào máng. Gà chạy tới mổ hạt. Sau 18 giây chơi, mỗi gà mái có một trứng. Chọn **Nhặt trứng** để cất trứng vào kho.
- Nhấn **G** để tìm cây xoài, cây thốt nốt, luống điên điển hoặc sân phơi lúa. Nhấn **F** tại điểm thu hoạch để xem nhân vật hái trái, hái bông hoặc lấy gạo.
- Trong lúc làm, camera chuyển đến cạnh nhân vật. Chọn **Bỏ qua** hoặc nhấn **Esc** để hoàn thành ngay. Kết quả chỉ được tính một lần. Sau khi làm việc ở sân nhà, bảng chọn mở lại để bạn làm tiếp. Chọn **Ra sân** để cây, gà và đồng hồ bữa ăn của cún tiếp tục chạy.

### Đón cún về nhà

Chọn **N → Nhà cún**. Tới căn nhà nhỏ bên phải hiên, nhấn **F**, đặt tên rồi chọn **Nhận nuôi**. Bạn có thể nuôi một cún ở sân. Căn nhà, bát và các bữa ăn có sẵn. Cún vẫy đuôi khi bạn đến gần và đi dạo quanh nhà khi bạn rời sân.

| Hoạt động | Độ thân thiết | Cách chơi |
| --- | --- | --- |
| Cho ăn | +3 | Đổ thức ăn vào bát. Bữa tiếp theo cách 60 giây chơi. |
| Xoa đầu | +1 | Cún tới gần để bạn vuốt ve. |
| Ném bóng | +2 | Cún chạy đi nhặt và đem bóng về. |

Độ thân thiết tối đa là 20. Chọn hình bút chì bên cạnh tên cún để đổi tên. Tên, độ thân thiết và thời gian tới bữa sau được lưu theo hành trình.

### Tủ đồ

Nhấn **L**, chọn **Túi đồ → Tủ đồ**, dùng nút **Tủ đồ** trong nhà hoặc chạm vào chiếc tủ áo khi đang đi lại. Mỗi nhóm áo, quần, khăn, nón và ba lô có 5 lựa chọn. Kéo hoặc vuốt để xoay nhân vật và xem bộ đồ từ nhiều phía. Bạn cũng có thể tháo khăn, nón hoặc ba lô.

Chọn **Mặc bộ này** để áp dụng và lưu. **Mặc định** đưa bản thử về trang phục ban đầu. Đóng tủ để hủy các thay đổi chưa xác nhận. Khi đi xe máy, nhân vật đội mũ bảo hiểm. Khi trời mưa, nhân vật khoác áo mưa. Đua bò vẫn dùng trang phục của đội.

### Chạy và kiểm tra bản 0.13.0

Bản này đã được kiểm tra bằng Node.js 26.12.1 và Chrome. Chạy `npm ci` khi cài lần đầu, chạy `npm run dev` rồi mở địa chỉ Vite hiển thị. Để kiểm tra, dùng `npm test`, `npm run test:farm`, `npm run test:harvest`, `npm run test:wardrobe` và `npm run test:interior`. Dùng `npm run build` để tạo thư mục `dist` và `npm run preview` để xem bản tĩnh.

Thử thay áo rồi tưới luống thứ hai, nhận nuôi cún, chơi ném bóng và tải lại. Kiểm tra áo đang mặc, tên cún, điểm thân thiết và lượng hạt còn lại. Bản lưu cũ được bổ sung bộ đồ ban đầu và một nhà cún trống.

`src/chores.ts` tính lối tiếp cận và tiến độ động tác. `src/ChorePose.ts` điều khiển tay chân, dụng cụ, hạt bắp và nước tưới. `src/YardDog.tsx` dựng cún và chuyển động trong sân. `src/outfit.ts` lưu lựa chọn phối đồ và `src/Wardrobe.tsx` dựng bản xem thử.

## Bản 0.12.3 · Góc nhìn trong nhà

1. Nhấn **N**, chọn **Đến ngay** rồi chọn nhà theo cấp hiện tại. Trước hiên, nhấn **F** hoặc chạm **Vào nhà**. Máy quay theo sau nhân vật. Kéo chuột, vuốt màn hình hoặc giữ **Q/E** để nhìn quanh. Dùng **W A S D**, phím mũi tên hoặc cần cảm ứng để đi theo hướng nhìn. Chạm nhanh vào sàn để đi tới, chạm ghế hoặc mép giường để ngồi.
2. Lăn bánh xe chuột để chỉnh khoảng cách, hoặc dùng **Z** để chuyển giữa **Nhìn gần** và **Lùi xa**. Máy quay tự thu lại trước vách và đồ đạc. Khi quá sát, nhân vật mờ dần để nón không che tầm nhìn.
3. Chỉ khi chọn **Trang trí** hoặc nhấn **T**, bạn mới thấy cả phòng từ trên cao, lưới sàn và kho nội thất. Khi không chọn đồ, nhấn **Esc** hoặc chạm **Xong** để trở lại góc nhìn vừa dùng. Nếu đang ngồi khi mở kho, bạn sẽ đứng lên cạnh ghế. Nếu vừa kê đồ trùng chỗ đứng cũ, nhân vật trở về khoảng trống phía cửa.

### Chạy và kiểm tra

Chạy `npm ci` khi cài lần đầu, sau đó chạy `npm run dev`. Vào nhà, xoay sang cửa sổ rồi đi về phía đó. Mở **Trang trí**, xoay một món đồ, chọn **Đặt** rồi **Xong**. Kiểm tra góc nhìn, chỗ đứng và món vừa kê. Chạy `npm test`, `npm run test:interior` và `npm run build` để kiểm tra tự động và tạo bản tĩnh.

`src/roomCamera.ts` tính hướng đi và khoảng cách an toàn cho máy quay. `src/RoomShell.tsx` dựng đủ bốn vách và trần khi đi lại, mở mái và vách trước khi kê đồ. Hai góc nhìn dùng chung bố cục đã lưu.

## Bản 0.12.2 · Ngồi nghỉ ngoài trời

1. Khi đang đi bộ, nhấn **C** hoặc chạm **Ngồi**. Nhân vật co gối, đặt tay lên gối và nghỉ ngay tại chỗ. Thử ở đầu đường mòn, cầu ván ao làng hoặc trên cầu gỗ Trà Sư. Nếu trước mặt có vật cản, nhân vật tìm hướng khác để duỗi chân. Chọn chỗ khác nếu dốc quá cao hoặc nền bị ngập.
2. Đến gần ghế gỗ ở điểm ngắm cảnh núi Cấm, hai ghế đẩu bên phải hiên nhà hoặc ghế thấp bên hông một trong bốn sạp chợ. Khi nút hiện **Ngồi ghế**, nhấn **C** hoặc chạm nút để ngồi lên ghế.
3. Kéo chuột, vuốt màn hình hoặc dùng **Q/E** để ngắm cảnh. Trước hiên và tại sạp chợ, góc nhìn giới hạn ở phía lối đi để tránh xuyên vách. Nhấn **C** lần nữa, chạm **Đứng dậy** hoặc di chuyển để đi tiếp. **C** cũng dùng được trong nhà cùng với **E**.
4. Khi ngồi, đồng hồ và thời tiết vẫn chạy. Khi mở menu, đổi phương tiện hoặc tải lại, nhân vật rời chỗ ngồi. Trò chơi lưu điểm đứng trước ghế. Chỉ có thể ngồi nghỉ khi đi bộ, đã chạm đất và đã cất cần câu.

Dùng `npm ci` để cài gói rồi `npm run dev` để chơi. Chạy `npm test`, `npm run test:rest`, `npm run test:interior`, `npm run test:fishing` và `npm run build` để kiểm tra. Tệp `src/rest.ts` xác định chỗ nghỉ và độ nghiêng. Tệp `src/Player.tsx` kiểm tra vật cản bằng Rapier, chuyển tư thế và điều chỉnh máy quay. Tệp `src/Traveler.tsx` điều khiển tay, chân và thân người.

## Bản 0.12.1 · Ngồi nghỉ trong nhà

- Vào nhà, chạm hoặc nhấp vào **ghế dài**, **đôn gỗ** hay **giường**. Nhân vật tìm lối đi vòng qua đồ đạc, xoay người và ngồi xuống. Nhấn **Z** để nhìn gần.
- Nhấn **C**, nhấn nhanh **E** hoặc chọn **Ngồi** để tự tìm chỗ gần nhất. Trong lúc đang đi, chọn **Dừng lại** nếu đổi ý. Nhấn **C**, nhấn nhanh **E**, chọn **Đứng dậy**, chạm sàn hoặc di chuyển để đứng dậy.
- Ghế dài cần có lối trống phía trước. Có thể ngồi ở hai bên hoặc cuối giường. Nếu bị chắn lối, mở **Trang trí** để dời hoặc xoay đồ. Game tính lại chỗ ngồi theo bố cục mới.
- Khi mở phần trang trí, ra sân hoặc tải lại, nhân vật rời chỗ ngồi. Bố cục và màu nhà vẫn được lưu. Thử đi vòng qua bàn trà để ngồi ghế dài, chuyển sang mép giường, rồi kiểm tra lại sau khi dời ghế. Chạy `npm test` và `npm run test:interior` để kiểm tra tự động.

## Bản 0.12.0 · Vào nhà và trang trí nội thất

Căn nhà của nhân vật có một phòng gỗ 3D với các cửa sổ nhìn ra đồng thốt nốt. Giữa phòng là lối đi từ bậc cửa đến kệ sách của ông. Khi trời tối, đèn trong phòng và đèn ngoài hiên cùng bật. Bên ngoài, bắp vẫn lớn và gà vẫn đẻ trứng theo đồng hồ của trò chơi.

### Về nhà

1. Nhấn **N → Nhà cấp 1** hoặc chọn **Hoạt động → Nhà mình** trên điện thoại. Nếu đã sửa nhà, chọn căn nhà theo cấp hiện tại. Chọn **Đến ngay** để tới sân hoặc **Dẫn đường** để tự đi tới.
2. Đứng trước hiên, nhấn **F** hoặc chạm **Vào nhà**. Dùng **W A S D**, phím mũi tên, cần cảm ứng hoặc chạm vào sàn trống để đi. Khi bị tủ hoặc bàn chắn đường, hãy đi vòng qua. Nhấn **Z** hoặc chạm **Nhìn gần** để thu gần máy quay. Nhấn lần nữa để lùi xa.
3. Chọn **Trang trí** hoặc nhấn **T**. Khi kê xong, chọn **Xong** để máy quay trở về sau nhân vật. Nhấn **F** hoặc chạm **Ra sân** để về đúng vị trí ngoài hiên. Từ hiên, dùng **U** hoặc nút **Nâng cấp** để sửa nhà.

### Kê đồ

- Kho có sẵn 12 loại miễn phí gồm giường, tủ áo, bàn viết, kệ sách, ghế dài, bàn trà, đôn, thảm, ra-đi-ô, đèn lồng, cây và lọ hoa. Mỗi loại có số lượng riêng. Dấu tích cho biết đã dùng hết. Chọn lại thẻ để lần lượt chọn các món cùng loại đã đặt.
- Chọn món trong kho rồi chạm vị trí muốn kê. Bạn cũng có thể kéo món đã đặt trên sàn. Mỗi ô rộng nửa mét. Nhấn phím mũi tên để dịch từng ô, **R** để xoay 90 độ, **Enter** hoặc **Đặt** để xác nhận. Nếu hiện viền đỏ, xem lý do ở góc trên. Bàn ghế có thể đặt trên thảm. Phải chừa khoảng trống trước cửa.
- **Hủy** hoặc **Esc** bỏ bản xem trước. **Cất** hoặc **Delete** đưa món đang chọn về kho. Khi đã bỏ chọn, nút **Hoàn tác** hoặc phím **Z** lùi tối đa 30 lần trong lượt trang trí hiện tại. Nhấn **Esc** khi không chọn món nào để rời chế độ trang trí.
- Khi không chọn đồ, chạm ô màu để đổi tường, sàn và cửa chớp giữa ba tông **Mật ong**, **Ngọc bích**, **Sen hồng**. Màu nhà và từng lần đặt, cất hoặc hoàn tác được ghi ngay vào bản lưu hành trình. Nếu tải lại khi đang kê dở, nhân vật đứng ở hiên và đồ đã xác nhận vẫn ở nguyên chỗ. Bản lưu cũ nhận bố cục ban đầu. Chơi lại từ đầu đặt lại cả phòng.

### Chạy và kiểm tra nhanh

Cài gói bằng `npm ci`, chạy `npm run dev` rồi mở địa chỉ Vite in ra. Thử đặt ra-đi-ô ở cửa và trên giường để thấy cảnh báo. Dời nó sang ô trống, xoay và đặt. Đổi màu nhà, ra sân rồi vào lại. Tải lại trang, kiểm tra vị trí đồ và số xu. Chọn **V → Đêm trăng** ở ngoài sân để xem ánh đèn khi vào nhà.

Chạy `npm test`, `npm run test:interior`, `npm run test:farm` và `npm run build`. Kịch bản trình duyệt dùng Chrome với hồ sơ tạm. Mục **Kiểm tra** liệt kê các lệnh khác. Phần **Triển khai Vercel** hướng dẫn phát hành bản tĩnh.

Các mô hình, hình trong kho và tranh phong cảnh đều dựng bằng mã. `src/Interior.tsx` dùng chung vùng vẽ WebGL với thế giới ngoài sân. Khi ở trong nhà, game giữ vị trí ngoài sân, dừng vật lý bên ngoài và chỉ vẽ cảnh trong nhà. `src/decor.ts` quản lý ô sàn, kích thước, giới hạn kho và va chạm. `src/roomView.ts` dùng máy quay đang hoạt động để chiếu điểm chạm xuống sàn và chọn mô hình. `src/save.ts` kiểm tra các món đã lưu khi tải lại.

## Bản 0.11.1 · Câu cá ngay trên cầu ván

Nhấn **G → Ao làng** hoặc đi bộ đến cầu ván cạnh chợ. Khi đến gần, nhấn **F** hoặc chạm **Câu cá**. Nhân vật tự quay về phía ao và vung cần. Máy quay trượt đến sau vai, vẫn thấy cầu ván, bờ ao, hồ sen và cá trong cảnh 3D. Kéo chuột hoặc vuốt để chỉnh góc nhìn.

1. **Chờ phao chìm.** Cá rỉa mồi làm phao nhấp nhẹ hai lần. Khi phao chìm hẳn và dấu **!** xuất hiện, nhấn **Space**, **F** hoặc chạm **Giật cần** trong vòng 1,7 giây.
2. **Thu dây từng nhịp.** Giữ **Space**, **F** hoặc nút **Thu dây** để kéo. Nhả khi độ căng gần vạch đỏ. Giữ tiếp khi độ căng hạ vào vùng xanh lá. Dây quá căng sẽ đứt, quá chùng lâu sẽ tuột cá.
3. **Nhấc cá lên.** Khi thanh thu dây đầy, nhân vật nhấc cá khỏi nước. Mỗi lần thành công thêm một con vào giỏ, tối đa chín con. Cân nặng chỉ hiển thị cho lượt vừa câu. Bạn có thể nấu bún cá, bán cá hoặc đem tặng anh Tâm.
4. **Cất cần.** Nhấn **Esc**, chạm **Cất cần** hoặc đi bộ bằng bàn phím. Chọn **Câu tiếp** hay **Thả lại** để ở lại cầu. Mở menu, rời thẻ trình duyệt hoặc tải lại sẽ kết thúc lượt đang dở. Cá đã vào giỏ vẫn được lưu.

Thời gian trong game, thời tiết, cây trồng và đàn gà tiếp tục chạy khi câu. Phao, cá, cần và dây được dựng bằng mã ngay trong cảnh. Tư thế hai tay bám theo cán cần. Gió khi vung cần, tiếng phao, nước bắn, tiếng quay máy và đứt dây được tổng hợp bằng Web Audio và dùng chung cài đặt âm thanh.

Chạy `npm run dev` sau khi cài gói theo mục **Chạy trên máy**. Thử giật sớm, giữ liên tục cho đứt dây, buông cho cá tuột rồi thu dây từng nhịp. Kiểm tra giỏ sau mỗi lần. Chạy `npm test`, `npm run test:fishing` và `npm run test:harvest` để kiểm tra mô phỏng, cảm ứng, lưu tiến trình và nấu ăn.

## Thiết kế ngắn · Quà quê và bưu thiếp của ông

Trong bản **0.11.0**, tám người quen giữ tám bưu thiếp do ông vẽ. Mang một món quà đến thăm từng người để nghe thêm một kỷ niệm. Chạm vào tranh để lật xem lời ông viết ở mặt sau. Khi đủ tám tấm, mở bộ sưu tập để đọc đoạn kết **Trang thứ chín**. Đây là câu chuyện hư cấu riêng của gia đình nhân vật. Bạn có thể tìm bảy trang nhật ký theo cách cũ mà không cần tặng quà.

### Tấm thiếp đầu tiên

1. Nhấn **P** hoặc vào **Sổ tay → Bưu thiếp**. Chọn **Dì Sáu**. Hành trình mới có sẵn một trái bắp, nên bạn có thể chọn **Gặp dì Sáu** ngay.
2. Khi thấy hộp quà trên đầu dì, nhấn **F** hoặc chạm **Trò chuyện**. Chọn **Tặng quà** để xem trước. Chọn **Trò chuyện** để quay lại nếu bạn muốn để dành bắp cho gà. Kho chỉ thay đổi sau khi bấm **Tặng 1 bắp**.
3. Tặng bắp để mở bức **Chiếc giỏ có cánh**. Chạm vào tranh để đọc lời nhắn, chạm lần nữa để xem mặt tranh. Tải lại rồi nhấn **P**. Bộ sưu tập vẫn ghi 1/8 và bạn có thể đọc lại cuộc trò chuyện.
4. Chọn **Thầy An** để thử tìm quà. Ban ngày, chọn **Ghé chỗ dì Bảy**, nhấn **F** rồi mua bánh với 3 xu. Mở lại **P → Thầy An → Gặp thầy An**. Nhấn **F → Tặng quà** và xác nhận. Mỗi người chỉ nhận một món trong cả hành trình.

### Tám món quà

| Người nhận | Món quà | Cách chuẩn bị | Tên tranh |
| --- | --- | --- | --- |
| Thầy An | Bánh bò thốt nốt | Sạp dì Bảy hoặc nấu gạo với thốt nốt | Ghế gỗ lưng chừng núi |
| Dì Sáu | Bắp | Kho nhà, luống bắp hoặc quầy nông sản | Chiếc giỏ có cánh |
| Cô Ba | Xoài dầm muối ớt | Sạp chú Lộc hoặc nấu xoài với thốt nốt | Nắp hũ màu xanh |
| Chú Tư | Bún cá bông súng | Gánh bún anh Tâm hoặc nấu cá với gạo | Theo bóng cò bay |
| Dì Bảy | Trứng | Cho gà ăn bắp, ra sân chờ rồi nhặt trứng | Mẻ bánh đầu ngày |
| Chú Lộc | Xoài | Cây xoài hoặc quầy nông sản | Buồm lá chuối |
| Cô Hạnh | Bông điên điển | Luống điên điển hoặc quầy nông sản | Sau cơn mưa |
| Anh Tâm | Cá | Câu ở ao làng hoặc mua ở quầy nông sản | Chỗ ngồi để dành |

- Hộp quà hiện khi có sẵn món phù hợp và người nhận còn giữ thiếp. Ghé chợ từ 05:00 đến trước 18:00. Khi chợ nghỉ, chọn **Đổi giờ** để mở bảng hoạt động và tự chọn giờ.
- Đi nhanh từ bộ sưu tập giữ nguyên nhiệm vụ hoặc điểm đến đang theo dõi. Gặp nhân vật vẫn tính vào hành trình như khi tự đi bộ tới. Tặng quà chỉ trừ một món trong kho tương ứng và giữ nguyên xu cùng thời gian chạy nhanh.
- Game lưu danh sách người đã tặng quà trong trường `cards` của `that-son:journey:1`. Bản lưu cũ bắt đầu với bộ sưu tập trống. Chơi lại từ đầu sẽ xóa cả bộ sưu tập.
- `src/postcards.ts` chứa lời kể, điểm hẹn và quy tắc tặng. `src/Album.tsx` hiển thị bộ sưu tập và hai mặt của thiếp. `src/CardPicture.tsx` tải tranh SVG trong `src/HillCards.tsx` và `src/VillageCards.tsx` khi cần. `src/contactMarker.ts` dựng biểu tượng trên đầu người nhận bằng mã 3D.

## Bản 0.10.1 · Trò chuyện

Thầy An, dì Sáu, cô Ba, chú Tư và bốn người bán ở chợ đều có lời chào, chân dung và hai câu chuyện nhỏ để bạn hỏi. Chân dung được vẽ bằng SVG trong `src/Speaker.tsx`. Lời thoại hư cấu nằm trong `src/story.ts` và `src/vendors.ts`.

1. Từ đầu đường lên núi Cấm, đi đến thầy An. Nhấn **F** hoặc chạm **Trò chuyện**. Chọn câu **2** để hỏi về những trang còn thiếu, sau đó chọn **1** để nghe thầy kể chuyện ông vẽ bánh bò. Bạn cũng có thể chọn theo thứ tự ngược lại.
2. Sau hai lượt, chọn **Hỏi lại** để trở về lời chào. Bạn có thể chọn **Theo dấu ông** ngay khi mở cuộc trò chuyện. Thứ tự hỏi không ảnh hưởng đến nhiệm vụ.
3. Ghé chợ ban ngày, nói chuyện với dì Bảy và thử mua bánh ngay trong lúc hỏi chuyện. Mở **J → Chuyện kể** để đọc lại. Sổ tay lưu đủ hai lượt hỏi đáp từ lần gặp đầu tiên, kể cả khi bạn chọn mua ngay. Các nhân vật đã gặp trong bản lưu cũ cũng có đủ lời kể.

Chạy `npm run dev` sau khi cài gói theo hướng dẫn bên dưới. Dùng `npm run test:journey`, `npm run test:village` và `npm run test:shop` để kiểm tra hỏi đáp, mua hàng và lưu tiến trình trong Chrome.

## Thiết kế ngắn · Nhà mình

Bản **0.10.0** mở một lối nhỏ từ đường làng đến sân nhà, phía nam chợ. Dưới hiên là chiếc võng và bàn trà. Ba luống bắp nằm bên trái khi đứng nhìn vào nhà, chuồng gà bên phải. Bạn có thể gieo bắp trước khi lên núi, đến lúc quay về thì thu hoạch, cho gà ăn rồi đem bắp và trứng ra chợ bán. Tiền bán hàng dùng chung với xu đã nhận trong hành trình.

Nhà và hoạt động sản xuất là một phần hư cấu của trò chơi. Các mốc thời gian, sản lượng và giá chỉ dùng để chơi. Bạn vẫn có thể hoàn thành đủ bảy chương nhật ký mà không cần trồng cây hoặc sửa nhà.

### Từ vụ đầu đến nhà mái ngói

1. Nhấn **N** hoặc chọn **Hoạt động → Nhà mình**. Chọn **Đến ngay** rồi chạm **Luống bắp**. Nếu thích đi bộ, chọn **Dẫn đường** trước khi chọn điểm, sau đó theo vạch vàng trên bản đồ tròn. Bạn cũng có thể mở **M → Cảnh quan → Nhà mình**.
2. Ở trước luống, nhấn **F** hoặc chạm **Chăm bắp**. Hành trình mới có ba hạt giống, một bắp, một gà mái và 20 xu. **Gieo hạt** lần lượt trên ba luống. Nhấn **Tưới nước** trên từng luống để rút ngắn tám giây.
3. Bấm mũi tên trái ở đầu bảng hoặc nhấn **N** để chọn **Chuồng gà**. Nhấn **F** rồi **Cho ăn · 1 bắp**. Chọn **Ra sân** để đồng hồ chạy tiếp. Sau khoảng 18 giây chơi, nhấn **F → Nhặt trứng**.
4. Quay lại luống. Bắp vàng là bắp chín. Chọn **Thu hoạch** ở cả ba luống để lấy sáu bắp. Ở bảng **Nhà mình**, kiểm tra kho có sáu bắp và một trứng.
5. Chọn **Quầy nông sản**. Quầy nằm ngay dưới biển **Chợ quê**, giữa hai dãy sạp. Khi chợ mở, nhấn **F → Bán hàng**. Bán sáu bắp và một trứng thu 16 xu. Cộng với 20 xu ban đầu, bạn có 36 xu. Nếu chợ đã nghỉ, bấm **Đổi giờ → Ban ngày → Áp dụng thay đổi**, sau đó nhấn **F**.
6. Chọn **Mua hàng**. Mua hai hạt giống và một gạo, còn 32 xu. Gạo vào giỏ **Vườn và bếp**, hạt giống về kho nhà.
7. Nhấn **N → Nhà cấp 1**, nhấn **U → Nâng cấp · 24 xu**. Chọn **Ra sân** để xem mái ngói và giàn hoa. Số dư tám xu đủ mua một gà mái nữa tại chuồng. Thử tải lại để kiểm tra nhà cấp 2, hai gà mái và hai hạt giống.

### Cây, đàn gà và nâng cấp

| Cấp | Kiểu nhà | Chi phí lên cấp này | Số bắp mỗi luống | Số gà tối đa |
| --- | --- | ---: | ---: | ---: |
| 1 | Nhà mái lá | Có sẵn | 2 | 1 |
| 2 | Nhà mái ngói | 24 xu | 3 | 2 |
| 3 | Nhà có gác | 42 xu | 4 | 3 |

- Mỗi luống dùng một hạt giống và chín sau khoảng 24 giây chơi. Tưới được một lần, giảm tối đa tám giây còn lại. Năng suất theo cấp nhà khi thu hoạch. Nếu không đủ chỗ cho cả luống, bắp vẫn ở trên cây để bạn quay lại.
- Một bắp nuôi cả đàn trong một lượt. Sau khoảng 18 giây chơi, mỗi con đẻ một trứng. Nhặt hết trứng trước lần cho ăn tiếp theo. Nếu kho gần đầy, số trứng chưa cất được vẫn nằm trong ổ. Một gà mái mới giá tám xu. Chờ đàn đẻ xong rồi mới mua thêm gà.
- Ba luống và ổ trứng có thời gian riêng. Mở bảng, tạm dừng hoặc rời game đều dừng đếm. Chỉnh giờ hoặc đổi mùa giữ nguyên thời gian chờ. Bạn có thể đi khám phá trong khi chờ, nhấn **N** để xem tiến độ.
- Kho chứa chín hạt giống, 18 bắp và chín trứng. Năm nguyên liệu còn lại dùng chung giỏ với bếp. Khi thiếu xu mua hạt, có thể hái trái, lấy gạo hay câu cá miễn phí ở **G → Vườn và bếp** rồi bán ở chợ.

### Giá tại quầy nông sản

Quầy mở từ 05:00 đến trước 18:00 theo đồng hồ game. Giá tính cho một lần bấm. Quầy bán hạt giống và thu mua trứng. Bốn sạp đồ ăn vẫn có hội thoại và món riêng.

| Mặt hàng | Mua | Bán |
| --- | ---: | ---: |
| Hạt giống bắp | 1 xu | — |
| Bắp | 3 xu | 2 xu |
| Trứng | — | 4 xu |
| Xoài, thốt nốt, điên điển, gạo | 2 xu | 1 xu |
| Cá | 4 xu | 2 xu |

### Lưu và kiểm tra

- Game ghi nhà, cây, gà, trứng, thời gian còn lại và kho cùng túi đồ trong `localStorage` tại khóa `that-son:journey:1`. Bản lưu cũ nhận nhà cấp 1, một gà mái, ba hạt giống và một bắp, giữ xu, túi, giỏ và nhiệm vụ cũ. Nếu tải lại ở vị trí trùng nhà, chuồng hoặc luống mới, nhân vật trở về cổng chợ.
- **R** giữ trang trại. **Chơi lại từ đầu** đặt lại nhà, kho và đàn gà cùng hành trình. Nếu thử chức năng này, hãy dùng hồ sơ trình duyệt riêng để giữ bản chơi chính.
- `src/farm.ts` xử lý trồng trọt, nuôi gà, nâng cấp, mua bán và kiểm tra dữ liệu. `src/homestead.ts` định nghĩa điểm tương tác và khối va chạm. `src/game.ts`, `src/World.tsx`, `src/Player.tsx` và `src/save.ts` nối với thời gian chơi, trạng thái, vị trí và lưu tự động.
- `src/Farmhouse.tsx` dựng ba cấp nhà. `src/FarmYard.tsx` dựng cây, chuồng và chuyển động gà. `src/Market.tsx` thêm quầy nông sản. `src/FarmUI.tsx`, `src/FarmArt.tsx` và `src/farm.css` hiển thị bảng công việc, giao dịch và tranh minh họa bằng mã.
- Sau khi cài gói bằng `npm ci`, chạy `npm run dev` để chơi. Dùng `npm test` và `npm run test:farm` để kiểm tra. Kịch bản tương tác cần Google Chrome. Các lệnh kiểm tra toàn bộ dự án nằm sau cây thư mục.

## Từ ao làng đến bếp quê

Bản **0.9.0** thêm một cách chuẩn bị đồ ăn cho chuyến leo núi. Từ cổng chợ đi thẳng vào giữa hai dãy sạp, rẽ trái để ra ao hoặc rẽ phải để tới vườn và bếp. Bạn có thể thả câu trên cầu ván, hái trái, lấy gạo và tự nấu cả bốn món mang theo. Ao, vườn và bếp là những địa điểm hư cấu trong làng. Người chơi có thể ghé cả khi chợ đã nghỉ.

### Nấu phần bún cá đầu tiên

1. Nhấn **G**, hoặc chạm **Hoạt động → Vườn và bếp**. Chọn **Cá** để đến cầu ván. Lối tắt này cũng có trong **Túi đồ**. Nếu tự đi bộ, hãy đứng cạnh cần câu trên cầu.
2. Nhấn **F** hoặc chạm **Câu cá**. Chờ phao chìm hẳn rồi giật cần. Giữ để kéo và nhả để giảm độ căng, lặp lại đến khi nhân vật nhấc cá lên. Khi câu thành công, giỏ có thêm một con cá.
3. Nhấn **Esc** hoặc chạm **Cất cần**. Mở **Vườn và bếp**, chọn **Gạo**, nhấn **F** hoặc chạm **Lấy gạo**. Kiểm tra giỏ có hai phần gạo.
4. Mở lại **Vườn và bếp → Đến bếp**. Trước bếp củi, nhấn **F** hoặc chạm **Nấu ăn**. Chọn **Nấu** cạnh **Bún cá bông súng**. Game trừ một cá, một gạo và cất một phần bún vào túi. Số xu giữ nguyên.
5. Chọn **Mở túi đồ → Ăn** cạnh bún cá. Nếu bắt đầu từ túi trống, giờ bạn có 60 giây chạy nhanh. Nhấn **Shift** một lần rồi di chuyển để dùng hiệu ứng. Nhấn **J** để chọn lại chương nhật ký muốn theo dõi.

### Giỏ và công thức trong game

| Món | Nguyên liệu cần thu thập | Thời gian chạy nhanh |
| --- | --- | ---: |
| Bánh bò thốt nốt | 1 gạo + 1 thốt nốt | 30 giây |
| Xoài dầm muối ớt | 1 xoài + 1 thốt nốt | 40 giây |
| Gỏi bông điên điển | 1 điên điển + 1 xoài | 50 giây |
| Bún cá bông súng | 1 cá + 1 gạo | 60 giây |

Công thức rút gọn phục vụ lối chơi. Bếp đã chuẩn bị các thành phần khác. Mỗi lần thu hoạch ở cây xoài, cây thốt nốt, luống điên điển hoặc sân phơi cho tối đa hai phần, tùy chỗ trống. Giỏ đựng tối đa chín phần mỗi loại. Khi lấy hết, nguyên liệu tại điểm đó xuất hiện lại sau khoảng **30 giây chơi**. Đồng hồ từng điểm chạy độc lập, tiếp tục khi đang câu cá và dừng khi mở bảng bất kỳ.

Đi một vòng lấy bốn loại nông sản và câu một con cá là đủ nấu mỗi món một lần. Bảng ghi dấu cạnh món đã nấu và đếm đến **4/4**. Nấu lại một món vẫn nhận thêm phần ăn. Túi đồ dùng chung với chợ và chứa tối đa tám phần. Khi thiếu nguyên liệu hoặc đầy túi, game khóa nút **Nấu** và giữ nguyên giỏ. Để ghi chuyện kể và món ăn vào sổ tay, hãy trò chuyện với người bán.

Game lưu ngay số lượng nguyên liệu và món vừa nấu vào `that-son:journey:1`. Cất cần sẽ hủy lượt câu đang dở. Hành trình từ giai đoạn 8 giữ túi đồ, số xu và sổ tay, bắt đầu với giỏ nguyên liệu trống. Nếu vị trí cũ rơi vào ao hoặc trùng với vật cản mới, nhân vật về cổng chợ. Phím **R** giữ nguyên giỏ và danh sách món. **Chơi lại từ đầu** xóa cả hai.

### Các tệp chính của giai đoạn 9

- `src/harvest.ts` quản lý vị trí tương tác, giới hạn bờ ao, thu hoạch, công thức và kiểm tra dữ liệu giỏ. `src/angling.ts` quản lý các trạng thái câu cá.
- `src/Pond.tsx` và `src/Garden.tsx` dựng cảnh bằng mã. `src/Player.tsx` xử lý va chạm và hướng nhìn. `src/trails.ts` và `src/chart.ts` nối đường làng và vẽ bản đồ.
- `src/FishingRig.tsx` dựng cần, phao, dây và hiệu ứng nước. `src/AnglerFish.tsx` dựng cá có vây và đuôi chuyển động. `src/Fishing.tsx` và `src/fishing.css` hiển thị nút điều khiển, độ căng và tiến độ thu dây. `src/Kitchen.tsx`, `src/IngredientArt.tsx` và `src/kitchen.css` hiển thị giỏ và công thức. Tranh minh họa dùng SVG trong mã.
- `src/World.tsx`, `src/game.ts` và `src/save.ts` nối đồng hồ, trạng thái chơi và bản lưu. `tests/harvest.mjs` kiểm tra một lượt chơi hoàn chỉnh bằng Chrome.

## Quà chợ trong ba lô

Bản **0.8.0** cho phép bạn mua quà ở bốn sạp chợ rồi mang theo khi đi tìm bảy trang nhật ký. Mỗi phần ăn giúp nhân vật chạy nhanh hơn 20%. Các nhiệm vụ, câu đố và đường lên núi đều chơi được ở tốc độ ban đầu. Xu chỉ dùng trong trò chơi.

### Mua và dùng món đầu tiên

1. Nhấn **I** hoặc chạm biểu tượng ba lô cạnh quyển sổ để xem túi. Hành trình mới bắt đầu với **20 xu**. Chọn **Ghé chợ quê**. Chợ họp từ 05:00 đến trước 18:00. Nếu chợ đã nghỉ, chạm **Chợ nghỉ · Đổi giờ**, chọn **Ban ngày** rồi **Áp dụng thay đổi**.
2. Đi chếch sang trái, tới sạp bánh bò đầu tiên. Nhấn **F** hoặc chạm **Trò chuyện**. Dì Bảy kể một kỷ niệm với ông nội. Chọn **Mua · 3 xu** để lấy một phần bánh. Trong lần thử từ đầu, bạn sẽ còn **17 xu** và một phần bánh trong túi.
3. Chọn **Túi đồ → Ăn** ngay trong hội thoại hoặc nhấn **I** sau khi rời sạp. Đóng túi. Nhấn **Shift** một lần hoặc chạm **Chạy** rồi di chuyển. Biểu tượng ba lô hiển thị số giây còn lại. Đứng yên, đi bộ, đi xe, chèo xuồng, đua bò hoặc mở menu đều giữ thời gian.
4. Bấm **I** để xem lại túi. Khi chưa dùng món nào, số trên biểu tượng ba lô là tổng số phần đang mang. Để mua thêm khi còn ở chợ, đóng túi rồi trò chuyện lại tại sạp. Để tiếp tục tìm trang nhật ký, nhấn **J**, chọn chương rồi **Theo dõi**.

| Món | Người bán | Giá | Thời gian chạy nhanh |
| --- | --- | ---: | ---: |
| Bánh bò thốt nốt | Dì Bảy | 3 xu | 30 giây |
| Xoài dầm muối ớt | Chú Lộc | 4 xu | 40 giây |
| Gỏi bông điên điển | Cô Hạnh | 5 xu | 50 giây |
| Bún cá bông súng | Anh Tâm | 6 xu | 60 giây |

- Túi chứa tối đa tám phần. Mỗi lần bấm mua là một phần. Khi thiếu xu hoặc đầy túi, nút mua bị khóa. Chỉ trò chuyện cũng mở được mục món ăn và chuyện kể trong sổ.
- Khi ăn, thời lượng được cộng dồn đến 180 giây. Món nào khiến tổng vượt mức này sẽ hiện **Đã no** và vẫn nằm trong túi. Tốc độ chạy trên đường bằng tăng từ 7 lên 8,4 m/s. Thời gian được trừ và lưu theo từng giây chạy thực tế.
- Mỗi kỷ vật mới thưởng **3 xu**, mỗi trang mở lần đầu thưởng **6 xu**. Về nhất trong đua bò nhận **8 xu** mỗi lượt. Trò chuyện lại hay đọc lại nhật ký giữ nguyên số dư.
- Khi mở bản lưu cũ chưa có túi, game cấp 20 xu và cộng thưởng cho các kỷ vật và trang hợp lệ đã tìm được. Các lần sau dùng số dư đã lưu. **R** giữ túi. **Chơi lại từ đầu** xóa đồ ăn, thời gian chạy nhanh và khởi tạo lại 20 xu.
- `src/pantry.ts` kiểm tra giao dịch và dữ liệu túi. `src/save.ts` lưu chung túi với hành trình. `src/game.ts` quản lý giao dịch và thưởng. `src/Player.tsx` đếm các bước vật lý khi chạy. `src/Bag.tsx`, `src/bag.css` và `src/FoodArt.tsx` hiển thị túi và minh họa bốn món bằng SVG vẽ trong mã.

## Một buổi ghé chợ

Bản **0.7.0** thêm một xóm nhỏ trên đường từ chân núi Cấm sang Trà Sư. Hai dãy nhà ôm lấy con đường đất. Buổi sáng, xe chở hàng qua lại, người dân xách giỏ vào chợ. Dưới những mái bạt, bốn người bán kể lại những lần hai ông cháu ghé mua quà. Chiều xuống, hàng được dọn đi, đèn nhà lồng và cửa sổ sáng lên.

### Ghé chợ lần đầu

1. Nhấn **V** hoặc chạm đồng hồ **Hoạt động**, chọn **Ghé chợ quê**. Nếu muốn đi theo đường làng, nhấn **M → Cảnh quan → Chợ quê → Đặt đích** rồi đi theo vạch vàng. Bản đồ có 15 mốc.
2. Đi bộ qua dây cờ vào giữa hai hàng sạp để ghi địa danh. Xe máy tự dừng và nhân vật xuống xe khi vào sân. Chợ mở từ **05:00 đến trước 18:00** trong game. Ngoài giờ, chạm **Chợ nghỉ · Đổi giờ → Ban ngày → Áp dụng thay đổi**.
3. Đi chếch sang một bên, đứng trước sạp có biểu tượng ba chấm hoặc hộp quà. Nhấn **F** hoặc chạm **Trò chuyện**. Mỗi lần gặp một người mới, bộ đếm tăng lên và biểu tượng ba chấm biến mất. Hộp quà vẫn hiện nếu có sẵn món để tặng. Bạn có thể ghé lại nghe kể mà không ghi trùng.
4. Mở **J → Món ăn** hoặc **Chuyện kể** để xem ghi chép. Cùng với bốn người trong hành trình chính, mỗi mục có tám ghi chép. Ghé chợ là hoạt động tự chọn. Để tiếp tục tìm trang nhật ký, vào **J → Nhiệm vụ**, chọn chương đang làm rồi **Theo dõi**.

| Vị trí nhìn từ cổng | Người bán | Ghi chép món ăn |
| --- | --- | --- |
| Gần bên trái | Dì Bảy | Bánh bò thốt nốt |
| Gần bên phải | Chú Lộc | Xoài dầm muối ớt |
| Xa bên trái | Cô Hạnh | Gỏi bông điên điển |
| Xa bên phải | Anh Tâm | Bún cá bông súng |

Xóm, tên người bán, giờ họp chợ và ký ức của hai ông cháu đều do trò chơi sáng tác. Nhà dân và nhà lồng có ngoại thất. Bốn sạp ngoài sân phục vụ trò chuyện, sưu tầm và mua đồ ăn.

### Sinh hoạt và giao thông

- Hai bên đường có 11 căn nhà, hàng rào, hoa giấy, lu nước, dây phơi và chậu hoa. Bốn người đi bộ có lộ trình riêng. Hai người ghé sạp trong giờ họp chợ, hai người đi dọc hiên từ 06:00 đến trước 20:00.
- Hai xe đạp chạy từ 05:00 đến trước 18:30. Hai xe máy chạy từ 05:00 đến trước 21:00. Xe đi bên phải, chậm lại khi mưa, lúc qua chợ và khi vào cua. Thử đứng ở một làn rồi bước lên lề để quan sát xe dừng và đi tiếp.
- Mở menu dừng chuyển động, đồng hồ và giao thông. Khi rời xa, game ngừng mô phỏng người đi bộ và xe trong xóm. Mở lại game sẽ khởi tạo lại lộ trình theo giờ đã lưu. Những người đã gặp và ghi chép sổ tay vẫn được giữ.
- Vẫn dùng khóa lưu cũ. Nếu vị trí cũ nằm trong một căn nhà, sạp hoặc nhà lồng mới, game đặt nhân vật ở lối vào chợ và giữ tiến trình hợp lệ.

### Các tệp chính của giai đoạn 7

- `src/village.ts` chứa mặt bằng, giờ sinh hoạt, lộ trình, quy tắc nhường đường và tránh va chạm. `src/Player.tsx` dùng hộp va chạm Rapier cho nhà và quầy.
- `src/Hamlet.tsx` dựng xóm nhà. `src/Market.tsx` dựng nhà lồng, biển chữ, đèn, bạt, hàng hóa và sân. Các chi tiết nhỏ được gộp lưới và ẩn ở xa.
- `src/Residents.tsx` dùng instancing cho người bán và người đi bộ. `src/Commuters.tsx` tạo người và xe bằng mã, tính chuyển động chân và bánh theo quãng đường.
- `src/vendors.ts` chứa lời kể và vùng tương tác. `src/Journal.tsx` và `src/Panorama.tsx` hiển thị hội thoại và tranh minh họa. `src/trails.ts`, `src/chart.ts` và `src/Map.tsx` cập nhật lộ trình và bản đồ.

## Mưa và sương trên Bảy Núi

Từ bản **0.6.0**, khi mưa kéo tới, người lữ hành khoác áo mưa vàng, vành nón hạ thấp và khăn bay trong gió. Mặt đường sẫm lại, có những vệt sáng hắt màu trời. Khi tạnh, đường khô dần trong khoảng nửa phút. Vào đêm quang, bạn có thể thấy đom đóm cạnh lối đi.

**Thử trong một phút** · Nhấn **V** hoặc chạm đồng hồ **Hoạt động**. Chọn **Mưa rào** rồi **Áp dụng thay đổi**. Mưa tăng dần trong khoảng 2,5 giây. Mở lại bảng, chọn **Xuồng hồ Tà Pạ** để xem các vòng nước. Thử **Bình minh** cùng **Tự động** để ngắm sương hoặc chọn **Đêm trăng** cùng **Trời quang** để xem trăng sao. Đóng bảng trước khi áp dụng sẽ hủy lựa chọn đang chỉnh.

| Lựa chọn | Hiệu ứng |
| --- | --- |
| Tự động | Lịch trong game thay đổi theo giờ và mùa. Nhãn bên cạnh Thời tiết cho biết cảnh sẽ áp dụng. |
| Trời quang | Giữ trời quang cho đến khi đổi lựa chọn, kể cả khi qua nửa đêm. |
| Sương mù | Sương lững lờ giữa các triền núi. Màu sương và ánh sáng đổi theo giờ. |
| Mưa rào | Vệt mưa trong không gian 3D, tiếng mưa, áo mưa, đường ẩm và vòng sóng ở hồ, kênh. |

Lịch dưới đây do trò chơi quy định. Thời tiết ngoài các khung giờ này là trời quang.

| Mùa trong game | Sương | Mưa |
| --- | --- | --- |
| Mùa khô | 04:30–06:45 | 15:00–15:45 |
| Mùa nước nổi | 04:30–07:45 | 08:30–10:00, 13:00–16:00, 20:00–21:30 |

### Cách dựng cảnh

- `src/weather.ts` tính thời tiết theo đồng hồ trong game. `src/World.tsx` cập nhật cường độ mưa, sương và độ ướt trước khi chạy vật lý trong mỗi khung hình. Mở menu sẽ dừng đồng hồ này.
- `src/Atmosphere.tsx` vẽ toàn bộ vệt mưa trong một lượt. Sương, giọt bắn và đom đóm phân bố quanh camera theo từng ô địa hình. Mức Thấp dùng 2.000 vệt, Vừa dùng 3.500 và Cao dùng 5.300. Mức Thấp bỏ giọt bắn trên đất và chuyển động của hoa, cỏ và lúa.
- `src/Sky.tsx` điều khiển mây trôi, màu chân trời, ánh sáng và tầm nhìn. `src/Flora.tsx` và `src/Paddies.tsx` uốn ngọn cây theo từng đợt gió. `src/Ground.tsx` mô phỏng ánh trời trên mặt đường bằng màu và góc nhìn. Các vòng sóng trong `src/Scenery.tsx` được tạo quanh xuồng độc lập với từng vệt mưa.
- `src/Traveler.tsx` tạo nón, khăn dệt, huy hiệu núi và ba lô đựng bình nước, bản đồ. Nhân vật đổi tư thế khi nghỉ và tự mặc áo mưa lúc đi bộ, chạy, đi xe máy hoặc chèo xuồng.
- `src/audio.ts` tạo tiếng mưa bằng Web Audio khi cần và giảm âm nền tiếng chim. Tiếng xe máy và bước chân giữ mức âm lượng của bản 0.5.1. Âm lượng chung áp dụng cho cả tiếng mưa.

## Chơi trên điện thoại

Trên điện thoại chưa có thiết lập cũ, game bắt đầu ở chế độ **Tự động**. Mở **Tạm dừng → Cài đặt → Hiện FPS khi chơi** để xem tốc độ vẽ tại góc phải. Nếu đã từng chọn Thấp, Vừa hoặc Cao, game giữ lại lựa chọn đó. Có thể bật **Tự động** bất cứ lúc nào.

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
- **Ao và vườn.** Cá, gợn nước và hơi bếp dùng instancing. Cảnh ở xa lược bỏ lửa, hơi nước và đồ trang trí nhỏ. Khi cây đang chờ cho quả, hình học vườn chỉ đổi trạng thái hiển thị khi danh sách cây đã hái thay đổi.
- **Nhà và sân.** Các chi tiết nhà được gộp vào lưới, giảm khi nhìn xa. Đàn gà dùng chung lưới cho từng phần thân, đầu, chân và bóng. Cây trên luống chỉ đổi mô hình khi sang giai đoạn mới.

### Kết quả đo giai đoạn 11

Bản tĩnh **0.11.0** chạy trên Chrome 159, Apple M1, ANGLE Metal. Kịch bản `npm run test:performance` dùng khung nhìn cảm ứng mô phỏng 844 × 390, tỉ lệ điểm ảnh thiết bị 2, đồ họa Vừa, vùng vẽ WebGL 844 × 390, thời tiết tự động và tắt âm thanh. Mỗi cảnh chơi đo bốn giây. P95 là thời gian mà 95% khung hình hoàn thành trong khoảng đó hoặc nhanh hơn. Các số đo này chưa xác nhận mục tiêu 30 FPS trên điện thoại tầm trung thật.

| Cảnh | FPS trung bình | P95 | Lượt vẽ | Tam giác |
| --- | ---: | ---: | ---: | ---: |
| Núi Cấm | 60 | 17,3 ms | 94 | 192.200 |
| Trà Sư | 60 | 17,2 ms | 77 | 145.880 |
| Tà Pạ | 60 | 17,5 ms | 52 | 118.599 |
| Đua bò | 60 | 17,4 ms | 92 | 183.876 |
| Đồng lúa | 60 | 17,2 ms | 61 | 127.868 |
| Chợ quê | 60 | 17,4 ms | 109 | 229.056 |
| Ao làng | 60 | 17,4 ms | 107 | 232.482 |
| Bếp quê | 60 | 17,5 ms | 90 | 160.247 |
| Nhà mình | 60 | 17,6 ms | 122 | 239.533 |
| Luống bắp | 60 | 17,4 ms | 122 | 237.769 |
| Chuồng gà | 60 | 17,6 ms | 120 | 219.660 |

Bộ tranh được tách thành một mô-đun tải khi mở bưu thiếp, dung lượng sau nén gzip khoảng 14 kB. Lúc trò chuyện, thế giới 3D tạm dừng như khi mở sổ tay. Biểu tượng quà và trò chuyện dùng chung hai mẫu hình học. Các sạp chợ vẽ theo nhóm.

### Kết quả đo giai đoạn 10

Bản tĩnh **0.10.0** chạy trong Chrome 159 trên Apple M1, ANGLE Metal. Khung nhìn cảm ứng mô phỏng 844 × 390, tỉ lệ điểm ảnh thiết bị 2, mức đồ họa Vừa, vùng vẽ WebGL 844 × 390. Thời tiết tự động, âm thanh tắt, bắt đầu lúc 08:00 mùa khô. Trình duyệt trên máy cục bộ đánh dấu game sẵn sàng sau 2,776 giây.

| Cảnh | FPS trung bình | P95 | Lượt vẽ | Tam giác |
| --- | ---: | ---: | ---: | ---: |
| Núi Cấm | 60 | 17,4 ms | 98 | 191.848 |
| Trà Sư | 60 | 17,3 ms | 81 | 145.557 |
| Tà Pạ | 60 | 17,1 ms | 52 | 118.638 |
| Đua bò | 60 | 17,5 ms | 94 | 183.695 |
| Đồng lúa | 60 | 17,4 ms | 65 | 127.517 |
| Chợ quê | 60 | 16,8 ms | 109 | 228.895 |
| Ao làng | 60 | 16,9 ms | 107 | 232.660 |
| Bếp quê | 60 | 16,9 ms | 90 | 160.168 |
| Nhà mình | 60 | 16,8 ms | 122 | 239.525 |
| Luống bắp | 60 | 17 ms | 122 | 237.769 |
| Chuồng gà | 60 | 17,4 ms | 120 | 219.660 |

Mỗi cảnh được đo trong bốn giây. Ba góc nhìn cuối là trước nhà mái lá, ba luống đất chưa gieo và chuồng có một gà mái. Không mở bảng trong lúc đo. FPS bằng số khoảng giữa các khung có lệnh vẽ WebGL chia cho thời gian từ khung đầu đến khung cuối. P95 là phân vị thứ 95 của thời gian giữa hai khung. Lượt vẽ và tam giác là trung bình mỗi khung.

Để xác nhận mục tiêu 30 FPS, cần thử trên điện thoại tầm trung thật. Bật **Tạm dừng → Cài đặt → Hiện FPS khi chơi**. Thử lúc trời mưa, khi bắp chín và lúc có đủ ba gà. Chạy lại cùng tuyến sau vài phút để phát hiện hiện tượng chậm do máy nóng.

Lặp lại trên máy đã cài Chrome và các gói npm bằng hai lệnh sau.

```sh
npm run build
npm run test:performance
```

### Kết quả đo giai đoạn 9

Đo bản tĩnh **0.9.0** bằng Chrome 159.0.8154.113 trên Apple M1 với ANGLE Metal. Khung nhìn cảm ứng mô phỏng 844 × 390, tỉ lệ điểm ảnh thiết bị 2, cấu hình đồ họa Vừa, vùng vẽ WebGL 844 × 390. Bắt đầu lúc 08:00 mùa khô với thời tiết tự động và âm thanh tắt. Trình duyệt đánh dấu trò chơi sẵn sàng sau 2,964 giây khi chạy ở máy cục bộ.

| Cảnh | FPS trung bình | P95 | Lượt vẽ | Tam giác |
| --- | ---: | ---: | ---: | ---: |
| Núi Cấm | 60 | 17,4 ms | 98 | 189.906 |
| Trà Sư | 60 | 17,6 ms | 83 | 145.420 |
| Tà Pạ | 60 | 17,4 ms | 52 | 118.730 |
| Đua bò | 60 | 17,4 ms | 91 | 183.018 |
| Đồng lúa | 60 | 17,5 ms | 62 | 129.078 |
| Chợ quê | 60 | 17,6 ms | 111 | 230.368 |
| Ao làng | 60 | 17,5 ms | 107 | 230.959 |
| Bếp quê | 60 | 17,3 ms | 94 | 161.464 |

Mỗi cảnh được đo trong bốn giây. Ở hai cảnh mới, nhân vật đứng trên cầu ván nhìn ra ao và đứng trước bếp, chưa mở bảng tương tác. FPS tính bằng số khoảng giữa các khung có lệnh vẽ WebGL chia cho thời gian từ khung đầu đến khung cuối. P95 là phân vị thứ 95 của thời gian giữa hai khung. Lượt vẽ và số tam giác là trung bình trên mỗi khung.

Cần đo trực tiếp trên điện thoại tầm trung để xác nhận mục tiêu 30 FPS, nhất là sau vài phút máy nóng lên. Chọn **Tạm dừng → Cài đặt → Hiện FPS khi chơi**, thử ở chợ, trên cầu ván và khi đứng trước bếp. Đi lại cả khi trời mưa rồi thử cùng tuyến ở mức Thấp.

Để lặp lại phép đo trên máy đã cài Chrome và các gói npm, chạy hai lệnh sau.

```sh
npm run build
npm run test:performance
```

### Kết quả đo giai đoạn 8

Đo bản tĩnh **0.8.0** trên Chrome 159, Apple M1, ANGLE Metal. Khung nhìn cảm ứng mô phỏng 844 × 390, tỉ lệ điểm ảnh thiết bị 2, đồ họa Vừa, khung 3D 844 × 390. Trình duyệt tắt âm thanh, bắt đầu ở 08:00 mùa khô với thời tiết tự động. Mỗi cảnh chạy ổn định rồi đo trong bốn giây. Góc nhìn ở chợ từ cổng vào lúc có người qua lại.

| Cảnh | FPS trung bình | P95 | Lượt vẽ | Tam giác |
| --- | ---: | ---: | ---: | ---: |
| Núi Cấm | 60 | 17,5 ms | 98 | 189.906 |
| Trà Sư | 60 | 17,4 ms | 83 | 145.575 |
| Tà Pạ | 60 | 17,2 ms | 52 | 118.730 |
| Đua bò | 60 | 17,4 ms | 91 | 184.027 |
| Đồng lúa | 60 | 17,3 ms | 62 | 130.094 |
| Chợ quê | 60 | 17,5 ms | 102 | 214.728 |

P95 chỉ thời gian giữa hai khung hình ở phân vị thứ 95. Các số lượt vẽ và tam giác lấy trung bình theo khung hình. Trong lần đo này, game sẵn sàng sau khoảng 2,7 giây. Cần thử trên điện thoại tầm trung thật để xác nhận mục tiêu 30 FPS.

Chạy lại sau khi cài Chrome và các gói npm.

```sh
npm run build
npm run test:performance
```

### Kết quả đo giai đoạn 7

Bản **0.7.0** chạy trên Chrome 159 với Apple M1, ANGLE Metal. Cửa sổ cảm ứng mô phỏng 844 × 390, tỉ lệ điểm ảnh 2. Âm thanh tắt. Thời tiết tự động, bắt đầu từ 08:00 mùa khô. Đo trong bốn giây mỗi cảnh trên bản đóng gói, sau khi chờ cảnh ổn định. Bài đo chợ dùng góc nhìn từ cổng khi bốn sạp đang mở và có người qua lại.

| Cảnh | FPS Vừa | P95 Vừa | Lượt vẽ Vừa | Tam giác Vừa | FPS Thấp | P95 Thấp | Lượt vẽ Thấp | Tam giác Thấp |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Núi Cấm | 60 | 16,9 ms | 98 | 189.906 | 60 | 17,3 ms | 69 | 117.918 |
| Trà Sư | 60 | 16,9 ms | 83 | 145.388 | 60 | 17,5 ms | 56 | 82.834 |
| Tà Pạ | 60 | 16,9 ms | 52 | 118.777 | 60 | 17,4 ms | 33 | 72.605 |
| Đua bò | 60 | 17,2 ms | 91 | 184.037 | 60 | 17,2 ms | 61 | 108.336 |
| Đồng lúa | 60 | 17,2 ms | 62 | 130.093 | 60 | 16,9 ms | 49 | 91.493 |
| Chợ quê | 60 | 17,1 ms | 102 | 214.260 | 60 | 16,9 ms | 78 | 138.155 |

P95 là ngưỡng mà 95% khoảng thời gian giữa hai khung hình liên tiếp nằm bên dưới. Số lượt vẽ và số tam giác là trung bình mỗi khung hình. Tại chợ, đổi từ Vừa sang Thấp giảm khoảng 35,5% số tam giác, giảm độ phân giải khung 3D từ 844 × 390 xuống 641 × 296. Cần đo trên điện thoại tầm trung thật để xác nhận mục tiêu 30 FPS.

Chạy lại từ thư mục dự án trên macOS hoặc Linux sau khi cài thư viện và Chrome.

```sh
npm run build
npm run test:performance
QUALITY=low npm run test:performance
```

### Kết quả đo giai đoạn 6

Đo bản tĩnh 0.6.0 trong Chrome 159 trên Apple M1 với ANGLE Metal. Khung nhìn cảm ứng 844 × 390, tỉ lệ điểm ảnh thiết bị 2, tắt âm thanh. Mỗi cảnh được đo trong 4 giây sau khi tải và chờ ổn định. Độ phân giải khung vẽ là 844 × 390 ở mức Vừa và 641 × 296 ở mức Thấp. Mỗi lượt bắt đầu lúc 08:00 mùa khô trong game.

| Mưa rào | FPS Vừa | P95 Vừa | Lượt vẽ Vừa | FPS Thấp | P95 Thấp | Lượt vẽ Thấp |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Núi Cấm | 60 | 17,3 ms | 87 | 60 | 17,4 ms | 58 |
| Trà Sư | 60 | 17,5 ms | 79 | 60 | 17,5 ms | 53 |
| Tà Pạ | 60 | 17,5 ms | 49 | 60 | 17,1 ms | 28 |
| Đua bò | 60 | 17,2 ms | 83 | 60 | 17,4 ms | 53 |
| Đồng lúa | 60 | 17,5 ms | 57 | 60 | 17,4 ms | 42 |

| Trời quang | FPS Vừa | P95 Vừa | Lượt vẽ Vừa | Tam giác Vừa |
| --- | ---: | ---: | ---: | ---: |
| Núi Cấm | 60 | 17,5 ms | 98 | 194.152 |
| Trà Sư | 60 | 17,4 ms | 82 | 145.437 |
| Tà Pạ | 60 | 17,4 ms | 52 | 118.857 |
| Đua bò | 60 | 17,4 ms | 87 | 183.116 |
| Đồng lúa | 60 | 17,4 ms | 59 | 127.936 |

P95 là thời gian mà 95% các khoảng giữa hai khung hình liên tiếp nằm trong giới hạn đó. Mưa có thêm lượt vẽ hạt và gợn nước, đồng thời sương rút ngắn tầm nhìn nên nhiều vật thể ở xa được bỏ qua. Kết quả phụ thuộc vào thiết bị. Cần đo trên điện thoại tầm trung thật để xác nhận mục tiêu 30 FPS.

Chạy lại trên macOS hoặc Linux từ thư mục gốc sau khi đã cài thư viện bằng `npm ci`. Thay `rain` bằng `fog` để thử sương.

```sh
npm run build
WEATHER=rain npm run test:performance
QUALITY=low WEATHER=rain npm run test:performance
WEATHER=clear npm run test:performance
```

### Kết quả đo giai đoạn 5 trên máy phát triển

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

Giai đoạn 4 mở thêm hai cách đi lại và một cuộc đua trên ruộng bùn. Nhấn **V** hoặc chạm đồng hồ **Hoạt động** để chọn phương tiện, vào đường đua, chỉnh giờ, mùa và thời tiết. Có thể mở cùng bảng từ menu tạm dừng. Bản 0.10.0 đọc tiếp sổ tay và nhiệm vụ của các bản từ 0.3.0 đến 0.9.0 trên cùng trình duyệt và địa chỉ.

### Thử ngay

1. **Xe máy** · Nhấn **B** để lên xe tại chỗ. Giữ W tiến, S lùi, A hoặc D để rẽ, Space để phanh. Kéo chuột hoặc vuốt để nhìn ngang. Camera theo hướng lái khi xe di chuyển. Nhấn B lần nữa hoặc chạm **Xuống xe** để đi bộ, trò chuyện hoặc nhặt đồ. Nhân vật tự xuống xe khi tới cầu gỗ và khu vực thờ tự.
2. **Xuồng** · Chọn **Xuồng Trà Sư** để đi dọc kênh hoặc **Xuồng hồ Tà Pạ** để chèo tự do trong hồ. Trò chơi đưa bạn tới điểm xuất phát trên mặt nước. Dùng các phím lái như xe máy hoặc kéo cần bên trái. Tại Trà Sư, luồng nước dẫn xuồng theo khúc quanh. Nhấn B hoặc chạm **Lên bờ** để lên cầu gần nhất hoặc về bờ hồ. Đích nhiệm vụ vẫn được giữ. Dùng **Đến gần** trên bản đồ hoặc trong sổ tay sẽ chuyển sang đi bộ.
3. **Đua bò Bảy Núi** · Chọn cuộc đua, đọc luật và nhấn **Vào đường đua**. Bạn điều khiển đôi bò trắng đeo khăn đỏ. Sau 3 giây, hai đội tự xuất phát trên hai làn riêng. Điều hướng qua năm cổng vàng bằng A, D hoặc cần cảm ứng. Giữ Space, W hoặc nút **Tăng tốc** để dùng sức. Thả ra để hồi dần. Mỗi cổng đúng hồi 30% thanh sức, tối đa 100%. Trượt cổng sẽ mất đà. Đội đi hết 112 m trước sẽ thắng. Có thể tạm dừng, đua lại hoặc trở ra đường giữa hai hàng thốt nốt. Kỷ lục cá nhân tính theo thời gian hoàn thành nhanh nhất. Đường đua và luật chơi do nhóm phát triển thiết kế cho trò chơi.
4. **Thời gian** · Một ngày trong game tương ứng 12 phút chơi. Bầu trời, sương, ánh sáng và bóng đổ đổi theo giờ. Ban đêm có trăng và sao. Để xem nhanh, chọn Bình minh (06:00), Ban ngày (08:00), Hoàng hôn (17:30) hoặc Đêm trăng (22:00) rồi nhấn **Áp dụng thay đổi**. Mở menu sẽ dừng thời gian và chuyển động.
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

- Khóa `that-son:world:1` lưu giờ, mùa, chế độ thời tiết và kỷ lục đua bò riêng với sổ tay. Khi mở lại game, nhân vật đi bộ tại vị trí đã lưu. Nếu đang chèo xuồng, nhân vật trở về cầu gỗ hoặc bờ hồ. Nếu đang đua, nhân vật xuất hiện ở lối vào sân. Lượt đua dở dang không tính vào kỷ lục. **Chơi lại từ đầu** xóa cả kỷ lục và đặt lại 08:00 mùa khô với thời tiết tự động. Bản lưu cũ mặc định dùng thời tiết tự động. Khi mở lại game, hiệu ứng bắt đầu theo thời tiết đã lưu, không giữ lại độ ẩm còn sót từ cơn mưa trước.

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
2. Chọn **Bảy núi** hoặc **Cảnh quan**. Nhóm cảnh quan gồm điểm ngắm cảnh, chùa Vạn Linh, tượng Phật Di Lặc, hồ Tà Pạ, chùa Khmer, đồng lúa, rừng tràm Trà Sư và chợ quê.
3. Chạm biểu tượng trên bản đồ hoặc dòng tương ứng trong danh sách. Số mét hiển thị là khoảng cách thẳng theo mặt phẳng. Đường đi bộ uốn theo địa hình nên có thể dài hơn.
4. **Đặt đích** giữ nguyên vị trí. Đi theo vạch vàng trên bản đồ tròn, dùng mũi tên trắng để đọc hướng nhìn. Hình thoi vàng chỉ vị trí đích. Nếu rời đường, lộ trình sẽ nối lại từ nút gần nhất.
5. **Đến gần** là lựa chọn di chuyển nhanh để xem thử từng khu vực. Chức năng này đưa nhân vật tới lối vào, không tự đánh dấu đã đến. Đi nốt phần còn lại để tới mốc.
6. Khi vào sân chợ hoặc đến cách các địa danh khác dưới 3 m, bản đồ sẽ hiện dấu tích ở nơi vừa ghé. Sổ tay thêm ghi chép khi ghé lần đầu. Các dấu tích này được lưu cùng hành trình.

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
| 6 | Nhân vật, ánh sáng, gió, mưa, sương và âm thanh thời tiết | Chạy được |
| 7 | Đường làng, chợ quê, người bán, người đi bộ và giao thông | Chạy được |
| 8 | Túi đồ, quà chợ, phần thưởng và chạy nhanh sau khi ăn | Chạy được |
| 9 | Ao câu cá, thu hoạch, giỏ nguyên liệu và bốn món tự nấu | Chạy được |
| 10 | Nhà riêng, trồng bắp, nuôi gà, mua bán nông sản và nâng cấp nhà | Chạy được |
| 11 | Tặng quà, tám bưu thiếp minh họa, lời nhắn của ông và đoạn kết riêng | Chạy được |
| 12 | Vào nhà, đi lại, kê đồ, đổi màu và lưu nội thất | Chạy được |
| 13 | Động tác làm nông, nuôi cún và phối trang phục | Chạy được |

## Cây thư mục bản 0.13.0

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
│   ├── Album.tsx
│   ├── AnglerFish.tsx
│   ├── Atmosphere.tsx
│   ├── Bag.tsx
│   ├── CardPicture.tsx
│   ├── ChoreBar.tsx
│   ├── ChorePose.ts
│   ├── Commuters.tsx
│   ├── DecorIcon.tsx
│   ├── Discoveries.tsx
│   ├── FarmArt.tsx
│   ├── FarmUI.tsx
│   ├── FarmYard.tsx
│   ├── Farmhouse.tsx
│   ├── Fishing.tsx
│   ├── FishingRig.tsx
│   ├── Flora.tsx
│   ├── FoodArt.tsx
│   ├── Garden.tsx
│   ├── Ground.tsx
│   ├── Hamlet.tsx
│   ├── HillCards.tsx
│   ├── Hud.tsx
│   ├── IngredientArt.tsx
│   ├── Interior.tsx
│   ├── Journal.tsx
│   ├── Keepsake.tsx
│   ├── Kitchen.tsx
│   ├── Locals.tsx
│   ├── Map.tsx
│   ├── Market.tsx
│   ├── OxTeam.tsx
│   ├── Paddies.tsx
│   ├── Panorama.tsx
│   ├── PetCare.tsx
│   ├── Player.tsx
│   ├── Pond.tsx
│   ├── Quarry.tsx
│   ├── Race.tsx
│   ├── Residents.tsx
│   ├── Rides.tsx
│   ├── RoomFurniture.tsx
│   ├── RoomHUD.tsx
│   ├── RoomShell.tsx
│   ├── Scenery.tsx
│   ├── Sky.tsx
│   ├── Speaker.tsx
│   ├── Structures.tsx
│   ├── Summits.tsx
│   ├── Temples.tsx
│   ├── Traveler.tsx
│   ├── VillageCards.tsx
│   ├── Wardrobe.tsx
│   ├── Wetland.tsx
│   ├── World.tsx
│   ├── YardDog.tsx
│   ├── activities.ts
│   ├── activity.css
│   ├── angling.ts
│   ├── audio.ts
│   ├── bag.css
│   ├── calendar.ts
│   ├── chart.ts
│   ├── chart.worker.ts
│   ├── chores.ts
│   ├── contactMarker.ts
│   ├── decor.ts
│   ├── farm.css
│   ├── farm.ts
│   ├── fishing.css
│   ├── game.ts
│   ├── harvest.ts
│   ├── homestead.ts
│   ├── interior.css
│   ├── journal.css
│   ├── kitchen.css
│   ├── loading.css
│   ├── main.tsx
│   ├── map.css
│   ├── mapSource.ts
│   ├── outfit.ts
│   ├── pantry.ts
│   ├── performance.ts
│   ├── postcards.css
│   ├── postcards.ts
│   ├── rest.ts
│   ├── roomCamera.ts
│   ├── roomView.ts
│   ├── save.ts
│   ├── seating.ts
│   ├── story.ts
│   ├── style.css
│   ├── terrain.ts
│   ├── terrainLod.ts
│   ├── trails.ts
│   ├── vendors.ts
│   ├── village.ts
│   ├── wardrobe.css
│   └── weather.ts
└── tests/
    ├── activities.mjs
    ├── activities.test.mjs
    ├── angling.test.mjs
    ├── browser.mjs
    ├── chores.test.mjs
    ├── decor.test.mjs
    ├── farm.mjs
    ├── farm.test.mjs
    ├── fishing.mjs
    ├── graphics.mjs
    ├── harvest.mjs
    ├── harvest.test.mjs
    ├── interior.mjs
    ├── journey.mjs
    ├── outfit.test.mjs
    ├── pantry.test.mjs
    ├── performance.mjs
    ├── performance.test.mjs
    ├── postcards.mjs
    ├── postcards.test.mjs
    ├── rest.mjs
    ├── rest.test.mjs
    ├── roomCamera.test.mjs
    ├── save.test.mjs
    ├── shop.mjs
    ├── story.test.mjs
    ├── terrain.test.mjs
    ├── village.mjs
    ├── village.test.mjs
    ├── wardrobe.mjs
    ├── weather.mjs
    └── weather.test.mjs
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
| Túi đồ | I | Chạm ba lô |
| Nhà mình, luống bắp, chuồng gà, nhà cún và quầy nông sản | N | Hoạt động → Nhà mình |
| Vào nhà, ra sân | F | Vào nhà hoặc Ra sân |
| Nâng cấp nhà | U trước hiên | Nâng cấp |
| Ngồi ngoài trời, đứng dậy | C hoặc di chuyển để đứng lên | Ngồi, Ngồi ghế hoặc Đứng dậy |
| Ngồi trong nhà, đứng dậy | C, nhấn nhanh E hoặc nhấp vào ghế, đôn, giường | Chạm chỗ ngồi, chọn Đứng dậy hoặc kéo cần |
| Xoay góc nhìn trong phòng | Kéo chuột hoặc giữ Q/E | Vuốt trên cảnh |
| Chỉnh khoảng cách trong phòng | Z hoặc lăn bánh xe chuột | Nhìn gần hoặc Lùi xa |
| Mở và đóng góc nhìn từ trên cao | T để mở, Esc khi không chọn đồ để đóng | Trang trí, Xong |
| Kê đồ | Kéo chuột hoặc phím mũi tên, R để xoay, Enter để đặt | Chạm hoặc kéo đồ, Xoay, Đặt |
| Cất, hủy, hoàn tác | Delete, Esc, Z | Cất, Hủy, nút mũi tên cong |
| Thay trang phục | L | Túi đồ → Tủ đồ hoặc chạm tủ áo trong nhà |
| Hoàn thành ngay động tác | Esc trong lúc làm | Bỏ qua |
| Chăm cây, chăm gà, nuôi cún, mua bán | F tại điểm tương tác | Chạm nút hiện trước mỗi điểm |
| Vườn và bếp | G | Hoạt động hoặc Túi đồ → Vườn và bếp |
| Hái, lấy gạo, thả câu hoặc nấu ăn | F tại điểm tương tác | Chạm nút hiện khi đến gần |
| Giật cần, thu dây | Space hoặc F, giữ để kéo và nhả để giảm độ căng | Chạm Giật cần, giữ và nhả nút Thu dây |
| Cất cần | Esc hoặc di chuyển | Chạm Cất cần |
| Bật/tắt chạy | Nhấn Shift | Chạm Chạy |
| Nhảy khi đi bộ | Space | Chạm Nhảy |
| Hoạt động, giờ, mùa và thời tiết | V | Chạm đồng hồ |
| Lên xe, xuống xe hoặc lên bờ | B | Chọn Xe máy hoặc chạm Xuống xe, Lên bờ |
| Lái xe hoặc chèo xuồng | W S tiến lùi, A D rẽ | Kéo cần bên trái |
| Phanh xe hoặc dừng xuồng | Giữ Space | Giữ Phanh hoặc Dừng |
| Lái đôi bò và tăng tốc | A D hoặc ← →, giữ Space hoặc W | Kéo cần ngang và giữ Tăng tốc |
| Nhìn xung quanh | Kéo chuột, hoặc dùng Q và E để xoay ngang | Vuốt vùng trống |
| Thu phóng | Lăn chuột | Góc rộng mặc định |
| Bản đồ | M hoặc nhấn bản đồ tròn | Chạm bản đồ tròn |
| Tương tác | F | Chạm nút hiện khi đến gần |
| Chọn câu hỏi khi trò chuyện | 1, 2 hoặc nhấp vào câu hỏi | Chạm câu muốn hỏi |
| Bưu thiếp của ông | P | Sổ tay → Bưu thiếp |
| Tặng quà và đọc lời ông | F, chọn Tặng quà rồi xác nhận, nhấp vào tranh | Trò chuyện → Tặng quà, xác nhận, chạm vào tranh |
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
npm run test:weather
npm run test:village
npm run test:shop
npm run test:postcards
npm run test:harvest
npm run test:fishing
npm run test:farm
npm run test:wardrobe
npm run test:interior
npm run test:rest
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
- `npm run test:browser` cần Google Chrome đã cài trên máy. Playwright Core mở Vite cục bộ, thử màn hình tải, nút chạy cảm ứng, Shift, phát và tắt âm thanh, đi bộ, nhảy, tiếp đất, tạm dừng, trở về đầu đường và chạy đến điểm ngắm cảnh. Sau đó kịch bản thử cả hai cách dẫn đường trên bản đồ và cho nhân vật chạy đoạn cuối tới 14 mốc còn lại. Bài kiểm tra tự đóng trình duyệt và máy chủ thử.
- `npm run test:rest` thử ngồi nghỉ trên đất, trên ghế và cầu ván, xoay máy quay, giữ vị trí lưu, đứng lên bằng cần cảm ứng, lên xe, câu cá và tạm dừng.
- `npm run test:interior` kiểm tra cửa nhà, xoay và thu phóng, đi theo hướng nhìn, trả lại góc nhìn khi kê xong, chỗ đứng an toàn, ba chỗ ngồi, đứng dậy, cần cảm ứng, chọn mô hình 3D, đổi màu, giới hạn va chạm, đặt đồ, cất, hoàn tác, tải lại và quay về vườn.
- `npm run test:wardrobe` thử phối đồ, xoay nhân vật, hủy, lưu, tải lại và đổi trang phục trong nhà.
- `npm run test:farm` thử chăm cún, thao tác trong sân, bỏ qua động tác, dẫn đường và đến nhanh, kiểm tra thao tác sai vị trí, luống bắp, đàn gà, chợ, sửa nhà, mua gà, giờ mở cửa và khôi phục trong hồ sơ Chrome tạm.
- `npm run test:fishing` thử ngay trong cảnh ao, giật muộn, đứt dây, tuột cá, nhấn giữ bằng cảm ứng, hiệu ứng âm thanh, giới hạn chín con và tải lại.
- `npm run test:harvest` đi hết cầu ván, thử giật sớm và đúng lúc, thu hoạch, kiểm tra thời gian chờ, nấu bốn món, ăn, xoay màn hình, tải lại và đặt lại hành trình trong hồ sơ Chrome tạm.
- `npm run test:shop` thử nâng cấp bản lưu cũ trong Chrome, mua nhiều lần, ăn khi có và khi hết món, đo tốc độ chạy, kiểm tra thời gian, chặn mua khi thiếu xu, tải lại và đặt lại túi.
- `npm run test:postcards` dùng hồ sơ Chrome tạm để tặng đủ tám người, lật từng tấm, thử tặng trùng, tải lại và chơi lại. Kịch bản cũng thử hành trình mới, tìm bánh ở chợ, hủy tặng rồi xác nhận và kiểm tra trạng thái nhiệm vụ.
- `npm run test:village` lái xe đến sân chợ, tự xuống xe, đi tới bốn sạp bằng phím, thử hội thoại và tạm dừng, tải lại bản đồ và sổ tay, đổi ngày đêm trên màn hình cảm ứng mô phỏng.
- `npm run test:weather` dùng Chrome kiểm tra bản lưu cũ, hủy và áp dụng thời tiết, giá trị thật truyền vào WebGL, tiếng mưa, tạm dừng, tải lại, xoay màn hình và chơi lại.
- `npm test` gồm 99 bài. Sáu bài mới trong `tests/chores.test.mjs` và `tests/outfit.test.mjs` kiểm tra lối tiếp cận, độ thân thiết, giờ ăn và bản lưu trang phục. Năm bài trong `tests/roomCamera.test.mjs` kiểm tra hướng đi, khoảng cách với vách, trần, sàn và tủ, lối vào và xoay màn hình. Bốn bài trong `tests/rest.test.mjs` kiểm tra độ dốc, nước, hướng duỗi chân và vị trí ghế ngoài trời. Tám bài trong `tests/decor.test.mjs` kiểm tra hình học sàn, xoay, va chạm, số lượng vật dụng, khôi phục nội thất, tìm đường và chỗ ngồi. Năm bài trong `tests/postcards.test.mjs` kiểm tra tám lời kể, điểm hẹn, tồn kho, điều kiện tặng và khôi phục dữ liệu. Một bài trong `tests/story.test.mjs` kiểm tra lời chào, câu hỏi và lời đáp của tám nhân vật. Mười hai bài trong `tests/farm.test.mjs` kiểm tra đường đi, va chạm, thời gian, hàng hóa, giá, giới hạn kho, cấp nhà và bản lưu. Bốn bài trong `tests/angling.test.mjs` thử nhịp rỉa mồi, giới hạn giỏ, độ căng và khả năng kéo cá lên ở 20, 30, 60 và 120 FPS. Tám bài trong `tests/harvest.test.mjs` kiểm tra đường đi bộ, bờ ao, thu hoạch, công thức, giới hạn, dữ liệu hỏng và bản lưu từ các giai đoạn trước. Sáu bài trong `tests/pantry.test.mjs` thử từng giao dịch, phần thưởng và giới hạn của túi. Một bài bổ sung trong `tests/save.test.mjs` kiểm tra cách nâng cấp và lưu lại túi. Sáu bài trong `tests/village.test.mjs` thử nền đường, vị trí lưu, giờ họp chợ, xe tránh nhau, nhường đường và người đi bộ. Ba bài trong `tests/weather.test.mjs` kiểm tra lịch mưa, sương, dữ liệu lưu và độ ướt sau mưa. Các bài trong `tests/performance.test.mjs` thử tự điều chỉnh chất lượng, tỉ lệ điểm ảnh và kiểm tra từng cạnh của lưới xa.
- `npm run test:graphics` cần có bản build. Chrome tạo các khoảng khung hình chậm để thử hạ chất lượng tự động, kiểm tra giới hạn độ phân giải, đổi mức bằng tay, xoay màn hình và tải lại các lựa chọn đã lưu.
- `npm run test:performance` cần có bản build. Kịch bản đo độc lập 11 cảnh trong Chrome, in số khung hình trung bình mỗi giây, P95, số lượt vẽ, tam giác và độ phân giải thật của khung vẽ 3D.
- `npm run build` kiểm tra TypeScript trước khi đóng gói. `npm run preview` phục vụ thư mục tĩnh `dist/`. Mở đường dẫn do Vite cung cấp để xem bản build.
- Để thử trên điện thoại cùng mạng Wi-Fi tin cậy, dùng `npm run dev -- --host 0.0.0.0`, mở địa chỉ mạng mà Vite hiển thị rồi nhấn Ctrl+C khi thử xong.

### Kiểm tra bằng tay

- Thử **Tấm thiếp đầu tiên**. Khi chưa có món phù hợp, kiểm tra hướng dẫn tìm quà. Thử chuyển sang đêm và ghé chỗ người bán. Sau khi nhận thiếp, mở lại để kiểm tra cả lời hỏi và lời đáp.
- Thử các bước trong **Từ vụ đầu đến nhà mái ngói**. Dừng ở giữa vụ, tải lại trang, kiểm tra thời gian còn lại và xem bắp đổi màu. Thử đổi sang đêm ở quầy nông sản để kiểm tra giờ đóng cửa.

- Làm theo **Nấu phần bún cá đầu tiên**, tải lại sau khi ăn và kiểm tra còn một gạo, một dấu đã nấu và 60 giây chạy nhanh nếu chưa chạy. Hái thêm xoài, mở bảng vườn vài giây rồi đóng. Sau khoảng 30 giây chơi ngoài bảng, bạn sẽ hái lại được.

- Thử **Mua và dùng món đầu tiên** rồi tải lại khi có thời gian chạy nhanh. Thử cả bốn món trên một hành trình mới. Mua mỗi món một phần sẽ còn 2 xu. Ăn cả bốn phần sẽ có ba phút chạy nhanh.

- Thử mục **Ghé chợ lần đầu**. Kiểm tra bộ đếm 4/4, đổi sang Đêm trăng, xác nhận sạp trống, chọn Ban ngày và mở lại sổ sau khi tải lại.

- Chọn **Mưa rào**, nhấn **Áp dụng thay đổi**, thử chạy rồi lên xe. Kiểm tra tiếng máy lên xuống theo tay ga trong mưa. Chỉnh âm lượng và tạm dừng. Tải lại trang để thử khôi phục mưa. Chuyển sang **Trời quang**, quan sát mặt đường khô dần.
- Chọn **Bình minh** cùng **Tự động** trong mùa khô. Sau khoảng 23 giây chơi, sương bắt đầu tan. Thử mức đồ họa Thấp, Vừa và Cao khi mưa. Bật **Hiện FPS khi chơi** trên điện thoại để đo trực tiếp.

- Thử các thao tác ở mục **Thử ngay**. Khi đi xe, phanh rồi nhấn B và kiểm tra có thể trò chuyện. Trên xuồng, lái sát mép nước và thử xoay cả hai phía. Tải lại khi đang ở Trà Sư rồi kiểm tra nhân vật đứng trên cầu gỗ.
- Chọn **Đêm trăng** và **Mùa khô**, nhấn **Áp dụng thay đổi**. Sau khoảng một phút chơi, kiểm tra đồng hồ đổi ngày và ruộng lên nước. Thử dừng game giữa chừng để xác nhận đồng hồ ngừng chạy. Có thể chọn lại **Ban ngày** để quan sát ruộng rõ hơn.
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
3. Đến chợ lúc đông người, thử câu cá, nấu ăn, trồng bắp và nuôi gà, đi dọc đường làng, chạy lên núi Cấm, chèo xuồng dọc Trà Sư, đi xe qua ruộng lúc nước nổi và đua bò vài lượt. Ghi tên máy, trình duyệt, mức đồ họa đang hiển thị và các khoảng dưới 30 FPS. Thử lại sau vài phút để phát hiện hiện tượng máy nóng làm giảm tốc độ.
4. Thử mức Thấp để đối chiếu. Nếu vẫn dưới 30 FPS, ghi rõ cảnh và thao tác xảy ra tại đó. Cần kết quả trên điện thoại tầm trung thật để xác nhận mục tiêu này.

Đã kiểm tra bản tĩnh cục bộ. Chưa đăng dự án lên Vercel. Vite còn cảnh báo hai gói Three.js và Rapier lớn hơn 500 kB sau khi rút gọn. Gói vật lý chứa mã WebAssembly.
