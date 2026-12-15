import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['aura-mark.svg'],
      manifest: {
        name: 'Obsidian Gold — Aura OS',
        short_name: 'Aura OS',
        description: 'Автономная персональная цифровая экосистема',
        lang: 'ru',
        theme_color: '#050507',
        background_color: '#050507',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [{ src: '/aura-mark.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,webmanifest,mp4,jpg}'],
        navigateFallback: 'index.html'
      }
    })
  ],
  server: { host: '0.0.0.0', port: 3000, strictPort: true, allowedHosts: ['4177-ia5c8ihj9fnpj6qu86e4m-5b9e39a2.us5.manus.computer'] },
  preview: { host: '0.0.0.0', port: 4173, strictPort: true, allowedHosts: ['.us5.manus.computer'] }
});
