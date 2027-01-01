/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: '#991b1b',   // Deep Cherry Red (मुख्य रंग)
        secondary: '#e11d48', // Bright Cherry / Accent (सेकेंडरी रंग)
        dark: '#09090b',      // Pure/Deep Black (बैकग्राउंड या डार्क थीम के लिए)
      },
    },
  },
  plugins: [],
};
