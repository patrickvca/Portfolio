import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Caminhos relativos: o site publicado fica em /Portfolio/ no GitHub Pages.
// Duas páginas: a inicial e a de certificados.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        certificados: resolve(__dirname, 'certificados.html'),
      },
    },
  },
});
