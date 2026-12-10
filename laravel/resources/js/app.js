/*
|--------------------------------------------------------------------------
| GoJak TechOps - Application JavaScript
|--------------------------------------------------------------------------
*/

document.addEventListener('DOMContentLoaded', () => {

    /*
    |--------------------------------------------------------------------------
    | THEME SWITCHER
    |--------------------------------------------------------------------------
    */

    const themeToggle = document.querySelector('[data-theme-toggle]');
    const themeIcon = document.querySelector('[data-theme-icon]');
    const root = document.documentElement;

    const applyTheme = (theme) => {
        const isDark = theme === 'dark';

        root.classList.toggle('dark', isDark);
        root.dataset.theme = theme;

        if (themeIcon) {
            themeIcon.textContent = isDark ? '☀' : '☾';
        }

        if (themeToggle) {
            const label = isDark
                ? 'Ganti ke Light Mode'
                : 'Ganti ke Dark Mode';

            themeToggle.setAttribute('aria-label', label);
            themeToggle.setAttribute('title', label);
            themeToggle.setAttribute('aria-pressed', String(isDark));
        }
    };

    const savedTheme = localStorage.getItem('gojak-theme');

    applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const nextTheme = root.classList.contains('dark')
                ? 'light'
                : 'dark';

            localStorage.setItem('gojak-theme', nextTheme);
            applyTheme(nextTheme);
        });
    }

    /*
    |--------------------------------------------------------------------------
    | MOBILE NAVIGATION
    |--------------------------------------------------------------------------
    */

    const drawer = document.querySelector('[data-mobile-menu]');

    if (!drawer) {
        return;
    }

    const openButtons = document.querySelectorAll('[data-mobile-menu-open]');
    const closeButtons = document.querySelectorAll('[data-mobile-menu-close]');

    const openMenu = () => {
        drawer.classList.add('is-open');
        drawer.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        openButtons.forEach((button) => {
            button.setAttribute('aria-expanded', 'true');
        });
    };

    const closeMenu = () => {
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';

        openButtons.forEach((button) => {
            button.setAttribute('aria-expanded', 'false');
        });
    };

    openButtons.forEach((button) => {
        button.addEventListener('click', openMenu);
    });

    closeButtons.forEach((button) => {
        button.addEventListener('click', closeMenu);
    });

    drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu();
        }
    });
});