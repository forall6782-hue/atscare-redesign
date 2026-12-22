# ĐẶC TẢ KỸ THUẬT CHI TIẾT XÂY DỰNG WEBSITE ATSCARE.COM
## Nền tảng: CodeIgniter 4 (PHP 8.2+) • MySQL 8 • Redis • Chuẩn SEO / AEO / AIO / GEO & WCAG 2.1 AA

**Dự án:** Tái thiết kế & Xây dựng hệ thống website chính thức `https://atscare.com/`  
**Đơn vị chủ quản:** Công ty Cổ phần Đầu tư An Trường Sinh (Trung tâm phát triển ứng dụng CNTT lĩnh vực Y tế ATS)  
**Phiên bản tài liệu:** 1.0 (2026)  

---

## 1. Mục tiêu Kỹ thuật & Kiến trúc Tổng quan

### 1.1. Mục tiêu cốt lõi
- Thống nhất toàn bộ 20+ trang công khai (Trang chủ, Bác sĩ, Phòng khám, Dịch vụ chuyên sâu, Sản phẩm, Chuyển đổi số ATS4.0, Du lịch Y tế, Kiến thức Y khoa, Liên hệ) vào **một hệ thống MVC duy nhất trên CodeIgniter 4**, thay thế hoàn toàn các trang HTML rời rạc hiện tại.
- Loại bỏ triệt để các lỗi SEO hiện hữu: Soft-404 (`/robots.txt`, `/sitemap.xml`, các URL gãy), lỗi `403 Forbidden`, và khắc phục lỗ hổng bảo mật lộ khóa API AI ở phía trình duyệt.
- Tích hợp sẵn **Engine SEO / AEO / AIO / GEO** (sinh JSON-LD `@graph`, `llms.txt`, `sitemap.xml` động từ cơ sở dữ liệu).
- Đạt điểm **Core Web Vitals ≥ 95/100** (LCP < 2.0s, CLS < 0.05, INP < 150ms) và **WCAG 2.1 Level AA**.

### 1.2. Công nghệ đề xuất (Tech Stack)
| Thành phần | Công nghệ / Phiên bản khuyến nghị | Vai trò |
| :--- | :--- | :--- |
| **Backend Framework** | **CodeIgniter 4.5+** (PHP 8.2 / 8.3) | Kiến trúc MVC nhẹ, tốc độ cao, bảo mật tích hợp sẵn |
| **Authentication / RBAC** | **CodeIgniter Shield** (`codeigniter4/shield`) | Quản lý tài khoản Admin, Phân quyền nhóm (RBAC), 2FA |
| **Cơ sở dữ liệu** | **MySQL 8.0** hoặc **MariaDB 10.6+** (`utf8mb4_unicode_ci`) | Lưu trữ dữ liệu quan hệ + cột JSON cho thông số chuyên môn |
| **Caching & Throttling** | **Redis 7.x** (hoặc File Cache dự phòng) | Cache trang/mảnh giao diện, giới hạn tốc độ API (Rate Limit) |
| **Xử lý hình ảnh** | **CI4 Image Manipulation (GD/Imagick)** + WebP | Tự động resize đa kích thước & chuyển đổi WebP khi upload |
| **Frontend Layer** | HTML5 Semantic + CSS3 Design System (từ bản demo) + Vanilla JS | Không phụ thuộc framework nặng, tối ưu LCP & Accessibility |
| **Thông báo Async** | **CodeIgniter Queue** / Cronjob | Gửi thông báo lịch hẹn qua Zalo OA / Email SMTP / Telegram |

---

## 2. Cấu trúc Thư mục Dự án CodeIgniter 4

