// Configuración de Vite (servidor de desarrollo y compilación) y de Vitest (pruebas).
// https://vite.dev/config/  ·  https://vitest.dev/config/
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  test: {
    // jsdom simula un navegador dentro de Node para poder dibujar componentes.
    environment: 'jsdom',
    setupFiles: './src/configurar-pruebas.js',
  },
});
