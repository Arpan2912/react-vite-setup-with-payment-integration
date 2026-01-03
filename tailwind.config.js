/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'viper-emerald': '#10b981',
                'viper-rose': '#f43f5e',
                'viper-gold': '#fbbf24',
            },
        },
    },
    plugins: [],
}
