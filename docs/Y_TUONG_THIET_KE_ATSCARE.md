# Ý TƯỞNG THIẾT KẾ LẠI WEBSITE ATSCARE.COM
## Chuẩn Hiện Đại • SEO / AEO / AIO / GEO • Khả Năng Tiếp Cận (WCAG 2.1 AA) • Đa Thiết Bị

---

## 1. Đánh giá hiện trạng website `atscare.com` (Audit thực tế)

Qua khảo sát trực tiếp cấu trúc HTML, định tuyến, hình ảnh và nội dung hiện hành tại `https://atscare.com/`, hệ thống hiện có nguồn dữ liệu chuyên môn y tế rất giá trị (9 bác sĩ tuyến Trung ương từ Bệnh viện E, Bệnh viện K, Bệnh viện Đại học Y Hà Nội, Bệnh viện Bạch Mai, Bệnh viện Quân y 103; 3 phòng khám đối tác; các dịch vụ công nghệ cao như Rezum, Xét nghiệm tại nhà, Nam khoa; giải pháp chuyển đổi số ATS4.0 và Du lịch y tế Việt kiều), tuy nhiên đang tồn tại **7 điểm nghẽn nghiêm trọng** về UX, SEO và bảo mật:

1. **Thiếu tính đồng nhất thương hiệu (Fragmented UI/UX):** Trang chủ sử dụng giao diện dark/tech, trong khi từng trang bác sĩ và phòng khám là các landing page rời rạc với bố cục, màu sắc, font chữ, header/footer khác nhau hoàn toàn (thậm chí trang BS Trần Việt Anh có tiêu đề là *"Infographic"*). Người dùng dễ mất phương hướng và giảm độ tin cậy y khoa.
2. **Lỗi định tuyến & Soft-404 nghiêm trọng cho SEO:**
   - `/robots.txt` và `/sitemap.xml` đều trả về HTML của trang chủ thay vì file chuẩn.
   - Nhiều liên kết nội bộ bị gãy hoặc trả về Soft-404 (đổ về trang chủ) như `/cong-nghe-rezum`, `/nam-khoa`, `/xet-nghiem-tai-nha`, `/tieu-hoa`, `/san-pham/may-do-huyet-ap-omron.html`, `/san-pham/vien-uong-omega-3.html`.
   - `/bac-si/bs-vu-hong-anh` trả về lỗi `403 Forbidden`.
3. **Thiếu dữ liệu có cấu trúc (Structured Data) & Tín hiệu E-E-A-T:** Chưa có hệ thống JSON-LD chuẩn hóa (`MedicalOrganization`, `Physician`, `MedicalClinic`, `MedicalProcedure`, `Product`, `FAQPage`, `BreadcrumbList`) và chưa có `llms.txt` cho AI Search (GEO/AIO).
4. **Hạn chế về hình ảnh & hiệu năng:** Một số trang còn dùng ảnh giữ chỗ `placehold.co` (Phòng khám Thiên Thần, phản hồi bệnh nhân) và ảnh PNG chưa tối ưu sang WebP/kích thước chuẩn.
5. **Thiếu chuẩn tiếp cận (Accessibility - WCAG 2.1 AA):** Nhiều trang thiếu `meta description`, lạm dụng emoji làm tiêu đề, thiếu `skip-to-content`, thiếu thuộc tính ARIA cho modal/accordion/menu mobile, và một số nút không đạt kích thước chạm tối thiểu trên di động.
6. **Rủi ro bảo mật nghiêm trọng:** Trang chủ hiện đang nhúng trực tiếp khóa API Google GenAI ở phía trình duyệt (client-side JavaScript). Khi xây dựng trên CodeIgniter 4 bắt buộc phải chuyển sang Backend Proxy API kèm giới hạn tốc độ (Rate Limiting) và quản lý khóa qua `.env`.
7. **Chưa tối ưu chuyển đổi trên thiết bị di động (Mobile Conversion):** Người dùng y tế tại Việt Nam truy cập bằng điện thoại chiếm trên 75%, nhưng hiện thiếu thanh thao tác nhanh cố định (Sticky Mobile CTA: Gọi Hotline / Đặt Lịch Khám) và luồng đặt lịch đồng nhất toàn site.

---

## 2. Định hướng Thiết kế Mới (Modern Clinical Editorial & Digital Health)

### 2.1. Ngôn ngữ thị giác (Visual Identity)
Lấy cảm hứng từ chuẩn mực các nền tảng y tế quốc tế (Mayo Clinic, Cleveland Clinic, One Medical, Doctolib) kết hợp thói quen tra cứu của người Việt:

