/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: '#7c2d12',
        secondary: '#f59e0b',
        dark: '#1c1917',
      },
    },
  },
  plugins: [],
};