```text
atscare-ci4/
├── app/
│   ├── Cells/                         # View Cells tái sử dụng (Component-based)
│   │   ├── BreadcrumbCell.php
│   │   ├── DoctorCardCell.php
│   │   ├── FaqAccordionCell.php
│   │   ├── BookingModalCell.php
│   │   └── EeatBadgeCell.php
│   ├── Config/
│   │   ├── Routes.php                 # Toàn bộ định tuyến Public, SEO, API, Admin
│   │   ├── Filters.php                # CSRF, SecurityHeaders, RateLimit, AdminAuth
│   │   ├── ContentSecurityPolicy.php  # Cấu hình CSP chặt chẽ
│   │   └── Cache.php                  # Cấu hình Redis / File Cache
│   ├── Controllers/
│   │   ├── BaseController.php         # Nạp Settings chung, SEO defaults, Layout data
│   │   ├── HomeController.php         # Trang chủ
│   │   ├── DoctorController.php       # /bac-si & /bac-si/{slug}
│   │   ├── ClinicController.php       # /phong-kham & /phong-kham/{slug}
│   │   ├── ServiceController.php      # /dich-vu-chuyen-khoa & /dich-vu-chuyen-khoa/{slug}
│   │   ├── ProductController.php      # /san-pham & /san-pham/{slug}
│   │   ├── DigitalController.php      # /chuyen-doi-so (ATS4.0 & Báo giá động)
│   │   ├── TourismController.php      # /du-lich-y-te (Vietnam Canvas)
│   │   ├── ArticleController.php      # /kien-thuc & /kien-thuc/{slug}
│   │   ├── PageController.php         # /gioi-thieu, /lien-he
│   │   ├── SeoController.php          # /robots.txt, /sitemap.xml, /llms.txt (Động)
│   │   ├── Api/
│   │   │   └── V1/
│   │   │       ├── BookingApiController.php     # POST /api/v1/appointments
│   │   │       ├── LookupApiController.php      # POST /api/v1/ai-lookup (AI Proxy bảo mật)
│   │   │       └── QuizApiController.php        # POST /api/v1/sinus-assessment
│   │   └── Admin/
│   │       ├── DashboardController.php
│   │       ├── DoctorAdminController.php
│   │       ├── ClinicAdminController.php
│   │       ├── ServiceAdminController.php
│   │       ├── ProductAdminController.php
│   │       ├── PricingAdminController.php
│   │       ├── ArticleAdminController.php
│   │       ├── FaqAdminController.php
│   │       ├── AppointmentAdminController.php
│   │       ├── RedirectAdminController.php
│   │       ├── MediaAdminController.php
│   │       └── SettingAdminController.php
│   ├── Database/
│   │   ├── Migrations/                # 14 Migration tạo bảng chuẩn hóa
│   │   └── Seeds/                     # Seeder dữ liệu thật từ atscare.com (9 BS, 3 PK, ATS4.0...)
│   ├── Entities/                      # Doctor, Clinic, Service, Product, Article, Appointment
│   ├── Filters/
│   │   ├── SecurityHeadersFilter.php  # HSTS, X-Frame-Options, Referrer-Policy
│   │   ├── RateLimitFilter.php        # Chống spam booking & AI lookup
│   │   └── LegacyRedirectFilter.php   # Tự động 301 Redirect các URL cũ bị gãy
│   ├── Models/                        # 14 Model kế thừa CodeIgniter\Model
│   ├── Services/                      # Business Logic tách biệt khỏi Controller
│   │   ├── SeoSchemaService.php       # Sinh JSON-LD @graph chuẩn SEO/AIO/GEO
│   │   ├── LlmsGeneratorService.php   # Sinh nội dung Markdown chuẩn /llms.txt
│   │   ├── AiConsultProxyService.php  # Kết nối Gemini API an toàn từ phía Server (.env)
│   │   ├── BookingService.php         # Tạo mã phiếu ATS-XXXXXX, mã hóa PII, bắn thông báo
│   │   └── MediaWebpService.php       # Tự động tạo bản WebP + thumbnail responsive
│   └── Views/
│       ├── layouts/
│       │   ├── main.php               # Layout Public (chứa Header, SkipLink, Modal, Footer)
│       │   └── admin.php              # Layout Quản trị CMS
│       ├── partials/
│       │   ├── header.php
│       │   ├── footer.php             # BẮT BUỘC: plain text "Thiết kế web bởi HPSOFT.VN"
│       │   └── mobile_sticky_bar.php
│       ├── public/                    # Views tương ứng 20 trang từ bản demo
│       └── admin/                     # Views quản trị CMS
├── public/
│   ├── assets/css/style.css           # Copy trực tiếp từ bản demo (có thể minify + versioning)
│   ├── assets/js/app.js
│   └── uploads/                       # Ảnh quản trị upload (WebP/JPG/PNG)
└── .env                               # Chứa DB credentials, GEMINI_API_KEY, encryption.key
```

---

## 3. Thiết kế Cơ sở Dữ liệu (Database Schema — 14 Bảng Chuẩn hóa)

Tất cả bảng sử dụng `InnoDB`, bộ mã `utf8mb4_unicode_ci`, chuẩn hóa timestamp (`created_at`, `updated_at`, `deleted_at` cho Soft Delete).

### 3.1. Nhóm Thực thể Y khoa (Core Medical Entities)

