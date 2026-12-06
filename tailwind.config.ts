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
        fanan: {
          navy: '#08265C',
          royal: '#104A9C',
          deep: '#061B42',
          lightBlue: '#EAF1FC',
          white: '#FFFFFF',
          softWhite: '#F7F9FD',
          gold: '#D5AD59',
          lightGold: '#F0D99E',
          textDark: '#14213D',
          textMuted: '#718096',
          success: '#168B68',
          danger: '#D84A55',
        },
      },
      fontFamily: {
        display: ['"Cairo"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans Arabic"', '"Cairo"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 28px -8px rgba(8, 38, 92, 0.08), 0 2px 6px -1px rgba(8, 38, 92, 0.04)',
        cardHover:
          '0 16px 36px -10px rgba(8, 38, 92, 0.14), 0 4px 12px -2px rgba(16, 74, 156, 0.08)',
        search:
          '0 12px 34px -8px rgba(8, 38, 92, 0.12), 0 0 0 1px rgba(234, 241, 252, 1)',
        goldCta:
          '0 10px 26px -6px rgba(213, 173, 89, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.45)',
        navyCta: '0 10px 24px -6px rgba(8, 38, 92, 0.35)',
        modal: '0 24px 60px -12px rgba(6, 27, 66, 0.28)',
      },
      borderRadius: {
        luxury: '1rem',
        royal: '1.25rem',
        pill: '9999px',
      },
      backgroundImage: {
        'royal-hero':
          'radial-gradient(circle at 28% 35%, rgba(16, 74, 156, 0.65) 0%, rgba(8, 38, 92, 0.92) 52%, #061B42 100%)',
        'gold-cta':
          'linear-gradient(135deg, #F0D99E 0%, #D5AD59 55%, #C79B42 100%)',
        'navy-cta':
          'linear-gradient(135deg, #104A9C 0%, #08265C 60%, #061B42 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
