
<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| GoJak TechOps - Framework Lab
|--------------------------------------------------------------------------
|
| Tahap ini hanya membangun kerangka UI.
| Belum ada koneksi database, autentikasi,
| maupun operasi perubahan data.
|
*/

Route::redirect('/', '/dashboard');

Route::view('/dashboard', 'pages.dashboard')
    ->name('dashboard');

Route::view('/computers', 'pages.placeholder', [
    'pageTitle' => 'Komputer',
    'pageDescription' => 'Inventaris dan informasi perangkat komputer.',
])->name('computers.index');

Route::view('/printers', 'pages.placeholder', [
    'pageTitle' => 'Printer',
    'pageDescription' => 'Inventaris dan informasi perangkat printer.',
])->name('printers.index');

Route::view('/maintenance', 'pages.placeholder', [
    'pageTitle' => 'Maintenance',
    'pageDescription' => 'Riwayat perawatan dan perbaikan perangkat.',
])->name('maintenance.index');

Route::view('/users', 'pages.placeholder', [
    'pageTitle' => 'Pengguna',
    'pageDescription' => 'Informasi dan pengelolaan pengguna aplikasi.',
])->name('users.index');

Route::view('/scan-history', 'pages.placeholder', [
    'pageTitle' => 'Scan History',
    'pageDescription' => 'Riwayat pemindaian spesifikasi perangkat.',
])->name('scan-history.index');

Route::view('/evaluation', 'pages.placeholder', [
    'pageTitle' => 'Evaluasi',
    'pageDescription' => 'Evaluasi kelayakan perangkat berdasarkan standar GoJak.',
])->name('evaluation.index');

Route::view('/ink-requests', 'pages.placeholder', [
    'pageTitle' => 'Pengajuan Tinta',
    'pageDescription' => 'Perhitungan kebutuhan dan tahapan pengadaan tinta.',
])->name('ink-requests.index');
