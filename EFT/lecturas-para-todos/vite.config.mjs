import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import istanbul from 'vite-plugin-istanbul';

// Con VITE_COVERAGE=true el código de src/ se instrumenta para medir la
// cobertura de las pruebas end-to-end de Cypress (ver `npm run e2e`).
export default defineConfig({
  plugins: [
    react(),
    istanbul({
      include: 'src/*',
      exclude: ['node_modules', 'cypress', 'src/**/*.test.*', 'src/setupTests.js'],
      extension: ['.js', '.jsx'],
      requireEnv: true,
    }),
  ],
  server: {
    host: 'localhost',
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': 'http://localhost:4000',
      '/graphql': 'http://localhost:4000',
    },
  },
});
