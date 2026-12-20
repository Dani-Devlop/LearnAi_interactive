#!/usr/bin/env node
/**
 * v6 W-1 (runs as npm "postbuild"): classify built JS/CSS into
 *   shell      — app shell chunks (framework, route chunks, css)
 *   locales.X  — per-locale lazy chunks:
 *                - the native title/goal chunk for X (8 fallback locales)
 *                - the body chunks the app resolves for X
 *                  (fa -> <lib>-fa, en -> <lib>-en, fallback locales -> <lib>-en)
 * and write out/sw-manifest.json consumed by public/sw.js (precaching) and by
 * scripts/smoke.mjs assertion 16 (fresh visits download only active-locale chunks).
 *
 * Classification source: each chunk's sourceMappingURL (.map) lists the webpack
 * module sources; a chunk containing src/content/bodies/<lib>-<loc>.mjs or
 * src/content/titles/<loc>.mjs belongs to that locale. Everything else is shell.
 */
import { readdirSync, readFileSync, existsSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(here, '..')
const OUT = path.join(root, 'out')
const BASE = '/LearnAi_interactive'

const FALLBACK = ['zh', 'hi', 'es', 'fr', 'pt', 'ru', 'ja', 'de']
const BODIES = ['python', 'numpy', 'pandas', 'matplotlib']

if (!existsSync(path.join(OUT, '_next'))) {
  console.error('FATAL: run npm run build first (out/_next missing)')
  process.exit(1)
}

let buildId = 'unknown'
try {
  buildId = readFileSync(path.join(root, '.next', 'BUILD_ID'), 'utf8').trim()
} catch {}

const shell = []
const locales = { en: [], fa: [] }
for (const f of FALLBACK) locales[f] = []
const bodyChunks = { en: [], fa: [] }

const chunkDir = path.join(OUT, '_next', 'static', 'chunks')
const cssDir = path.join(OUT, '_next', 'static', 'css')

const walk = (dir) => {
  const out = []
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name)
    const st = existsSync(p) && readdirSyncSafe(p)
    if (st) out.push(...walk(p))
    else out.push(p)
  }
  return out
}
const readdirSyncSafe = (p) => {
  try {
    readdirSync(p)
    return true
  } catch {
    return false
  }
}

function classify(relFile) {
  // relFile like '_next/static/chunks/123.abc123.chunk.js'
  const mapFile = path.join(OUT, relFile + '.map')
  if (relFile.endsWith('.js') && existsSync(mapFile)) {
    try {
      const map = JSON.parse(readFileSync(mapFile, 'utf8'))
      const sources = Array.isArray(map.sources) ? map.sources.join('\n') : ''
      const titleM = sources.match(/src\/content\/titles\/([a-z]{2})\.mjs/g)
      if (titleM) {
        const loc = titleM[0].match(/titles\/([a-z]{2})\.mjs/)[1]
        if (locales[loc]) return { kind: 'locale', loc }
      }
      const bodyM = sources.match(/src\/content\/bodies\/([a-z]+)-([a-z]{2})\.mjs/g)
      if (bodyM) {
        const m = bodyM[0].match(/bodies\/([a-z]+)-([a-z]{2})\.mjs/)
        return { kind: 'body', lib: m[1], loc: m[2] }
      }
    } catch {}
  }
  return { kind: 'shell' }
}

for (const abs of [...walk(chunkDir), ...(existsSync(cssDir) ? walk(cssDir) : [])]) {
  const rel = path.relative(OUT, abs).split(path.sep).join('/')
  if (!rel.endsWith('.js') && !rel.endsWith('.css')) continue
  const url = BASE + '/' + rel
  const c = classify(rel)
  if (c.kind === 'shell') shell.push(url)
  else if (c.kind === 'locale') locales[c.loc].push(url)
  else if (c.kind === 'body') {
    if (c.loc === 'en') {
      locales.en.push(url)
      bodyChunks.en.push(url)
      // the 8 fallback locales resolve their bodies to the en chunks
      for (const f of FALLBACK) locales[f].push(url)
    } else if (c.loc === 'fa') {
      locales.fa.push(url)
      bodyChunks.fa.push(url)
    }
  }
}

for (const k of Object.keys(locales)) locales[k].sort()
shell.sort()

const manifest = { buildId, generatedBy: 'scripts/gen-sw-manifest.mjs', shell, locales, bodyChunks }
writeFileSync(path.join(OUT, 'sw-manifest.json'), JSON.stringify(manifest))

console.log(
  'sw-manifest.json written: buildId=' + buildId +
    ' shell=' + shell.length +
    ' files, locale chunks: ' +
    Object.entries(locales)
      .map(([k, v]) => k + '=' + v.length)
      .join(', ')
)
