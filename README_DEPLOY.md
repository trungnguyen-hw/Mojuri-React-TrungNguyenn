# HƯỚNG DẪN CHẠY LOCAL VÀ DEPLOY VERCEL - MOJURI JEWELRY

Tài liệu này hướng dẫn cách cài đặt dự án Mojuri Jewelry E-Commerce chạy local và các bước cấu hình để deploy thành công lên Vercel cho cả Frontend (Vite) và Backend (Next.js).

---

## 1. CHẠY LOCAL (LOCAL DEVELOPMENT)

### A. Chạy Backend (Next.js)
1. Di chuyển vào thư mục backend:
   ```bash
   cd backend
   ```
2. Cài đặt các dependencies:
   ```bash
   npm install
   ```
3. Tạo file `.env` từ file `.env.example` và thiết lập các biến môi trường:
   ```env
   MONGODB_URI=mongodb://localhost:27017/mojuri
   JWT_SECRET=mojuri_secret_key
   FRONTEND_URL=http://localhost:5173
   PORT=3000
   ```
4. Khởi tạo dữ liệu mẫu (Seed Data):
   * *Nếu máy local đang bật MongoDB:* Dữ liệu mẫu sẽ được thêm vào MongoDB.
   * *Nếu không có MongoDB:* Script sẽ tự động ghi dữ liệu giả lập vào file `db.json` trong backend.
   ```bash
   node scripts/seed.js
   ```
5. Chạy dev server của backend trên cổng 3000:
   ```bash
   npm run dev
   ```

### B. Chạy Frontend (React Vite)
1. Quay lại thư mục root của project:
   ```bash
   cd ..
   ```
2. Cài đặt các dependencies:
   ```bash
   npm install
   ```
3. Tạo file `.env` ở root của project với giá trị:
   ```env
   VITE_API_URL=http://localhost:3000/api
   ```
4. Khởi chạy dev server của frontend trên cổng 5173:
   ```bash
   npm run dev
   ```
5. Mở trình duyệt và truy cập `http://localhost:5173` để trải nghiệm dự án.

---

## 2. DEPLOY BACKEND LÊN VERCEL

Next.js API Routes trong thư mục `/backend` sẽ được deploy như một dự án backend độc lập.

1. **Đăng nhập Vercel** và chọn **Add New Project**.
2. **Import repository** chứa mã nguồn Mojuri.
3. Trong phần cấu hình dự án Vercel:
   * **Project Name:** `mojuri-backend`
   * **Root Directory:** Chọn `backend`
   * **Framework Preset:** Chọn **Next.js**
   * Keep default Build and Output Settings.
4. **Environment Variables:** Thêm đầy đủ các biến môi trường sau:
   * `MONGODB_URI`: Chuỗi kết nối cơ sở dữ liệu **MongoDB Atlas** thực tế (Bắt buộc phải điền để có thể ghi đơn hàng/liên hệ, do môi trường Vercel serverless là read-only, không cho phép ghi vào file `db.json`).
   * `JWT_SECRET`: Khóa bí mật dùng để mã hóa token JWT (ví dụ: `mojuri_secret_key_production_2026`).
   * `FRONTEND_URL`: URL của frontend sau khi deploy lên Vercel (ví dụ: `https://mojuri-frontend.vercel.app`).
5. Click **Deploy**. Sau khi hoàn thành, sao chép URL của backend (ví dụ: `https://mojuri-backend.vercel.app`).

---

## 3. DEPLOY FRONTEND LÊN VERCEL

Ứng dụng React Vite ở thư mục root sẽ được deploy như một dự án frontend độc lập.

1. **Đăng nhập Vercel** và chọn **Add New Project**.
2. **Import cùng repository** chứa mã nguồn Mojuri.
3. Trong phần cấu hình dự án Vercel:
   * **Project Name:** `mojuri-frontend`
   * **Root Directory:** Chọn `.` (thư mục root hiện tại của dự án)
   * **Framework Preset:** Chọn **Vite**
   * **Build Command:** `npm run build`
   * **Output Directory:** `dist`
4. **Environment Variables:** Thêm biến môi trường sau:
   * `VITE_API_URL`: URL của backend vừa deploy kèm theo tiền tố `/api` (ví dụ: `https://mojuri-backend.vercel.app/api`).
5. Click **Deploy**. Sau khi hoàn thành, sao chép URL của frontend.

---

## 4. CẤU HÌNH SAU KHI DEPLOY (POST-DEPLOYMENT)

Để Frontend và Backend có thể bắt tay giao tiếp CORS thành công:
1. Truy cập vào **Vercel Dashboard** của dự án Backend (`mojuri-backend`).
2. Vào **Settings** -> **Environment Variables**.
3. Cập nhật biến `FRONTEND_URL` thành URL thực tế của frontend vừa deploy (ví dụ: `https://mojuri-frontend.vercel.app`).
4. Tiến hành **Redeploy** lại backend để áp dụng biến môi trường mới.
5. Bây giờ, toàn bộ hệ thống đã chạy liên kết trực tiếp trên Vercel đám mây.
