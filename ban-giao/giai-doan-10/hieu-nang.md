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
