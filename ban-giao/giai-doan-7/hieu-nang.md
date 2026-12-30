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
