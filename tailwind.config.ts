import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF2D55',
        accent: '#FFD700',
        dark: {
          bg: '#0a0a0f',
          surface: '#12121a',
          elevated: '#1a1a2e',
          card: '#222236',
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #FF2D55 0%, #FF6B35 50%, #FFD700 100%)',
      },
    },
  },
  plugins: [],
}
export default config
