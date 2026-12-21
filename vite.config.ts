import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Caminhos relativos: o site publicado fica em /Portfolio/ no GitHub Pages.
// O currículo e os certificados ficam no repositório Curriculo.
export default defineConfig({
  base: './',
  plugins: [react()],
  // Alias do padrão shadcn: '@/components/ui/...' aponta para src/.
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
});
