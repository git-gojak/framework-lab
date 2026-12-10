
@props([
    'routeName',
    'label',
    'icon',
    'activePattern',
    'variant' => 'sidebar',
])

@php
    $isActive = request()->routeIs($activePattern);

    $classes = $variant === 'bottom'
        ? 'flex flex-col items-center justify-center gap-1 rounded-lg px-1 py-1 text-xs font-medium transition-colors'
        : 'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors';
@endphp

<a
    href="{{ route($routeName) }}"
    @class([
        $classes,
        'bg-brand-50 text-brand-700' => $isActive,
        'text-slate-600 hover:bg-slate-100 hover:text-slate-900' => !$isActive && $variant === 'sidebar',
        'text-slate-500' => !$isActive && $variant === 'bottom',
    ])
    @if($isActive) aria-current="page" @endif
>
    <x-ui.icon
        :name="$icon"
        :size="$variant === 'bottom' ? 21 : 20"
        class="shrink-0"
    />

    <span class="truncate">{{ $label }}</span>
</a>
