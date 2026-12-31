/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        limewash: '#F6F2EA',
        plaster: '#EDE6D8',
        chalk: '#FCFBF7',
        espresso: '#1E1713',
        espressoSoft: '#2B211C',
        crema: '#5C4638',
        terracotta: '#C65A32',
        terracottaDark: '#A64623',
        cobalt: '#1D4278',
        cobaltLight: '#2B5B9E',
        botanical: '#2E4A36',
        brass: '#C99A52',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
