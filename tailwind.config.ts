import type { Config } from 'tailwindcss'
const colors = require('tailwindcss/colors')
const { default: flattenColorPalette } = require('tailwindcss/lib/util/flattenColorPalette')

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",      // Next.js Pages
    "./components/**/*.{js,ts,jsx,tsx}", // Your Components
    "./app/**/*.{js,ts,jsx,tsx}",        // Next.js App Router
  ],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        spotlight: "spotlight 2s ease .75s 1 forwards",
      },
      keyframes: {
        spotlight: {
          "0%": {
            opacity: '0',
            transform: "translate(-72%, -62%) scale(0.5)",
          },
          "100%": {
            opacity: '1',
            transform: "translate(-50%,-40%) scale(1)",
          },
        },
      },
      colors: {
        // Example: If you want to extend colors using Tailwind’s colors
        primary: colors.indigo,
        secondary: colors.emerald,
      },
    },
  },
  plugins: [],
}

export default config
