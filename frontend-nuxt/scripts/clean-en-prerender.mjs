#!/usr/bin/env node
/**
 * Tras el build:
 * 1) Deja solo la home EN en .output/public/en/
 * 2) Quita del manifiesto Nitro las entradas /en/<ruta> huérfanas
 *    (si no, Nitro intenta abrir el HTML borrado y responde 500).
 * El 301 real lo hace server/routes/en/[...slug].ts (+ middleware).
 */
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const enDir = join(root, '.output/public/en')

if (existsSync(enDir)) {
  const keep = new Set(['index.html', '200.html'])
  let removed = 0
  for (const name of readdirSync(enDir)) {
    if (keep.has(name)) continue
    rmSync(join(enDir, name), { recursive: true, force: true })
    removed++
  }
  console.log(`[clean-en] eliminados ${removed} ítems bajo public/en/`)
} else {
  console.log('[clean-en] sin carpeta public/en/')
}

const nitroPath = join(root, '.output/server/chunks/nitro/nitro.mjs')
if (existsSync(nitroPath)) {
  let s = readFileSync(nitroPath, 'utf8')
  const before = (s.match(/"\/en\/[^"]+\/index\.html"/g) || []).length
  s = s.replace(/  "\/en\/(?!index\.html)[^"]+": \{[\s\S]*?\n  \},?\n/g, '')
  writeFileSync(nitroPath, s)
  const after = (s.match(/"\/en\/[^"]+\/index\.html"/g) || []).length
  console.log(`[clean-en] manifiesto Nitro /en/*/index.html: ${before} → ${after}`)
} else {
  console.log('[clean-en] sin nitro.mjs (¿build incompleto?)')
}
