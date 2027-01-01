/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: '#FBBF24',    // गोल्डन येलो (बटन और हाइलाइट्स के लिए)
        secondary: '#3B1219',  // गहरा चेरी/मैरून ग्लो
        dark: '#0D0B0E',       // मुख्य गहरा काला बैकग्राउंड
        surface: '#181220',    // कार्ड्स और बॉक्स का बैकग्राउंड
      },
    },
  },
  plugins: [],
};
