<?php

namespace App\Http\Controllers;

use App\Models\Computer;
use Illuminate\Http\Request;
use Illuminate\View\View;

class ComputerController extends Controller
{
    public function index(Request $request): View
    {
        $search = trim($request->query('search', ''));

        $computers = Computer::query()
            ->select([
                'id',
                'tahun',
                'komputer_public',
                'merek',
                'model',
                'serial_public',
                'pengguna',
                'status',
            ])
            ->where('status', 'Aktif')
            ->whereNull('archived_at')
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($query) use ($search) {
                    $keyword = '%' . $search . '%';

                    $query
                        ->where('komputer_public', 'ILIKE', $keyword)
                        ->orWhere('merek', 'ILIKE', $keyword)
                        ->orWhere('model', 'ILIKE', $keyword)
                        ->orWhere('serial_public', 'ILIKE', $keyword)
                        ->orWhere('pengguna', 'ILIKE', $keyword);
                });
            })
            ->orderBy('komputer_public')
            ->paginate(10)
            ->withQueryString();

        return view('pages.computers.index', [
            'computers' => $computers,
            'search' => $search,
        ]);
    }
}
