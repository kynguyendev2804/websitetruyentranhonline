# 📖 ShinManhwa - Nền Tảng Đọc Truyện Tranh Trực Tuyến

![alt text](client/public/image-demo/baner-shinManhwa.png)
## 🎯 Giới Thiệu

**ShinManhwa** là một nền tảng đọc truyện tranh (manga/manhwa) hiện đại, được xây dựng với công nghệ web tiên tiến. Website cung cấp trải nghiệm đọc truyện mượt mà, dễ dàng với giao diện thân thiện và nhiều tính năng hữu ích.

### ✨ Các Tính Năng Chính

- 📚 **Thư Viện Truyện Khỏe Mạnh**: Hàng nghìn bộ truyện tranh từ các thể loại khác nhau
- 🔐 **Đăng Nhập & Tài Khoản Người Dùng**: Xác thực an toàn với JWT
- ❤️ **Lưu Truyện Yêu Thích**: Bookmark các truyện tranh bạn thích
- 📖 **Lịch Sử Đọc**: Tự động lưu vị trí đọc của bạn
- 🏷️ **Phân Loại Thể Loại**: Duyệt truyện theo nhiều thể loại khác nhau
- ⭐ **Xếp Hạng & Bình Luận**: Đánh giá truyện và trao đổi với cộng đồng qua Disqus
- 📊 **Bảng Xếp Hạng**: Xem các truyện được xem nhiều nhất
- 👨‍💼 **Bảng Điều Khiển Admin**: Quản lý truyện, chương và tài khoản
- 📱 **Thiết Kế Responsive**: Tương thích với mọi thiết bị (desktop, tablet, mobile)
- 🎨 **Giao Diện Hiện Đại**: Sử dụng Tailwind CSS với thiết kế đẹp mắt

---

## 🛠️ Công Nghệ Sử Dụng

