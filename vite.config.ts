import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import tailwindcss from "@tailwindcss/vite"
// import { cloudflare } from "@cloudflare/vite-plugin"

// https://vite.dev/config/
export default defineConfig({
  // Vite DevTools is disabled: its inline <script> breaks with
  // @cloudflare/vite-plugin on Windows (html-proxy id contains backslashes,
  // causing "No matching HTML proxy module found").
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    // cloudflare()
  ],
})
