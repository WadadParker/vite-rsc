import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import rsc from "@vitejs/plugin-rsc"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss(),rsc()],
  environments: {
    rsc: {
      build: {
        rollupOptions: {
          input: { index: "./src/entry.rsc.tsx"}
        }
      }
    },

    ssr: {
      build: {
        rollupOptions: {
          input: { index: "./src/entry.ssr.tsx" }
        }
      }
    },

    client: {
      build: {
        rollupOptions: {
          input: { index: "./src/entry.browser.tsx"}
        }
      }
    }
  }
})
