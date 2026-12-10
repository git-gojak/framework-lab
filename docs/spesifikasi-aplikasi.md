
# Spesifikasi Aplikasi Framework Lab GoJak

## 1. Tujuan Proyek

Framework Lab GoJak merupakan proyek pengujian dan perbandingan beberapa framework pengembangan aplikasi web dengan menggunakan satu studi kasus yang sama, yaitu aplikasi inventaris dan operasional teknologi informasi GoJak TechOps.

Tujuan proyek ini adalah mengetahui perbedaan kemampuan, performa, keamanan, kemudahan pengembangan, dan pemeliharaan dari setiap framework melalui implementasi aplikasi yang memiliki spesifikasi, aturan bisnis, dan data awal yang sama.

## 2. Framework yang Dibandingkan

Proyek ini menggunakan empat implementasi:

1. Laravel
2. Next.js
3. React
4. Vue

Seluruh implementasi ditempatkan dalam satu repository GitHub dengan direktori terpisah untuk setiap framework.

Struktur direktori yang direncanakan:

```text
framework-lab/
├── docs/
│   ├── spesifikasi-aplikasi.md
│   ├── standar-pengujian.md
│   └── skenario-pengujian.md
├── laravel/
├── nextjs/
├── react/
├── vue/
└── README.md
```

## 3. Database Pengujian

Seluruh implementasi menggunakan Neon PostgreSQL.

Ketentuan database:

- Project Neon: GoJak.
- Branch latihan: `inventory-lab`.
- Database: `neondb`.
- Setiap implementasi menggunakan database latihan yang sama.
- Dataset awal harus sama untuk seluruh implementasi.
- Struktur tabel, relasi, constraint, dan view yang relevan harus digunakan secara konsisten.
- Database produksi GoJak tidak boleh disentuh.
- Branch `gojak-migration-staging` tidak boleh diubah.
- Perubahan struktur maupun data database harus mendapatkan persetujuan terlebih dahulu.

Pengujian dilakukan dengan membaca data yang sama agar hasil perbandingan tidak dipengaruhi oleh perbedaan dataset.

## 4. Modul Aplikasi

Setiap implementasi harus menyediakan modul dan fungsi bisnis yang setara.

### 4.1 Dashboard

Menampilkan ringkasan kondisi inventaris dan aktivitas operasional, antara lain:

- Jumlah komputer.
- Jumlah printer.
- Ringkasan kondisi perangkat.
- Aktivitas terbaru.
- Ringkasan maintenance.

### 4.2 Komputer

Mengelola dan menampilkan inventaris komputer dengan informasi:

- Tahun.
- Nama komputer.
- Merek dan model.
- Serial number.
- CPU.
- Core dan thread.
- RAM.
- Storage.
- GPU.
- Sistem operasi.
- Pengguna.
- Riwayat pemindaian.
- Status perangkat.

### 4.3 Printer

Mengelola dan menampilkan inventaris printer dengan informasi:

- Serial number.
- Unit.
- Merek dan model.
- Jenis tinta.
- Tanggal FTP.
- Informasi MP.
- Status perangkat.

### 4.4 Maintenance

Menampilkan riwayat perawatan dan perbaikan perangkat.

Informasi yang digunakan mencakup:

- Tanggal.
- Jenis aset.
- Nama aset.
- Serial number.
- Kegiatan.
- Kondisi.
- Keterangan.
- Refill.
- Teknisi.
- Jadwal berikutnya.

Maintenance bersifat append-only. Riwayat yang sudah tercatat tidak boleh diubah atau dihapus melalui fungsi aplikasi biasa.

### 4.5 Pengguna

Menampilkan dan mengelola informasi pengguna serta hak akses aplikasi sesuai rancangan autentikasi yang telah disepakati.

### 4.6 Scan History

Menampilkan riwayat pemindaian spesifikasi komputer, termasuk:

- Identitas perangkat.
- Waktu pemindaian.
- Pengguna yang melakukan pemindaian.
- Data sebelumnya.
- Data hasil pemindaian.
- Perubahan yang terdeteksi.

### 4.7 Evaluasi

Melakukan evaluasi kelayakan perangkat berdasarkan standar evaluasi yang sama pada seluruh implementasi.

Evaluasi dilakukan terhadap komponen dan kondisi perangkat tanpa mengubah data inventaris.

### 4.8 Pengajuan Tinta

Menghitung kebutuhan pengadaan tinta printer berdasarkan jenis printer, kebutuhan tinta, tahapan pengadaan, dan harga yang telah ditetapkan.

Hasil perhitungan harus konsisten pada seluruh implementasi.

## 5. Standar Kesetaraan Implementasi

Untuk menjaga keadilan pengujian, seluruh implementasi wajib mengikuti ketentuan berikut:

