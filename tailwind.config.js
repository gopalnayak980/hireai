/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FAF8F4',
        ink: '#14130F',
        accent: '#FF5A1F',

        /* ---- Site-wide rebrand -------------------------------------------
           Every existing page uses indigo / violet / cyan / slate classes.
           Re-mapping those scales here re-themes the whole app at once:
             indigo -> signal orange (accent)
             violet -> rust
             cyan   -> amber
             slate  -> warm paper & ink neutrals                          */
        indigo: {
          50: '#FFF4EE', 100: '#FFE6D8', 200: '#FFCBB0', 300: '#FFA97E',
          400: '#FF8449', 500: '#FF5A1F', 600: '#D63D0A', 700: '#B03007',
          800: '#8A2606', 900: '#6E2108', 950: '#3E1104',
        },
        violet: {
          50: '#FDF2F0', 100: '#FBE0DB', 200: '#F6C0B6', 300: '#EE9686',
          400: '#E2644E', 500: '#CF4328', 600: '#B03320', 700: '#8F2A1C',
          800: '#6F2218', 900: '#571E16',
        },
        cyan: {
          50: '#FFFBEB', 100: '#FEF3C7', 200: '#FDE68A', 300: '#FCD34D',
          400: '#FBBF24', 500: '#F59E0B', 600: '#D97706', 700: '#B45309',
        },
        slate: {
          50: '#FAF8F4', 100: '#F3F0EA', 200: '#E7E3DA', 300: '#D3CEC2',
          400: '#A39E92', 500: '#78736A', 600: '#5A564E', 700: '#3F3C36',
          800: '#26241F', 900: '#14130F', 950: '#0C0B08',
        },
        primary: {
          50: '#FFF4EE', 100: '#FFE6D8', 200: '#FFCBB0', 300: '#FFA97E',
          400: '#FF8449', 500: '#FF5A1F', 600: '#D63D0A', 700: '#B03007',
          800: '#8A2606', 900: '#6E2108', 950: '#3E1104',
        },
        brand: {
          indigo: '#FF5A1F',
          violet: '#CF4328',
          cyan: '#F59E0B',
        },
        surface: { DEFAULT: '#FFFFFF', muted: '#FAF8F4', subtle: '#F3F0EA' },
        text: { primary: '#14130F', secondary: '#5A564E', muted: '#A39E92' },
        semantic: { success: '#10B981', warning: '#F59E0B', error: '#EF4444', info: '#3B82F6' },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        display: ['"Fraunces"', '"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        heading: ['"Fraunces"', 'Georgia', 'serif'],
      },
      boxShadow: {
        subtle: '0 1px 0 0 rgba(20, 19, 15, 0.04)',
        card: '0 1px 0 0 rgba(20, 19, 15, 0.03)',
        'card-hover': '0 18px 40px -24px rgba(20, 19, 15, 0.35)',
        'ai-glow': '0 0 0 1px rgba(255, 90, 31, 0.25), 0 12px 30px -18px rgba(255, 90, 31, 0.45)',
        'btn-primary': '0 10px 24px -14px rgba(255, 90, 31, 0.6)',
        'btn-ai': '0 10px 24px -14px rgba(255, 90, 31, 0.6)',
      },
      borderRadius: {
        lg: '6px',
        xl: '8px',
        '2xl': '12px',
      },
      animation: {
        shimmer: 'shimmer 2s infinite linear',
        'pulse-subtle': 'pulseSubtle 2.5s infinite ease-in-out',
        fadeUp: 'fadeUp .7s ease-out both',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