- **Hệ màu y khoa tin cậy (High-Trust Clinical Palette):**
  - **Primary Clinical Teal (`#0B6E7C` / `#084F5A`):** Đại diện cho sự chính xác y khoa, bình tĩnh, tin cậy; đảm bảo tỷ lệ tương phản chữ trắng ≥ 5.7:1 (đạt chuẩn WCAG AA/AAA).
  - **Medical Sky & Emerald (`#0284C7`, `#059669`):** Dùng cho huy hiệu "Bác sĩ xác thực", thẻ chuyên khoa và trạng thái lịch khám.
  - **Warm Accent Coral (`#D95D39`):** Điểm nhấn tiết chế cho ưu đãi đặt lịch và cảnh báo y khoa quan trọng.
  - **Canvas sạch sẽ (`#FFFFFF`, `#F4F9FA`, `#EBF5F7`):** Tạo không gian thở, dễ đọc cho cả người lớn tuổi, loại bỏ cảm giác rối mắt của gradient tối màu.
- **Hệ thống Typography tối ưu tiếng Việt & khả năng đọc:**
  - **Tiêu đề (`Lexend`):** Font chữ được nghiên cứu chuyên biệt nhằm tăng tốc độ đọc và giảm mỏi mắt, hiển thị dấu tiếng Việt sắc nét.
  - **Nội dung (`Be Vietnam Pro` / `Inter`):** Cỡ chữ cơ bản `16px`, chiều cao dòng `1.65`, độ rộng đoạn văn giới hạn `65–75ch` giúp người bệnh đọc thông tin y khoa dễ dàng.
- **Bố cục chuẩn hóa (Unified Design System):**
  - Toàn bộ 15+ trang và trang con dùng chung 1 bộ Header điều hướng rõ ràng, Breadcrumb nhất quán, Modal Đặt Lịch Khám thông minh (có sinh **Phiếu Hẹn Khám Bệnh** in được ngay) và Footer chuẩn mực (bao gồm 2 văn phòng Miền Bắc – Miền Nam, Hotline `0987.509.768` và dòng bản quyền chân trang `Thiết kế web bởi HPSOFT.VN`).

---

## 3. Chiến lược Tối ưu Toàn diện: SEO • AEO • AIO • GEO

| Trụ cột | Mục tiêu | Kỹ thuật triển khai thực tế trong thiết kế |
| :--- | :--- | :--- |
| **SEO** (Search Engine Optimization) | Xếp hạng bền vững trên Google/Bing, Core Web Vitals xanh | URL chuẩn hóa không đuôi `.html` trên CI4 (`/bac-si/{slug}`, `/phong-kham/{slug}`, `/dich-vu/{slug}`), Canonical tag duy nhất, `robots.txt` & `sitemap.xml` động, mỗi trang đúng 1 thẻ `<h1>`, hình ảnh `loading="lazy"` + tỷ lệ cố định chống giật bố cục (CLS = 0). |
| **AEO** (Answer Engine Optimization) | Chiếm vị trí Featured Snippet, People Also Ask & Tìm kiếm giọng nói | Mỗi trang chuyên sâu có hộp **"Tóm tắt nhanh (Direct Answer)"** 40–60 từ ngay đầu trang; khối FAQ dạng Accordion chuẩn ARIA đi kèm Schema `FAQPage`; bảng so sánh & quy trình đánh số rõ ràng (`HowTo`); thuộc tính `SpeakableSpecification`. |
| **AIO** (AI Optimization) | Giúp các hệ thống AI hiểu chính xác thực thể & mối quan hệ dữ liệu | Biểu đồ thực thể JSON-LD `@graph` liên kết chặt chẽ `MedicalOrganization` ↔ `Physician` ↔ `MedicalClinic` ↔ `MedicalProcedure` ↔ `Product` ↔ `SoftwareApplication`. Dữ liệu phân cấp rõ ràng bằng HTML5 ngữ nghĩa (`<main>`, `<article>`, `<dl>`, `<table>`). |
| **GEO** (Generative Engine Optimization) | Được ChatGPT, Gemini, Perplexity, AI Overviews trích dẫn làm nguồn tin cậy | Tạo tệp chuẩn **`/llms.txt`** tóm tắt toàn bộ hồ sơ năng lực, 9 bác sĩ, 3 phòng khám, bảng giá ATS4.0 và dịch vụ bằng Markdown sạch; gắn huy hiệu **YMYL E-E-A-T** (bằng cấp, bệnh viện công tác, kiểm duyệt chuyên môn, ngày cập nhật, khuyến cáo y khoa minh bạch). |

---

## 4. Khả năng Tiếp cận (Accessibility — WCAG 2.1 AA) & Đa thiết bị

