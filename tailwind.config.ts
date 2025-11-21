import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cosmic Metaverse Palette
        cosmic: {
          black: '#000000',
          void: '#0a0a0f',
          deep: '#0f0f1a',
          dark: '#141428',
        },
        pulsar: {
          DEFAULT: '#00BFFF',
          light: '#66D9FF',
          dark: '#0099CC',
          glow: '#00BFFF',
        },
        nova: {
          DEFAULT: '#FF1493',
          light: '#FF69B4',
          dark: '#CC1076',
          glow: '#FF1493',
        },
        energy: {
          DEFAULT: '#32CD32',
          light: '#7CFC00',
          dark: '#228B22',
          glow: '#32CD32',
        },
        plasma: {
          DEFAULT: '#FFFFFF',
          dim: '#E0E0E0',
          muted: '#A0A0A0',
        },
        xp: {
          gold: '#FFD700',
          purple: '#9B59B6',
          blue: '#3498DB',
        },
      },
      fontFamily: {
        display: ['Exo', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'scan': 'scan 2s linear infinite',
        'warp': 'warp 1s ease-in-out',
        'flicker': 'flicker 0.15s infinite',
        'hologram': 'hologram 4s ease-in-out infinite',
        'particle': 'particle 3s linear infinite',
        'portal-spin': 'portal-spin 8s linear infinite',
        'energy-flow': 'energy-flow 3s ease-in-out infinite',
        'text-glow': 'text-glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': {
            boxShadow: '0 0 20px rgba(0, 191, 255, 0.5), 0 0 40px rgba(0, 191, 255, 0.3)'
          },
          '50%': {
            boxShadow: '0 0 40px rgba(0, 191, 255, 0.8), 0 0 80px rgba(0, 191, 255, 0.5)'
          },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'scan': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'warp': {
          '0%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
          '50%': { transform: 'scale(0.5) rotate(180deg)', opacity: '0.5' },
          '100%': { transform: 'scale(1) rotate(360deg)', opacity: '1' },
        },
        'flicker': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        'hologram': {
          '0%, 100%': {
            opacity: '1',
            filter: 'hue-rotate(0deg)',
          },
          '50%': {
            opacity: '0.9',
            filter: 'hue-rotate(15deg)',
          },
        },
        'particle': {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '1' },
          '100%': { transform: 'translateY(-100px) scale(0)', opacity: '0' },
        },
        'portal-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'energy-flow': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'text-glow': {
          '0%': { textShadow: '0 0 10px rgba(0, 191, 255, 0.5)' },
          '100%': { textShadow: '0 0 20px rgba(0, 191, 255, 0.8), 0 0 30px rgba(255, 20, 147, 0.4)' },
        },
      },
      boxShadow: {
        'neon-blue': '0 0 20px rgba(0, 191, 255, 0.5), 0 0 40px rgba(0, 191, 255, 0.3)',
        'neon-pink': '0 0 20px rgba(255, 20, 147, 0.5), 0 0 40px rgba(255, 20, 147, 0.3)',
        'neon-green': '0 0 20px rgba(50, 205, 50, 0.5), 0 0 40px rgba(50, 205, 50, 0.3)',
        'hologram': '0 0 30px rgba(0, 191, 255, 0.4), inset 0 0 20px rgba(255, 20, 147, 0.2)',
        'portal': '0 0 60px rgba(0, 191, 255, 0.6), 0 0 120px rgba(255, 20, 147, 0.4)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'cosmic-gradient': 'linear-gradient(135deg, #000000 0%, #0a0a0f 50%, #141428 100%)',
        'portal-gradient': 'conic-gradient(from 0deg, #00BFFF, #FF1493, #32CD32, #00BFFF)',
        'energy-gradient': 'linear-gradient(90deg, #00BFFF, #FF1493, #00BFFF)',
      },
    },
  },
  plugins: [],
} satisfies Config;
