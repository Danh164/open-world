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
