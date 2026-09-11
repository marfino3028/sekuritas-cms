import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue'
  ],
  theme: {
    extend: {
      colors: {
        // Brand Danapathi Asset Management — navy #14365F/#00214A + hijau #198754.
        // Nama token lama dipertahankan agar seluruh class ikut berubah.
        sidebar: {
          DEFAULT: '#00214A', // navy gelap (sidebar)
          hover: '#14365F',
          active: '#0F2F5F',
          border: '#14365F'
        },
        accent: {
          DEFAULT: '#14365F', // navy (tombol/primary)
          light: '#234A74',
          dark: '#0F2F5F',
          50: '#EEF3F9',
          100: '#D9E3EF',
          500: '#14365F',
          600: '#0F2F5F',
          700: '#00214A'
        },
        gold: {
          DEFAULT: '#198754', // aksen hijau Danapathi (dulu "gold")
          light: '#6CBF96',
          dark: '#146B40'
        },
        // Override palet 'teal' bawaan → navy (jaring pengaman kelas teal-*).
        teal: {
          50:  '#EEF3F9',
          100: '#D9E3EF',
          200: '#B3C6DD',
          300: '#8AA5C6',
          400: '#4F6F97',
          500: '#14365F',
          600: '#0F2F5F',
          700: '#082C53',
          800: '#00214A',
          900: '#001633'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif']
      }
    }
  },
  plugins: []
} satisfies Config
