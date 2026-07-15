/**
 * Otimização da imagem do Hero.
 *
 * Gera variantes AVIF/WebP/PNG a partir da foto de origem, em larguras
 * responsivas, dentro de /public/images.
 *
 * Como usar ao trocar a foto:
 *   1. Coloque a nova imagem (de preferência um retrato vertical em alta
 *      resolução, fundo transparente) em: design-assets/nadson-source.png
 *      (ou ajuste a constante SOURCE abaixo).
 *   2. Rode:  npm run images
 *   3. Os arquivos public/images/nadson-hero-*.{webp,png} são recriados.
 *
 * A pasta design-assets/ NÃO é publicada (fica fora de public/), então a
 * imagem de origem em alta resolução não é enviada no build.
 * Não faz upscaling: se a origem for menor que a largura alvo, ela é ignorada.
 */
import sharp from 'sharp'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.dirname(fileURLToPath(new URL('.', import.meta.url)))

// Primeira origem que existir é usada.
const CANDIDATES = ['design-assets/nadson-source.png', 'design-assets/nadson-original.jpg']
const SOURCE = CANDIDATES.map(p => path.join(root, p)).find(existsSync)

if (!SOURCE) {
  console.error('[images] Nenhuma imagem de origem encontrada em:', CANDIDATES.join(', '))
  process.exit(1)
}

const OUT = path.join(root, 'public/images')
const WIDTHS = [768] // largura de exibição do Hero (sem upscaling da origem 768²)
const BASENAME = 'nadson-hero'

const meta = await sharp(SOURCE).metadata()
console.log(`[images] origem: ${path.relative(root, SOURCE)} (${meta.width}x${meta.height})`)

for (const width of WIDTHS) {
  if (meta.width && width > meta.width) {
    console.log(`[images] pulando ${width}px (maior que a origem, evita upscaling)`)
    continue
  }
  const base = sharp(SOURCE).resize({ width, withoutEnlargement: true })
  await base.clone().webp({ quality: 80 }).toFile(path.join(OUT, `${BASENAME}-${width}.webp`))
  await base.clone().png({ compressionLevel: 9, quality: 82 }).toFile(path.join(OUT, `${BASENAME}-${width}.png`))
  console.log(`[images] gerado ${BASENAME}-${width}.{webp,png}`)
}

console.log('[images] concluído.')
