/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        xd: {
          primary: '#5F9EA0',    // Azul Teal (telhado do logo)
          secondary: '#D2691E',  // Laranja (faixas/batentes)
          accent: '#FFD700',     // Amarelo (janelas)
          dark: '#00008B',       // Azul escuro (molduras)
          light: '#D3D3D3',      // Cinza claro (paredes)
          bg: '#0A0A0F',         // Fundo preto profundo
          card: '#1A1A2E',       // Cards escuros
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['SFMono-Regular', 'Menlo', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ping-slow': 'ping 3s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
    },
  },
  plugins: [],
}
