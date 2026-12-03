import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, '/');
          if (normalized.includes('node_modules/recharts') || normalized.includes('node_modules/d3-')) {
            return 'charts';
          }
          if (normalized.includes('node_modules/qrcode.react')) {
            return 'qr';
          }
          if (
            normalized.includes('node_modules/react/') ||
            normalized.includes('node_modules/react-dom/') ||
            normalized.includes('node_modules/lucide-react')
          ) {
            return 'vendor';
          }
          if (
            normalized.includes('/src/data/chapter3.ts') ||
            normalized.includes('/src/data/diagramsAndDb.ts')
          ) {
            return 'data-ch3';
          }
          if (normalized.includes('/src/data/')) {
            return 'data-core';
          }
          if (
            normalized.includes('/src/components/SimulatorSection.tsx') ||
            normalized.includes('/src/components/simulator/')
          ) {
            return 'simulator';
          }
        },
      },
    },
  },
});
