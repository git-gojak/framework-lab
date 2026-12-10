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

        try {
            DB::connection()->getPdo();
            $connected = true;

            $year = now()->year;

            $computers = DB::table('computers')
                ->whereNull('archived_at')
                ->whereRaw("LOWER(COALESCE(status, '')) <> 'arsip'")
                ->get([
                    'id', 'tahun', 'komputer', 'merek',
                    'model', 'serial', 'pengguna',
                ]);

            $printers = DB::table('printers')
                ->whereNull('archived_at')
                ->whereRaw("LOWER(COALESCE(status, '')) <> 'arsip'")
                ->get([
                    'id', 'ftp', 'unit', 'merek',
                    'model', 'serial',
                ]);

            $stats['computers'] = $computers->count();
            $stats['computers_new'] = $computers
                ->where('tahun', $year)->count();

            $stats['computers_archived'] = DB::table('computers')
                ->where(function ($query) {
                    $query->whereNotNull('archived_at')
                        ->orWhereRaw("LOWER(COALESCE(status, '')) = 'arsip'");
                })->count();

            $stats['printers'] = $printers->count();
            $stats['printers_new'] = $printers->filter(function ($printer) use ($year) {
                return $printer->ftp
                    && Carbon::parse($printer->ftp)->year === $year;
            })->count();

            $stats['printers_archived'] = DB::table('printers')
                ->where(function ($query) {
                    $query->whereNotNull('archived_at')
                        ->orWhereRaw("LOWER(COALESCE(status, '')) = 'arsip'");
                })->count();

            $stats['maintenance'] = DB::table('maintenance')->count();
            $stats['care'] = DB::table('maintenance')
                ->whereRaw("LOWER(kegiatan) = 'perawatan'")->count();
            $stats['repair'] = DB::table('maintenance')
                ->whereRaw("LOWER(kegiatan) = 'perbaikan'")->count();

            // Monitoring perangkat per unit.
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

            // Ambil riwayat maintenance beserta identitas perangkat.
            $maintenanceRows = DB::table('maintenance as m')
                ->leftJoin('computers as c', 'c.id', '=', 'm.computer_id')
                ->leftJoin('printers as p', 'p.id', '=', 'm.printer_id')
                ->selectRaw("
                    m.id,
                    m.computer_id,
                    m.printer_id,
                    m.tanggal,
                    m.kegiatan,
                    m.kondisi,
                    m.jadwal,
                    m.created_at,
                    CASE
                        WHEN m.computer_id IS NOT NULL THEN 'Komputer'
                        WHEN m.printer_id IS NOT NULL THEN 'Printer'
                        ELSE COALESCE(m.jenis_aset, 'Perangkat')
                    END AS jenis_aset,
                    COALESCE(
                        c.komputer_public, c.komputer,
                        p.model, m.nama_aset_public, m.nama_aset,
                        'Perangkat'
                    ) AS nama_perangkat,
                    COALESCE(
                        c.merek, p.merek, '-'
                    ) AS merek,
                    COALESCE(
                        c.model, p.model, '-'
                    ) AS model,
                    COALESCE(
                        c.serial_public, c.serial,
                        p.serial_public, p.serial,
                        m.serial_public, m.serial, '-'
                    ) AS serial
                ")
                ->orderByDesc('m.tanggal')
                ->orderByDesc('m.created_at')
                ->get();

            $activities = $maintenanceRows->take(25)->values();

            // Jadwal: hanya satu jadwal per perangkat,
            // berdasarkan catatan Perawatan terbaru.
            $latestCare = $maintenanceRows
                ->filter(fn ($row) => strtolower((string) $row->kegiatan) === 'perawatan')
                ->unique(function ($row) {
                    return $row->computer_id
                        ? 'computer-'.$row->computer_id
                        : ($row->printer_id
                            ? 'printer-'.$row->printer_id
                            : 'asset-'.$row->serial);
                })
                ->filter(fn ($row) => !empty($row->jadwal))
                ->map(function ($row) {
                    $row->schedule_status = Carbon::parse($row->jadwal)->startOfDay()
                        ->isBefore(now()->startOfDay())
                            ? 'overdue'
                            : (Carbon::parse($row->jadwal)->startOfDay()
                                ->lte(now()->addDays(30)->startOfDay())
                                    ? 'soon'
                                    : 'upcoming');

                    return $row;
                });

            $schedules = $latestCare
                ->sortBy('jadwal')
                ->values();

            // Kondisi terakhir untuk setiap perangkat aktif.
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
            $connected = false;
            $error = config('app.debug')
                ? $exception->getMessage()
                : 'Data Dashboard belum dapat dimuat. Periksa koneksi database.';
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
            ->first(fn ($value) => mb_strtolower($value) === mb_strtolower($condition));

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
            // Gunakan path relatif agar tetap di domain Codespaces.
            'path' => $request->getPathInfo(),
            'query' => $request->query(),
            'pageName' => $pageName,
        ]
    );
}
 
}