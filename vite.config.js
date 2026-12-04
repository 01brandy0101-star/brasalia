import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// BASE=/brasalia/ para GitHub Pages; por defecto '/' (Netlify u otro dominio).
export default defineConfig({ base: process.env.BASE || '/', plugins: [react()], build: { sourcemap: false } });
