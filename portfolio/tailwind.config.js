/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  // Tell Tailwind which files to scan for class names
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#fb923c', // warm orange
          dark: '#f97316',
        },
        primary: '#0f172a',
        surface: {
          DEFAULT: '#111827',
          light: '#1f2937',
          muted: '#172133',
        },
      },
    },
  },
  plugins: [],
}
