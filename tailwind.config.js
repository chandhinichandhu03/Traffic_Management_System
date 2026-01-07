/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#6366f1",
                secondary: "#06b6d4",
                accent: "#f43f5e",
                dark: "#0f172a",
                glass: "rgba(255, 255, 255, 0.05)",
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            textShadow: {
                'glow': '0 0 10px rgba(6, 182, 212, 0.5)',
            },
            backdropBlur: {
                xs: '2px',
            }
        },
    },
    plugins: [],
}
