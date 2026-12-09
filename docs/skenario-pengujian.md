Skenario Pengujian Framework Lab GoJak

1. Tujuan

Menetapkan skenario pengujian yang sama untuk Laravel, Next.js, React, dan Vue.

2. Pengujian Dashboard

- Membuka dashboard.
- Memuat ringkasan jumlah komputer dan printer.
- Memuat ringkasan maintenance.
- Mengukur waktu pemuatan data.

3. Pengujian Inventaris Komputer

- Menampilkan daftar komputer.
- Melihat detail komputer.
- Mencari komputer berdasarkan nama atau serial.
- Melakukan penambahan data.
- Mengubah data.
- Mengarsipkan data.

4. Pengujian Inventaris Printer

- Menampilkan daftar printer.
- Melihat detail printer.
- Mencari printer berdasarkan serial.
- Menambahkan printer.
- Mengubah data printer.
- Mengarsipkan printer.

5. Pengujian Maintenance

- Menampilkan riwayat maintenance.
- Melihat detail riwayat.
- Menambahkan catatan perawatan.
- Menambahkan catatan perbaikan.
- Memeriksa keterkaitan catatan dengan perangkat.

6. Pengujian Pengguna dan Hak Akses

- Melakukan autentikasi.
- Mengakses halaman sesuai hak akses.
- Memastikan pengguna tanpa izin tidak dapat melakukan tindakan administratif.
- Menguji proses keluar dari aplikasi.

7. Pengujian Scan History

- Menampilkan riwayat pemindaian.
- Melihat detail riwayat.
- Memeriksa konsistensi data perangkat.

8. Pengujian Evaluasi

- Memproses evaluasi perangkat.
- Memeriksa kesesuaian hasil dengan standar evaluasi.
- Memastikan proses evaluasi tidak mengubah data inventaris.

9. Pengujian Pengajuan Tinta

- Menghitung kebutuhan tinta.
- Memeriksa perhitungan biaya.
- Membandingkan hasil perhitungan antarimplementasi.

10. Pengujian Antarmuka

- Menguji tampilan desktop.
- Menguji tampilan HP dalam posisi portrait.
- Menguji tampilan HP dalam posisi landscape.
- Menguji navigasi dan interaksi pengguna.

11. Pengujian Keamanan

- Menguji validasi input.
- Menguji pembatasan akses.
- Menguji perlindungan data sensitif.
- Memastikan kredensial tidak terekspos.

12. Ketentuan Pelaksanaan

- Gunakan database latihan Neon branch inventory-lab.
- Gunakan dataset awal yang sama.
- Pengujian tulis dilakukan hanya pada data latihan.
- Jangan mengubah data awal tanpa pencatatan.
- Setiap skenario dijalankan dengan prosedur yang setara.
- Catat hasil, waktu, dan kendala setiap pengujian.

13. Status

Skenario ini menjadi acuan pengujian seluruh implementasi framework.
