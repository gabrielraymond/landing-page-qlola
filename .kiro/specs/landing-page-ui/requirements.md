# Dokumen Requirements

## Pendahuluan

Project landing-page-ui adalah project khusus untuk membuat UI components dan pages yang dapat di-copy ke project sebenarnya. Project ini fokus pada pembuatan reusable components yang bersifat plug-and-play dengan konfigurasi berbasis JSON, menggunakan Next.js 13 (Pages Router), Tailwind CSS dengan prefix 'lp-', dan GSAP untuk animasi. Untuk fase awal, project ini akan fokus pada Hero Section yang terdiri dari Hero Picture dan Hero Login saja, dengan menggunakan gambar dummy karena link gambar asli tidak dapat diakses.

## Glossary

- **System**: Aplikasi landing page UI
- **Hero_Section**: Section utama yang terdiri dari Hero-Picture dan Hero-Login
- **Hero_Picture**: Sub-section yang menampilkan gambar building dengan floating labels
- **Hero_Login**: Sub-section yang menampilkan form login
- **Navbar**: Komponen navigasi yang menjadi sticky setelah hero section di-scroll
- **Component**: Komponen UI yang dapat digunakan kembali
- **JSON_Config**: File konfigurasi JSON untuk mengatur konten dan behavior komponen
- **Floating_Label**: Label yang mengambang di atas gambar building
- **Sticky_Behavior**: Behavior navbar yang tetap terlihat di atas saat di-scroll
- **Multi_Language**: Sistem yang mendukung multiple bahasa (Bahasa, English, Chinese)
- **LocalStorage**: Browser storage untuk menyimpan konfigurasi JSON

## Requirements

### Requirement 1: Hero Picture Component

**User Story:** Sebagai developer, saya ingin membuat Hero Picture component yang dapat dikonfigurasi melalui JSON, sehingga saya dapat dengan mudah mengubah gambar dan floating labels tanpa mengubah code.

#### Acceptance Criteria

1. THE Hero_Picture SHALL menampilkan gambar building sebagai background utama
2. WHEN JSON_Config menyediakan data floating labels, THE Hero_Picture SHALL menampilkan floating labels dengan teks yang sesuai
3. THE Hero_Picture SHALL menampilkan 3 floating labels dengan teks dari JSON_Config (body1, body2, body3)
4. THE Hero_Picture SHALL menampilkan icon untuk setiap floating label dari JSON_Config (icon1, icon2, icon3)
5. WHEN Hero_Picture di-render, THE System SHALL menggunakan GSAP untuk animasi floating labels
6. THE Hero_Picture SHALL mengambil semua konfigurasi gambar dan labels dari JSON_Config dengan struktur hero_section_image.HeroSectionImage
7. THE Hero_Picture SHALL menggunakan Tailwind CSS dengan prefix 'lp-' untuk styling
8. WHEN gambar dari JSON_Config tidak dapat diakses, THE Hero_Picture SHALL menggunakan gambar dummy placeholder

### Requirement 2: Hero Login Component

**User Story:** Sebagai developer, saya ingin membuat Hero Login component dengan form login yang lengkap dan dapat dikonfigurasi, sehingga form dapat dengan mudah disesuaikan untuk berbagai kebutuhan.

#### Acceptance Criteria

1. THE Hero_Login SHALL menampilkan logo "Qlola by BRI" di bagian atas form
2. THE Hero_Login SHALL menampilkan heading dari JSON_Config (title field)
3. THE Hero_Login SHALL menyediakan input field untuk Corporate ID dengan placeholder dari JSON_Config (corp_id field)
4. THE Hero_Login SHALL menyediakan input field untuk User ID dengan placeholder dari JSON_Config (user_id field)
5. THE Hero_Login SHALL menyediakan input field untuk Password dengan placeholder dari JSON_Config (password field)
6. WHEN user mengklik icon toggle pada password field, THE System SHALL mengubah visibility password antara visible dan hidden
7. THE Hero_Login SHALL menampilkan link "Forgot Password?" dengan teks dari JSON_Config (forgot_password field)
8. THE Hero_Login SHALL menyediakan button "Log in" dengan teks dari JSON_Config (text_button field) dan styling primary blue
9. THE Hero_Login SHALL menyediakan button "Sign Up" dengan styling secondary white
10. THE Hero_Login SHALL mengambil semua konfigurasi dari JSON_Config dengan struktur hero_section_login.Login
11. THE Hero_Login SHALL menggunakan Tailwind CSS dengan prefix 'lp-' untuk styling

