@props([
    'name' => 'help',
    'size' => 20,
])

@php
    $aliases = [
        'monitor' => 'device-desktop',
        'computer' => 'device-desktop',
        'printer' => 'printer',
        'wrench' => 'tool',
        'chart' => 'chart-line',
        'archive' => 'archive',
        'activity' => 'activity',
        'database' => 'database',
        'calendar' => 'calendar',
        'clipboard' => 'clipboard',
        'arrow-up-right' => 'arrow-up-right',
        'circle-x' => 'circle-x',
        'search' => 'search',
        'settings' => 'settings',
        'user' => 'user',
        'users' => 'users',
        'home' => 'home',
        'menu' => 'menu-2',
        'plus' => 'plus',
        'edit' => 'edit',
        'trash' => 'trash',
        'check' => 'check',
        'close' => 'x',
        'scan' => 'scan',
        'history' => 'history',
        'clock' => 'clock',
        'file' => 'file',
        'download' => 'download',
        'upload' => 'upload',
        'filter' => 'filter',
        'refresh' => 'refresh',
        'eye' => 'eye',
        'lock' => 'lock',
        'logout' => 'logout',
        'printer-check' => 'printer-check',
        'alert' => 'alert-circle',
        'info' => 'info-circle',
        'help' => 'help-circle',
    ];

    $iconName = $aliases[$name] ?? $name;
@endphp

<i
    {{ $attributes->class(['ti', 'ti-' . $iconName]) }}
    style="font-size: {{ $size }}px;"
    aria-hidden="true"
></i>
