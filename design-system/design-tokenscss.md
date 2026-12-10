
/*
 * GoJak Design System
 * Shared design tokens
 *
 * This file defines design values only.
 * Do not add page-specific styles here.
 */

:root {
  /* ==================================================
     COLOR SYSTEM
  ================================================== */

  color-scheme: light;

  --color-primary-50: #eff6ff;
  --color-primary-100: #dbeafe;
  --color-primary-200: #bfdbfe;
  --color-primary-500: #3b82f6;
  --color-primary-600: #2563eb;
  --color-primary-700: #1d4ed8;

  --color-neutral-0: #ffffff;
  --color-neutral-50: #f8fafc;
  --color-neutral-100: #f1f5f9;
  --color-neutral-200: #e2e8f0;
  --color-neutral-300: #cbd5e1;
  --color-neutral-400: #94a3b8;
  --color-neutral-500: #64748b;
  --color-neutral-600: #475569;
  --color-neutral-700: #334155;
  --color-neutral-800: #1e293b;
  --color-neutral-900: #0f172a;

  --color-success-50: #f0fdf4;
  --color-success-600: #16a34a;
  --color-success-700: #15803d;

  --color-warning-50: #fffbeb;
  --color-warning-600: #d97706;
  --color-warning-700: #b45309;

  --color-danger-50: #fef2f2;
  --color-danger-600: #dc2626;
  --color-danger-700: #b91c1c;

  --color-info-50: #eff6ff;
  --color-info-600: #2563eb;
  --color-info-700: #1d4ed8;

  /* Semantic colors */

  --color-background: var(--color-neutral-50);
  --color-surface: var(--color-neutral-0);
  --color-surface-muted: var(--color-neutral-100);

  --color-text: var(--color-neutral-900);
  --color-text-secondary: var(--color-neutral-600);
  --color-text-muted: var(--color-neutral-500);

  --color-border: var(--color-neutral-200);
  --color-border-strong: var(--color-neutral-300);

  --color-primary: var(--color-primary-600);
  --color-primary-hover: var(--color-primary-700);
  --color-primary-soft: var(--color-primary-50);

  --color-success: var(--color-success-600);
  --color-warning: var(--color-warning-600);
  --color-danger: var(--color-danger-600);
  --color-info: var(--color-info-600);

  /* ==================================================
     TYPOGRAPHY
  ================================================== */

  --font-family-sans:
    Inter,
    ui-sans-serif,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;

  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 1.875rem;

  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  --line-height-tight: 1.25;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.75;

  /* ==================================================
     SPACING
  ================================================== */

  --space-0: 0;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;

  /* ==================================================
     SIZING
  ================================================== */

  --sidebar-width: 16rem;
  --topbar-height: 4rem;
  --mobile-navigation-height: 4rem;

  --content-max-width: 100%;

  --control-height-sm: 2rem;
  --control-height-md: 2.5rem;
  --control-height-lg: 3rem;

  /* ==================================================
     BORDER RADIUS
  ================================================== */

  --radius-none: 0;
  --radius-sm: 0.25rem;
  --radius-md: 0.375rem;
  --radius-lg: 0.5rem;
  --radius-xl: 0.75rem;
  --radius-2xl: 1rem;
  --radius-full: 9999px;

  /* ==================================================
     BORDER
  ================================================== */

  --border-width: 1px;

  /* ==================================================
     SHADOW
  ================================================== */

  --shadow-sm:
    0 1px 2px rgb(15 23 42 / 0.05);

  --shadow-md:
    0 4px 6px -1px rgb(15 23 42 / 0.08),
    0 2px 4px -2px rgb(15 23 42 / 0.05);

  --shadow-lg:
    0 10px 15px -3px rgb(15 23 42 / 0.08),
    0 4px 6px -4px rgb(15 23 42 / 0.05);

  /* ==================================================
     Z-INDEX
  ================================================== */

  --z-base: 0;
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-sidebar: 300;
  --z-overlay: 400;
  --z-modal: 500;
  --z-toast: 600;

  /* ==================================================
     TRANSITIONS
  ================================================== */

  --transition-fast: 150ms ease;
  --transition-normal: 200ms ease;
  --transition-slow: 300ms ease;

  /* ==================================================
     RESPONSIVE BREAKPOINTS
  ================================================== */

  --breakpoint-mobile: 640px;
  --breakpoint-tablet: 768px;
  --breakpoint-desktop: 1024px;
  --breakpoint-wide: 1280px;
}

/*
 * Base application preferences.
 * Frameworks may map these tokens into their own
 * component and utility systems.
 */

html {
  font-family: var(--font-family-sans);
  color: var(--color-text);
  background: var(--color-background);
}

* {
  box-sizing: border-box;
}