### Requirement 3: Hero Section Layout

**User Story:** Sebagai developer, saya ingin Hero Section yang menggabungkan Hero Picture dan Hero Login dalam layout yang responsif, sehingga tampilan optimal di berbagai ukuran layar.

#### Acceptance Criteria

1. THE Hero_Section SHALL menampilkan Hero_Picture di sisi kiri
2. THE Hero_Section SHALL menampilkan Hero_Login di sisi kanan
3. THE Hero_Section SHALL menggunakan layout yang responsif untuk mobile dan desktop
4. WHEN viewport width kurang dari breakpoint mobile, THE Hero_Section SHALL menampilkan Hero_Picture dan Hero_Login secara vertikal
5. THE Hero_Section SHALL menggunakan Tailwind CSS dengan prefix 'lp-' untuk styling

### Requirement 4: Navbar Component

**User Story:** Sebagai developer, saya ingin membuat Navbar component yang dapat menjadi sticky setelah hero section di-scroll, sehingga navigasi selalu accessible bagi user.

#### Acceptance Criteria

1. THE Navbar SHALL menampilkan logo dari JSON_Config dengan struktur navbar_section.Navbar.logo
2. THE Navbar SHALL menampilkan menu items dari JSON_Config: our_service, our_clients, news, contact_us, faq
3. THE Navbar SHALL menampilkan language selector dengan pilihan: ID (Bahasa), EN (English), 中文 (Chinese)
4. WHEN user scroll melewati Hero_Section, THE Navbar SHALL menjadi fixed di bagian atas viewport
5. WHEN user scroll kembali ke atas Hero_Section, THE Navbar SHALL kembali ke posisi normal
6. THE Navbar SHALL menampilkan button "Login" dan "Register" dengan teks dari JSON_Config
7. THE Navbar SHALL menggunakan Tailwind CSS dengan prefix 'lp-' untuk styling
8. WHEN Navbar menjadi sticky, THE System SHALL menggunakan GSAP untuk animasi transisi

### Requirement 5: Multi-Language Support

**User Story:** Sebagai developer, saya ingin sistem mendukung multiple bahasa, sehingga konten dapat ditampilkan dalam bahasa yang dipilih user.

#### Acceptance Criteria

1. THE System SHALL mendukung 3 bahasa: Bahasa Indonesia, English, dan Chinese
2. THE System SHALL menyimpan selected language di state atau localStorage
3. WHEN user memilih bahasa dari language selector, THE System SHALL mengupdate semua teks di halaman sesuai bahasa yang dipilih
4. THE System SHALL mengambil teks untuk setiap bahasa dari JSON_Config dengan struktur textData.Bahasa, textData.English, textData.Chinese
5. THE System SHALL menggunakan selected language sebagai key untuk mengambil teks yang sesuai dari JSON_Config
6. WHEN JSON_Config tidak memiliki teks untuk bahasa yang dipilih, THE System SHALL menggunakan bahasa default (Bahasa Indonesia)
7. THE System SHALL menyimpan pilihan bahasa user di localStorage dengan key "selectedLanguage"

### Requirement 6: JSON Configuration System

**User Story:** Sebagai developer, saya ingin semua komponen dapat dikonfigurasi melalui JSON dengan struktur yang konsisten, sehingga saya dapat mengubah konten tanpa perlu mengubah code komponen.

#### Acceptance Criteria

