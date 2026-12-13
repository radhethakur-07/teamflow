/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bone: {
          DEFAULT: '#F7F2EB',
          50: '#FAF7F2',
          100: '#F7F2EB',
          200: '#EFE7DC',
        },
        stone: {
          50: '#FAF7F2',
          100: '#F1EAE0',
          200: '#EAE1D5',
          300: '#DED2C2',
          400: '#C5B8A5',
          500: '#A49684',
        },
        ink: {
          DEFAULT: '#141210',
          950: '#0C0B09',
          900: '#141210',
          800: '#211E1A',
          700: '#312C26',
          600: '#4A433B',
          500: '#635B52',
          400: '#857B70',
        },
        vermilion: {
          DEFAULT: '#93000B',
          900: '#470004',
          800: '#5E0006',
          700: '#720008',
          600: '#93000B',
          500: '#B51A24',
          200: '#EBC2BE',
          100: '#F6E1DF',
          50: '#FCF1F0',
        },
        petrol: {
          DEFAULT: '#0F4C5C',
          900: '#072A33',
          800: '#0A3844',
          700: '#0F4C5C',
          600: '#166073',
          500: '#1F7A91',
          200: '#B7D5DD',
          100: '#E1ECEF',
          50: '#F1F7F8',
        },
        ochre: {
          50: '#FBF5E8',
          100: '#F5E7C8',
          500: '#A46D0E',
          700: '#6D4607',
        },
        moss: {
          100: '#E4ECE5',
          600: '#2E5B42',
          700: '#1F4430',
        },
      },
      fontFamily: {
        display: ['"Syne"', 'system-ui', 'sans-serif'],
        heading: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        mono: ['"Spline Sans Mono"', 'monospace'],
      },
      borderRadius: {
        arch: '6px',
        panel: '10px',
        card: '12px',
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgba(20, 18, 16, 0.06)',
        soft: '0 8px 24px -8px rgba(20, 18, 16, 0.10)',
        elevated: '0 18px 42px -12px rgba(20, 18, 16, 0.18)',
        modal: '0 24px 56px -14px rgba(20, 18, 16, 0.28)',
      },
      transitionTimingFunction: {
        studio: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
