# 🍲 Dookki Invitation - Thiệp Mời Điện Tử VIP Sang Trọng

Chào mừng bạn đến với dự án **Dookki Invitation** — Ứng dụng thiệp mời điện tử (E-invitation) cao cấp, mang phong cách thương hiệu lẩu Tteokbokki nổi tiếng Hàn Quốc **Dookki (두끼)** kết hợp với giao diện cinematic lãng mạn, hiệu ứng chuyển động mượt mà và âm thanh sống động.

Thiệp mời được thiết kế chuyên biệt để gửi đến các khách mời danh dự, lưu giữ kỉ niệm và thu thập phản hồi tham dự (RSVP) kèm tính năng tải thiệp kỷ niệm cá nhân hóa.

---

## 🌟 Tính Năng Nổi Bật

### 1. Màn Hình Chào Đón & Xác Định Danh Tính (Welcome Screen)
* **Nền Video Lấp Lánh**: Nền video động lấp lánh huyền ảo chất lượng cao tạo ấn tượng thị giác mạnh mẽ ngay khi truy cập.
* **Cá Nhân Hóa Trực Tiếp**: Yêu cầu khách mời nhập tên, lưu trữ an toàn trong `localStorage` để cá nhân hóa toàn bộ câu chữ xuyên suốt trải nghiệm thiệp mời mà không cần cơ sở dữ liệu.
* **Nhạc Nền Tự Động**: Tự động phát ca khúc lãng mạn *"Ta Là Của Nhau"* (từ giây thứ 10, tăng âm lượng rõ ràng) ngay khi truy cập nhờ bộ lọc vượt qua chính sách Autoplay thông minh (lắng nghe lượt chạm/click đầu tiên của người dùng).

### 2. Diễn Họa Phong Thư 3D Siêu Thực (Envelope Opening)
* **Phong Thư Màu Hồng Lãng Mạn**: Phong thư 3D với nắp mở lật ngược, viền kim vàng đồng sang trọng trên nền màu hồng pastel ấm áp.
* **Hiệu Ứng Trái Tim Bùng Nổ**: Khi bấm vào phong thư, nắp thư mở ra đồng thời kích hoạt hiệu ứng nổ **28 trái tim đỏ hồng** lan tỏa tròn từ tâm cực kỳ dễ thương.
* **Ảnh Góc Polaroid Tương Tác**: 4 bức ảnh cưới kỷ niệm được bày trí ở 4 góc màn hình dạng ảnh Polaroid cổ điển. Người dùng có thể di chuột (hover) vào từng ảnh để xoay thẳng, phóng to và chiêm ngưỡng.
* **Mưa Trái Tim Bay**: Cơn mưa trái tim mờ ảo bay nhẹ từ dưới lên tạo không khí đám cưới ngọt ngào.

### 3. Thiệp Mời Chính & Thông Tin Sự Kiện (Invitation Card & Details)
* **Bộ Đếm Ngược Countdown**: Đồng hồ đếm ngược thiết kế dạng hộp cơ học sắc nét, không bị mờ nhạt, đếm ngược chính xác đến **18:00 ngày 27/08/2026**.
* **Thư Viện Thực Đơn Masonry**: Trưng bày thực tế 7 món ăn đặc trưng của Dookki xếp dạng lưới nghệ thuật, hỗ trợ mở Lightbox xem ảnh lớn vuốt lướt (swipe) mượt mà trên điện thoại di động.
* **Bản Đồ Chỉ Đường**: Tích hợp nút xem bản đồ dẫn trực tiếp đến địa điểm tổ chức: **Dookki Nguyễn Gia Trí - 139 Nguyễn Gia Trí, Thạnh Mỹ Tây, TP. HCM**.

### 4. Biểu Mẫu Xác Nhận RSVP & Tải Thiệp Kỷ Niệm (RSVP & Card Download)
* **Xác Thực Chặt Chẽ**: Sử dụng React Hook Form và Zod để xác thực số điện thoại chuẩn Việt Nam.
* **Pháo Hoa Confetti Cam**: Hiệu ứng pháo hoa màu cam Dookki rực rỡ bùng nổ khi khách mời bấm chọn tham gia.
* **Dựng Thiệp Ảnh Cá Nhân Hóa (PNG)**: Sử dụng HTML5 Canvas vẽ đè tên khách mời in hoa, chi tiết lịch tiệc, lời chúc ngọt ngào và con dấu capsule xác nhận (`✓ ĐÃ XÁC NHẬN SẼ THAM DỰ`) sắc nét trên bức ảnh phôi `template.jpg`. Khách mời có thể tải trực tiếp tấm thiệp này về máy để lưu giữ làm kỉ niệm.

---

## 🛠️ Công Nghệ Sử Dụng

* **Core**: Next.js (App Router), React 19, TypeScript
* **Styling**: Tailwind CSS v4 (với các biến màu Dookki tùy chỉnh và animation hơi nước `steam-slow`, bập bềnh `float-slow`)
* **Animations**: GSAP (quản lý timeline mở phong thư 3D), Framer Motion (hiệu ứng bay trái tim, fade-in, và các tương tác nhỏ)
* **Scroll**: Lenis Smooth Scroll (cuộn mượt toàn trang, tự động khóa cuộn khi đang mở phong thư)
* **Validation**: React Hook Form, Zod
* **Effects**: Canvas Confetti, Web Audio API (tiếng mở giấy, click gỗ, âm thanh xác nhận)

---

## 🚀 Hướng Dẫn Chạy Cục Bộ (Local Setup)

Đảm bảo bạn đã cài đặt Node.js trên máy tính của mình.

### 1. Cài đặt các gói phụ thuộc:
```bash
npm install
```

### 2. Chạy môi trường phát triển (Development server):
```bash
npm run dev
```
Sau đó truy cập [http://localhost:3000](http://localhost:3000) trên trình duyệt của bạn.

### 3. Biên dịch dự án (Build for Production):
```bash
npm run build
```

---

## 📁 Cấu Trúc Thư Mục Chính
* `/src/app/`: Chứa layout và trang chủ (`page.tsx`) thiết lập các bước chào đón.
* `/src/components/`: Chứa các component độc lập:
  * `WelcomePopup.tsx`: Pop-up nhập tên, nền video.
  * `Envelope.tsx`: Phong thư 3D, polaroids góc, hiệu ứng trái tim nổ.
  * `InvitationCard.tsx`: Thiệp mời chính.
  * `Countdown.tsx`: Bộ đếm ngược cơ học.
  * `Gallery.tsx`: Thư viện món ăn thực tế.
  * `RSVPForm.tsx`: Biểu mẫu RSVP và chức năng vẽ tải ảnh thiệp kỷ niệm.
  * `AudioControl.tsx`: Nút bật/tắt đĩa nhạc xoay tròn nổi.
* `/public/static/`: Chứa tài nguyên hình ảnh tĩnh, video nền và nhạc nền.

---
*Chúc bạn có những giây phút trải nghiệm ngọt ngào và ấm cúng cùng đại tiệc lẩu Dookki!*
