<!DOCTYPE html>
<html lang="id" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'Dashboard') - Framework Lab</title>

    <script>
        (() => {
            const saved = localStorage.getItem('framework-lab-theme');
            const theme = saved === 'dark' ? 'dark' : 'light';
            document.documentElement.dataset.theme = theme;
        })();
    </script>

    @vite('resources/css/app.css')
</head>
<body>
    <div class="app-shell">
        <header class="app-header">
            <a href="{{ route('dashboard') }}" class="brand">
                <span class="brand-mark"><i class="ti ti-layout-dashboard"></i></span>
                <span>
                    <strong>Framework Lab</strong>
                    <small>Application Dashboard</small>
                </span>
            </a>

            <div class="header-actions">
                <span class="header-label">Dashboard</span>
                <button type="button" class="theme-toggle" id="themeToggle"
                        aria-label="Ganti tema" title="Ganti tema">
                    <i class="ti ti-moon" id="themeIcon"></i>
                    <span id="themeLabel">Dark mode</span>
                </button>
            </div>
        </header>

        <main class="main-content">
            @yield('content')
        </main>

        <footer class="app-footer">
            Framework Lab <span>·</span> Dashboard
        </footer>
    </div>

    <script>
        (() => {
            const root = document.documentElement;
            const button = document.getElementById('themeToggle');
            const icon = document.getElementById('themeIcon');
            const label = document.getElementById('themeLabel');

            function updateTheme(theme) {
                root.dataset.theme = theme;
                localStorage.setItem('framework-lab-theme', theme);

                const dark = theme === 'dark';
                icon.className = dark ? 'ti ti-sun' : 'ti ti-moon';
                label.textContent = dark ? 'Light mode' : 'Dark mode';
                button.setAttribute(
                    'aria-label',
                    dark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap'
                );
            }

            updateTheme(root.dataset.theme || 'light');

            button.addEventListener('click', () => {
                updateTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
            });
        })();
    </script>
</body>
</html>