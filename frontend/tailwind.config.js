/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          50: '#F4EFE6',   // Warm putty canvas
          100: '#E7DFD1',  // Sunken ceramic tray
          200: '#D6CCB9',  // Sculpted well border / divider
          300: '#C2B6A1',  // Muted clay fill
          400: '#9E927E',
        },
        ink: {
          DEFAULT: '#141210', // Espresso-jet architectural ink
          900: '#141210',
          800: '#26231F',
          700: '#39352E',
          600: '#4E4940',     // High-contrast secondary copy
          500: '#625C51',     // Accessible muted label (>= 5:1 on #F4EFE6)
          400: '#716A5D',     // Placeholders (>= 4.5:1 on white)
        },
        signal: {
          DEFAULT: '#FF521B', // Signal Vermilion Clay
          50: '#FFF0EA',
          100: '#FFDCCE',
          200: '#FFB89E',
          400: '#FF7244',
          500: '#FF521B',
          600: '#E23E0A',
          700: '#B52E05',
        },
        ochre: {
          50: '#FFF9DF',
          100: '#FFF1B8',
          200: '#FFE37A',
          400: '#FFD23F',     // Vivid Ceramic Butter-Amber
          500: '#F0BA14',
          600: '#C79606',
          700: '#967000',
        },
        forest: {
          50: '#E6F7EF',
          100: '#C4ECD9',     // Mint Ceramic Fill
          200: '#8EDBB8',
          500: '#16855A',     // Deep Botanical Clay
          600: '#106A47',
          700: '#0A4F34',
        },
        cobalt: {
          50: '#E9F2FF',
          100: '#CFE2FF',     // Sky Ceramic Fill
          200: '#9EC5FE',
          500: '#1D5FD6',     // Editorial Cobalt Clay
          600: '#144AA8',
          700: '#0E367D',
        },
        peach: {
          50: '#FFF2EE',
          100: '#FFE0D6',     // Matte Peach Clay
          200: '#FFC2AE',
          400: '#FF9A7B',
        },
        crimson: {
          50: '#FEECEB',
          100: '#FAD4D1',
          200: '#F5ABA5',
          500: '#D92D20',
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
        // Hybrid Claymorphism + Brutalist Offset Shadows (outer ink drop + inner specular/bottom clay bevels)
        'clay-xs': '2px 2px 0px 0px #141210, inset 0px 2px 0px 0px rgba(255,255,255,0.65), inset 0px -2px 0px 0px rgba(20,18,16,0.12)',
        'clay-sm': '4px 4px 0px 0px #141210, inset 0px 3px 0px 0px rgba(255,255,255,0.8), inset 0px -3px 0px 0px rgba(20,18,16,0.10)',
        'clay-md': '5px 5px 0px 0px #141210, inset 0px 4px 0px 0px rgba(255,255,255,0.85), inset 0px -4px 0px 0px rgba(20,18,16,0.10)',
        'clay-lg': '7px 7px 0px 0px #141210, inset 0px 5px 0px 0px rgba(255,255,255,0.85), inset 0px -4px 0px 0px rgba(20,18,16,0.12)',
        'clay-xl': '9px 9px 0px 0px #141210, inset 0px 5px 0px 0px rgba(255,255,255,0.85), inset 0px -5px 0px 0px rgba(20,18,16,0.12)',
        'clay-well': 'inset 3px 3px 0px 0px rgba(20,18,16,0.12), inset -2px -2px 0px 0px rgba(255,255,255,0.85)',
        'clay-signal': '4px 4px 0px 0px #141210, inset 0px 3px 0px 0px rgba(255,255,255,0.45), inset 0px -3px 0px 0px rgba(120,25,0,0.38)',
        'clay-ink': '4px 4px 0px 0px #FF521B, inset 0px 3px 0px 0px rgba(255,255,255,0.22), inset 0px -3px 0px 0px rgba(0,0,0,0.65)',
        'clay-pressed': '0px 0px 0px 0px #141210, inset 2px 2px 0px 0px rgba(20,18,16,0.28)',
      },
    },
  },
  plugins: [],
};
