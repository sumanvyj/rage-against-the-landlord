/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Sesh gives each session its own port; fall back to Vite's default.
const port = Number(process.env.SESH_SESSION_PORT ?? 5173);

export default defineConfig({
  // Relative asset paths: works under /rage-against-the-landlord/ on GitHub
  // Pages and locally, because hash routing always serves index.html.
  base: './',
  plugins: [react()],
  server: { port, strictPort: true },
  preview: { port, strictPort: true },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
  },
});
