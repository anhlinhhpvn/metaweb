# METAWEB - System Architecture & Product Direction

## 1. Tóm tắt định hướng sản phẩm và thương hiệu METAWEB
METAWEB không chỉ là một web agency, mà là một **Digital Systems Provider** (Nhà cung cấp hệ thống số). 
METAWEB xây dựng các giải pháp công nghệ có thể mở rộng (scalable), quản lý tập trung (centralized management), và cấp phép bản quyền (license-ready).
- **Thương hiệu:** Cao cấp, công nghệ, đáng tin cậy, định hướng tương lai.
- **Sản phẩm cốt lõi:** Hệ thống website Gastro (Nhà hàng/Cafe), Beauty (Nail/Salon), và Custom Enterprise Solutions.
- **Tầm nhìn:** Trở thành một nền tảng SaaS toàn diện, nơi khách hàng có thể mua module, kích hoạt bằng license key, và quản lý doanh nghiệp trên một dashboard duy nhất.

## 2. Information Architecture (IA) & Sitemap
- **Trang chủ (Home):** Hero mạnh mẽ, Giới thiệu giải pháp (Gastro, Beauty, Custom), Tầm nhìn công nghệ, Lợi ích, CTA.
- **Dịch vụ (Services):**
  - Gastro Solutions (Web, Menu, Đặt bàn, QR Ordering).
  - Beauty Solutions (Web, Đặt lịch, Quản lý nhân viên).
  - Custom Solutions (Enterprise, E-commerce, Tích hợp API).
- **Giải pháp (Solutions):** Chi tiết các module (Online Reservation, QR Ordering, POS integration, Booking System).
- **Nền tảng (Platform/Technology):** Kiến trúc mở rộng, License-ready, Đa ngôn ngữ, Bảo mật, Sẵn sàng cho SaaS.
- **Bảng giá (Packages):** Các gói định hướng (Gastro Plan, Beauty Plan, Custom Plan, Platform Plan).
- **Liên hệ (Contact):** Form tư vấn, Thông tin liên hệ (info@metaweb.cz, +420 722 636 888).

## 3. Đề xuất kiến trúc PHP Project (Production-Ready)
Mặc dù frontend được xây dựng bằng React/Vite để mang lại trải nghiệm SPA mượt mà, backend được thiết kế theo kiến trúc **Modern PHP MVC** (có thể sử dụng Laravel hoặc Symfony làm framework nền tảng).

```text
metaweb-backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/       # Xử lý request từ Frontend/API
│   │   │   ├── Api/           # API cho React Frontend
│   │   │   └── Admin/         # API cho Admin Dashboard
│   │   ├── Middleware/        # Auth, License Check, i18n
│   │   └── Requests/          # Form Validation
│   ├── Models/                # Eloquent/ORM Models (Customer, License, Project)
│   ├── Services/              # Business Logic (LicenseService, BillingService)
│   ├── Repositories/          # Data Access Layer (Tách biệt logic truy vấn DB)
│   └── Helpers/               # Utility functions
├── config/                    # Cấu hình hệ thống, i18n fallback
├── database/
│   ├── migrations/            # Cấu trúc DB version control
│   └── seeders/               # Dữ liệu mẫu
├── resources/
│   └── lang/                  # File ngôn ngữ cho Backend (Validation, Email templates)
│       ├── vi/
│       ├── cs/
│       └── en/
├── routes/
│   ├── api.php                # Routes cho Public Site & Customer Portal
│   └── admin.php              # Routes cho Internal Admin
└── tests/                     # Unit & Feature Tests
```

## 4. Đề xuất Database / Entity Direction
Hệ thống cơ sở dữ liệu được thiết kế để sẵn sàng cho mô hình SaaS và quản lý License.

### Core Entities:
1. **`customers`**: Quản lý thông tin khách hàng.
   - `id`, `name`, `email`, `phone`, `business_type` (gastro, beauty, custom), `status`, `created_at`.
2. **`projects`**: Các website/hệ thống đang triển khai cho khách.
   - `id`, `customer_id`, `domain`, `status` (development, active, suspended), `maintenance_plan`.
3. **`packages`**: Các gói dịch vụ.
   - `id`, `name`, `code` (gastro_basic, beauty_pro), `features` (JSON).
4. **`licenses`**: Quản lý bản quyền phần mềm.
   - `id`, `customer_id`, `project_id`, `package_id`, `status` (active, expired, suspended), `starts_at`, `expires_at`.
5. **`license_keys`**: Key kích hoạt cho các module cụ thể.
   - `id`, `license_id`, `key_string` (unique), `module_name` (qr_ordering, booking), `is_activated`, `activated_at`.
6. **`domains`**: Quản lý tên miền của khách hàng liên kết với license.
   - `id`, `customer_id`, `domain_name`, `is_verified`.

## 5. Đề xuất cấu trúc i18n
- **Frontend (React):** Sử dụng `react-i18next`. Các file JSON được chia theo namespace (common, home, services, platform) nằm trong `src/i18n/locales/`.
- **Backend (PHP):** Trả về mã lỗi và message thông qua header `Accept-Language`.
- **Database:** Các nội dung động (như tên gói dịch vụ) sử dụng cột JSON (ví dụ: `name: {"en": "Basic", "vi": "Cơ bản", "cs": "Základní"}`) hoặc bảng translation riêng (`package_translations`).

## 6. Hướng mở rộng Admin Panel & Customer Portal
- **Admin Panel (Dành cho METAWEB):**
  - Dashboard tổng quan doanh thu, số lượng dự án.
  - Quản lý Customer, cấp phát License Key, gia hạn License.
  - Quản lý trạng thái Project, gán module cho khách.
- **Customer Portal (Dành cho Khách hàng):**
  - Đăng nhập xem thông tin gói dịch vụ đang dùng.
  - Xem ngày hết hạn License, yêu cầu gia hạn.
  - Quản lý các module đang active (ví dụ: bật/tắt tính năng QR Ordering).
  - Tương lai: Tích hợp xem thống kê đơn hàng/đặt lịch trực tiếp từ hệ thống của họ thông qua API.
