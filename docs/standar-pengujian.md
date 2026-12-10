Standar Pengujian Framework Lab GoJak

1. Tujuan

Menilai dan membandingkan kemampuan Laravel, Next.js, React, dan Vue dalam membangun aplikasi inventaris dan operasional TI.

2. Prinsip Pengujian

- Seluruh implementasi menggunakan spesifikasi aplikasi yang sama.
- Seluruh implementasi menggunakan dataset latihan yang sama.
- Pengujian dilakukan pada lingkungan dan kondisi yang setara.
- Tidak menggunakan database produksi.
- Setiap hasil pengujian harus dicatat dan dapat diulang.

3. Parameter Pengujian

A. Performa

- Waktu pemuatan halaman.
- Waktu respons API.
- Waktu pemrosesan data.
- Kemampuan menangani permintaan bersamaan.

B. Penggunaan Sumber Daya

- Penggunaan CPU.
- Penggunaan RAM.
- Penggunaan penyimpanan.
- Kebutuhan proses server.

C. Keamanan

- Autentikasi dan otorisasi.
- Perlindungan kredensial.
- Validasi dan sanitasi input.
- Perlindungan terhadap SQL Injection dan XSS.
- Pengelolaan sesi pengguna.

D. Stabilitas

- Konsistensi hasil pemrosesan.
- Penanganan kesalahan.
- Ketahanan terhadap beban.
- Kestabilan koneksi database.

E. Kemudahan Pengembangan

- Struktur kode.
- Kemudahan implementasi fitur.
- Ketersediaan dokumentasi.
- Kemudahan debugging.
- Kemudahan pemeliharaan.

F. Kompatibilitas

- PostgreSQL melalui Neon.
- Browser desktop.
- Browser perangkat HP.
- Tampilan responsif.

4. Metode Pengujian

1. Gunakan data dan skenario pengujian yang sama.
2. Jalankan setiap implementasi secara terpisah.
3. Lakukan pengujian berulang.
4. Catat hasil pengukuran.
5. Bandingkan hasil berdasarkan parameter yang sama.

5. Penilaian

Setiap parameter diberi nilai 1–10.

Nilai akhir dihitung dari rata-rata seluruh parameter dengan bobot yang sama pada tahap awal.

Data pengukuran mentah tetap disimpan agar hasil penilaian dapat diperiksa kembali.

6. Format Hasil Pengujian

Setiap pengujian mencatat:

- Nama framework.
- Versi framework.
- Tanggal pengujian.
- Lingkungan pengujian.
- Skenario pengujian.
- Hasil pengukuran.
- Catatan kendala.

7. Ketentuan

- Tidak mengubah struktur database selama pengujian tanpa persetujuan.
- Tidak mengubah dataset awal secara sepihak.
- Tidak menguji aplikasi produksi.
- Perbedaan arsitektur antarframework harus dicatat.
- Hasil pengujian harus berdasarkan pengukuran, bukan asumsi.

8. Hasil Akhir

Menghasilkan perbandingan objektif untuk menentukan framework yang paling sesuai bagi pengembangan aplikasi GoJak TechOps.
