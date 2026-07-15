/**
 * Otimização do retrato do Hero.
 *
 * Gera o retrato principal (WebP + PNG) a partir da foto de origem, aplicando
 * trim() para remover a margem transparente/branca ao redor da pessoa — assim
 * a figura fica bem aproveitada no layout, sem crop de CSS.
 *
 * Como usar ao trocar a foto:
 *   1. Coloque a nova imagem (retrato meio-corpo, fundo transparente) em:
 *      design-assets/nadson-hero.png
 *   2. Rode:  npm run images
 *   3. Gera public/images/nadson-hero.{webp,png} e imprime as dimensões finais
 *      — ajuste width/height em src/components/hero/HeroPortrait.jsx se quiser
 *      zerar qualquer layout shift.
 *
 * A pasta design-assets/ NÃO é publicada; a origem em alta resolução não vai
 * para o build.
 */
import sharp from 'sharp'
import { existsSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.dirname(fileURLToPath(new URL('.', import.meta.url)))

const CANDIDATES = ['design-assets/nadson-hero.png', 'public/images/nadson-hero.png']
const SOURCE = CANDIDATES.map(p => path.join(root, p)).find(existsSync)

if (!SOURCE) {
  console.error('[images] Origem não encontrada. Coloque a foto em: design-assets/nadson-hero.png')
  process.exit(1)
}

const OUT = path.join(root, 'public/images')
mkdirSync(OUT, { recursive: true })

const MAX_HEIGHT = 1100 // altura de exibição suficiente para o Hero (sem upscaling)

// trim() remove a borda transparente/uniforme; resize limita a altura.
const base = sharp(SOURCE)
  .trim()
  .resize({ height: MAX_HEIGHT, fit: 'inside', withoutEnlargement: true })

await base.clone().webp({ quality: 82 }).toFile(path.join(OUT, 'nadson-hero.webp'))
await base.clone().png({ compressionLevel: 9, quality: 84 }).toFile(path.join(OUT, 'nadson-hero.png'))

const meta = await sharp(path.join(OUT, 'nadson-hero.png')).metadata()
console.log(`[images] origem: ${path.relative(root, SOURCE)}`)
console.log(`[images] gerado public/images/nadson-hero.{webp,png}`)
console.log(`[images] dimensões finais (após trim): ${meta.width}x${meta.height}`)
console.log(`[images] → em HeroPortrait.jsx use width="${meta.width}" height="${meta.height}" para zerar CLS.`)
