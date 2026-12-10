
@props([
    'label',
    'value' => '—',
    'description' => '',
    'icon' => 'chart',
    'tone' => 'blue',
])

@php
    $tones = [
        'blue' => 'bg-blue-50 text-blue-700',
        'green' => 'bg-green-50 text-green-700',
        'amber' => 'bg-amber-50 text-amber-700',
        'slate' => 'bg-slate-100 text-slate-700',
    ];

    $toneClass = $tones[$tone] ?? $tones['blue'];
@endphp

<section class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

    <div class="flex items-start justify-between gap-3">

        <div class="min-w-0">
            <p class="text-sm font-medium text-slate-500">
                {{ $label }}
            </p>

            <p class="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                {{ $value }}
            </p>
        </div>

        <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl {{ $toneClass }}">
            <x-ui.icon :name="$icon" :size="22" />
        </div>

    </div>

    @if($description)
        <p class="mt-3 text-xs leading-5 text-slate-500">
            {{ $description }}
        </p>
    @endif

</section>
