/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Ink: deep surfaces, derived from the logo's charcoal/navy
        ink: {
          950: '#060F1C',
          900: '#0A1626',
          800: '#12253D',
          700: '#1B3455',
        },
        // Brand blue: sampled directly from the Phatsema logo mark
        brand: {
          700: '#004884',
          600: '#0060A8',
          500: '#0E7AC9',
          400: '#4BA3E3',
          300: '#8DC7F0',
        },
        steel: {
          600: '#3A4A61',
          500: '#54657E',
          400: '#8795A8',
        },
        surface: {
          50: '#F6F7F9',
          100: '#EAEDF1',
          200: '#D8DDE4',
        },
        amber: {
          500: '#F5A623',
          600: '#E08A00',
          700: '#B45309',
        },
        danger: '#B3261E',
        success: '#1B6B3A',
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        micro: ['0.8125rem', { lineHeight: '1.4', letterSpacing: '0.02em' }],
        small: ['0.9375rem', { lineHeight: '1.5' }],
        body: ['1.0625rem', { lineHeight: '1.6' }],
        lead: ['1.25rem', { lineHeight: '1.6' }],
        h4: ['1.5rem', { lineHeight: '1.3', letterSpacing: '0' }],
        h3: ['1.875rem', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        h2: ['2.5rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        h1: ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        display: ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
      },
      maxWidth: { prose: '68ch', container: '1440px', content: '1200px' },
      borderRadius: { sm: '4px', md: '8px', lg: '12px' },
      boxShadow: {
        sm: '0 1px 2px rgba(6,15,28,0.06)',
        md: '0 4px 12px rgba(6,15,28,0.08)',
        lg: '0 12px 32px rgba(6,15,28,0.12)',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
        smooth: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
    },
  },
  plugins: [],
}
