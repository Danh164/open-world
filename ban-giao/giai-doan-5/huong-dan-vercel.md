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

- Mở URL bằng Chrome và Safari có WebGL 2. Tải lại, thử xoay màn hình và kiểm tra đủ dấu tiếng Việt. Trong bảng Network, kiểm tra tệp trong `/assets/`, tệp worker và `/an-giang.mp3` tải thành công. Âm thanh bắt đầu sau tương tác đầu tiên.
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
