import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// Link directo a Docencia (<sitio>/docencia/): un hosting estático no tiene
// fallback de SPA, así que se copia el index.html ya armado a
// docencia/index.html; Brochure.jsx lee la ruta y fija Docencia.
const docenciaEntry = () => ({
  name: 'docencia-entry',
  apply: 'build',
  closeBundle() {
    const dist = resolve(import.meta.dirname, 'dist')
    mkdirSync(resolve(dist, 'docencia'), { recursive: true })
    // Las rutas son relativas (./assets/...): la copia, un nivel más
    // adentro, tiene que apuntar a ../assets/...
    const html = readFileSync(resolve(dist, 'index.html'), 'utf8')
    writeFileSync(resolve(dist, 'docencia', 'index.html'), html.replaceAll('"./', '"../'))
  }
})
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Rutas relativas: el sitio funciona en la raíz de un dominio o en
  // cualquier subcarpeta (GitHub Pages, cPanel, IIS, etc.).
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    docenciaEntry(),
  ],
})
