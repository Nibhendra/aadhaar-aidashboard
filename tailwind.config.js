/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px',
            },
        },
        extend: {
            colors: {
                primary: '#2563eb',
                'primary-dark': '#1e40af',
                'primary-light': '#60a5fa',
                secondary: '#f59e0b',
                accent: '#ec4899',
                success: '#10b981',
                danger: '#ef4444',
                'text-main': '#0f172a',
                'text-muted': '#64748b',
                'text-light': '#ffffff',
            },
            borderRadius: {
                'lg': '20px',
                'md': '12px',
            }
        },
    },
    plugins: [],
}
