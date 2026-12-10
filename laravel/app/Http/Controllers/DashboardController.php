
<?php

namespace App\Http\Controllers;

use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Throwable;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $connected = false;
        $error = null;

        $stats = [
            'computers' => 0,
            'computers_new' => 0,
            'computers_archived' => 0,
            'printers' => 0,
            'printers_new' => 0,
            'printers_archived' => 0,
            'maintenance' => 0,
            'care' => 0,
            'repair' => 0,
        ];

        $units = collect();
        $activities = collect();
        $schedules = collect();

        $conditions = [
            'Baik' => ['computers' => 0, 'printers' => 0],
            'Perlu Perhatian' => ['computers' => 0, 'printers' => 0],
            'Rusak' => ['computers' => 0, 'printers' => 0],
            'Belum Ada Data Kondisi' => ['computers' => 0, 'printers' => 0],
        ];

        // Periksa koneksi secara terpisah agar kegagalan query
        // tidak keliru dilaporkan sebagai database terputus.
        try {
            DB::connection()->getPdo();
            $connected = true;
        } catch (Throwable $exception) {
            $error = config('app.debug')
                ? $exception->getMessage()
                : 'Tidak dapat terhubung ke database Neon.';
        }

        if ($connected) {
            try {
                $year = now()->year;

                // Hanya gunakan view publik untuk identitas perangkat.
                $computers = DB::table('computers_public_data')
                    ->get([
                        'id',
                        'tahun',
                        'merek',
                        'model',
                        'pengguna',
                    ]);

                $printers = DB::table('printers_public_data')
                    ->get([
                        'id',
                        'ftp',
                        'unit',
                    ]);

                $stats['computers'] = $computers->count();
                $stats['computers_new'] = $computers
                    ->where('tahun', $year)
                    ->count();

                // Hitungan arsip tidak mengambil atau menampilkan identitas.
                $stats['computers_archived'] = DB::table('computers')
                    ->where(function ($query) {
                        $query->whereNotNull('archived_at')
                            ->orWhereRaw("LOWER(COALESCE(status, '')) = 'arsip'");
                    })
                    ->count();

                $stats['printers'] = $printers->count();
                $stats['printers_new'] = $printers->filter(
                    fn ($printer) => $printer->ftp
                        && Carbon::parse($printer->ftp)->year === $year
                )->count();

                $stats['printers_archived'] = DB::table('printers')
                    ->where(function ($query) {
                        $query->whereNotNull('archived_at')
                            ->orWhereRaw("LOWER(COALESCE(status, '')) = 'arsip'");
                    })
                    ->count();

                $stats['maintenance'] = DB::table('maintenance')->count();
                $stats['care'] = DB::table('maintenance')
                    ->whereRaw("LOWER(kegiatan) = 'perawatan'")
                    ->count();
                $stats['repair'] = DB::table('maintenance')
                    ->whereRaw("LOWER(kegiatan) = 'perbaikan'")
                    ->count();

                // Monitoring unit. Nama pengguna pada view sudah dimasking.
                $unitData = [];

                foreach ($computers as $computer) {
                    $unit = trim(explode('-', (string) $computer->pengguna, 2)[0]);
                    $unit = $unit !== '' ? mb_strtoupper($unit) : 'TANPA UNIT';

                    $unitData[$unit] ??= [
                        'name' => $unit,
                        'computers' => 0,
                        'printers' => 0,
                    ];

                    $unitData[$unit]['computers']++;
                }

                foreach ($printers as $printer) {
                    $unit = trim((string) $printer->unit);
                    $unit = $unit !== '' ? mb_strtoupper($unit) : 'TANPA UNIT';

                    $unitData[$unit] ??= [
                        'name' => $unit,
                        'computers' => 0,
                        'printers' => 0,
                    ];

                    $unitData[$unit]['printers']++;
                }

                $units = collect(array_values($unitData))
                    ->sortBy('name')
                    ->values();

                // Riwayat maintenance hanya dari view publik.
                // Tidak ada JOIN ke tabel mentah dan tidak ada fallback
                // ke nama atau serial asli.
                $maintenanceRows = DB::table('maintenance_public_data')
                    ->orderByRaw('tanggal DESC NULLS LAST')
                    ->orderByDesc('created_at')
                    ->get([
                        'id',
                        'computer_id',
                        'printer_id',
                        'tanggal',
                        'jenis_aset',
                        'nama_aset',
                        'serial',
                        'kegiatan',
                        'kondisi',
                        'jadwal',
                        'created_at',
                    ])
                    ->map(function ($row) {
                        $row->nama_perangkat = $row->nama_aset ?: 'Perangkat';
                        $row->merek = '';
                        $row->model = '';

                        return $row;
                    });

                $activities = $maintenanceRows
                    ->take(25)
                    ->values();

                // Jadwal terbaru untuk setiap perangkat.
                $latestCare = $maintenanceRows
                    ->filter(
                        fn ($row) => mb_strtolower((string) $row->kegiatan)
                            === 'perawatan'
                    )
                    ->unique(function ($row) {
                        return $row->computer_id
                            ? 'computer-'.$row->computer_id
                            : ($row->printer_id
                                ? 'printer-'.$row->printer_id
                                : 'asset-'.$row->serial);
                    })
                    ->filter(fn ($row) => !empty($row->jadwal))
                    ->map(function ($row) {
                        $date = Carbon::parse($row->jadwal)->startOfDay();

                        $row->schedule_status = $date->isBefore(now()->startOfDay())
                            ? 'overdue'
                            : ($date->lte(now()->addDays(30)->startOfDay())
                                ? 'soon'
                                : 'upcoming');

                        return $row;
                    });

                $schedules = $latestCare
                    ->sortBy('jadwal')
                    ->values();

                // Kondisi maintenance terakhir per perangkat.
                $latestByDevice = $maintenanceRows->unique(function ($row) {
                    return $row->computer_id
                        ? 'computer-'.$row->computer_id
                        : ($row->printer_id
                            ? 'printer-'.$row->printer_id
                            : 'asset-'.$row->serial);
                });

                $conditionMap = [];

                foreach ($latestByDevice as $row) {
                    if ($row->computer_id) {
                        $conditionMap['computer-'.$row->computer_id] = $row->kondisi;
                    } elseif ($row->printer_id) {
                        $conditionMap['printer-'.$row->printer_id] = $row->kondisi;
                    }
                }

                foreach ($computers as $computer) {
                    $condition = $conditionMap['computer-'.$computer->id] ?? null;
                    $this->countCondition($conditions, 'computers', $condition);
                }

                foreach ($printers as $printer) {
                    $condition = $conditionMap['printer-'.$printer->id] ?? null;
                    $this->countCondition($conditions, 'printers', $condition);
                }
            } catch (Throwable $exception) {
                // Koneksi tetap ditandai aktif. Yang gagal adalah pemuatan data.
                $error = config('app.debug')
                    ? $exception->getMessage()
                    : 'Data Dashboard gagal dimuat. Periksa struktur view dan query database.';
            }
        }

        $activitiesPage = $this->paginateCollection(
            $activities,
            $request,
            'activity_page'
        );

        $schedulesPage = $this->paginateCollection(
            $schedules,
            $request,
            'schedule_page'
        );

        return view('dashboard.index', [
            'stats' => $stats,
            'units' => $units,
            'activities' => $activitiesPage,
            'schedules' => $schedulesPage,
            'conditions' => $conditions,
            'connected' => $connected,
            'error' => $error,
        ]);
    }

    private function countCondition(
        array &$conditions,
        string $type,
        ?string $condition
    ): void {
        $condition = trim((string) $condition);

        if ($condition === '') {
            $conditions['Belum Ada Data Kondisi'][$type]++;
            return;
        }

        $matched = collect(['Baik', 'Perlu Perhatian', 'Rusak'])
            ->first(
                fn ($value) => mb_strtolower($value)
                    === mb_strtolower($condition)
            );

        if ($matched) {
            $conditions[$matched][$type]++;
        } else {
            $conditions['Belum Ada Data Kondisi'][$type]++;
        }
    }

    private function paginateCollection(
        Collection $items,
        Request $request,
        string $pageName
    ): LengthAwarePaginator {
        $perPage = 5;

        $page = max(
            1,
            LengthAwarePaginator::resolveCurrentPage($pageName)
        );

        return new LengthAwarePaginator(
            $items->slice(($page - 1) * $perPage, $perPage)->values(),
            $items->count(),
            $perPage,
            $page,
            [
                'path' => $request->getPathInfo(),
                'query' => $request->query(),
                'pageName' => $pageName,
            ]
        );
    }
}
