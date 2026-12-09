import type { Config } from 'tailwindcss'

export default <Config>{
  darkMode: 'class',
  content: [
    './app/**/*.{vue,js,ts,jsx,tsx}',
    './components/**/*.{vue,js,ts,jsx,tsx}',
    './pages/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#fcfdfd',
        snow: '#ffffff',
        ink: {
          DEFAULT: '#1b1918',
          surface: '#22201e',
          elevated: '#2b2826',
          hover: '#2b2826',
          light: '#3a3634',
          border: '#312e2c',
        },
        muted: '#5c5856',
        line: '#e4e3e2',
        cyan: {
          DEFAULT: '#26d1f7',
          ink: '#06242c',
        },
        blue: {
          DEFAULT: '#1d9bf0',
          hover: '#1a8cd8',
          soft: 'rgb(29 155 240 / 0.1)',
        },
        violet: {
          DEFAULT: '#4c26f7',
          hover: '#3b17dc',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        lift: '0 16px 40px rgb(27 25 24 / 0.08)',
        glow: '0 28px 70px rgb(29 155 240 / 0.22)',
        'cyan-glow': '0 20px 50px rgb(38 209 247 / 0.25)',
      },
      animation: {
        rise: 'rise 760ms cubic-bezier(0.2, 0, 0, 1) forwards',
        'band-in': 'band-in 780ms cubic-bezier(0.2, 0, 0, 1) both',
        float: 'float 6s ease-in-out infinite',
        pulseSlow: 'pulseSlow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(16px)', filter: 'blur(6px)' },
          to: { opacity: '1', transform: 'none', filter: 'blur(0)' },
        },
        'band-in': {
          from: { opacity: '0', transform: 'scaleY(0.2)' },
          to: { opacity: '1', transform: 'scaleY(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
      maxWidth: {
        container: '1120px',
      },
    },
  },
  plugins: [],
}
