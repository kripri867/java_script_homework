import { defineConfig } from 'vite';
import autoprefixer from 'autoprefixer';

export default defineConfig({
base: '/java_script_homework/',
  css: {
    devSourcemap: true,
    postcss: {
      plugins: [autoprefixer()]
    }
  },
  build: {
    outDir: 'dist',
    cssMinify: true
  }
});
