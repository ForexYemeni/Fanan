import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        royal: {
          black: '#101010',
          surface: '#191919',
          elevated: '#212121',
          gold: '#C6A15B',
          softGold: '#E2C98F',
          ivory: '#F7F4ED',
          muted: '#929292',
          success: '#238B65',
          danger: '#B94747',
        },
      },
      fontFamily: {
        display: ['"Cairo"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans Arabic"', '"Cairo"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 20px 50px -15px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(198, 161, 91, 0.14)',
        goldGlow: '0 10px 30px -10px rgba(198, 161, 91, 0.35)',
        subtle: '0 8px 24px -8px rgba(0, 0, 0, 0.55)',
      },
      borderRadius: {
        luxury: '1rem',
        royal: '1.25rem',
      },
      backgroundImage: {
        'gold-sheen': 'linear-gradient(135deg, #C6A15B 0%, #E2C98F 50%, #C6A15B 100%)',
        'royal-vignette': 'radial-gradient(circle at top, rgba(198, 161, 91, 0.10), transparent 62%)',
      },
    },
  },
  plugins: [],
};

export default config;
