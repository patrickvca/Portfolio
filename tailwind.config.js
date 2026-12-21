/** @type {import('tailwindcss').Config} */
export default {
  // O site é sempre escuro: a classe dark fica fixa no <html>.
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Kanit', 'sans-serif'] },
      colors: {
        ink: '#0C0C0C',
        mist: '#D7E2EA',
        // Tokens do padrão shadcn usados pelos componentes de components/ui.
        background: '#0C0C0C',
        foreground: '#D7E2EA',
        border: 'rgba(215, 226, 234, 0.15)',
      },
    },
  },
  plugins: [],
};
