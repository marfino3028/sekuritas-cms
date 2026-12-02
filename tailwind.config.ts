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
        // Merek demo HamzTech Reksa Dana — biru #1673FF + navy #071A3D + oranye #FF6A00 (hamztech.my.id).
        // Nama token lama dipertahankan agar seluruh class ikut berubah.
        sidebar: {
          DEFAULT: '#071A3D', // navy (sidebar)
          hover: '#0F5FD9',
          active: '#0B3D91',
          border: '#0F5FD9'
        },
        accent: {
          DEFAULT: '#1673FF', // biru (tombol/primary)
          light: '#3F89FF',
          dark: '#0B3D91',
          50: '#EBF5FF',
          100: '#CFE1FF',
          500: '#1673FF',
          600: '#0F5FD9',
          700: '#071A3D'
        },
        gold: {
          DEFAULT: '#FF6A00', // aksen oranye (dulu "gold")
          light: '#FF9F52',
          dark: '#B84C00'
        },
        // Override palet 'teal' bawaan → biru merek (jaring pengaman kelas teal-*).
        teal: {
          50:  '#EBF5FF',
          100: '#CFE1FF',
          200: '#A4B9D3',
          300: '#7796BD',
          400: '#6FA6FF',
          500: '#1673FF',
          600: '#0F5FD9',
          700: '#0B3D91',
          800: '#113057',
          900: '#071A3D'
        }
      },
      fontFamily: {
        // Plus Jakarta Sans (font merek demo)
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'sans-serif']
      }
    }
  },
  plugins: []
} satisfies Config
