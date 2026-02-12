import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ion: {
          bg: '#0A0F1A',
          surface: '#0F172A',
          text: '#E8F0F8',
          muted: '#94A3B8',
          primary: '#3B82F6',
          border: '#1E293B',
        },
        chip: {
          yes: '#10B981',
          no: '#EF4444',
          conditional: '#F59E0B',
        },
      },
      boxShadow: {
        focus: '0 0 0 3px rgba(31, 78, 120, 0.55)',
      },
    },
  },
  plugins: [],
} satisfies Config

