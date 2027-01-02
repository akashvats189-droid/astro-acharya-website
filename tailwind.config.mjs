/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: '#FBBF24',
        secondary: '#3B1219',
        surface: '#181220',
      },
    },
  },
  plugins: [],
};
