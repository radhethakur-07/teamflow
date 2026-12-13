/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FAF3E7', // Warm Honey Cream paper base
          50: '#FDF8EE',      // Light cream tactile paper
          100: '#FAF3E7',
          200: '#F0E3CC',     // Deep warm parchment
          300: '#DECBA8',
          400: '#C4AF89',
        },
        ivory: '#FAF3E7',
        paper: {
          50: '#FDF8EE',
          100: '#FAF3E7',
          200: '#DECBA8',
          300: '#C4AF89',
          400: '#9E8968',
        },
        forest: {
          DEFAULT: '#163D32',
          950: '#0A1E18',     // Deep Lacquer Obsidian Canopy
          900: '#163D32',     // Deep Forest
          800: '#1B4D3F',
          700: '#236B50',     // Emerald
          600: '#2D7D5F',
          500: '#4F6543',     // Deep Mineral Moss
          400: '#748C65',     // Moss
          300: '#A8BFA5',     // Sage
          200: '#C5D8C1',
          100: '#DCEBD8',     // Soft Leaf Wash
          50: '#EEF5EC',
        },
        sakura: {
          DEFAULT: '#F2B8C6',
          900: '#3D1120',
          800: '#5A1E32',
          700: '#6B213B',     // Deep Mulberry Blossom Ink
          600: '#9A405E',
          500: '#BA5C7B',
          400: '#D98FA5',     // Dusty Rose
          300: '#E5A1B4',
          200: '#F2B8C6',     // Sakura Pink
          100: '#F9E5E9',     // Blush
          50: '#FFF4F6',
        },
        peach: {
          DEFAULT: '#EFC3A4', // Warm Terracotta Peach Plaster
          50: '#FDF1E6',
          100: '#F7DBBF',
          200: '#EFC3A4',
          300: '#E2A37A',
          400: '#D67C50',
          500: '#B55A30',
          600: '#96451F',
          700: '#783414',
          800: '#5A250C',
        },
        charcoal: {
          DEFAULT: '#252B29',
          900: '#252B29',
          800: '#313936',
          700: '#3F4945',
          600: '#495450',
          500: '#5A6662',
          400: '#7B8782',
        },
        ink: {
          DEFAULT: '#252B29',
          900: '#252B29',
          800: '#313936',
          700: '#3F4945',
          600: '#495450',
          500: '#5A6662',
          400: '#7B8782',
        },
        amber: {
          50: '#FCF6E8',
          100: '#F7EBD0',
          200: '#E7D19E',
          400: '#C98A2C',
          500: '#A86914',
          700: '#7D4B0E',
        },
        crimson: {
          50: '#FDEEEF',
          100: '#FADADD',
          200: '#F0C0C6',
          500: '#B83B3D',
          600: '#9E2A2B',
          700: '#7C1F20',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        editorial: ['"Instrument Serif"', 'Georgia', 'serif'],
        heading: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'xs': '0 1px 2px 0 rgba(10, 30, 24, 0.06)',
        'soft': '0 10px 28px -10px rgba(10, 30, 24, 0.14)',
        'elevated': '0 22px 48px -12px rgba(10, 30, 24, 0.22)',
        'modal': '0 28px 64px -14px rgba(10, 30, 24, 0.34)',
      },
      transitionTimingFunction: {
        'botanical': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
