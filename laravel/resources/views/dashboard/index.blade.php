@extends('layouts.app')

@section('title', 'Dashboard')

@section('content')
<div class="dashboard">

    <section class="welcome-panel">
        <div>
            <span class="eyebrow">APPLICATION OVERVIEW</span>
            <h1>Selamat datang di Framework Lab</h1>
            <p>Monitoring dan pengelolaan perangkat teknologi informasi.</p>
        </div>
        <div class="welcome-icon">
            <i class="ti ti-device-desktop-analytics"></i>
        </div>
    </section>

    @if($error)
        <div class="error-panel">
            <i class="ti ti-alert-circle"></i>
            <div>
                <strong>Data belum dapat dimuat</strong>
                <p>{{ $error }}</p>
            </div>
        </div>
    @endif

    <section class="stats-grid">
        <article class="stat-card">
            <div class="stat-heading">
                <span>Total Komputer</span>
                <i class="ti ti-device-desktop"></i>
            </div>
            <strong class="stat-number">{{ number_format($stats['computers']) }}</strong>
            <div class="stat-details">
                <span><i class="ti ti-plus"></i> Baru <b>{{ number_format($stats['computers_new']) }}</b></span>
                <span><i class="ti ti-archive"></i> Arsip <b>{{ number_format($stats['computers_archived']) }}</b></span>
            </div>
        </article>

        <article class="stat-card">
            <div class="stat-heading">
                <span>Total Printer</span>
                <i class="ti ti-printer"></i>
            </div>
            <strong class="stat-number">{{ number_format($stats['printers']) }}</strong>
            <div class="stat-details">
                <span><i class="ti ti-plus"></i> Baru <b>{{ number_format($stats['printers_new']) }}</b></span>
                <span><i class="ti ti-archive"></i> Arsip <b>{{ number_format($stats['printers_archived']) }}</b></span>
            </div>
        </article>

        <article class="stat-card">
            <div class="stat-heading">
                <span>Total Maintenance</span>
                <i class="ti ti-clipboard-list"></i>
            </div>
            <strong class="stat-number">{{ number_format($stats['maintenance']) }}</strong>
            <div class="stat-details">
                <span><i class="ti ti-tool"></i> Perawatan <b>{{ number_format($stats['care']) }}</b></span>
                <span><i class="ti ti-settings"></i> Perbaikan <b>{{ number_format($stats['repair']) }}</b></span>
            </div>
        </article>

        <article class="stat-card connection-card">
            <div class="stat-heading">
                <span>Koneksi Database</span>
                <i class="ti ti-database"></i>
            </div>
            <strong class="connection-status {{ $connected ? 'is-connected' : 'is-disconnected' }}">
                <i class="ti {{ $connected ? 'ti-circle-check' : 'ti-alert-circle' }}"></i>
                {{ $connected ? 'Terhubung' : 'Terputus' }}
            </strong>
            <div class="connection-detail">
                <span>PostgreSQL</span>
                <span class="connection-dot"></span>
                <span>Neon</span>
            </div>
        </article>
    </section>

    <section class="dashboard-grid">
        <article class="panel unit-panel">
            <div class="panel-heading">
                <div>
                    <h2>Monitoring Perangkat per Unit</h2>
                    <p>Jumlah komputer dan printer di setiap unit.</p>
                </div>
                <i class="ti ti-building-community panel-icon"></i>
            </div>

            <div class="unit-grid">
                @forelse($units as $unit)
                    <div class="unit-item">
                        <strong>{{ $unit['name'] }}</strong>
                        <div class="unit-counts">
                            <span><i class="ti ti-device-desktop"></i> {{ $unit['computers'] }}</span>
                            <span><i class="ti ti-printer"></i> {{ $unit['printers'] }}</span>
                        </div>
                    </div>
                @empty
                    <div class="empty-state">Belum ada data unit.</div>
                @endforelse
            </div>
        </article>

        <article class="panel activity-panel">
            <div class="panel-heading">
                <div>
                    <h2>Aktivitas Maintenance Terbaru</h2>
                    <p>Maksimal 25 aktivitas terakhir.</p>
                </div>
                <i class="ti ti-history panel-icon"></i>
            </div>

            <div class="activity-list">
                @forelse($activities as $activity)
                    <div class="activity-item">
                        <div class="activity-icon">
                            <i class="ti {{ $activity->jenis_aset === 'Printer' ? 'ti-printer' : 'ti-device-desktop' }}"></i>
                        </div>
                        <div class="activity-info">
                            <strong>{{ $activity->nama_perangkat }}</strong>
                            <span>{{ $activity->merek }} {{ $activity->model }}</span>
                            <small>{{ $activity->serial }}</small>
                            <div class="activity-meta">
                                <span class="type-chip">{{ $activity->kegiatan }}</span>
                                <span>{{ $activity->kondisi ?: 'Kondisi belum dicatat' }}</span>
                                <time>
                                    {{ $activity->tanggal ? \Carbon\Carbon::parse($activity->tanggal)->format('d M Y') : '-' }}
                                </time>
                            </div>
                        </div>
                    </div>
                @empty
                    <div class="empty-state">Belum ada aktivitas maintenance.</div>
                @endforelse
            </div>

            @if($activities->hasPages())
                <nav class="pagination">
                    @if($activities->onFirstPage())
                        <span class="page-disabled">Sebelumnya</span>
                    @else
                        <a href="{{ $activities->previousPageUrl() }}">Sebelumnya</a>
                    @endif

                    <span>Halaman {{ $activities->currentPage() }} / {{ $activities->lastPage() }}</span>

                    @if($activities->hasMorePages())
                        <a href="{{ $activities->nextPageUrl() }}">Berikutnya</a>
                    @else
                        <span class="page-disabled">Berikutnya</span>
                    @endif
                </nav>
            @endif
        </article>
    </section>

    <section class="panel schedule-panel">
        <div class="panel-heading">
            <div>
                <h2>Jadwal Maintenance</h2>
                <p>Jadwal perawatan berdasarkan catatan Perawatan terbaru setiap perangkat.</p>
            </div>
            <i class="ti ti-calendar-clock panel-icon"></i>
        </div>

        <div class="schedule-grid">
            @foreach([
                'overdue' => ['Terlambat', 'schedule-overdue'],
                'soon' => ['Segera Jatuh Tempo', 'schedule-soon'],
                'upcoming' => ['Jadwal Berikutnya', 'schedule-upcoming'],
            ] as $key => $group)
                <div class="schedule-group">
                    <h3 class="{{ $group[1] }}">{{ $group[0] }}</h3>

                    @php
                        $groupItems = $schedules->getCollection()
                            ->where('schedule_status', $key);
                    @endphp

                    @forelse($groupItems as $item)
                        <div class="schedule-item">
                            <strong>{{ $item->nama_perangkat }}</strong>
                            <span>{{ $item->merek }} {{ $item->model }}</span>
                            <small>{{ $item->serial }}</small>
                            <time>
                                {{ \Carbon\Carbon::parse($item->jadwal)->format('d M Y') }}
                            </time>
                        </div>
                    @empty
                        <p class="schedule-empty">Tidak ada jadwal.</p>
                    @endforelse
                </div>
            @endforeach
        </div>

        @if($schedules->hasPages())
            <nav class="pagination">
                @if($schedules->onFirstPage())
                    <span class="page-disabled">Sebelumnya</span>
                @else
                    <a href="{{ $schedules->previousPageUrl() }}">Sebelumnya</a>
                @endif

                <span>Halaman {{ $schedules->currentPage() }} / {{ $schedules->lastPage() }}</span>

                @if($schedules->hasMorePages())
                    <a href="{{ $schedules->nextPageUrl() }}">Berikutnya</a>
                @else
                    <span class="page-disabled">Berikutnya</span>
                @endif
            </nav>
        @endif
    </section>

    <section class="panel condition-panel">
        <div class="panel-heading">
            <div>
                <h2>Ringkasan Kondisi Perangkat</h2>
                <p>Kondisi berdasarkan riwayat maintenance terakhir perangkat aktif.</p>
            </div>
            <i class="ti ti-clipboard-check panel-icon"></i>
        </div>

        <div class="table-scroll">
            <table class="condition-table">
                <thead>
                    <tr>
                        <th>Kondisi</th>
                        <th>Komputer</th>
                        <th>Printer</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($conditions as $condition => $counts)
                        <tr>
                            <td>{{ $condition }}</td>
                            <td>{{ number_format($counts['computers']) }}</td>
                            <td>{{ number_format($counts['printers']) }}</td>
                            <td>{{ number_format($counts['computers'] + $counts['printers']) }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    </section>

</div>
@endsection