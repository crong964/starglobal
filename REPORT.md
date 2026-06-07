# BÁO CÁO ĐÁNH GIÁ NĂNG LỰC ỨNG VIÊN

**Vị trí:** Thực tập sinh Công nghệ  
**Dự án:** Mini AI Tool - 3D Scene Describer (Option A)  
**Framework:** Next.js

---

## MÔ TẢ CHỨC NĂNG ĐÃ LÀM

Ứng dụng là một công cụ mini AI hỗ trợ tự động hóa việc lên nội dung truyền thông cho các dự án số hóa không gian 3D.

### 1. Frontend (Giao diện)

- **Form nhập liệu:** Cho phép người dùng nhập vào các thông tin: Tên dự án, Loại không gian (Căn hộ/Văn phòng...), Mô tả ngắn và Khách hàng mục tiêu.
- **Trạng thái hệ thống:** Có cơ chế validate input rỗng, hiển thị hiệu ứng xoay (Loading) khi chờ AI phản hồi và hiển thị thông báo lỗi trực quan nếu API gặp sự cố.
- **Hiển thị kết quả:** Bố cục kết quả phân tách rõ ràng, trực quan cho người sử dụng.

### 2. Backend & Tích hợp AI

- **Xây dựng API:** Thiết lập API Route ngay trong Next.js để tiếp nhận dữ liệu từ Frontend theo định dạng JSON và chuyển tiếp xử lý bảo mật lên Server-side.
- **Tích hợp LLM:** Kết nối trực tiếp với Gemini API bằng System Prompt tối ưu để định hình văn phong chuyên gia marketing không gian số.

### 3. Kết quả đầu ra (AI Output)

- **Tiêu đề:** Chuẩn hóa, phù hợp cho các trang giới thiệu dự án số.
- **Đoạn mô tả ngắn:** Thu hút, hấp dẫn và tự động tối ưu hóa tone giọng theo từng nhóm ngành (Bất động sản, bán lẻ, triển lãm...).
- **3-5 điểm nổi bật:** AI tự động phân tích và đề xuất dựa trên loại không gian đầu vào.
- **Gợi ý quét 3D:** Cung cấp các lưu ý kỹ thuật cần thiết khi triển khai số hóa thực địa loại không gian đó.

---

## YÊU CẦU VỀ CÁCH DÙNG AI

### 1. AI Tool đã sử dụng

- **Gemini API** (Tích hợp core sản phẩm) và trợ lý AI **Gemini** (Hỗ trợ lập trình).

### 2. Mục đích sử dụng

- Sử dụng API của LLM ở Backend để xử lý, phân tích dữ liệu thô từ Frontend và tự động sinh nội dung cấu trúc (Tiêu đề, Mô tả, Điểm nổi bật, Lưu ý quét 3D) theo thời gian thực.
- Dùng AI trợ lý Gemini trong quá trình code để tối ưu cú pháp, cấu hình API nhanh và fix các lỗi phát sinh.

### 3. Prompt mẫu đã sử dụng

- **Prompt tích hợp trong sản phẩm (Backend API):**
  > _"Hãy đóng vai chuyên gia Marketing 3D số hóa, dựa vào dữ liệu đầu vào gồm {Tên dự án, Loại không gian} để tự động sinh ra 3-5 điểm nổi bật và gợi ý kỹ thuật khi quét 3D không gian này dưới dạng JSON."_
- **Prompt hỗ trợ lập trình (AI Tooling):**
  > _"Tạo giúp tôi một form nhập liệu đơn giản bằng React gồm 4 ô input, có hiển thị trạng thái loading spinner và hiển thị thông báo lỗi màu đỏ phía dưới nếu người dùng để trống."_

### 4. Cách kiểm tra lại output của AI (Validation)

- **Kiểm tra kỹ thuật (Code):** Sử dụng bọc khối lệnh `try-catch` khi thực hiện parse chuỗi JSON trả về từ API. Nếu AI trả về sai cấu trúc định dạng, hệ thống sẽ chủ động bắt lỗi để giao diện không bị crash.
- **Kiểm tra nội dung (Thủ công):** Thử nghiệm chạy thực tế (Manual Test) trên giao diện với nhiều kịch bản đầu vào khác nhau (ví dụ: nhập không gian "Triển lãm tranh" đối lập hoàn toàn với "Nhà xưởng cơ khí") để kiểm tra xem văn phong và gợi ý quét 3D của AI có trả về chính xác, hợp lý hay không.

---

## KHÓ KHĂN GẶP PHẢI

