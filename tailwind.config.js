/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#2563EB", // Blue 600
                secondary: "#4F46E5", // Indigo 600
                accent: "#F59E0B", // Amber 500
                background: "#F3F4F6", // Gray 100
                surface: "#FFFFFF",
            }
        },
    },
    plugins: [],
}
