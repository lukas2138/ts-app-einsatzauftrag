import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Relative Basis: läuft unter https://einsatzauftrag.taktstruktur.de/ und lokal.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    target: 'es2022',
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      input: {
        app: resolve(import.meta.dirname, 'index.html'),
        anleitung: resolve(import.meta.dirname, 'anleitung.html'),
      },
    },
  },
});