1. Menggunakan spesifikasi aplikasi yang sama.
2. Menggunakan database dan dataset awal yang sama.
3. Menggunakan aturan bisnis yang sama.
4. Menggunakan pembatasan akses yang sama.
5. Menghasilkan informasi dan perhitungan yang sama.
6. Mengikuti skenario pengujian yang sama.
7. Menggunakan ukuran dan kondisi perangkat pengujian yang setara.
8. Tidak menambahkan fitur khusus yang dapat memberikan keuntungan tidak adil kepada salah satu framework.

Perbedaan cara implementasi diperbolehkan selama hasil dan perilaku aplikasi tetap setara.

## 6. Arsitektur Implementasi

Arsitektur setiap framework:

- **Laravel:** framework full-stack dengan backend dan tampilan aplikasi dalam satu ekosistem.
- **Next.js:** framework React dengan dukungan rendering dan kemampuan full-stack.
- **React:** implementasi frontend dengan backend API yang ditentukan secara konsisten.
- **Vue:** implementasi frontend dengan backend API yang ditentukan secara konsisten.

Perbedaan arsitektur, kebutuhan runtime, dan dependensi harus dicatat sebagai bagian dari hasil pengujian.

## 7. Standar Antarmuka

Seluruh aplikasi harus memiliki pengalaman penggunaan yang setara.

Ketentuan:

- Mendukung desktop dan perangkat seluler.
- Memiliki navigasi dan struktur modul yang setara.
- Menampilkan informasi dengan susunan yang konsisten.
- Memiliki perilaku tabel, pencarian, filter, formulir, dan modal yang setara.
- Memperhatikan responsivitas dan kemudahan penggunaan.
- Tidak mengorbankan fungsi aplikasi hanya demi tampilan.

## 8. Keamanan dan Hak Akses

Seluruh implementasi harus menerapkan pembatasan akses yang setara.

Ketentuan:

- Akses publik hanya dapat melihat informasi yang memang diperbolehkan.
- Fungsi administrasi memerlukan autentikasi.
- Informasi sensitif harus dilindungi.
- Pembatasan data publik harus mengikuti aturan yang sama.
- Kredensial database tidak boleh dimasukkan ke repository.
- File konfigurasi rahasia harus berada di lingkungan lokal atau konfigurasi rahasia yang sesuai.
- Operasi yang mengubah data harus memiliki pemeriksaan otorisasi.

Detail autentikasi harus diselaraskan dengan rancangan yang disetujui sebelum implementasi setiap framework.

## 9. Parameter Perbandingan

Setiap framework akan dibandingkan berdasarkan:

1. Kecepatan pemuatan aplikasi.
2. Performa operasi dan pengolahan data.
3. Penggunaan memori dan sumber daya.
4. Keamanan.
5. Stabilitas.
6. Kemudahan pengembangan.
7. Kemudahan pemeliharaan.
8. Integrasi dengan PostgreSQL.
9. Responsivitas antarmuka.
10. Kompleksitas arsitektur dan dependensi.

Penilaian mengikuti dokumen `standar-pengujian.md`.

## 10. Tahapan Pengerjaan

Urutan pengerjaan proyek:

1. Menetapkan spesifikasi aplikasi.
2. Menetapkan standar dan skenario pengujian.
3. Memastikan struktur database latihan.
4. Menyelesaikan implementasi Laravel.
5. Membangun implementasi Next.js.
6. Membangun implementasi React.
7. Membangun implementasi Vue.
8. Melakukan pengujian seluruh implementasi.
9. Membandingkan hasil pengujian.
10. Menyusun kesimpulan dan rekomendasi.

Laravel menjadi implementasi pertama dan acuan awal untuk menyamakan fungsi serta perilaku aplikasi.

## 11. Batasan Proyek

- Repository produksi GoJak tidak boleh diubah.
- Database produksi GoJak tidak boleh diubah.
- Branch latihan tidak boleh diubah tanpa persetujuan.
- Tidak boleh menggunakan data produksi sebagai data pengujian tambahan.
- Tidak boleh menyimpan kredensial atau rahasia di GitHub.
- Tidak boleh mengubah spesifikasi atau standar pengujian secara sepihak.
- Semua perubahan harus tetap berada dalam lingkup Framework Lab.

## 12. Hasil Akhir yang Diharapkan

Proyek menghasilkan empat aplikasi dengan fungsi dan data yang setara, disertai hasil pengujian yang dapat digunakan untuk membandingkan Laravel, Next.js, React, dan Vue secara objektif.

Hasil akhir berupa:

- Source code setiap implementasi.
- Dokumentasi arsitektur.
- Hasil pengujian.
- Perbandingan performa.
- Evaluasi kelebihan dan kekurangan.
- Kesimpulan framework yang paling sesuai untuk kebutuhan GoJak TechOps.
