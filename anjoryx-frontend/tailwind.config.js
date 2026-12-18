/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Theme-aware tokens. Values live in src/index.css.
        bg: token('bg'),
        surface: token('surface'),
        wash: token('wash'),
        warm: token('warm'),
        line: token('line'),
        ink: token('ink'),
        body: token('body'),
        brand: token('brand'),
        brandText: token('brand-text'),
        onBrand: token('on-brand'),
        cyan: token('cyan'),
        teal: token('teal'),
        tealText: token('teal-text'),
        // Fixed in both themes (dark panels: GymOS, footer, code)
        navy: '#0B1730',
        navySoft: '#14244A',
      },
      fontFamily: {
        sans: ['"Instrument Sans Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        panel: '0 1px 2px rgb(16 24 40 / 0.05), 0 18px 40px -24px rgb(16 24 40 / 0.28)',
        float: '0 2px 4px rgb(16 24 40 / 0.06), 0 30px 60px -28px rgb(37 99 235 / 0.38)',
      },
      screens: { xs: '420px' },
    },
  },
  plugins: [],
};