1. THE System SHALL menyediakan JSON_Config dengan struktur yang sesuai dengan contoh data yang diberikan
2. THE System SHALL membaca konfigurasi dari JSON_Config atau localStorage saat komponen di-render
3. WHEN JSON_Config berisi data gambar dengan struktur fileData.fileUrl, THE System SHALL menggunakan URL gambar tersebut
4. WHEN JSON_Config berisi data teks dengan struktur textData, THE System SHALL menampilkan teks sesuai bahasa yang dipilih
5. WHEN JSON_Config berisi data icon dengan struktur fileData, THE System SHALL menampilkan icon sesuai konfigurasi
6. THE System SHALL memvalidasi struktur JSON_Config sebelum digunakan
7. IF JSON_Config tidak valid atau tidak tersedia, THEN THE System SHALL menggunakan default values
8. THE System SHALL menyimpan JSON_Config di localStorage dengan key yang sesuai untuk setiap section

### Requirement 7: Tailwind CSS Configuration

**User Story:** Sebagai developer, saya ingin menggunakan Tailwind CSS dengan prefix 'lp-' untuk semua styling, sehingga tidak terjadi konflik class names saat di-copy ke project lain.

#### Acceptance Criteria

1. THE System SHALL mengkonfigurasi Tailwind CSS dengan prefix 'lp-'
2. THE System SHALL menggunakan prefix 'lp-' untuk semua utility classes
3. WHEN komponen di-render, THE System SHALL menerapkan classes dengan format 'lp-{utility}'
4. THE System SHALL menyediakan custom Tailwind configuration untuk colors, spacing, dan typography
5. THE System SHALL menggunakan Tailwind CSS untuk responsive design

### Requirement 8: GSAP Animation Integration

**User Story:** Sebagai developer, saya ingin mengintegrasikan GSAP untuk animasi komponen, sehingga landing page memiliki interaksi yang smooth dan menarik.

#### Acceptance Criteria

1. THE System SHALL menggunakan GSAP untuk animasi floating labels di Hero_Picture
2. THE System SHALL menggunakan GSAP untuk animasi transisi Navbar menjadi sticky
3. WHEN komponen pertama kali di-render, THE System SHALL menjalankan entrance animations menggunakan GSAP
4. THE System SHALL menyediakan default animation settings untuk setiap komponen

### Requirement 9: Component Reusability

**User Story:** Sebagai developer, saya ingin semua komponen bersifat reusable dan plug-and-play, sehingga dapat dengan mudah di-copy ke project lain tanpa dependencies yang kompleks.

#### Acceptance Criteria

1. THE System SHALL membuat setiap komponen sebagai independent module
2. THE System SHALL meminimalkan dependencies antar komponen
3. WHEN komponen di-copy ke project lain, THE System SHALL tetap berfungsi dengan hanya menyediakan JSON_Config
4. THE System SHALL menyediakan dokumentasi untuk setiap komponen
5. THE System SHALL menyediakan contoh JSON_Config untuk setiap komponen

### Requirement 10: Next.js Pages Router Implementation

**User Story:** Sebagai developer, saya ingin menggunakan Next.js 13 dengan Pages Router, sehingga project kompatibel dengan struktur routing yang familiar.

#### Acceptance Criteria

1. THE System SHALL menggunakan Next.js 13 dengan Pages Router
2. THE System SHALL membuat page untuk menampilkan landing page components
3. THE System SHALL menggunakan Next.js Image component untuk optimasi gambar
4. THE System SHALL menggunakan Next.js built-in CSS support untuk Tailwind
5. THE System SHALL menyediakan proper page structure dengan _app.js dan _document.js

### Requirement 11: Dummy Image Handling

**User Story:** Sebagai developer, saya ingin sistem dapat menggunakan gambar dummy ketika gambar asli tidak dapat diakses, sehingga development dapat berjalan tanpa hambatan.

#### Acceptance Criteria

1. WHEN gambar dari JSON_Config tidak dapat diakses, THE System SHALL menggunakan placeholder image service
2. THE System SHALL menggunakan service seperti placeholder.com atau unsplash untuk dummy images
3. THE System SHALL menyediakan fallback image untuk setiap tipe konten (building, icon, logo)
4. THE System SHALL menampilkan alt text yang sesuai untuk setiap gambar dummy
5. THE System SHALL mempertahankan aspect ratio yang sama dengan gambar asli
