/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      borderRadius: {
        none: '0px',
        sm: '0px',
        DEFAULT: '0px',
        md: '0px',
        lg: '0px',
        xl: '0px',
        '2xl': '0px',
        '3xl': '0px',
        full: '0px',
      },
      colors: {
        paper: {
          50: '#F4F1EA',   // Primary drafting paper canvas
          100: '#E8E3D8',  // Concrete well / sidebar surface
          200: '#D8D1C2',  // Heavy grid dividers / recessed areas
          300: '#C4BBA8',  // Disabled / muted fills
          400: '#9E9585',  // Hairline secondary border tint
        },
        ink: {
          DEFAULT: '#111111', // Jet lithographic ink (borders, shadows, headings)
          900: '#111111',
          800: '#22211E',
          700: '#35332E',
          600: '#494640',     // Primary readable body ink
          500: '#5E5A52',     // Accessible secondary copy (>= 5.7:1 on #F4F1EA)
          400: '#6D685E',     // Subtle metadata / placeholders (>= 4.6:1 on #FFFFFF)
        },
        signal: {
          DEFAULT: '#FF4D00', // Primary Signal Vermilion
          50: '#FFF1EB',
          100: '#FFE0D1',
          200: '#FFBFA3',
          400: '#FF7033',
          500: '#FF4D00',
          600: '#E04300',
          700: '#B83600',
        },
        forest: {
          50: '#E7F5EE',
          100: '#CBEBD9',
          200: '#98D7B5',
          500: '#147D52',     // Verified / Completed / Live status
          600: '#0F6340',
          700: '#0A4B30',
        },
        ochre: {
          50: '#FFF8DB',
          100: '#FFEFB3',
          200: '#FFE070',
          400: '#FFD029',
          500: '#F5B700',     // High Priority / Active WIP / Caution
          600: '#CC9600',
          700: '#997000',
        },
        cobalt: {
          50: '#EBF1FA',
          100: '#D4E1F5',
          200: '#A8C2EB',
          500: '#0047AB',     // Technical Blueprint Cobalt / In Review
          600: '#00388A',
          700: '#002B6B',
        },
        crimson: {
          50: '#FEECEB',
          100: '#FCD5D2',
          200: '#F8ACA6',
          500: '#D92D20',     // Destructive / Error / Overdue
          600: '#B42318',
          700: '#8A1810',
        },
      },
      fontFamily: {
        display: ['"Archivo Black"', 'sans-serif'],
        heading: ['"Archivo"', 'sans-serif'],
        sans: ['"Archivo"', 'system-ui', 'sans-serif'],
        mono: ['"Martian Mono"', 'monospace'],
      },
      boxShadow: {
        'brutal-xs': '2px 2px 0px 0px #111111',
        'brutal-sm': '3px 3px 0px 0px #111111',
        'brutal-md': '4px 4px 0px 0px #111111',
        'brutal-lg': '6px 6px 0px 0px #111111',
        'brutal-xl': '8px 8px 0px 0px #111111',
        'brutal-signal': '4px 4px 0px 0px #FF4D00',
      },
    },
  },
  plugins: [],
};
