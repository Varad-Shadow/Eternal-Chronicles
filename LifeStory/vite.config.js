import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['html2pdf.js'],
  },
  build: {
    rollupOptions: {
      output: {
        // Let Vite handle chunks automatically
      },
    },
  },
});
