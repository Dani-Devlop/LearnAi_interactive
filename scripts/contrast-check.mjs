#!/usr/bin/env node
/**
 * V-5: automated light/dark theme contrast check for key interactive controls.
 * Serves ./out statically, opens key pages in BOTH themes, reads computed
 * styles, composites translucent backgrounds correctly and asserts every
 * checked element reaches >= 4.5:1 (WCAG AA for normal text).
 * Exit code 1 with a table of failures when anything is below threshold.
 *
 * Usage: node scripts/contrast-check.mjs [--root ./out] [--port 4173]
 */
import http from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { chromium } from 'playwright'
import { LESSONS } from '../src/lib/content.js'

const args = process.argv.slice(2)
const argOf = (k, d) => {
  const i = args.indexOf(k)
  return i >= 0 && args[i + 1] ? args[i + 1] : d
}
const ROOT = argOf('--root', './out')
const PORT = Number(argOf('--port', '4173'))
const BASE = '/LearnAi_interactive'
const MIN_RATIO = 4.5

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.ico': 'image/x-icon'
}

function serve() {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      try {
        let p = decodeURIComponent((req.url || '/').split('?')[0])
        if (p.startsWith(BASE)) p = p.slice(BASE.length) || '/'
        let file = join(ROOT, normalize(p).replace(/^([/\\])+/, ''))
        try {
          const st = await stat(file)
          if (st.isDirectory()) file = join(file, 'index.html')
        } catch {
          file = join(ROOT, '404.html')
        }
        const data = await readFile(file)
        res.writeHead(200, { 'content-type': MIME[extname(file)] || 'application/octet-stream' })
        res.end(data)
      } catch {
        res.writeHead(404).end('not found')
      }
    })
    server.listen(PORT, () => resolve(server))
  })
}

/* ---------- color math ---------- */
function parseColor(str) {
  // returns [r,g,b,a] from rgb()/rgba() computed string
  const m = str.match(/rgba?\(([^)]+)\)/)
  if (!m) return null
  const parts = m[1].split(',').map((s) => parseFloat(s.trim()))
  return [parts[0], parts[1], parts[2], parts.length > 3 ? parts[3] : 1]
}
function hexToRgb(h) {
  h = h.replace('#', '')
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}
function luminance([r, g, b]) {
  const lin = (c) => {
    c /= 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}
function contrast(fg, bg) {
  const l1 = luminance(fg)
  const l2 = luminance(bg)
  const hi = l1 > l2 ? l1 : l2
  const lo = l1 > l2 ? l2 : l1
  return (hi + 0.05) / (lo + 0.05)
}
function composite(fg, bg) {
  const a = fg[3]
  return [
    fg[0] * a + bg[0] * (1 - a),
    fg[1] * a + bg[1] * (1 - a),
    fg[2] * a + bg[2] * (1 - a),
    1
  ]
}

const IN_PAGE = (sel) => {
  const el = document.querySelector(sel)
  if (!el) return null
  const cs = getComputedStyle(el)
  const parseColor = (str) => {
    const m = str.match(/rgba?\(([^)]+)\)/)
    if (!m) return null
    const parts = m[1].split(',').map((x) => parseFloat(x.trim()))
    return [parts[0], parts[1], parts[2], parts.length > 3 ? parts[3] : 1]
  }
  const hexToRgb = (h) => {
    h = h.replace('#', '')
    if (h.length === 3) h = h.split('').map((c) => c + c).join('')
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
  }
  const composite = (fg, bg) => {
    const a = fg[3]
    return [fg[0] * a + bg[0] * (1 - a), fg[1] * a + bg[1] * (1 - a), fg[2] * a + bg[2] * (1 - a), 1]
  }
  const luminance = ([r, g, b]) => {
    const lin = (c) => {
      c /= 255
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    }
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
  }
  const contrast = (f, b) => {
    const l1 = luminance(f)
    const l2 = luminance(b)
    const hi = l1 > l2 ? l1 : l2
    const lo = l1 > l2 ? l2 : l1
    return (hi + 0.05) / (lo + 0.05)
  }
  const layers = []
  let node = el
  for (let depth = 0; node && depth < 40; depth++, node = node.parentElement) {
    const c = parseColor(getComputedStyle(node).backgroundColor)
    if (!c) continue
    layers.push(c)
    if (c[3] >= 1) break
  }
  let bg = [255, 255, 255, 1]
  for (let i = layers.length - 1; i >= 0; i--) bg = composite(layers[i], bg)
  let gradStops = null
  const bi = cs.backgroundImage || ''
  if (bi.includes('gradient')) {
    const stops = [...bi.matchAll(/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]+\)/g)].map((m) => m[0])
    gradStops = stops.map((x) => (x.startsWith('#') ? [...hexToRgb(x), 1] : parseColor(x))).filter(Boolean)
  }
  const fgRaw = parseColor(cs.color) || [0, 0, 0, 1]
  const fg = fgRaw[3] >= 1 ? fgRaw : composite(fgRaw, bg)
  const bgs = gradStops && gradStops.length ? gradStops.map((g) => composite(g, bg)) : [bg]
  const ratios = bgs.map((b) => contrast(fg, b))
  return {
    selector: sel,
    color: cs.color,
    background: cs.backgroundColor,
    gradient: gradStops ? bi.slice(0, 120) : null,
    worst: Math.min(...ratios).toFixed(2),
    best: Math.max(...ratios).toFixed(2)
  }
}


