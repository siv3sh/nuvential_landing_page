/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#FAFAF7',
          surface: '#FFFFFF',
          elevated: '#F4F4EF',
        },
        brand: {
          primary: '#4F46E5',
          secondary: '#0D9488',
          violet: '#8B5CF6',
          coral: '#F2705B',
          amber: '#F59E0B',
        },
        product: {
          tally: '#0C7A53',
          leadscore: '#2563EB',
          store: '#A2572D',
          parcel: '#B91C3C',
        },
        text: {
          heading: '#0B1220',
          body: '#4B5563',
          muted: '#667085',
        },
        border: {
          subtle: '#E8E8E2',
          strong: '#D6D7CF',
        },
      },
      fontFamily: {
        display: ['Geist', 'system-ui', 'sans-serif'],
        body: ['Geist', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      fontSize: {
        hero: ['clamp(2.75rem, 6.2vw, 5.25rem)', { lineHeight: '1.02', letterSpacing: '-0.045em' }],
        '2xl-display': ['clamp(2rem, 4vw, 3.25rem)', { lineHeight: '1.08', letterSpacing: '-0.04em' }],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(11,18,32,0.04), 0 8px 24px -12px rgba(11,18,32,0.10)',
        lifted: '0 2px 4px rgba(11,18,32,0.04), 0 24px 48px -20px rgba(11,18,32,0.18)',
        float: '0 20px 50px -18px rgba(79,70,229,0.28), 0 4px 12px -4px rgba(11,18,32,0.08)',
      },
      animation: {
        'marquee': 'marquee 40s linear infinite',
        'marquee-reverse': 'marquee-reverse 40s linear infinite',
        'mesh-drift': 'mesh-drift 20s ease-in-out infinite alternate',
        'spin-slow': 'spin 20s linear infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        // Entrances in the first screen are CSS, so they start before the JavaScript arrives.
        'enter-line': 'enter-line 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'enter-rise': 'enter-rise 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'enter-fade-up': 'enter-fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'enter-scale': 'enter-scale 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'enter-drop': 'enter-drop 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'enter-fade': 'enter-fade 0.6s ease-out both',
        'scroll-cue': 'scroll-cue 1.8s ease-in-out infinite',
      },
      keyframes: {
        'enter-line': { from: { transform: 'translateY(100%)' }, to: { transform: 'none' } },
        // Moves without fading: text at opacity 0 would delay the largest paint.
        'enter-rise': { from: { transform: 'translateY(16px)' }, to: { transform: 'none' } },
        'enter-fade-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'enter-scale': {
          from: { opacity: '0', transform: 'scale(0.96)' },
          to: { opacity: '1', transform: 'none' },
        },
        'enter-drop': {
          from: { opacity: '0', transform: 'translateY(-100px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'enter-fade': { from: { opacity: '0' }, to: { opacity: '1' } },
        'scroll-cue': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(12px)' },
        },
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, calc(var(--drift, 10px) * -1), 0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'mesh-drift': {
          '0%': { transform: 'translate(0%, 0%) scale(1)' },
          '50%': { transform: 'translate(3%, -2%) scale(1.05)' },
          '100%': { transform: 'translate(-2%, 3%) scale(1.02)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '0.9' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
