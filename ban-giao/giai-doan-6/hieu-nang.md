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