const CHECKS = [
  {
    page: '/playground/',
    selectors: [
      ['Run button', '[data-testid="run-button"]'],
      ['Reset button', '.code-toolbar button:nth-of-type(2)'],
      ['Save button', '.code-toolbar button:nth-of-type(3)'],
      ['Code name input', '.search-input.pg-name'],
      ['Status chip', '.code-toolbar .chip']
    ]
  },
  {
    page: '/settings/',
    selectors: [
      ['Theme icon button', '.topbar .icon-btn'],
      ['Reset progress btn', '[data-testid="settings-reset-btn"]'],
      ['Segmented active', '.seg button.active']
    ]
  },
  {
    page: '/lesson/' + LESSONS[0].id + '/',
    selectors: [
      ['Lesson title', '.lesson-body .page-title'],
      ['Lesson body text', '.lesson-body p'],
      ['Exercise card button', '.card .btn']
    ]
  },
  {
    page: '/',
    selectors: [
      ['Hero CTA (primary)', 'a.btn.btn-primary'],
      ['Topbar language btn', '[data-testid="locale-switcher"]'],
      ['Bottom nav item', '.bottom-nav a.active']
    ]
  }
]

const results = []
const server = await serve()
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 } })
const page = await ctx.newPage()
page.on('pageerror', (e) => console.error('[pageerror]', String(e).slice(0, 300)))
page.on('console', (m) => {
  if (m.type() === 'error') console.error('[console]', m.text().slice(0, 300))
})

// locale en + onboarded, so pages render fully in English
await ctx.addInitScript(() => {
  localStorage.setItem('onboarding.v5', 'done')
  localStorage.setItem('learnai.locale', 'en')
  localStorage.setItem('learnai.progress', localStorage.getItem('learnai.progress') || '""')
})

for (const theme of ['dark', 'light']) {
  for (const check of CHECKS) {
    await page.goto('http://127.0.0.1:' + PORT + BASE + check.page, { waitUntil: 'networkidle' })
    await page.evaluate((t) => {
      document.documentElement.dataset.theme = t
    }, theme)
    // wait for hydration: the app mounts interactive controls async
    await page.waitForSelector('[data-testid="locale-switcher"]', { timeout: 15000 }).catch(() => {})
    await page.waitForTimeout(600)
    for (const [label, sel] of check.selectors) {
      let r = await page.evaluate(IN_PAGE, sel)
      if (!r) {
        // one retry after a longer settle (slow hydration / lazy chunks)
        await page.waitForSelector(sel, { timeout: 6000 }).catch(() => {})
        await page.waitForTimeout(400)
        r = await page.evaluate(IN_PAGE, sel)
      }
      if (!r) {
        const dbg = await page.evaluate(() => ({
          url: location.href,
          h1: document.querySelector('h1') ? document.querySelector('h1').innerText.slice(0, 50) : '(none)',
          bodyLen: document.body.innerText.length,
          runBtn: document.querySelectorAll('[data-testid="run-button"]').length,
          iconBtns: document.querySelectorAll('.icon-btn').length
        }))
        console.error('MISSING CONTEXT', check.page, JSON.stringify(dbg))
        results.push({ theme, page: check.page, label, selector: sel, worst: 'MISSING', pass: false })
        continue
      }
      const ratio = parseFloat(r.worst)
      const pass = ratio >= MIN_RATIO
      results.push({ theme, page: check.page, label, selector: sel, worst: r.worst, best: r.best, gradient: r.gradient, pass })
    }
  }
}

await browser.close()
server.close()

let failed = 0
console.log('\nV-5 contrast check (min ratio ' + MIN_RATIO + ', worst-stop basis)\n')
for (const r of results) {
  const icon = r.pass ? 'PASS' : 'FAIL'
  const info = r.gradient ? ' (gradient worst ' + r.worst + ' / best ' + r.best + ')' : ''
  console.log(icon.padEnd(5), r.theme.padEnd(6), r.page.padEnd(34), r.label.padEnd(22), r.worst + info)
  if (!r.pass) failed++
}
console.log('\n' + (results.length - failed) + '/' + results.length + ' checks passed')
if (failed > 0) {
  console.error('CONTRAST CHECK FAILED: ' + failed + ' below ' + MIN_RATIO)
  process.exit(1)
}
process.exit(0)
