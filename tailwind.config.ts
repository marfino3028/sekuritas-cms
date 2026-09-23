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
        // Brand PT LiF Manajemen Investasi — biru #1D5191 + navy #0B203A + oranye logo #E8762E
        // (lihat sekuritas-infra/DESIGN_LIF.md). Nama token lama dipertahankan agar seluruh class ikut berubah.
        sidebar: {
          DEFAULT: '#0B203A', // navy footer LiF (sidebar)
          hover: '#1A4882',
          active: '#174074',
          border: '#1A4882'
        },
        accent: {
          DEFAULT: '#1D5191', // biru LiF (tombol/primary)
          light: '#33629C',
          dark: '#174074',
          50: '#EBF5FF',
          100: '#D1DCE9',
          500: '#1D5191',
          600: '#1A4882',
          700: '#0B203A'
        },
        gold: {
          DEFAULT: '#E8762E', // aksen oranye logo LiF (dulu "gold")
          light: '#EC9157',
          dark: '#B95E24'
        },
        // Override palet 'teal' bawaan → biru LiF (jaring pengaman kelas teal-*).
        teal: {
          50:  '#EBF5FF',
          100: '#D1DCE9',
          200: '#A4B9D3',
          300: '#7796BD',
          400: '#4A73A7',
          500: '#1D5191',
          600: '#1A4882',
          700: '#174074',
          800: '#113057',
          900: '#0B203A'
        }
      },
      fontFamily: {
        // Futura Bk BT (font situs LiF) komersial → Jost sebagai pengganti
        sans: ['Jost', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Jost', 'ui-sans-serif', 'sans-serif']
      }
    }
  },
  plugins: []
} satisfies Config