#### 1) `specialties` — Danh mục Chuyên khoa
```sql
CREATE TABLE specialties (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  slug VARCHAR(160) NOT NULL UNIQUE,
  short_desc TEXT NULL,
  icon_svg VARCHAR(100) NULL,
  sort_order SMALLINT UNSIGNED DEFAULT 0,
  is_active TINYINT(1) DEFAULT 1,
  created_at DATETIME NULL,
  updated_at DATETIME NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

#### 2) `doctors` — Hồ sơ Bác sĩ (Entity `Physician`)
```sql
CREATE TABLE doctors (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  specialty_id INT UNSIGNED NOT NULL,
  full_name VARCHAR(150) NOT NULL,
  slug VARCHAR(160) NOT NULL UNIQUE,
  academic_title VARCHAR(100) NULL COMMENT 'VD: PGS.TS.BS, TS.BS, ThS.BSNT, BSCK I',
  position_title VARCHAR(255) NOT NULL COMMENT 'VD: Trưởng khoa Phẫu thuật Thận - Tiết niệu',
  hospital_name VARCHAR(200) NOT NULL COMMENT 'VD: Bệnh viện E Trung ương',
  experience_years TINYINT UNSIGNED DEFAULT 0,
  experience_label VARCHAR(100) NULL COMMENT 'VD: 18+ năm kinh nghiệm',
  portrait_path VARCHAR(255) NOT NULL,
  short_bio TEXT NOT NULL,
  aeo_summary TEXT NULL COMMENT 'Tóm tắt 40-60 từ tối ưu Featured Snippet & AI',
  highlights_json JSON NULL COMMENT 'Danh sách thành tích & quá trình đào tạo',
  services_json JSON NULL COMMENT 'Danh mục khám điều trị chuyên sâu',
  schedule_text VARCHAR(255) NULL,
  knows_about_json JSON NULL COMMENT 'Từ khóa chuyên môn cho Schema Physician.knowsAbout',
  schema_specialty VARCHAR(120) NULL COMMENT 'Schema.org MedicalSpecialty enum',
  seo_title VARCHAR(255) NULL,
  seo_description VARCHAR(320) NULL,
  is_featured TINYINT(1) DEFAULT 0,
  status ENUM('draft','published') DEFAULT 'published',
  sort_order SMALLINT UNSIGNED DEFAULT 0,
  created_at DATETIME NULL,
  updated_at DATETIME NULL,
  deleted_at DATETIME NULL,
  INDEX idx_doctors_spec_status (specialty_id, status),
  CONSTRAINT fk_doctors_specialty FOREIGN KEY (specialty_id) REFERENCES specialties(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

#### 3) `clinics` — Hệ thống Phòng khám Đối tác (Entity `MedicalClinic` / `Dentist`)
```sql
CREATE TABLE clinics (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  slug VARCHAR(180) NOT NULL UNIQUE,
  schema_type ENUM('MedicalClinic','Dentist','Hospital') DEFAULT 'MedicalClinic',
  tagline VARCHAR(255) NULL,
  address_full VARCHAR(300) NOT NULL,
  district VARCHAR(100) NULL,
  city VARCHAR(100) DEFAULT 'Hà Nội',
  hotline VARCHAR(30) DEFAULT '0987.509.768',
  opening_hours VARCHAR(200) NULL,
  promo_badge VARCHAR(120) NULL COMMENT 'VD: Giảm 20% khi đặt online',
  price_range VARCHAR(120) NULL,
  cover_image VARCHAR(255) NULL,
  gallery_json JSON NULL COMMENT 'Mảng đường dẫn + alt ảnh thực tế phòng khám',
  content_html MEDIUMTEXT NULL,
  specialties_text VARCHAR(255) NULL,
  seo_title VARCHAR(255) NULL,
  seo_description VARCHAR(320) NULL,
  status ENUM('draft','published') DEFAULT 'published',
  sort_order SMALLINT UNSIGNED DEFAULT 0,
  created_at DATETIME NULL,
  updated_at DATETIME NULL,
  deleted_at DATETIME NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

#### 4) `services` — Dịch vụ Y tế Chuyên sâu (Entity `MedicalProcedure`)
```sql
CREATE TABLE services (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  specialty_id INT UNSIGNED NULL,
  lead_doctor_id INT UNSIGNED NULL,
  clinic_id INT UNSIGNED NULL,
  title VARCHAR(220) NOT NULL,
  slug VARCHAR(180) NOT NULL UNIQUE,
  badge_text VARCHAR(120) NULL COMMENT 'VD: Được FDA & AUA công nhận',
  aeo_direct_answer TEXT NOT NULL COMMENT 'Đoạn trả lời ngắn chuẩn AEO/GEO',
  summary TEXT NOT NULL,
  benefits_json JSON NULL,
  process_steps_json JSON NULL,
  packages_json JSON NULL COMMENT 'Gói xét nghiệm / gói khám nếu có',
  content_html MEDIUMTEXT NULL,
  cover_image VARCHAR(255) NULL,
  seo_title VARCHAR(255) NULL,
  seo_description VARCHAR(320) NULL,
  is_featured TINYINT(1) DEFAULT 0,
  status ENUM('draft','published') DEFAULT 'published',
  sort_order SMALLINT UNSIGNED DEFAULT 0,
  created_at DATETIME NULL,
  updated_at DATETIME NULL,
  deleted_at DATETIME NULL,
  FOREIGN KEY (lead_doctor_id) REFERENCES doctors(id) ON DELETE SET NULL,
  FOREIGN KEY (clinic_id) REFERENCES clinics(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

#### 5) `products` — Sản phẩm & Thiết bị Y tế (Entity `Product`)
```sql
CREATE TABLE products (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(220) NOT NULL,
  slug VARCHAR(180) NOT NULL UNIQUE,
  brand VARCHAR(100) DEFAULT 'ATSCARE',
  endorser_doctor_id INT UNSIGNED NULL COMMENT 'Bác sĩ nghiên cứu/khuyên dùng',
  short_desc TEXT NOT NULL,
  ingredients_or_tech TEXT NULL,
  usages_json JSON NULL,
  price_vnd INT UNSIGNED NULL COMMENT 'NULL = Liên hệ tư vấn',
  cover_image VARCHAR(255) NULL,
  has_self_assessment TINYINT(1) DEFAULT 0 COMMENT 'Bật bài trắc nghiệm tự đánh giá',
  assessment_config_json JSON NULL,
  content_html MEDIUMTEXT NULL,
  seo_title VARCHAR(255) NULL,
  seo_description VARCHAR(320) NULL,
  status ENUM('draft','published') DEFAULT 'published',
  created_at DATETIME NULL,
  updated_at DATETIME NULL,
  deleted_at DATETIME NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### 3.2. Nhóm Chuyển đổi số, E-E-A-T, AEO & Chuyển đổi

#### 6) `ats_pricing_plans` — Bảng giá Phần mềm ATS4.0
- Cột chính: `id`, `billing_mode` (`ENUM('rent','buy')`), `clinic_scale` (VD: *Phòng khám 1–2 chuyên khoa*), `basic_price_vnd` (BIGINT NULL), `full_price_vnd` (BIGINT NULL), `custom_quote_label`, `bonus_note` (*Tặng 01 Website*), `effective_date`, `sort_order`, `is_active`.

#### 7) `articles` — Trung tâm Kiến thức Y khoa (YMYL E-E-A-T)
- Cột chính: `id`, `specialty_id`, `title`, `slug` (UNIQUE), `aeo_direct_answer` (TEXT NOT NULL — bắt buộc cho AEO), `excerpt`, `content_html` (MEDIUMTEXT), `cover_image`, `author_user_id`, **`medical_reviewer_id`** (FK -> `doctors.id`, hiển thị *"Kiểm duyệt chuyên môn bởi..."*), **`reviewed_at`** (DATE), `references_json` (nguồn tham khảo y khoa), `reading_minutes`, `seo_title`, `seo_description`, `status`, `published_at`, `created_at`, `updated_at`, `deleted_at`.

#### 8) `faqs` — Quản lý Câu hỏi Thường gặp Đa hình (Sinh `FAQPage` Schema)
- Cột chính: `id`, `entity_type` (`ENUM('home','doctor','clinic','service','product','digital','tourism','article')`), `entity_id` (INT UNSIGNED DEFAULT 0), `question` (VARCHAR 300), `answer` (TEXT), `sort_order`, `is_active`.
- Index tổng hợp: `INDEX idx_faqs_entity (entity_type, entity_id, is_active, sort_order)`.

#### 9) `testimonials` — Phản hồi Bệnh nhân & Đối tác
- Cột chính: `id`, `entity_type`, `entity_id`, `author_name` (ẩn danh dạng *Anh N.V.T, 35 tuổi*), `author_meta` (*Hà Nội*), `rating` (1–5), `quote_text`, `case_summary`, `is_verified`, `status`.

#### 10) `appointments` — Hệ thống Đặt lịch Khám & Tư vấn
```sql
CREATE TABLE appointments (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  booking_code VARCHAR(20) NOT NULL UNIQUE COMMENT 'VD: ATS-482910',
  target_type ENUM('doctor','clinic','service','product','ats40_trial','tourism','general') NOT NULL,
  target_id INT UNSIGNED NULL,
  service_label VARCHAR(255) NOT NULL,
  patient_name VARCHAR(150) NOT NULL,
  phone_encrypted VARBINARY(512) NOT NULL COMMENT 'Mã hóa AES-256 bằng CI4 Encrypter',
  phone_hash CHAR(64) NOT NULL COMMENT 'SHA-256(phone + salt) để tra cứu nhanh không giải mã toàn bảng',
  preferred_date DATE NULL,
  preferred_slot VARCHAR(60) NULL,
  symptom_note_encrypted VARBINARY(2048) NULL,
  priority ENUM('normal','urgent') DEFAULT 'normal',
  status ENUM('new','contacted','confirmed','completed','cancelled') DEFAULT 'new',
  assigned_staff_id INT UNSIGNED NULL,
  utm_source VARCHAR(100) NULL,
  utm_campaign VARCHAR(100) NULL,
  ip_address VARCHAR(45) NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NULL,
  INDEX idx_appt_status_date (status, preferred_date),
  INDEX idx_appt_phone_hash (phone_hash)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

#### 11) `ai_consult_logs` — Nhật ký Tra cứu AI Lâm sàng (Proxy Audit)
- Cột chính: `id`, `query_hash`, `query_text` (đã loại bỏ SĐT/CCCD trước khi lưu), `matched_specialty_id`, `response_json`, `model_used`, `latency_ms`, `created_at`.

#### 12) `media_assets` — Kho Ảnh & Chuẩn hóa WebP / Alt-text
- Cột chính: `id`, `original_path`, `webp_path`, `width`, `height`, `file_size`, `alt_text` (VARCHAR 255 NOT NULL — bắt buộc cho SEO & WCAG), `uploaded_by`, `created_at`.

#### 13) `redirects` — Quản trị 301/302 Redirect (Xử lý triệt để Soft-404 từ site cũ)
- Cột chính: `id`, `source_path` (VARCHAR 255 UNIQUE), `target_url` (VARCHAR 255), `http_code` (SMALLINT DEFAULT 301), `hits` (INT UNSIGNED DEFAULT 0), `is_active`.

#### 14) `settings` — Cấu hình Toàn cục
- Cột chính: `setting_key` (PK), `setting_value` (TEXT), `setting_group` (`general`, `seo`, `contact`, `ai`, `notifications`).

---

## 4. Định tuyến URL Chuẩn SEO & Xử lý 301 Redirect (`app/Config/Routes.php`)

```php
<?php
// app/Config/Routes.php

// 1. Public SEO-Friendly Routes (Không dùng đuôi .html, không Soft-404)
$routes->get('/', 'HomeController::index');
$routes->get('bac-si', 'DoctorController::index');
$routes->get('bac-si/(:segment)', 'DoctorController::show/$1');

$routes->get('phong-kham', 'ClinicController::index');
$routes->get('phong-kham/(:segment)', 'ClinicController::show/$1');

$routes->get('dich-vu-chuyen-khoa', 'ServiceController::index');
$routes->get('dich-vu-chuyen-khoa/(:segment)', 'ServiceController::show/$1');

$routes->get('san-pham', 'ProductController::index');
$routes->get('san-pham/(:segment)', 'ProductController::show/$1');

$routes->get('chuyen-doi-so', 'DigitalController::index');
$routes->get('du-lich-y-te', 'TourismController::index');
$routes->get('kien-thuc', 'ArticleController::index');
$routes->get('kien-thuc/(:segment)', 'ArticleController::show/$1');
$routes->get('gioi-thieu', 'PageController::about');
$routes->get('lien-he', 'PageController::contact');

// 2. SEO / AIO / GEO Technical Endpoints (Sinh động & Cache Redis)
$routes->get('robots.txt', 'SeoController::robots');
$routes->get('sitemap.xml', 'SeoController::sitemap');
$routes->get('llms.txt', 'SeoController::llms');

// 3. Public REST API v1 (Rate-Limited + CSRF/Origin Verified)
$routes->group('api/v1', ['filter' => 'ratelimit'], static function ($routes) {
    $routes->post('appointments', 'Api\V1\BookingApiController::create');
    $routes->post('ai-lookup', 'Api\V1\LookupApiController::analyze');
    $routes->post('sinus-assessment', 'Api\V1\QuizApiController::evaluate');
});

// 4. Admin CMS (Bảo vệ bởi CodeIgniter Shield + RBAC)
$routes->group('admin', ['filter' => 'session'], static function ($routes) {
    $routes->get('/', 'Admin\DashboardController::index');
    $routes->resource('doctors', ['controller' => 'Admin\DoctorAdminController']);
    $routes->resource('clinics', ['controller' => 'Admin\ClinicAdminController']);
    $routes->resource('services', ['controller' => 'Admin\ServiceAdminController']);
    $routes->resource('products', ['controller' => 'Admin\ProductAdminController']);
    $routes->resource('articles', ['controller' => 'Admin\ArticleAdminController']);
    $routes->resource('faqs', ['controller' => 'Admin\FaqAdminController']);
    $routes->get('appointments', 'Admin\AppointmentAdminController::index');
    $routes->post('appointments/(:num)/status', 'Admin\AppointmentAdminController::updateStatus/$1');
    $routes->get('pricing', 'Admin\PricingAdminController::index');
    $routes->post('pricing/save', 'Admin\PricingAdminController::save');
    $routes->resource('redirects', ['controller' => 'Admin\RedirectAdminController']);
    $routes->get('settings', 'Admin\SettingAdminController::index');
    $routes->post('settings', 'Admin\SettingAdminController::update');
});
```

### Bảng 301 Redirect bắt buộc (Khắc phục toàn bộ lỗi URL của `atscare.com` hiện tại)
Nạp sẵn vào bảng `redirects` (xử lý qua `LegacyRedirectFilter` trước khi định tuyến):

| URL cũ trên `atscare.com` | URL mới chuẩn hóa (HTTP 301) | Lý do |
| :--- | :--- | :--- |
| `/introduce` và `/introduce/du_an` | `/chuyen-doi-so` | Hợp nhất thương hiệu B2B & ATS4.0 |
| `/introduce/bao_gia_ban` & `/introduce/bao_gia_thue` | `/chuyen-doi-so#bang-gia-ats40` | Hợp nhất bảng giá tương tác |
| `/medical-tourism` | `/du-lich-y-te` | Đồng nhất URL tiếng Việt không dấu |
| `/cong-nghe-rezum` | `/dich-vu-chuyen-khoa/cong-nghe-rezum` | Sửa lỗi Soft-404 hiện tại |
| `/xet-nghiem-tai-nha` | `/dich-vu-chuyen-khoa/xet-nghiem-tai-nha` | Sửa lỗi Soft-404 hiện tại |
| `/nam-khoa` | `/dich-vu-chuyen-khoa/nam-khoa` | Sửa lỗi Soft-404 hiện tại |
| `/san-pham/may-do-huyet-ap-omron.html` | `/san-pham/may-do-huyet-ap-omron` | Loại bỏ đuôi `.html`, sửa Soft-404 |
| `/san-pham/vien-uong-omega-3.html` | `/san-pham/vien-uong-omega-3` | Loại bỏ đuôi `.html`, sửa Soft-404 |
| `/bac-si-dao-tu-van.html` | `/san-pham/xit-mui-bich-dao#tu-danh-gia` | Đưa về công cụ Tự đánh giá xoang |

> **Quan trọng:** Tuyệt đối **tắt** cơ chế fallback mọi URL lạ về trang chủ. Khi URL không tồn tại trong Routes và bảng `redirects`, CodeIgniter 4 phải trả về **HTTP 404 thật** (`PageNotFoundException`) với giao diện 404 hữu ích (có ô tìm kiếm bác sĩ và nút gọi 0987.509.768).

---

## 5. Đặc tả Engine SEO / AEO / AIO / GEO Trên CodeIgniter 4

### 5.1. `SeoSchemaService` — Sinh JSON-LD `@graph` tự động
Mọi Controller gọi `service('seoSchema')` để lắp ghép đồ thị thực thể đồng nhất:
- Luôn có gốc `MedicalOrganization` (`@id: https://atscare.com/#organization`).
- Tự động gắn `BreadcrumbList` theo mảng breadcrumb của trang.
- Theo từng Controller:
  - `DoctorController::show()` → thêm `Physician` liên kết `worksFor` (Hospital) và `knowsAbout`.
  - `ClinicController::show()` → thêm `MedicalClinic` hoặc `Dentist` với `PostalAddress`, `priceRange`.
  - `ServiceController::show()` → thêm `MedicalProcedure` + `SpeakableSpecification`.
  - `ArticleController::show()` → thêm `MedicalWebPage` với `reviewedBy` (trỏ tới `Physician` trong DB) + `dateModified`.
  - `DigitalController::index()` → thêm `SoftwareApplication` với mảng `Offer` đọc trực tiếp từ bảng `ats_pricing_plans`.
- Tự động truy vấn bảng `faqs` theo `(entity_type, entity_id)`: nếu có ≥ 1 câu hỏi, tự động nối thêm `FAQPage` vào `@graph`.

### 5.2. `LlmsGeneratorService` — Endpoint `/llms.txt` động cho AI Search (GEO/AIO)
- `SeoController::llms()` trả về `Content-Type: text/markdown; charset=utf-8`.
- Tự động đọc từ MySQL: danh sách bác sĩ `status = 'published'`, phòng khám, dịch vụ, sản phẩm, khung giá ATS4.0 thấp nhất – cao nhất và thông tin pháp lý từ bảng `settings`.
- Lưu cache Redis với key `atscare_llms_txt` (TTL 6 giờ). Mọi thao tác lưu/cập nhật trong Admin Models gọi callback `afterInsert` / `afterUpdate` để xóa cache ngay lập tức (`cache()->delete('atscare_llms_txt')` và `cache()->delete('atscare_sitemap_xml')`).

### 5.3. Quy trình Kiểm duyệt E-E-A-T trong Admin CMS
- Khi biên tập viên tạo bài viết trong `ArticleAdminController`:
  - Trường `aeo_direct_answer` (40–70 từ) là **bắt buộc** để xuất bản (validate `required|min_length[80]|max_length[600]`).
  - Trường `medical_reviewer_id` (chọn bác sĩ trong danh sách 9+ chuyên gia) và `reviewed_at` hiển thị rõ hộp xanh **"✓ Kiểm duyệt chuyên môn bởi..."** ngay đầu bài viết.

---

## 6. Bảo mật Hệ thống & AI Lookup Backend Proxy

### 6.1. Chuyển đổi AI Lookup sang Server-Side Proxy (Bắt buộc)
Khắc phục triệt để lỗ hổng nhúng `apiKey` ở phía client của `atscare.com` hiện tại:
1. Lưu khóa API trong `.env` (không bao giờ commit vào Git): `GEMINI_API_KEY="***"`.
2. Client gửi `POST /api/v1/ai-lookup` kèm `X-CSRF-TOKEN` và `{ "query": "tiểu đêm nhiều lần" }`.
3. `RateLimitFilter` dùng `Services::throttler()` giới hạn **10 lượt / phút / IP** (trả về HTTP 429 nếu vượt ngưỡng).
4. `AiConsultProxyService`:
   - Kiểm tra cache theo `md5(mb_strtolower(trim($query)))` (nếu câu hỏi phổ biến đã có câu trả lời kiểm duyệt trong DB/Redis thì trả về dưới 50ms, tiết kiệm 80% chi phí token AI).
   - Loại bỏ dữ liệu nhạy cảm (regex SĐT, số CCCD) trước khi gửi lên Gemini API.
   - Đính kèm System Prompt y khoa bắt buộc: *chỉ định hướng chuyên khoa, gợi ý đúng bác sĩ/dịch vụ trong danh mục ATSCARE, tuyệt đối không kê đơn thuốc cụ thể, luôn xuất cảnh báo YMYL*.

### 6.2. Bảo vệ Dữ liệu Bệnh nhân (PII Compliance)
- Toàn bộ `phone` và `symptom_note` trong bảng `appointments` được mã hóa bằng `Services::encrypter()` (AES-256-CTR) trước khi ghi xuống MySQL.
- Chỉ tài khoản có quyền `appointments.view_pii` (SuperAdmin / Trợ lý điều phối lịch khám) mới được giải mã trong màn hình quản trị, mọi thao tác xem đều ghi log truy cập.
- Áp dụng **Security Headers** qua `SecurityHeadersFilter`: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin` và `Content-Security-Policy`.
- Tự động escape toàn bộ output view bằng hàm `esc($var)` của CodeIgniter 4 chống XSS; sử dụng 100% Query Builder / Prepared Statements chống SQL Injection.

---

## 7. Đặc tả Hệ thống Quản trị (Admin CMS) & Phân quyền RBAC

Sử dụng **CodeIgniter Shield** với 4 nhóm vai trò rõ ràng:

| Vai trò (Role) | Phạm vi quyền hạn |
| :--- | :--- |
| **`superadmin`** | Toàn quyền cấu hình hệ thống, quản lý người dùng, bảng giá ATS4.0, Redirect 301, cài đặt AI & SEO. |
| **`medical_editor`** | Quản lý nội dung Bác sĩ, Phòng khám, Dịch vụ, Sản phẩm, Bài viết Kiến thức Y khoa, FAQ & Thư viện Media. |
| **`booking_coordinator`** | Tiếp nhận, xem thông tin liên hệ (PII), đổi trạng thái lịch hẹn (`Mới → Đã gọi → Đã xác nhận → Hoàn thành`), xuất Excel báo cáo. |
| **`clinic_partner`** | Chỉ xem danh sách lịch hẹn thuộc đúng phòng khám của mình (VD: Phòng khám Liên Thành, Nha khoa Hạnh Phúc H2). |

### Luồng xử lý Đặt lịch Khám (End-to-End Flow)
1. Người dùng điền form trên bất kỳ trang nào (Modal toàn cục hoặc Form sticky trên trang Bác sĩ/Phòng khám).
2. `BookingApiController::create()` kiểm tra validation (`fullname`, regex SĐT Việt Nam `^0[35789][0-9]{8}$`), kiểm tra Honeypot field ẩn chống bot.
3. `BookingService` sinh mã phiếu duy nhất `ATS-XXXXXX`, lưu DB (mã hóa SĐT), đẩy Job bất đồng bộ gửi cảnh báo ngay lập tức về nhóm trực trợ lý y tế (Telegram Bot / Zalo OA / Email).
4. Trả về JSON chứa dữ liệu **Phiếu Hẹn Khám Bệnh** để Frontend hiển thị ngay lập tức và cho phép in/lưu PDF.

---

## 8. Quy chuẩn Frontend, Hiệu năng & Chân trang

- **Tích hợp giao diện Demo vào CI4 Views:**
  - Bộ CSS `public/assets/css/style.css` và JS `public/assets/js/app.js` trong gói thiết kế đã được xây dựng theo cấu trúc modular, sẵn sàng đưa trực tiếp vào `app/Views/layouts/main.php`.
  - Mọi hình ảnh upload trong CMS phải đi qua `MediaWebpService` tạo 3 phiên bản kích thước (`400w`, `800w`, `1200w`) định dạng `.webp`, xuất thẻ `<picture>` kèm `width`, `height`, `loading="lazy"` (trừ ảnh Hero dùng `fetchpriority="high"`).
- **Quy tắc bắt buộc tại Footer (`app/Views/partials/footer.php`):**
  - Khu vực chân trang trên mọi layout public bắt buộc hiển thị dòng chữ văn bản thuần (plain text): `Thiết kế web bởi HPSOFT.VN` và **không gắn thẻ liên kết `<a>` / `href`** trỏ về `HPSOFT.VN`.

---

## 9. Lộ trình Triển khai Đề xuất (6 Tuần)

| Giai đoạn | Thời gian | Đầu mục bàn giao chính |
| :--- | :--- | :--- |
| **Giai đoạn 1: Khởi tạo & DB** | Tuần 1 | Setup CI4.5 + Shield + Redis, hoàn thiện 14 Migrations & Seeders nạp toàn bộ dữ liệu thật (9 BS, 3 PK, 7 Dịch vụ, 3 SP, Bảng giá ATS4.0). |
| **Giai đoạn 2: Frontend Public & SEO** | Tuần 2–3 | Ghép toàn bộ 20 giao diện từ bản Demo vào CI4 Views/Cells, hoàn thiện `SeoSchemaService`, `LlmsGeneratorService`, `SitemapController` & bảng 301 Redirect. |
| **Giai đoạn 3: Booking & AI Proxy** | Tuần 4 | Xây dựng API Đặt lịch khám (mã hóa PII, Phiếu hẹn PDF, thông báo Zalo/Telegram/Email) và Server-side AI Lookup Proxy an toàn. |
| **Giai đoạn 4: Admin CMS & RBAC** | Tuần 5 | Hoàn thiện 10 module quản trị, Media WebP auto-converter, kiểm duyệt E-E-A-T, quản lý lịch hẹn theo trạng thái & phân quyền đối tác. |
| **Giai đoạn 5: QA, Security & Go-Live** | Tuần 6 | Kiểm thử Lighthouse (Performance/SEO/Accessibility ≥ 95), Rich Results Test (Google Schema), kiểm thử bảo mật OWASP, cấu hình SSL/Nginx & triển khai Production. |
