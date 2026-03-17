/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FFFDF8',
        ink: '#111827',
        coral: '#06B6D4',
        cyan: '#06B6D4',
        vanilla: '#E0F7FA',
        muted: '#6B7280',
        border: '#E5E7EB',
        surface: '#FFFFFF',
        neutral: '#F5F5F4',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
      },
    },
  },
  plugins: [],
};
