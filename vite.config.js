import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-h3s1/
export default defineConfig({
  base: '/joye-h3s1/',
  server: {
    port: 5195,
    open: false
  },
  preview: {
    port: 4195
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
