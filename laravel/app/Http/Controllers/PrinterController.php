<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\View\View;

class PrinterController extends Controller
{
    public function index(Request $request): View
    {
        $search = trim($request->query('search', ''));
        $unit = $request->query('unit', '');
        $status = $request->query('status', 'Aktif');

        $printers = DB::table('printers')
            ->select([
                'id',
                'serial_public',
                'unit',
                'merek',
                'model',
                'tinta',
                'ftp',
                'mp',
                'status',
            ])
            ->when($status !== 'Semua', function ($query) use ($status) {
                $query->where('status', $status);
            })
            ->when($unit !== '', function ($query) use ($unit) {
                $query->where('unit', $unit);
            })
            ->when($search !== '', function ($query) use ($search) {
                $keyword = '%' . $search . '%';

                $query->where(function ($query) use ($keyword) {
                    $query
                        ->where('unit', 'ILIKE', $keyword)
                        ->orWhere('merek', 'ILIKE', $keyword)
                        ->orWhere('model', 'ILIKE', $keyword)
                        ->orWhere('tinta', 'ILIKE', $keyword)
                        ->orWhere('serial_public', 'ILIKE', $keyword);
                });
            })
            ->orderBy('unit')
            ->paginate(10)
            ->withQueryString();

        $units = DB::table('printers')
            ->whereNotNull('unit')
            ->distinct()
            ->orderBy('unit')
            ->pluck('unit');

        $totals = [
            'aktif' => DB::table('printers')
                ->where('status', 'Aktif')
                ->whereNull('archived_at')
                ->count(),

            'arsip' => DB::table('printers')
                ->where('status', 'Arsip')
                ->count(),
        ];

        return view('pages.printers.index', [
            'printers' => $printers,
            'units' => $units,
            'totals' => $totals,
            'search' => $search,
            'unit' => $unit,
            'status' => $status,
        ]);
    }
}
