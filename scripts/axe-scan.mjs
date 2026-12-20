#!/usr/bin/env node
/* F-11 evidence: axe-core scan on home, /learn, one lesson, playground (local build). */
import { createServer } from 'node:http'
import { readFileSync, existsSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import AxeBuilder from 'axe-core'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(root, 'out')
const BASE = '/LearnAi_interactive'
const PORT = 8182

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' }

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
    if (!existsSync(file)) { res.writeHead(404); res.end('nf'); return }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' })
    res.end(readFileSync(file))
  } catch { res.writeHead(500); res.end('err') }
})

import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const AXE = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8')

async function run(page, url, label) {
  await page.goto(url, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(1200)
  const res = await page.evaluate((src) => {
    window.axe = { run: undefined }
    eval(src)
    return window.axe.run(document, { resultTypes: ['violations'] })
  }, AXE).then((r) => r).catch(async () => {
    // fallback: inject via script tag
    await page.evaluate((src) => {
      const s = document.createElement('script'); s.textContent = src; document.head.appendChild(s)
    }, AXE)
    return page.evaluate(() => window.axe.run(document, { resultTypes: ['violations'] }))
  })
  const v = res.violations || []
  console.log(label + ': ' + v.length + ' violation kinds')
  for (const item of v) {
    const nodes = item.nodes || []
    console.log('  -', item.id, '(' + nodes.length + ' nodes)', '-', item.help)
  }
  return v.length
}

async function main() {
  await new Promise((r) => server.listen(PORT, r))
  const browser = await chromium.launch({ args: ['--no-sandbox'] })
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } })
  await ctx.addInitScript(() => {
    localStorage.setItem('onboarding.v5', 'done')
    localStorage.setItem('learnai.locale', 'en')
  })
  const page = await ctx.newPage()
  const base = 'http://127.0.0.1:' + PORT + BASE + '/'
  let totalBad = 0
  for (const theme of ['dark', 'light']) {
    for (const [sub, label] of [['', 'home /'], ['learn/', '/learn/'], ['lesson/numpy-01-what-is-numpy/', 'lesson numpy-01'], ['playground/', '/playground/']]) {
      await page.goto(base + sub, { waitUntil: 'domcontentloaded' })
      await page.evaluate((t) => {
        document.documentElement.dataset.theme = t
      }, theme)
      await page.waitForTimeout(1200)
      const v = await run(page, page.url(), theme + ' ' + label)
      if (v > 0) totalBad += v
    }
  }
  await browser.close()
  server.close()
  if (totalBad > 0) {
    console.error('AXE: ' + totalBad + ' violation kinds across both themes')
    process.exit(1)
  }
  console.log('AXE: 0 violations in BOTH themes')
}

main().catch((e) => { console.error('AXE ERROR:', e && e.message); process.exit(1) })
