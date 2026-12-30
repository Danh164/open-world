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
