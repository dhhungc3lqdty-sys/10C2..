# Trò Chơi Trắc Nghiệm Phong Cách "Ai Là Triệu Phú" - Bài 9 Công Nghệ 10 (KNTT)

Ứng dụng trắc nghiệm trực tuyến thời gian thực chạy trên **Node.js + Express + Socket.IO** (lưu trạng thái trực tiếp trên RAM, không cần cài Database).

- **Nội dung:** 10 câu hỏi Vận dụng – **Bài 9: Hình chiếu vuông góc** (Thiết kế và Công nghệ 10 – Kết nối tri thức).
- **Luật chơi:** 10 câu × 20 giây, đúng +5 điểm, sai/bỏ qua +0 điểm, không loại người chơi, xếp hạng theo tổng điểm và tổng thời gian trả lời đúng (mili-giây), có xử lý đồng hạng.

## Cấu trúc thư mục
```text
quiz-congnghe10-bai9-trieuphu/
├── package.json
├── server.js
├── README.md
└── public/
    ├── index.html          # Giao diện Người chơi trên điện thoại
    ├── admin.html          # Giao diện MC / Màn hình chiếu (có mã QR & xuất Excel)
    └── audio/              # (Tùy chọn) Chèn các file nhạc mp3 phong cách Ai là triệu phú
        ├── intro.mp3
        ├── countdown20s.mp3
        ├── correct.mp3
        └── champion.mp3
```

---

## Bước 1: Chạy thử trên máy tính (Tùy chọn)
1. Cài đặt [Node.js](https://nodejs.org/) (phiên bản LTS).
2. Mở Terminal tại thư mục dự án và chạy lệnh:
   ```bash
   npm install
   npm start
   ```
3. Mở trình duyệt:
   - Màn hình MC: `http://localhost:3000/admin.html`
   - Màn hình Người chơi: `http://localhost:3000/`

---

## Bước 2: Upload dự án lên GitHub
1. Đăng nhập [GitHub](https://github.com/) → bấm dấu **+** góc trên phải → chọn **New repository**.
2. Đặt tên kho chứa: `quiz-congnghe10-bai9-trieuphu` → chọn **Public** → bấm **Create repository**.
3. Tại giao diện kho chứa mới, bấm dòng chữ **uploading an existing file**.
4. Kéo thả toàn bộ các file (`package.json`, `server.js`, `README.md` và thư mục `public/`) vào khung tải lên.
5. Bấm nút xanh **Commit changes** để hoàn tất.

---

## Bước 3: Đưa lên Web miễn phí để lấy Link Public & Mã QR

### Cách A: Triển khai trên Render (Khuyên dùng - Miễn phí)
1. Truy cập [Render.com](https://render.com/) và đăng nhập bằng tài khoản **GitHub**.
2. Bấm **New +** → chọn **Web Service**.
3. Chọn kho chứa `quiz-congnghe10-bai9-trieuphu` → bấm **Connect**.
4. Điền cấu hình:
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Chọn **Free**.
5. Bấm **Create Web Service** và chờ 1–2 phút đến khi hiện trạng thái **Live**.
6. Render sẽ cấp đường link public dạng: `https://quiz-congnghe10-bai9-trieuphu.onrender.com`

### Cách B: Triển khai trên Railway
1. Truy cập [Railway.app](https://railway.app/) và đăng nhập bằng **GitHub**.
2. Bấm **New Project** → **Deploy from GitHub repo** → chọn `quiz-congnghe10-bai9-trieuphu`.
3. Khi triển khai xong, vào tab **Settings** → mục **Networking** → bấm **Generate Domain** để nhận link public.

---

## Bước 4: Tổ chức tại sự kiện
1. Trên máy tính nối máy chiếu và loa hội trường, mở link:
   `https://<ten-mien-cua-ban>/admin.html`
   *(Mở trước sự kiện 5 phút để đánh thức server gói miễn phí).*
2. Mã **QR** sẽ tự động hiển thị trên màn hình sân khấu. Người chơi dùng camera điện thoại quét mã để vào thẳng trang thi.
3. MC bấm **🚀 BẮT ĐẦU CUỘC THI**, theo dõi đồng hồ 20 giây và bấm **➡️ CÂU HỎI TIẾP THEO** cho đến hết 10 câu.
4. Kết thúc cuộc thi, bấm **📥 Tải kết quả Excel** để lưu toàn bộ bảng xếp hạng về máy tính.
