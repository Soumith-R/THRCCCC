import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 5173,
    proxy: {
      '/legacy': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/legacy\//, '/'),
      },
      '/api': 'http://localhost:3001',
      '/images': 'http://localhost:3001',
      '/css': 'http://localhost:3001',
      '/media': 'http://localhost:3001',
      '/ourWorks': 'http://localhost:3001',
      '/publications': 'http://localhost:3001'
    }
  }
});