- **Điều hướng bàn phím & Trình đọc màn hình (Screen Reader):** Có liên kết `Bỏ qua đến nội dung chính (Skip Link)`, viền focus rõ ràng (`:focus-visible`), `aria-expanded`, `aria-controls`, `aria-live="polite"` cho kết quả tra cứu triệu chứng và thông báo đặt lịch.
- **Thân thiện với người cao tuổi & người bệnh:** Tương phản màu tối thiểu 4.5:1, hỗ trợ nút tăng/giảm cỡ chữ nhanh (Accessibility Font Toggle) ngay trên thanh công cụ, biểu mẫu có `<label>` rõ ràng và thông báo lỗi dễ hiểu.
- **Responsive toàn diện (Mobile-First):**
  - **Mobile (`< 768px`):** Menu trượt mượt mà, lưới thẻ 1 cột thoáng mắt, thanh hành động nhanh cố định dưới đáy màn hình (**Gọi 0987.509.768** | **Đặt Lịch Khám**), vùng chạm nút ≥ `44×44px`.
  - **Tablet (`768px – 1024px`):** Bố cục 2 cột linh hoạt, bảng giá ATS4.0 cuộn ngang an toàn.
  - **Desktop (`≥ 1024px`):** Bố cục 3–4 cột cân đối, sidebar đặt lịch dính (`position: sticky`) trên các trang chi tiết bác sĩ/dịch vụ.

---

## 5. Kiến trúc Thông tin (Sitemap) của Bản Demo Thiết kế

Toàn bộ dữ liệu và 25 hình ảnh thật từ `atscare.com` được tổ chức thành hệ thống 15 trang hoàn chỉnh:

1. `index.html` — Trang chủ (Tra cứu y tế thông minh, Hệ sinh thái, 4 Bác sĩ nổi bật, 3 Phòng khám, Dịch vụ chuyên sâu, Sản phẩm, ATS4.0, FAQ chuẩn AEO)
2. `bac-si.html` — Danh sách toàn bộ **9 Bác sĩ đầu ngành** (Bộ lọc chuyên khoa + tìm kiếm trực tiếp)
3. `bac-si-chi-tiet.html` — Trang chi tiết hồ sơ bác sĩ động cho **cả 9 bác sĩ** (mặc định hiển thị đầy đủ TS.BS Nguyễn Đình Liên + hỗ trợ `?slug=...` cho 8 bác sĩ còn lại với đầy đủ chuyên môn, bệnh viện, đánh giá, FAQ & Schema `Physician`)
4. `bac-si-pham-thi-bich-dao.html` — Trang chi tiết chuyên sâu PGS.TS.BS Phạm Thị Bích Đào (Tai Mũi Họng – ĐH Y Hà Nội)
5. `phong-kham.html` — Hệ thống **3 Phòng khám đối tác uy tín**
6. `phong-kham-lien-thanh.html` — Chi tiết Phòng khám Liên Thành (Ba Vì, Hà Nội — Tiêu hóa, Nhi, Tổng quát)
7. `phong-kham-thien-than.html` — Chi tiết Phòng khám Nam học Thiên Thần (Cổ Nhuế, Hà Nội — Đội ngũ BV E)
8. `nha-khoa-hanh-phuc.html` — Chi tiết Nha khoa Quốc tế Hạnh Phúc H2 (746 Kim Giang — Bộ sưu tập ảnh thật, Quy trình nhổ răng khôn Piezotome, Bảng giá)
9. `dich-vu.html` — Danh mục **7 Dịch vụ Y tế Chuyên sâu**
10. `dich-vu-rezum.html` — Chi tiết Liệu pháp hơi nước Rezum (USA) điều trị U phì đại tiền liệt tuyến
11. `dich-vu-xet-nghiem-tai-nha.html` — Chi tiết Dịch vụ Xét nghiệm máu & Lấy mẫu tại nhà (4 gói xét nghiệm, quy trình 3 bước)
12. `dich-vu-nam-khoa.html` — Chi tiết Chuyên khoa Nam học (TS.BS Nguyễn Đình Liên — 6 nhóm bệnh lý, bảo mật 100%)
13. `san-pham.html` & `san-pham-xit-mui-bich-dao.html` — Gian hàng sản phẩm y tế chính hãng & Chi tiết Xịt mũi Bích Đào (tích hợp bài trắc nghiệm Tự Đánh Giá Viêm Xoang miễn phí)
14. `chuyen-doi-so.html` — Giải pháp Chuyển đổi số Y tế & Bảng giá Phần mềm Phòng khám **ATS4.0** (Chuyển đổi linh hoạt bảng giá **Mua trọn gói** / **Thuê theo tháng** với số liệu thực tế từ 06/2026)
15. `du-lich-y-te.html` — Du lịch Y tế Việt Kiều (*Vietnam Canvas — Trọn Vẹn Sức Khỏe, Tròn Đầy Niềm Vui*)
16. `kien-thuc.html` & `bai-viet-chi-tiet.html` — Trung tâm Kiến thức Y khoa chuẩn E-E-A-T / AEO / GEO
17. `gioi-thieu.html` & `lien-he.html` — Giới thiệu Công ty CP Đầu tư An Trường Sinh (ATSCARE) & Trang Liên hệ / Đặt lịch khám trực tuyến
18. Tệp kỹ thuật SEO/GEO: `robots.txt`, `sitemap.xml`, `llms.txt`
