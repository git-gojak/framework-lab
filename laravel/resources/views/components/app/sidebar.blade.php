
<div class="flex min-h-full flex-col">

    {{-- BRAND --}}

    <div class="flex h-16 items-center gap-3 border-b border-slate-200 px-5">
        <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-lg font-bold text-white">
            G
        </div>

        <div class="min-w-0">
            <div class="truncate text-sm font-bold text-slate-900">
                GoJak TechOps
            </div>

            <div class="text-xs text-slate-500">
                Framework Lab
            </div>
        </div>
    </div>

    {{-- NAVIGATION --}}

    <nav class="flex-1 space-y-6 overflow-y-auto px-3 py-5">

        <div>
            <div class="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Utama
            </div>

            <div class="space-y-1">
                <x-app.nav-item
                    route-name="dashboard"
                    active-pattern="dashboard"
                    label="Dashboard"
                    icon="home"
                />
            </div>
        </div>

        <div>
            <div class="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Inventaris
            </div>

            <div class="space-y-1">
                <x-app.nav-item
                    route-name="computers.index"
                    active-pattern="computers.*"
                    label="Komputer"
                    icon="monitor"
                />

                <x-app.nav-item
                    route-name="printers.index"
                    active-pattern="printers.*"
                    label="Printer"
                    icon="printer"
                />

                <x-app.nav-item
                    route-name="maintenance.index"
                    active-pattern="maintenance.*"
                    label="Maintenance"
                    icon="wrench"
                />
            </div>
        </div>

        <div>
            <div class="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Administrasi
            </div>

            <div class="space-y-1">
                <x-app.nav-item
                    route-name="users.index"
                    active-pattern="users.*"
                    label="Pengguna"
                    icon="users"
                />

                <x-app.nav-item
                    route-name="scan-history.index"
                    active-pattern="scan-history.*"
                    label="Scan History"
                    icon="scan"
                />
            </div>
        </div>

        <div>
            <div class="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Analisis
            </div>

            <div class="space-y-1">
                <x-app.nav-item
                    route-name="evaluation.index"
                    active-pattern="evaluation.*"
                    label="Evaluasi"
                    icon="chart"
                />

                <x-app.nav-item
                    route-name="ink-requests.index"
                    active-pattern="ink-requests.*"
                    label="Pengajuan Tinta"
                    icon="ink"
                />
            </div>
        </div>

    </nav>

    {{-- FOOTER --}}

    <div class="border-t border-slate-200 p-4">
        <div class="rounded-lg bg-slate-50 px-3 py-3">
            <div class="flex items-center gap-2">
                <span class="h-2 w-2 rounded-full bg-amber-500"></span>

                <span class="text-xs font-semibold text-slate-700">
                    Mode Pengembangan
                </span>
            </div>

            <p class="mt-1 text-xs text-slate-500">
                Framework Lab GoJak
            </p>
        </div>
    </div>

</div>
