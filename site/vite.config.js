import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 5175,
    host: true,
    // Los tokens y las tipografías viven en packages/design, fuera de site/
    fs: { allow: ['..'] },
  },
  build: {
    outDir: 'dist',
    // Sitio ligero: sin sourcemaps en producción.
    sourcemap: false,
    // Dos páginas: la portada y el aviso de privacidad
    rollupOptions: { input: ['index.html', 'privacidad.html'] },
  },
});
