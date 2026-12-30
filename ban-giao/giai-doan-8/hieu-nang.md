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
