import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', '*.png'],
      manifest: {
        name: 'Vidya Rural Learning',
        short_name: 'Vidya',
        description: 'Offline education for rural India',
        theme_color: '#73d411',
        icons: [ /* add your icons */ ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}']
      }
    })
  ]
});
