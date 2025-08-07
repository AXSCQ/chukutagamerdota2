/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Colores inspirados en La Paz - Bolivia
        'lapaz-dark': '#1a1a2e',
        'lapaz-primary': '#16213e',
        'lapaz-gold': '#c9a96f', // Dorado más suave del escudo
        'lapaz-turquoise': '#4ecdc4', // Turquesa vibrante
        'lapaz-pink': '#ff6b9d', // Rosa del logo La Paz
        'lapaz-purple': '#a855f7', // Púrpura moderno
        'lapaz-orange': '#ff8a65', // Naranja del gradiente
        'lapaz-green': '#26d0ce', // Verde agua
        'lapaz-blue': '#45b7d1', // Azul cielo
        'lapaz-red': '#ef476f', // Rojo boliviano
        'lapaz-yellow': '#ffd23f', // Amarillo boliviano
        // Mantenemos algunos colores de Dota para coherencia
        'dota-dark': '#0a0e1a',
        'dota-blue': '#2563eb',
        'dota-red': '#dc2626',
      },
      fontFamily: {
        'display': ['Orbitron', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-gold': 'pulse-gold 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient': 'gradient 8s linear infinite',
      },
      keyframes: {
        glow: {
          '0%': { textShadow: '0 0 10px #c9a96f' },
          '100%': { textShadow: '0 0 20px #c9a96f, 0 0 30px #c9a96f' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gradient: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'pulse-gold': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201, 169, 111, 0.7)' },
          '50%': { boxShadow: '0 0 0 15px rgba(201, 169, 111, 0)' },
        },
      },
      backgroundImage: {
        'gradient-lapaz': 'linear-gradient(45deg, #4ecdc4, #ff6b9d, #a855f7, #ff8a65)',
        'gradient-bolivia': 'linear-gradient(135deg, #ef476f, #ffd23f, #26d0ce)',
      },
      backgroundSize: {
        '300%': '300% 300%',
      },
    },
  },
  plugins: [],
};
