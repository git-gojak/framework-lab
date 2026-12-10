
# Standar UI/UX GoJak Framework Lab

## 1. Tujuan

Dokumen ini menetapkan standar UI/UX untuk seluruh implementasi GoJak TechOps di repository Framework Lab.

Standar ini berlaku untuk:

- Laravel
- Next.js
- React
- Vue

Tujuannya adalah memastikan seluruh aplikasi memiliki tampilan, pola interaksi, dan pengalaman pengguna yang konsisten.

Perbedaan framework tidak boleh menyebabkan perbedaan desain atau perilaku aplikasi.

## 2. Prinsip Utama

### 2.1 Consistency

Seluruh halaman menggunakan sistem desain yang sama.

### 2.2 Reusability

Komponen yang memiliki fungsi sama harus menggunakan implementasi komponen reusable.

### 2.3 Simplicity

Antarmuka harus sederhana, jelas, tidak berlebihan, dan mudah dipahami.

### 2.4 Responsiveness

Aplikasi harus nyaman digunakan melalui desktop, laptop, dan HP.

### 2.5 Maintainability

Perubahan desain harus dapat dilakukan melalui design tokens atau komponen bersama, bukan dengan menambahkan CSS override di banyak halaman.

### 2.6 Accessibility

Kontrol harus mudah dikenali, memiliki kontras yang cukup, dan dapat digunakan dengan keyboard maupun layar sentuh.

## 3. Sumber Standar Desain

Folder `design-system/` merupakan sumber acuan desain bersama.

File utama:

- `design-tokens.css`: nilai dasar desain.
- `ui-guidelines.md`: aturan visual dan penggunaan desain.
- `component-catalog.md`: daftar komponen dan tanggung jawabnya.
- `responsive-rules.md`: aturan layout dan responsivitas.

Semua framework harus menerjemahkan standar ini ke teknologi masing-masing.

## 4. Design Foundations

Standar dasar mencakup:

- Color palette
- Typography
- Spacing
- Sizing
- Border radius
- Border
- Shadow
- Icon
- Focus state
- Transition

Gunakan design tokens yang sudah ditetapkan.

Jangan membuat nilai baru apabila token yang sesuai sudah tersedia.

## 5. Application Layout

Setiap aplikasi harus memiliki struktur utama:

1. Application shell
2. Sidebar
3. Topbar
4. Main content
5. Page header
6. Navigation
7. Responsive navigation

Seluruh halaman menggunakan application shell yang sama.

## 6. Component Hierarchy

Komponen dibagi menjadi lima tingkat:

1. Foundation: warna, ukuran, tipografi, ikon.
2. Primitive: button, input, badge, card.
3. Composite: data table, search bar, filter panel, form section.
4. Layout: sidebar, topbar, navigation, page container.
5. Page: dashboard, komputer, printer, maintenance, dan modul lain.

Komponen pada tingkat lebih tinggi harus menggunakan komponen tingkat lebih rendah jika sesuai.

## 7. Navigation

Desktop:

- Sidebar menjadi navigasi utama.
- Topbar menampilkan identitas aplikasi dan kontrol yang relevan.
- Konten utama tidak tertutup sidebar.

Mobile portrait:

- Navigasi bawah digunakan sesuai rancangan navigasi bersama.
- Konten utama tidak tertutup navigasi bawah.
- Kontrol penting tetap mudah dijangkau.

Mobile landscape:

- Navigasi harus tetap dapat diakses.
- Sidebar dapat menggunakan pola navigasi desktop yang disesuaikan.
- Jangan menghilangkan menu penting.

## 8. Page Structure

Halaman standar memiliki:

- Page title
- Description jika diperlukan
- Primary action
- Summary atau statistik jika relevan
- Search dan filter jika diperlukan
- Main content
- Pagination jika diperlukan

Jangan menambahkan elemen dekoratif yang tidak memiliki fungsi.

## 9. Interaction Standards

Komponen interaktif harus memiliki state yang jelas:

- Default
- Hover
- Focus
- Active
- Disabled
- Loading
- Error
- Success

Aksi penting harus memberikan feedback kepada pengguna.

Aksi yang mengubah data harus memiliki validasi dan konfirmasi yang sesuai.

## 10. Data Presentation

Data harus ditampilkan secara konsisten melalui:

- Data table
- Summary card
- Status badge
- Detail view
- Empty state
- Loading state
- Error state

Informasi penting tidak boleh hanya dibedakan melalui warna.

## 11. Forms

Form harus memiliki:

- Label yang jelas
- Input yang sesuai
- Validasi
- Pesan kesalahan
- Status loading saat penyimpanan
- Feedback keberhasilan atau kegagalan

Gunakan pola form yang sama di seluruh modul.

## 12. Modal and Dialog

Modal digunakan untuk tindakan yang membutuhkan fokus khusus.

Modal harus memiliki:

- Judul
- Konten
- Tombol aksi
- Tombol penutupan
- Penanganan keyboard
- Responsive sizing

Jangan menggunakan modal untuk semua jenis informasi.

## 13. Responsive Requirements

Seluruh halaman wajib diuji pada:

- Desktop
- Laptop
- Mobile portrait
- Mobile landscape

Tidak boleh terdapat:

- Konten terpotong
- Tombol tidak dapat dijangkau
- Navigasi yang tertutup
- Modal keluar dari layar
- Horizontal overflow yang tidak diperlukan

## 14. CSS Governance

- Gunakan design tokens.
- Gunakan komponen reusable.
- Hindari CSS per halaman.
- Hindari duplicate selectors.
- Hindari cascade override berulang.
- Hindari inline styling yang tidak diperlukan.
- Jangan menambah stylesheet baru jika struktur yang tersedia sudah mencukupi.

## 15. Framework Equivalence

Setiap komponen dan halaman yang sama pada empat framework harus mempunyai:

- Struktur visual yang setara.
- Ukuran dan jarak yang setara.
- Warna dan tipografi yang setara.
- Responsivitas yang setara.
- Perilaku interaksi yang setara.

## 16. Change Management

Setiap perubahan standar desain harus:

1. Memperbarui dokumen design system.
2. Memperbarui design tokens jika diperlukan.
3. Memperbarui komponen terkait.
4. Diterapkan ke seluruh framework.
5. Diuji pada ukuran layar yang relevan.

Jangan membiarkan satu framework menggunakan standar desain lama.

## 17. Definition of Done

UI/UX dianggap selesai apabila:

- Sesuai design system.
- Tidak memiliki CSS duplikat yang tidak diperlukan.
- Tidak memiliki override berlapis.
- Responsif di desktop dan HP.
- Komponen memiliki state yang benar.
- Navigasi konsisten.
- Tampilan empat framework dapat dibandingkan secara adil.
