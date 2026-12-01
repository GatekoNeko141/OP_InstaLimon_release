// Genera una copia de index.html por ruta para que GitHub Pages
// responda 200 en recargas directas (/download, /changelog, /privacy)
// y añade 404.html como respaldo SPA.
import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'dist'
const routes = ['download', 'changelog', 'privacy']
const index = join(dist, 'index.html')

for (const route of routes) {
  mkdirSync(join(dist, route), { recursive: true })
  copyFileSync(index, join(dist, route, 'index.html'))
}
copyFileSync(index, join(dist, '404.html'))
console.log(`postbuild: ${routes.length} rutas + 404.html generadas`)
