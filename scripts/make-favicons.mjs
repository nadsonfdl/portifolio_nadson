/**
 * Gera os PNGs do favicon/monograma a partir de public/favicon.svg.
 * Rode:  npm run favicons
 */
import sharp from 'sharp'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.dirname(fileURLToPath(new URL('.', import.meta.url)))
const svg = readFileSync(path.join(root, 'public/favicon.svg'))

const targets = [
  { file: 'favicon-16x16.png', size: 16 },
  { file: 'favicon-32x32.png', size: 32 },
  { file: 'apple-touch-icon.png', size: 180 },
  { file: 'icon-192x192.png', size: 192 },
  { file: 'icon-512x512.png', size: 512 },
]

for (const { file, size } of targets) {
  await sharp(svg, { density: 384 })
    .resize(size, size)
    .png()
    .toFile(path.join(root, 'public', file))
  console.log(`[favicons] ${file} (${size}x${size})`)
}
console.log('[favicons] concluído.')
