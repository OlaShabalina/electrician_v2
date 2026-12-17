import type { Config } from 'tailwindcss';

/**
 * Calm, accessible palette for an older audience.
 * Token names are kept from the original build so existing pages restyle in place:
 *   ink   = navy (headings, primary buttons)      volt = warm yellow (small highlights only)
 *   charcoal = body text                          mist = light grey background
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#16324F', dark: '#0F2438' },
        charcoal: '#222222',
        volt: { DEFAULT: '#F2C94C', dark: '#8A6A00', soft: '#FDF6DE' },
        mist: '#F7F8FA',
        steel: { 300: '#D5DAE0', 400: '#B9C2CC', 500: '#55606B', 600: '#3B4550', 700: '#2A2E33' },
      },
      fontFamily: {
        display: ['"Inter Variable"', 'Inter', 'Arial', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'Arial', 'sans-serif'],
      },
      maxWidth: { site: '1200px' },
      boxShadow: {
        card: '0 1px 2px rgba(22,50,79,.06), 0 4px 16px -8px rgba(22,50,79,.15)',
        lift: '0 2px 4px rgba(22,50,79,.06), 0 12px 32px -16px rgba(22,50,79,.25)',
      },
    },
  },
  plugins: [],
} satisfies Config;
