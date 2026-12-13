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
          DEFAULT: '#FAF3E7', // Warm Honey-Ivory paper canvas
          50: '#FDF9F2',      // Elevated warm cream surface
          100: '#FAF3E7',     // Primary Warm Cream background
          200: '#F2E7D3',     // Rich parchment inset wells
          300: '#E3D4BA',     // Warm border lines
          400: '#CBB99B',     // Muted accent borders
        },
        ivory: '#FAF3E7',
        paper: {
          50: '#FDF9F2',
          100: '#FAF3E7',
          200: '#E4D8C5',
          300: '#CFC0AA',
          400: '#A6957E',
        },
        forest: {
          DEFAULT: '#163D32',
          950: '#0B221B',     // Enchanted Midnight Canopy
          900: '#163D32',     // Deep Forest Green (primary anchor)
          800: '#1D5242',
          700: '#236B50',     // Emerald Green
          600: '#2E7D5E',
          500: '#526745',     // Deep Moss (WCAG AA w/ cream text)
          400: '#748C65',     // Moss Green
          300: '#A8BFA5',     // Sage Green
          200: '#C5D6C0',
          100: '#DCEAD9',     // Soft Botanical Mint
          50: '#EEF5EC',
        },
        sakura: {
          DEFAULT: '#F2B8C6',
          900: '#3D1120',
          800: '#5A1E32',
          700: '#6B213B',     // Deep Mulberry Blossom Ink
          500: '#B95D7A',
          400: '#D98FA5',     // Dusty Rose
          300: '#E5A1B4',
          200: '#F2B8C6',     // Sakura Pink
          100: '#F9E5E9',     // Blush
          50: '#FFF4F6',      // Pale Sakura Mist
        },
        peach: {
          DEFAULT: '#EFC3A4', // Warm Peach
          50: '#FDF4EC',
          100: '#F8DFCC',
          200: '#EFC3A4',
          300: '#E2A57D',
          500: '#B85E34',
          700: '#7E3818',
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
        'xs': '0 1px 3px 0 rgba(11, 34, 27, 0.06)',
        'soft': '0 10px 26px -8px rgba(11, 34, 27, 0.12), 0 2px 6px -1px rgba(22, 61, 50, 0.05)',
        'elevated': '0 18px 40px -10px rgba(11, 34, 27, 0.18), 0 4px 12px -2px rgba(22, 61, 50, 0.08)',
        'modal': '0 28px 60px -12px rgba(11, 34, 27, 0.30), 0 8px 24px -4px rgba(22, 61, 50, 0.12)',
        'postal': '6px 6px 0px 0px #163D32',
        'postal-sm': '4px 4px 0px 0px #163D32',
        'postal-sakura': '6px 6px 0px 0px #D98FA5',
        'postal-emerald': '6px 6px 0px 0px #236B50',
      },
      transitionTimingFunction: {
        'botanical': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
