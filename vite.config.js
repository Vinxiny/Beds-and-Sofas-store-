import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['logo.png', 'about-couple.jpg', 'about-staff.jpg'],
      manifest: {
        name: 'Beds & Sofas Spain',
        short_name: 'Beds & Sofas',
        description: 'Premium beds, mattresses and sofas in La Zenia',
        theme_color: '#C2185B',
        background_color: '#FAF8F6',
        display: 'standalone',
        orientation: 'portrait-primary',
        start_url: '/',
        icons: [
          {
            src: '/logo.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/logo.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,jpg,svg,webp}']
      }
    })
  ],
  server: {
    port: 3000
  }
})
