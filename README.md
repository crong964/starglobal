# MINI AI TOOL - 3D SCENE DESCRIBER (NEXT.JS)

Đây là bài test năng lực vị trí **Thực tập sinh Công nghệ** tại **Công ty Cổ phần Giải pháp Chuyên gia Star Global**. Ứng dụng hỗ trợ tự động hóa việc lên nội dung truyền thông và tối ưu hóa thông tin kỹ thuật cho các dự án số hóa không gian 3D/Digital Twin bằng cách tận dụng sức mạnh của Next.js (Fullstack App/Pages Router) kết hợp API AI.

---

## TÍNH NĂNG CỐT LÕI (OPTION A)

- **Nhập liệu dự án:** Tiếp nhận thông tin Tên dự án, Loại không gian, Mô tả ngắn và Khách hàng mục tiêu thông qua Client Component.
- **Xử lý AI thông minh:** Kết nối trực tiếp với Gemini API tại tầng Next.js API Routes (`/api/...`) nhằm bảo mật API Key.
- **Kết quả tự động hóa:**
  - Sinh tiêu đề chuẩn cho trang giới thiệu.
  - Tạo đoạn mô tả ngắn hấp dẫn, tự động điều chỉnh tone giọng phù hợp từng ngành (BĐS, bán lẻ, triển lãm...).
  - Đề xuất 3-5 điểm nổi bật đặc trưng của không gian.
  - Đưa ra các gợi ý kỹ thuật cốt lõi khi tiến hành quét/số hóa 3D thực địa.

---

## CÔNG NGHỆ SỬ DỤNG

- **Framework:** Next.js (React)
- **Styling:** Tailwind CSS
- **AI Integration:** @google/generative-ai

---

## HƯỚNG DẪN CÀI ĐẶT VÀ CHẠY LOCAL

Vì dự án được xây dựng toàn vẹn trên framework Next.js (bao gồm cả giao diện Frontend và API Backend), việc thiết lập cực kỳ đơn giản và nhanh chóng.

### 1. Tải mã nguồn về máy

```bash
git clone https://github.com/crong964/starglobal.git
```

### 2. Cấu hình Biến môi trường (Environment Variables)

Tạo một file `.env.local` tại thư mục gốc của dự án Next.js và thêm key API của bạn để ứng dụng gọi lên LLM:

```bash
# API Key bảo mật xử lý ở Server-side (API Routes)
GEMINI_API_KEY=your_api_key_here_abcdefg
```

### 3. Cài đặt các gói thư viện phụ thuộc (Dependencies)

Chạy lệnh sau tại thư mục gốc dự án để cài đặt Next.js, React và các SDK AI đi kèm:

```bash
npm install
# Hoặc sử dụng yarn / pnpm tùy thuộc vào package manager của bạn:
# yarn install  |  pnpm install
```

### 4. Khởi chạy ứng dụng ở môi trường phát triển (Development)

Sau khi cài đặt xong, khởi chạy dự án bằng lệnh:

```bash
npm run dev
# Hoặc: yarn dev  |  pnpm dev
```

Mở trình duyệt và truy cập địa chỉ local: **`http://localhost:3000`** để trải nghiệm ứng dụng.

---

## CÁC TRẠNG THÁI XỬ LÝ (VALIDATION & EDGE CASES)

Để đáp ứng tối đa yêu cầu thực tế, ứng dụng Next.js đã được xử lý các trường hợp biên:

1. **Validate rỗng (Input Validation):** React State quản lý form sẽ kiểm tra và hiển thị cảnh báo lỗi bằng chữ màu đỏ dưới trường nhập liệu nếu người dùng bỏ trống thông tin bắt buộc trước khi kích hoạt hàm fetch gửi dữ liệu.
2. **Trạng thái Loading:** Khi gửi yêu cầu lên API Route, nút chức năng sẽ chuyển sang trạng thái disabled và hiển thị hiệu ứng xoay (Spinner) để tránh việc người dùng bấm liên tục gây trùng lặp request (Spam API).
3. **Xử lý lỗi API (Error Handling):** Trong trường hợp mất kết nối hoặc API AI bị lỗi/hết hạn quota, block `try-catch` tại API Route sẽ trả về mã lỗi thích hợp, Frontend sẽ bắt và hiển thị trực quan thông báo "Đã có lỗi xảy ra từ phía Server AI, vui lòng thử lại sau" thay vì để ứng dụng bị crash hay đơ màn hình.

---

## LINK DEPLOY VÀ DEMO

- **Link trải nghiệm trực tuyến:** <a href="https://starglobal.vercel.app/" target="_blank" rel="noopener noreferrer">Click vào đây để test ứng dụng</a>

_(Ứng dụng đã được deploy hoàn chỉnh lên Vercel, hoạt động ổn định với đầy đủ tính năng Client và API Routes. Người chấm có thể test trực tiếp thông qua link trên mà không bắt buộc phải clone source code về local)._

---

## HÌNH ẢNH DEMO GIAO DIỆN

Mỗi vài ảnh demo của mini app

### 1. Giao diện chính và Form nhập liệu

<img src="public/anh1.png" alt="Giao diện chính"  />

### 2. Xử lý các trạng thái Validation

<img src="public/anh2.png" alt=" Xử lý các trạng thái Validation"  />

### 3. Xử lý các trạng thái Loading

<img src="public/anh3.png" alt="Xử lý các trạng thái Loading"  />

### 4. Xử lý trạng thái lỗi

<img src="public/anh4.png"  alt="Xử lý trạng thái lỗi" />

### 5. Phản hồi thành công

<img src="public/anh5.png" alt="Phản hồi thành công"  />

---
