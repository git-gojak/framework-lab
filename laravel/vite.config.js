
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        tailwindcss(),

        laravel({
            input: [
                'resources/css/app.css',
                'resources/js/app.js',
            ],
            refresh: true,
        }),
    ],

    // Mengizinkan Vite membaca design system
    // yang berada satu tingkat di atas folder Laravel.
    server: {
        fs: {
            allow: ['..'],
        },
    },
});
