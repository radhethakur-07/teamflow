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
          50: '#FAF8F5',   // Warm ivory canvas
          100: '#F3EFE8',  // Soft sand tint (sidebar & wells)
          200: '#E7E1D6',  // Hairline borders & subtle dividers
          300: '#D6CEC0',  // Muted border hover
          400: '#AFA595',
        },
        ink: {
          DEFAULT: '#1C1917', // Warm espresso charcoal
          900: '#1C1917',
          800: '#292524',
          700: '#44403C',
          600: '#57534E',     // Secondary readable body
          500: '#78716C',     // Muted metadata
          400: '#A8A29E',     // Placeholders & subtle icons
        },
        signal: {
          DEFAULT: '#CA4D2B', // Warm editorial terracotta (AA contrast with white)
          50: '#FDF3EF',
          100: '#FAE2D8',
          200: '#F4C2AE',
          400: '#E06A47',
          500: '#CA4D2B',
          600: '#B23E1F',
          700: '#8F3017',
        },
        ochre: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          400: '#F59E0B',     // Warm honey amber
          500: '#D97706',
          600: '#B45309',
          700: '#92400E',
        },
        forest: {
          50: '#ECF7F1',
          100: '#D1EFE0',     // Soft sage tint
          200: '#A7E0C5',
          500: '#1F7A54',     // Deep botanical sage
          600: '#176243',
          700: '#114A32',
        },
        cobalt: {
          50: '#EEF7F6',
          100: '#D5ECEA',     // Calm coastal teal tint
          200: '#ACD8D4',
          500: '#1D706B',     // Muted editorial teal
          600: '#165955',
          700: '#114441',
        },
        peach: {
          50: '#FDF4F0',
          100: '#FBE5DC',
          200: '#F5C7B6',
          400: '#E89275',
        },
        crimson: {
          50: '#FEF2F2',
          100: '#FEE2E2',
          200: '#FECACA',
          500: '#DC2626',
          600: '#B91C1C',
          700: '#991B1B',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'xs': '0 1px 2px 0 rgba(28, 25, 23, 0.05)',
        'soft': '0 2px 8px -2px rgba(28, 25, 23, 0.07), 0 1px 3px -1px rgba(28, 25, 23, 0.04)',
        'elevated': '0 10px 25px -5px rgba(28, 25, 23, 0.08), 0 4px 10px -4px rgba(28, 25, 23, 0.04)',
        'modal': '0 24px 48px -12px rgba(28, 25, 23, 0.16), 0 4px 16px -4px rgba(28, 25, 23, 0.06)',
      },
    },
  },
  plugins: [],
};
