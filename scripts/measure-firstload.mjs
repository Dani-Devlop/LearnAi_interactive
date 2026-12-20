#!/usr/bin/env node
/**
 * v6 W-1 measurement: honest first-load JS accounting.
 * Serves out/ statically, opens a FRESH browser context (no cache, no storage),
 * visits a route and sums every JavaScript response body actually downloaded.
 * Reports raw (decoded) bytes per file + gzip size of each file from disk,
 * so the before/after comparison is reproducible.
 *
 * Usage: node scripts/measure-firstload.mjs [route-subpath]  e.g. "" or "lesson/python-01-variables/"
 */
import { createServer } from 'node:http'
import { readFileSync, existsSync, statSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(root, 'out')
const BASE = '/LearnAi_interactive'
const PORT = 8179
const SUB = process.argv[2] || ''

if (!existsSync(path.join(OUT, 'index.html'))) {
  console.error('FATAL: run npm run build first (out/ missing)')
  process.exit(1)
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
  '.map': 'application/json'
}

const server = createServer((req, res) => {
  try {
    let p = decodeURIComponent(req.url.split('?')[0].split('#')[0])
    if (p.startsWith(BASE)) p = p.slice(BASE.length) || '/'
    let file = path.join(OUT, p)
    if (p.endsWith('/')) file = path.join(OUT, p, 'index.html')
    else if (!existsSync(file) || statSync(file).isDirectory()) {
      const alt = path.join(OUT, p, 'index.html')
      if (existsSync(alt)) file = alt
      else if (existsSync(path.join(OUT, p + '.html'))) file = path.join(OUT, p + '.html')
    }
    if (!existsSync(file)) {
      res.writeHead(404, { 'Content-Type': 'text/plain' })
      res.end('not found')
      return
    }
    const ext = path.extname(file)
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' })
    res.end(readFileSync(file))
  } catch {
    res.writeHead(500)
    res.end('err')
  }
})

const kb = (n) => (n / 1024).toFixed(1) + ' KB'

async function main() {
  await new Promise((r) => server.listen(PORT, r))
  const base = 'http://127.0.0.1:' + PORT + BASE + '/' + SUB

  const browser = await chromium.launch({ args: ['--no-sandbox'] })
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  const page = await ctx.newPage()

  const jsFiles = new Map() // url -> raw bytes
  page.on('response', async (res) => {
    try {
      const ct = (res.headers()['content-type'] || '').toLowerCase()
      if (!ct.includes('javascript')) return
      const body = await res.body()
      jsFiles.set(res.url(), body.length)
    } catch {}
  })

  await page.goto(base, { waitUntil: 'networkidle', timeout: 60000 })
  // give late dynamic imports a moment
  await page.waitForTimeout(2500)

  let raw = 0
  let gz = 0
  const rows = []
  for (const [url, size] of [...jsFiles.entries()].sort((a, b) => b[1] - a[1])) {
    const local = path.join(OUT, url.split(BASE + '/')[1] || '')
    let g = size
    try {
      g = gzipSync(readFileSync(local)).length
    } catch {}
    raw += size
    gz += g
    rows.push(kb(size).padStart(9) + ' (gz ' + kb(g).padStart(8) + ')  ' + path.basename(url))
  }
  console.log('ROUTE: /' + SUB + '   (fresh context, cache disabled by fresh browser)')
  console.log(rows.join('\n'))
  console.log('--------------------------------------------------------------')
  console.log('JS files: ' + jsFiles.size)
  console.log('FIRST-LOAD JS raw : ' + kb(raw))
  console.log('FIRST-LOAD JS gzip: ' + kb(gz))

  await browser.close()
  server.close()
}

main().catch((e) => {
  console.error('MEASURE ERROR:', e)
  process.exit(1)
})
