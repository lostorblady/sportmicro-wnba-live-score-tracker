import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#081120',
        panel: '#101b33',
        accent: '#f55d8a'
      }
    }
  },
  plugins: []
};

export default config;