- **Hiểu đề bài:** Đây là một bài toán hoàn toàn mới nên lúc đầu bản thân em gặp một số khó khăn nhất định trong việc hiểu đề cũng như hình dung bối cảnh ứng dụng thực tế của công ty.
- **Xử lý trạng thái (State Management):** Gặp khó khăn khi kiểm soát và tối ưu các trạng thái Loading, đồng thời bắt các trường hợp lỗi API fail để đảm bảo trải nghiệm người dùng không bị gián đoạn.
- **Thiết kế Prompt (Prompt Engineering):** Khó khăn trong việc thiết kế cấu trúc prompt tối ưu nhất để AI sinh nội dung đúng với ngữ cảnh chuyên sâu của ngành 3D/Bất động sản, tránh hiện tượng kết quả ban đầu trả về bị quá chung chung.

---

## ĐÁNH GIÁ CÁC ĐIỂM CHƯA HỢP LÝ VÀ ĐỀ XUẤT (QA / PRODUCT MINDSET)

### Lỗi 1: Thiếu tính năng "Copy nhanh" (Quick Copy) cho kết quả AI trả về

- **Mô tả:** Kết quả AI sinh ra hiển thị dưới dạng văn bản thuần trên giao diện. Người dùng bắt buộc phải dùng chuột bôi đen thủ công để sao chép nội dung sang các hệ thống quản lý khác.
- **Mức độ ảnh hưởng:** **Trung bình (Medium).** Làm giảm trải nghiệm người dùng (UX) và tốn thời gian thao tác khi quản lý, tối ưu nội dung cho số lượng lớn không gian 3D.
- **Đề xuất cải thiện:** Bổ sung thêm một button "Copy" hoặc biểu tượng sao chép ngay góc trên bên phải của các block hiển thị kết quả. Sử dụng API `navigator.clipboard.writeText()` để copy nhanh chỉ với một cú click chuột.

### Lỗi 2: Thiếu tính năng lưu trữ lịch sử thao tác (History/Saved Sessions)

- **Mô tả:** Mỗi khi người dùng vô tình F5 (refresh) lại trang hoặc tắt tab trình duyệt, toàn bộ dữ liệu vừa nhập cùng kết quả do AI sinh ra trước đó sẽ hoàn toàn biến mất, không có khả năng xem lại.
- **Mức độ ảnh hưởng:** **Trung bình đến Cao (Medium - High).** Làm giảm tính tiện dụng của một công cụ mang tính chất "quản lý". Người dùng sẽ phải tốn thêm thời gian nhập lại dữ liệu và tiêu tốn thêm lượng token API không đáng có để bắt AI xử lý lại từ đầu.
- **Đề xuất cải thiện (Hướng tối ưu):**
  1. _Giải pháp ngắn hạn (Frontend):_ Sử dụng `localStorage` hoặc `sessionStorage` của trình duyệt để lưu trữ tự động danh sách 5-10 dự án thao tác gần nhất và hiển thị dạng Sidebar bên trái để bấm xem lại nhanh.
  2. _Giải pháp dài hạn (Backend):_ Kết nối API với một cơ sở dữ liệu gọn nhẹ (SQLite/MongoDB). Lưu thông tin gồm `Input + Output + Timestamp`. Phát triển thêm một tab/màn hình "Lịch sử dự án" để quản lý dữ liệu tập trung.

### Lỗi 3: Hệ thống không hỗ trợ cơ chế hiển thị dạng luồng dữ liệu (No Streaming Response UX)

- **Mô tả:** Frontend phải đợi API Backend nhận toàn bộ phản hồi từ AI xong xuôi rồi mới hiển thị kết quả ra màn hình một lần duy nhất. Giao diện bị "bất động/im lặng" trong suốt thời gian xử lý dài (khoảng 5-10 giây) thay vì chạy chữ mượt mà.
- **Mức độ ảnh hưởng:** **Trung bình đến Cao (Medium - High).** Tạo cảm giác ứng dụng phản hồi rất chậm, người dùng dễ sốt ruột và có xu hướng click lại liên tục hoặc tắt trang.
- **Đề xuất cách cải thiện:**
  1. _Giải pháp ngắn hạn (UI Giả lập):_ Trong lúc chờ API, thay vì dùng Spinner quay tròn nhàm chán, sử dụng hiệu ứng **Skeleton Loading** (các thanh xám nhấp nháy mô phỏng cấu trúc văn bản) tạo cảm giác hệ thống đang xử lý dữ liệu theo thời gian thực.
  2. _Giải pháp dài hạn (Kỹ thuật):_ Bật thuộc tính `stream: true` khi gọi lên Gemini API. Phía kết nối Frontend sử dụng cơ chế Server-Sent Events (SSE) hoặc thư viện hỗ trợ chuyên dụng (`ReadableStream`) để truyền tải từng từ (token) về màn hình ngay khi AI vừa tạo ra.
