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
        // Brand Lotus Andalan Sekuritas — navy #252B61 + hijau #9BCA41 (demo).
        // Nama token lama dipertahankan agar seluruh class ikut berubah.
        sidebar: {
          DEFAULT: '#1C2150', // navy gelap (sidebar)
          hover: '#2D3577',
          active: '#262D68',
          border: '#2D3577'
        },
        accent: {
          DEFAULT: '#252B61', // navy (tombol/primary)
          light: '#3A4485',
          dark: '#1C2150',
          50: '#EEF3F9',
          100: '#D9E3EF',
          500: '#252B61',
          600: '#1C2150',
          700: '#00214A'
        },
        gold: {
          DEFAULT: '#89B935', // aksen hijau Lotus (dulu "gold")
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
          500: '#252B61',
          600: '#1C2150',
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
