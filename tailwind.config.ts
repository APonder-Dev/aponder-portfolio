import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans:    ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        // Night-sky base with a faint green cast
        bg:      { DEFAULT: '#06090a', 2: '#0a0f10', 3: '#0f1517' },
        ink:     { DEFAULT: '#eef4ef', 2: '#b7c2bb', 3: '#7d8a83', 4: '#4b5650' },
        line:    'rgba(255,255,255,0.08)',
        // Brand: "grass" lime + "emerald ore"
        lime:    { DEFAULT: '#b5f26b', 300: '#cdf79a', 400: '#b5f26b', 500: '#93d63f', 600: '#6fae1f' },
        ore:     { DEFAULT: '#3ee0a1', 300: '#7cf0c3', 400: '#3ee0a1', 500: '#1fbf83' },
        sky:     { DEFAULT: '#7cc8ff' },
        ember:   { DEFAULT: '#ffb35c' },
      },
      letterSpacing: { tightest: '-0.045em' },
      keyframes: {
        marquee:  { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        floaty:   { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        pulseDot: { '0%,100%': { opacity: '1' }, '50%': { opacity: '.35' } },
        shimmer:  { from: { backgroundPosition: '200% 0' }, to: { backgroundPosition: '-200% 0' } },
      },
      animation: {
        marquee:  'marquee 40s linear infinite',
        floaty:   'floaty 6s ease-in-out infinite',
        pulseDot: 'pulseDot 2s ease-in-out infinite',
        shimmer:  'shimmer 6s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