### Frontend
- **Framework**: [Next.js 15](https://nextjs.org/) - React framework hiện đại
- **Ngôn Ngữ**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [TanStack React Query](https://tanstack.com/query/)
- **HTTP Client**: Axios
- **Biểu Tượng**: React Icons
- **Carousel**: Swiper
- **Bình Luận**: Disqus

### Backend
- **Runtime**: Node.js 14.x
- **Framework**: Express.js
- **ORM**: Sequelize
- **Database**: MySQL 2
- **Xác Thực**: JWT, Bcrypt
- **Email**: Nodemailer
- **Lập Lịch**: Node Cron
- **Công Cụ**: Babel, Nodemon

---

## 📁 Cấu Trúc Dự Án

```
shinManhwa/
├── back/                           # Backend API
│   ├── src/                        # Mã nguồn chính
│   │   ├── config/                 # Cấu hình (database, email)
│   │   ├── controllers/            # Xử lý logic của các route
│   │   ├── models/                 # Định nghĩa mô hình database
│   │   ├── routes/                 # Định tuyến API
│   │   ├── middlewares/            # Middleware (xác thực, gửi email)
│   │   └── migrations/             # Khởi tạo bảng database
│   ├── build/                      # Mã đã biên dịch (Babel output)
│   └── docker/                     # Cấu hình Docker
│
├── client/                         # Frontend Next.js
│   ├── src/
│   │   ├── app/                    # App Router (Next.js 13+)
│   │   │   ├── layout.tsx          # Layout chính
│   │   │   ├── page.tsx            # Trang chủ
│   │   │   ├── genres/             # Trang thể loại
│   │   │   ├── manga/              # Trang chi tiết truyện
│   │   │   ├── kim-login/          # Trang đăng nhập
│   │   │   ├── kim-admin/          # Bảng điều khiển admin
│   │   │   ├── bookmark/           # Truyện yêu thích
│   │   │   ├── reading-history/    # Lịch sử đọc
│   │   │   └── ...                 # Các trang khác
│   │   ├── components/             # Component React tái sử dụng
│   │   ├── context/                # Context API
│   │   ├── helper/                 # Hàm trợ giúp
│   │   ├── utils/                  # Tiện ích
│   │   └── constant/               # Hằng số
│   ├── public/                     # Tài nguyên tĩnh (ảnh, icon)
│   └── tailwind.config.ts          # Cấu hình Tailwind CSS
│
└── README.md                       # File này
```

---

## 🚀 Cài Đặt & Chạy

### Yêu Cầu Hệ Thống
- Node.js 14.x hoặc cao hơn
- MySQL 5.7 hoặc cao hơn
- npm hoặc yarn

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/shinManhwa.git
cd shinManhwa
```

### 2. Backend Setup

```bash
cd back

# Cài đặt dependencies
npm install

# Tạo file .env (copy từ .env.example)
cp .env.example .env

# Cấu hình database trong .env
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=shinmanhwa

# Chạy migration để tạo bảng
npm run build
npm run server

# Hoặc chạy development mode
npm start
```

Backend sẽ chạy trên: **http://localhost:5000**

### 3. Frontend Setup

```bash
cd ../client

# Cài đặt dependencies
npm install

# Tạo file .env.local
echo "NEXT_PUBLIC_API_URL=http://localhost:5000" > .env.local

# Chạy development server
npm run start
```

Frontend sẽ chạy trên: **http://localhost:3000**

### 4. Docker (Tùy Chọn)
```bash
cd back/docker
docker-compose up -d
```

---

## hình ảnh thiết kế Các trang Chính Của Website

### 1. 🏠 **Trang Chủ** (`/`)
Trang chủ là điểm khởi đầu của người dùng:
- **Banner/Slider**: Hiển thị truyện tranh nổi bật, trending
- **Danh Sách Truyện**: Các bộ truyện được cập nhật mới nhất
- **Thể Loại Nổi Bật**: Hiển thị các thể loại phổ biến
- **Truyện Được Xem Nhiều**: Top view comics
- **Footer**: Thông tin liên hệ, về chúng tôi
![alt text](<client/public/image-demo/Screenshot 2026-05-16 210854-1.png>)
![alt text](<client/public/image-demo/Screenshot 2026-05-16 210936-1.png>)
![alt text](<client/public/image-demo/Screenshot 2026-05-16 210923-1.png>)
![alt text](<client/public/image-demo/Screenshot 2026-05-16 211039-1.png>)
![alt text](<client/public/image-demo/Screenshot 2026-05-16 211015-1.png>)


### 2. 📖 **Trang Thông Tin Truyện** (`/manga/:id`)
Hiển thị chi tiết của từng bộ truyện:
- **Ảnh Bìa Truyện**: Ảnh cover chính (300x450px)
- **Thông Tin Truyện**: Tên, tác giả, năm xuất bản, trạng thái
- **Mô Tả**: Synopsis/giới thiệu truyện
- **Danh Sách Chương**: Liệt kê các chương có sẵn
- **Xếp Hạng & Bình Luận**: Rating và bình luận từ Disqus
- **Nút Tương Tác**: Bookmark, Share, Read Now
- **Truyện Liên Quan**: Gợi ý truyện tương tự
![alt text](<client/public/image-demo/Screenshot 2026-05-16 211052.png>)
![alt text](<client/public/image-demo/Screenshot 2026-05-16 211105.png>)

### 3. 📄 **Trang Đọc Chương** (`/manga/:id/chapter/:chapterId`)
Trang chính để đọc truyện tranh:
- **Tiêu Đề Chương**: Tên và số chương
- **Nội Dung Hình Ảnh**: Các trang trong chương (vertical scroll)
- **Navigation**: Nút trước/sau chương
- **Thanh Thông Tin**: Hiển thị tên truyện, chương hiện tại
- **Góp Ý/Báo Lỗi**: Nút liên hệ
- **Danh Sách Chương**: Sidebar với list các chương khác
- **Nhận Xét**: Bình luận Disqus phía dưới
![alt text](<client/public/image-demo/Screenshot 2026-05-16 211116.png>)

### 4. 🏷️ **Trang Thể Loại** (`/genres`)
Duyệt truyện theo thể loại:
- **Lọc Thể Loại**: Hiển thị tất cả thể loại (Action, Romance, Fantasy, v.v.)
- **Lưới Truyện**: Hiển thị các truyện theo thể loại được chọn
- **Bộ Lọc Nâng Cao**: Sắp xếp (mới nhất, phổ biến, rating cao)
- **Phân Trang**: Chia trang kết quả
![alt text](<client/public/image-demo/Screenshot 2026-05-16 211227.png>)

### 5. ⏱️ **Trang Lịch Sử Đọc** (`/reading-history`)
Xem lịch sử đọc truyện của người dùng:
- **Danh Sách Truyện Đã Đọc**: Hiển thị các truyện người dùng đã xem
- **Tiến Độ Đọc**: Chương được đọc gần đây
- **Thời Gian Cuối Cùng**: Khi nào đọc lần cuối
- **Nút Tiếp Tục Đọc**: Nhanh chóng quay lại chương cuối
- **Xóa Lịch Sử**: Nút để xóa mục hoặc toàn bộ lịch sử
- **Sắp Xếp/Lọc**: Tùy chọn sắp xếp lạo lịch sử
![alt text](<client/public/image-demo/Screenshot 2026-05-16 211216.png>)
---

## 📖 Hướng Dẫn API Chính

### Authentication
```
POST /api/auth/login        - Đăng nhập
POST /api/auth/register     - Đăng ký
POST /api/auth/logout       - Đăng xuất
GET  /api/auth/profile      - Lấy thông tin người dùng
```

### Comics
```
GET    /api/comics           - Lấy danh sách truyện tranh
GET    /api/comics/:id       - Chi tiết truyện tranh
POST   /api/comics           - Tạo truyện mới (Admin)
PUT    /api/comics/:id       - Cập nhật truyện (Admin)
DELETE /api/comics/:id       - Xóa truyện (Admin)
```

### Chapters
```
GET    /api/chapters         - Lấy danh sách chương
GET    /api/chapters/:id     - Chi tiết chương
POST   /api/chapters         - Tạo chương mới (Admin)
```

### Bookmarks
```
GET    /api/bookmarks        - Lấy danh sách bookmark
POST   /api/bookmarks        - Thêm bookmark
DELETE /api/bookmarks/:id    - Xóa bookmark
```

### Reading History
```
GET    /api/reading-history  - Lấy lịch sử đọc
POST   /api/reading-history  - Cập nhật lịch sử đọc
```

---

## 👨‍💼 Admin Panel

Truy cập trang admin tại: **http://localhost:3000/kim-admin**

**Chức năng Admin:**
- ➕ Quản lý truyện tranh (thêm, sửa, xóa)
- 📖 Quản lý chương
- 🏷️ Quản lý thể loại
- 👥 Quản lý người dùng
- 📊 Xem thống kê
- 🎮 Quản lý slider/banner

---

## 🔐 Bảo Mật

- Mật khẩu được mã hóa với **Bcrypt**
- Xác thực qua **JWT Token**
- CORS được cấu hình để bảo vệ API
- Middleware xác thực cho các route nhạy cảm

---

## 📧 Liên Hệ & Hỗ Trợ

- 📧 Email: kynguyen.dev2804@gmail.com

---

## 📝 License

Project này được cấp phép dưới [MIT License](LICENSE)

---

## 🙏 Cảm Ơn

Cảm ơn tất cả các đóng góp viên và người dùng của ShinManhwa!

---

**Made with ❤️ by KyNguyen.dev**
