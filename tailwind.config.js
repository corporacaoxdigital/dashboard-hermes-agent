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
          primary: '#D4A017',    // Dourado (letras XD)
          secondary: '#3D1C7A',  // Púrpura escuro (globo digital)
          accent: '#8A2BE2',     // Violeta neon (borda/anel)
          dark: '#B8860B',       // Dourado escuro (anel externo)
          light: '#C0C0C0',      // Prata (texto XDIGITAL)
          bg: '#1A0A2E',         // Roxo escuro profundo (globo digital)
          card: '#1E0F35',       // Cards roxos escuros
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
