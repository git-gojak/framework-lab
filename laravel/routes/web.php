
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;

/*
|--------------------------------------------------------------------------
| GoJak TechOps - Framework Lab
|--------------------------------------------------------------------------
|
| Tahap ini membangun kerangka UI dan modul inventaris.
| Database menggunakan Neon database latihan.
|
*/

Route::redirect('/', '/dashboard');

Route::get('/dashboard', [DashboardController::class, 'index'])
    ->name('dashboard');

Route::get('/computers', [ComputerController::class, 'index'])
    ->name('computers.index');

Route::get('/printers', [PrinterController::class, 'index'])
    ->name('printers.index');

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
