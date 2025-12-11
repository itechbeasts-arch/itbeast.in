/** @type {import('tailwindcss').Config} */
module.exports = {
  // 1. CONTENT: Tells Tailwind where your component and layout files are.
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}',
    './src/pages/**/*.{astro,html}',
    './src/layouts/**/*.{astro,html}',
    './src/components/**/*.{astro,html}',
  ],

  // 2. DARK MODE: Enables dark mode based on the 'class' selector (recommended)
  darkMode: 'class',

  // 3. THEME: Where you customize Tailwind (colors, fonts, spacing, etc.)
  theme: {
    extend: {
      // 3A. CUSTOM COLORS: Defines the 'brand-blue' color palette used throughout your site.
      colors: {
        'brand-blue': {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb', // Used extensively in CTA, links, and the Hero.
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
      },
      
      // 3B. CUSTOM UTILITIES FIXES: Fixes the 'outline-brand-blue-600' error.
      // This explicitly tells Tailwind to generate 'outline-color' utilities for your custom colors.
      outlineColor: ({ theme }) => ({
        ...theme('colors'),
      }),

      // 3C. CUSTOM FONTS: Defines a custom font for headings (used in your components).
      fontFamily: {
        // You would typically link the font in BaseLayout.astro's <head>
        display: ['Inter', 'sans-serif'], 
      },
    },
  },

  // 4. PLUGINS: Adds extra features (like Typography for Markdown styling)
  plugins: [
    require('@tailwindcss/typography'), // CRITICAL for styling markdown content
    //require('@tailwindcss/line-clamp'), // Useful for truncating titles/descriptions
  ],
}