# ATSCARE.COM — Gói Thiết Kế Lại Giao Diện Demo & Đặc Tả CodeIgniter 4

Gói tài nguyên này bao gồm **bản demo giao diện HTML/CSS/JS hoàn chỉnh (20 trang đầy đủ trang chủ và toàn bộ trang con)** sử dụng **100% thông tin thật và 25 hình ảnh thật** thu thập từ `https://atscare.com/`, cùng **tài liệu ý tưởng thiết kế chuẩn SEO/AEO/AIO/GEO** và **đặc tả kỹ thuật chi tiết xây dựng trên CodeIgniter 4**.

---

## 1. Hướng dẫn xem Demo ngay lập tức

1. Giải nén file `atscare-redesign.zip`.
2. Mở file **`index.html`** trực tiếp bằng trình duyệt (Chrome, Edge, Safari, Firefox) — toàn bộ hình ảnh, CSS, JavaScript, bộ lọc, tra cứu y tế thông minh, bảng giá chuyển đổi ATS4.0, bài tự đánh giá viêm xoang và modal đặt lịch xuất Phiếu Hẹn Khám Bệnh đều hoạt động mượt mà **ngay cả khi không có internet**.
3. Khuyến nghị kiểm tra chế độ **Responsive** (F12 → Toggle Device Toolbar) trên iPhone/Android (375px–430px), iPad (768px–1024px) và Desktop (1280px–1440px).

---

## 2. Cấu trúc thư mục trong gói ZIP

```text
atscare-redesign/
├── index.html                        # Trang chủ (Tra cứu y tế thông minh, Hệ sinh thái, BS, PK, DV, SP, FAQ)
├── bac-si.html                       # Danh sách toàn bộ 9 Bác sĩ đầu ngành (có lọc chuyên khoa & tìm kiếm)
├── bac-si-chi-tiet.html              # Hồ sơ chi tiết động hỗ trợ cả 9 bác sĩ (?slug=...)
├── bac-si-pham-thi-bich-dao.html     # Trang chuyên sâu PGS.TS.BS Phạm Thị Bích Đào (Tai Mũi Họng)
├── phong-kham.html                   # Hệ thống 3 Phòng khám đối tác uy tín
├── phong-kham-lien-thanh.html        # Chi tiết Phòng khám Liên Thành (Ba Vì)
├── phong-kham-thien-than.html        # Chi tiết Phòng khám Nam học Thiên Thần (Cổ Nhuế)
├── nha-khoa-hanh-phuc.html           # Chi tiết Nha khoa Quốc tế Hạnh Phúc H2 (có Gallery ảnh thật + Lightbox)
├── dich-vu.html                      # Danh mục 7 Dịch vụ Y tế Chuyên sâu
├── dich-vu-rezum.html                # Chi tiết Công nghệ hơi nước Rezum (USA)
├── dich-vu-xet-nghiem-tai-nha.html   # Chi tiết Xét nghiệm máu tại nhà (4 gói xét nghiệm)
├── dich-vu-nam-khoa.html             # Chi tiết Chuyên khoa Nam học (TS.BS Nguyễn Đình Liên)
├── san-pham.html                     # Gian hàng Sản phẩm & Thiết bị Y tế chính hãng
├── san-pham-xit-mui-bich-dao.html    # Chi tiết Xịt mũi Bích Đào + Trắc nghiệm Tự đánh giá viêm xoang
├── chuyen-doi-so.html                # Giải pháp Chuyển đổi số & Bảng giá Phần mềm ATS4.0 (Thuê / Mua trọn gói)
├── du-lich-y-te.html                 # Du lịch Y tế Việt Kiều (Vietnam Canvas)
├── kien-thuc.html                    # Trung tâm Kiến thức Y khoa chuẩn E-E-A-T
├── bai-viet-chi-tiet.html            # Mẫu bài viết chuẩn AEO / GEO / YMYL E-E-A-T
├── gioi-thieu.html                   # Giới thiệu Công ty CP Đầu tư An Trường Sinh (ATSCARE)
├── lien-he.html                      # Liên hệ Văn phòng Hà Nội, TP.HCM & Đặt lịch trực tuyến
├── robots.txt                        # Cấu hình SEO + AI Crawlers (GPTBot, PerplexityBot, ClaudeBot...)
├── sitemap.xml                       # XML Sitemap chuẩn hóa đầy đủ các URL
├── llms.txt                          # Tệp chuẩn AIO/GEO dành cho AI Search & LLM
├── assets/
│   ├── css/style.css                 # Hệ thống Design System chuẩn WCAG 2.1 AA & Mobile-First
│   ├── js/data.js                    # Dữ liệu thật 9 bác sĩ & cơ sở tri thức tra cứu triệu chứng
│   ├── js/app.js                     # Tương tác Menu, Cỡ chữ A11y, Bộ lọc, Lightbox, Quiz, Modal Đặt lịch
│   └── images/                       # 25 hình ảnh thật tải từ atscare.com (doctors, clinics, tourism, partners)
└── docs/
    ├── Y_TUONG_THIET_KE_ATSCARE.md   # Báo cáo Audit hiện trạng & Ý tưởng thiết kế lại chuẩn SEO/AEO/AIO/GEO
    └── DAC_TA_CODEIGNITER_4.md       # Đặc tả kỹ thuật chi tiết xây dựng trên CodeIgniter 4 (DB, Routes, API, CMS, Bảo mật)
```
