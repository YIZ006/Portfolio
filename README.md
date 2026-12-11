# Phạm Minh Chiến — Portfolio (`https://pmchien.cv`)

Portfolio cá nhân của **Phạm Minh Chiến (Chiến Phạm)** — Full-Stack & Mobile Developer | Sinh viên Tự động hóa @ HUST.

## Cấu trúc thư mục
- `index.html`: Cấu trúc trang portfolio, SEO metadata, Open Graph & JSON-LD `Person` schema.
- `styles.css`: Giao diện Dark/Light theme, Bento grid, layout responsive.
- `motion.css` & `motion.js`: Hiệu ứng chuyển động zero-dependency lấy cảm hứng từ `shieldlink-web` (Lenis-style smooth scroll, hero mesh canvas, marker highlight, hand-drawn underline, marquee, 3D card tilt & spotlight, word-by-word scroll reveal, closing 3D canvas).
- `app.js`: Logic render động, bộ lọc dự án, modal chi tiết, chuyển đổi ngôn ngữ `VI / EN` và `Dark / Light`.
- `data/portfolio.js`: File dữ liệu tập trung (thông tin cá nhân, 7 dự án, kinh nghiệm, tech stack). Các repo URL chưa cập nhật đều có đánh dấu `// TODO: update exact repo URL`.
- `CNAME` & `.nojekyll`: Cấu hình triển khai trực tiếp trên GitHub Pages cho `pmchien.cv`.

## Cập nhật dữ liệu & chạy kiểm tra cục bộ
1. Chỉnh sửa nội dung trong `data/portfolio.js` (hoặc đổi `meta.showPhone: false` nếu muốn ẩn số điện thoại).
2. Kiểm tra nhanh syntax JS:
   ```bash
   node --check data/portfolio.js
   node --check app.js
   node --check motion.js
   ```
3. Xem trước cục bộ (có thể mở thẳng `index.html` hoặc chạy `npx serve .`).
4. Push lên nhánh `main` của `https://github.com/YIZ006/Portfolio.git` và bật **Settings → Pages → Deploy from a branch (`main` / `/(root)`)**.
