#!/usr/bin/env node
/**
 * v6 smoke tests (Playwright headless against a local static server of out/).
 * The 16 assertions (E):
 *  1) fresh visit -> wizard in ENGLISH with exactly 10 language options (V-1)
 *  2) choosing fa flips dir to rtl AND the Lion-and-Sun icon renders for fa (V-2/V-3)
 *  3) wizard -> /learn roadmap (skip writes en defaults)
 *  4) drawer >= 100 lesson links grouped by library/section
 *  5) playground starter code present and Run prints output < 30s
 *  6) clicking first ready-made sample loads its exact code into the editor (V-6)
 *  7) language menu panel opaque and above content in both themes (V-4)
 *  8) light theme: Reset/Save/Run contrast >= 4.5 (V-5)
 *  9) overlay allowlist only (A-3)
 * 10) install button box does not intersect bottom nav
 * 11) no horizontal scroll at 360px on /, /onboarding/, /learn/, /playground/, one lesson
 *     AND sample labels not clipped (V-7)
 * 12) editor height <= 60vh on mobile (V-8)
 * 13) beginner deep-link -> wizard -> skip -> lesson unlocked (A-1)
 * 14) => 13 passes as 14 checks (3a + 3b) — previous bar preserved
 * 15) zh locale: sidebar lesson titles render in Chinese AND a lesson page
 *     shows the body-English coverage chip (W-2/W-3)
 * 16) fresh visit downloads only active-locale chunks — no other-locale chunk
 *     requests (W-1, classified via out/sw-manifest.json)
 */
import { createServer } from 'node:http'
import { readFileSync, existsSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { SAMPLES } from '../src/lib/content.js'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(root, 'out')
const BASE = '/LearnAi_interactive'
const PORT = 8177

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
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain'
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

// v6 W-1: chunk classification for assertion 16 (same source as public/sw.js)
const swManifest = existsSync(path.join(OUT, 'sw-manifest.json'))
  ? JSON.parse(readFileSync(path.join(OUT, 'sw-manifest.json'), 'utf8'))
  : null

const results = []
const add = (n, ok, note) => {
  results.push({ n, ok, note })
  console.log((ok ? 'PASS' : 'FAIL') + ' — ' + n + (note ? ' (' + note + ')' : ''))
}

const FLOATING_ALLOW = new Set([
  'install-float', 'confetti-canvas', 'toast-stack', 'toasts', 'locale-menu'
])

async function countForbiddenFloating(page) {
  return page.evaluate((allow) => {
    const els = [...document.querySelectorAll('body *')]
    const bad = []
    for (const el of els) {
      const cs = getComputedStyle(el)
      if (cs.position !== 'fixed' && cs.position !== 'sticky') continue
      const r = el.getBoundingClientRect()
      if (r.width === 0 || r.height === 0) continue
      const cls = String(el.className || '')
      const clsOk = allow.some((a) => cls.includes(a))
      const chromeOk = ['skip-link', 'topbar', 'bottom-nav', 'sidebar', 'sidebar-overlay', 'shell'].some((a) => cls.includes(a))
      const insideChrome = el.closest('.shell') && chromeOk
      const isConfetti = el.tagName === 'CANVAS'
      if (!clsOk && !chromeOk && !insideChrome && !isConfetti) {
        bad.push(el.tagName + '.' + cls)
      }
    }
    return bad
  }, [...FLOATING_ALLOW])
}

/* V-5 inline contrast evaluator (worst-stop basis, like scripts/contrast-check.mjs) */
async function toolbarContrast(page) {
  return page.evaluate(() => {
    const parse = (str) => {
      const m = str.match(/rgba?\(([^)]+)\)/)
      if (!m) return null
      const parts = m[1].split(',').map((s) => parseFloat(s.trim()))
      return [parts[0], parts[1], parts[2], parts.length > 3 ? parts[3] : 1]
    }
    const hex = (h) => {
      h = h.replace('#', '')
      if (h.length === 3) h = h.split('').map((c) => c + c).join('')
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
    }
    const lum = ([r, g, b]) => {
      const lin = (c) => {
        c /= 255
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
      }
      return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
    }
    const ratio = (f, b) => {
      const l1 = lum(f)
      const l2 = lum(b)
      const hi = l1 > l2 ? l1 : l2
      const lo = l1 > l2 ? l2 : l1
      return (hi + 0.05) / (lo + 0.05)
    }
    const mix = (f, b) => [f[0] * f[3] + b[0] * (1 - f[3]), f[1] * f[3] + b[1] * (1 - f[3]), f[2] * f[3] + b[2] * (1 - f[3]), 1]
    const out = {}
    const sels = { run: '[data-testid="run-button"]', reset: '.code-toolbar button:nth-of-type(2)', save: '.code-toolbar button:nth-of-type(3)' }
    for (const [k, sel] of Object.entries(sels)) {
      const el = document.querySelector(sel)
      if (!el) { out[k] = null; continue }
      const layers = []
      let node = el
      for (let d = 0; node && d < 40; d++, node = node.parentElement) {
        const c = parse(getComputedStyle(node).backgroundColor)
        if (!c) continue
        layers.push(c)
        if (c[3] >= 1) break
      }
      let bg = [255, 255, 255, 1]
      for (let i = layers.length - 1; i >= 0; i--) bg = mix(layers[i], bg)
      let bgs = [bg]
      const bi = getComputedStyle(el).backgroundImage || ''
      if (bi.includes('gradient')) {
        const stopStrs = [...bi.matchAll(/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]+\)/g)].map((m) => m[0])
        const stops = stopStrs.map((x) => (x.startsWith('#') ? [...hex(x), 1] : parse(x)))
        if (stops.filter(Boolean).length) bgs = stops.filter(Boolean).map((s) => mix(s, bg))
      }
      const fg = parse(getComputedStyle(el).color)
      out[k] = Math.min(...bgs.map((b) => ratio(fg, b))).toFixed(2)
    }
    return out
  })
}

async function main() {
  await new Promise((r) => server.listen(PORT, r))
  const base = 'http://127.0.0.1:' + PORT + BASE + '/'

  const browser = await chromium.launch({ args: ['--no-sandbox'] })

  // ---------- 1..3: fresh visitor onboarding flow (desktop context) ----------
  const fresh = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  const fp = await fresh.newPage()
  fp.setDefaultTimeout(45000)

  await fp.goto(base, { waitUntil: 'domcontentloaded' })
  await fp.waitForURL(/onboarding/, { timeout: 20000 })
  await fp.waitForSelector('.wiz-seg', { timeout: 20000 })
  const langOptions = await fp.locator('[role="radiogroup"] [role="radio"]').count()
  const segCount = await fp.locator('.wiz-seg').count()
  const wizardHeading = await fp.locator('.page-title').first().innerText()
  const wizardIsEnglish = wizardHeading.includes("Let's set up your path")
  const langSavedInitial = await fp.evaluate(() => localStorage.getItem('learnai.locale'))
  add(
    '1 fresh visit -> wizard in ENGLISH with exactly 10 language options',
    langOptions === 10 && segCount === 5 && wizardIsEnglish && (langSavedInitial === null || langSavedInitial === 'en'),
    `options=${langOptions}, segments=${segCount}, en=${wizardIsEnglish}, saved=${langSavedInitial}`
  )

  // 2) choosing fa flips dir to rtl AND Lion-and-Sun icon renders for fa.
  // Clicking a language auto-advances to step 2, so go back to the language
  // step via the progress segment to verify the fa row icon.
  const faRadio = fp.locator('[role="radio"]', { hasText: 'فارسی' }).first()
  await faRadio.click()
  await fp.waitForTimeout(700) // dir flip + auto-advance settle
  const dirAfterFa = await fp.evaluate(() => document.documentElement.dir)
  const langAfterFa = await fp.evaluate(() => document.documentElement.lang)
  await fp.locator('.wiz-seg').first().click()
  await fp.waitForTimeout(700) // back on the language step
  const faIconCount = await fp.evaluate(() => document.querySelectorAll('[data-testid="fa-lion-sun-icon"]').length)
  const faIconLoaded = await fp.evaluate(() => {
    const img = document.querySelector('[data-testid="fa-lion-sun-icon"]')
    return img && img.complete && img.naturalWidth > 0
  })
  add(
    '2 choosing fa flips dir to rtl AND Lion-and-Sun icon renders',
    dirAfterFa === 'rtl' && langAfterFa === 'fa' && faIconCount >= 1 && faIconLoaded,
    `dir=${dirAfterFa}, lang=${langAfterFa}, icon=${faIconCount}, loaded=${faIconLoaded}`
  )

  // 3) wizard -> /learn roadmap (skip writes en defaults, ?next preserved)
  const skipVisible = await fp.locator('.wizard-skip').count()
  await fp.locator('.wizard-skip').click()
  await fp.waitForURL((u) => !/onboarding/.test(u.pathname), { timeout: 20000 })
  await fp.waitForTimeout(500)
  const url = fp.url()
  const langSaved = await fp.evaluate(() => localStorage.getItem('learnai.locale'))
  const onboarded = await fp.evaluate(() => localStorage.getItem('onboarding.v5'))
  add(
    '3a skip writes en defaults and returns to the preserved ?next target',
    skipVisible === 1 && !/onboarding/.test(url) && onboarded !== null && langSaved === 'en' && url.endsWith(BASE + '/'),
    `url=${url}, locale=${langSaved}, flag=${onboarded}`
  )
  // 3b: direct /onboarding visit without ?next must default to the /learn roadmap
  await fp.goto(base + 'onboarding/', { waitUntil: 'domcontentloaded' })
  await fp.waitForSelector('.wizard-skip', { timeout: 20000 })
  await fp.locator('.wizard-skip').click()
  await fp.waitForURL((u) => /\/learn/.test(u.pathname), { timeout: 20000 })
  add('3b wizard without ?next lands on /learn roadmap', /\/learn/.test(fp.url()), `url=${fp.url()}`)
  await fresh.close()

  // ---------- 4: drawer lesson links grouped (mobile context) ----------
  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } })
  await mobile.addInitScript(() => localStorage.setItem('onboarding.v5', 'done'))
  const mp = await mobile.newPage()
  mp.setDefaultTimeout(60000)
  await mp.goto(base, { waitUntil: 'domcontentloaded' })
  await mp.waitForSelector('.menu-btn', { timeout: 20000 })
  await mp.click('.menu-btn')
  await mp.waitForSelector('.sidebar.open', { timeout: 10000 })
  const rows = await mp.locator('.tree-lib-row').all()
  for (const r of rows) await r.click()
  await mp.waitForTimeout(500)
  const lessonLinks = await mp.locator('.sidebar .tree-lesson').count()
  const libRows = await mp.locator('.tree-lib-row').count()
  add('4 drawer >= 100 lesson links grouped by library', lessonLinks >= 100 && libRows === 4, `links=${lessonLinks}, libs=${libRows}`)
  await mp.keyboard.press('Escape')
  await mp.waitForTimeout(300)

  // ---------- 5: playground starter + run < 30s ----------
  await mp.goto(base + 'playground/', { waitUntil: 'domcontentloaded' })
  await mp.waitForSelector('.cm-content', { timeout: 20000 })
  const starter = await mp.locator('.cm-content').first().innerText()
  const hasStarter = starter.includes('np.array') && starter.includes('sum()')
  await mp.waitForFunction(
    () => {
      const b = document.querySelector('[data-testid="run-button"]')
      return b && !b.disabled
    },
    { timeout: 60000 }
  )
  await mp.locator('[data-testid="run-button"]').click()
  let outputOk = false
  try {
    await mp.waitForFunction(
      () => {
        const o = document.querySelector('.output-box')
        return o && o.innerText && o.innerText.includes('15')
      },
      { timeout: 30000 }
    )
    outputOk = true
  } catch {}
  add('5 playground starter + Run output within 30s', hasStarter && outputOk, hasStarter ? (outputOk ? 'output OK' : 'no output') : 'starter missing')

  // ---------- 6: clicking first ready-made sample loads its exact code ----------
  await mp.click('[data-testid="sample-card-0"]')
  await mp.waitForTimeout(700)
  const editorDoc = await mp.evaluate(() => (window.__learnaiEditor ? window.__learnaiEditor.state.doc.toString() : null))
  const sampleCode = SAMPLES[0].code
  const toastShown = await mp.evaluate(() => document.body.innerText.includes('Sample loaded'))
  add(
    '6 first sample click loads its exact code into the editor',
    editorDoc === sampleCode && toastShown,
    `docMatch=${editorDoc === sampleCode}, toast=${toastShown}`
  )

  // ---------- 7: language menu opaque + above content in both themes ----------
  const menuIssues = []
  for (const theme of ['dark', 'light']) {
    await mp.evaluate((t) => {
      localStorage.setItem('learnai.locale', 'en')
      localStorage.setItem('learnai.locale.v', '2')
      document.documentElement.dataset.theme = t
    }, theme)
    await mp.waitForTimeout(400)
    await mp.click('[data-testid="locale-switcher"]')
    await mp.waitForSelector('[data-testid="locale-menu"]', { timeout: 5000 })
    const m = await mp.evaluate(() => {
      const menu = document.querySelector('[data-testid="locale-menu"]')
      const cs = getComputedStyle(menu)
      const bg = cs.backgroundColor
      const alpha = bg.startsWith('rgba') ? parseFloat(bg.split(',')[3]) : 1
      const z = parseInt(cs.zIndex || '0', 10)
      // fa row shows the Lion-and-Sun icon inside the menu too
      const faImg = menu.querySelectorAll('[data-testid="fa-lion-sun-icon"]').length
      return { bg, alpha, z, faImg, rows: menu.querySelectorAll('.locale-item').length }
    })
    if (!(m.alpha === 1 && m.z >= 100 && m.rows === 10 && m.faImg >= 1)) {
      menuIssues.push(theme + ': alpha=' + m.alpha + ' z=' + m.z + ' rows=' + m.rows + ' faImg=' + m.faImg)
    }
    await mp.keyboard.press('Escape')
    await mp.waitForTimeout(250)
  }
  add('7 language menu opaque + above content in both themes', menuIssues.length === 0, menuIssues.join('; ') || 'ok dark+light')

  // ---------- 8: light theme Reset/Save/Run contrast >= 4.5 ----------
  await mp.evaluate(() => {
    document.documentElement.dataset.theme = 'light'
  })
  await mp.waitForFunction(
    () => {
      const b = document.querySelector('[data-testid="run-button"]')
      return b && !b.disabled
    },
    { timeout: 60000 }
  )
  await mp.waitForTimeout(400)
  const runState = await mp.evaluate(() => {
    const b = document.querySelector('[data-testid="run-button"]')
    return { disabled: b.disabled, opacity: getComputedStyle(b).opacity }
  })
  const ct = await toolbarContrast(mp)
  const ctOk =
    ct.run && ct.reset && ct.save &&
    parseFloat(ct.run) >= 4.5 && parseFloat(ct.reset) >= 4.5 && parseFloat(ct.save) >= 4.5
  add('8 light theme Run/Reset/Save contrast >= 4.5', !!ctOk && !runState.disabled, `run=${ct.run}, reset=${ct.reset}, save=${ct.save}, disabled=${runState.disabled}`)

  // ---------- 9: floating overlay allowlist on / and /onboarding ----------
  const overlays = []
  await mp.goto(base, { waitUntil: 'domcontentloaded' })
  await mp.waitForTimeout(900)
  const badHome = await countForbiddenFloating(mp)
  if (badHome.length) overlays.push('/:' + badHome.join('|'))
  await mp.goto(base + 'onboarding/', { waitUntil: 'domcontentloaded' })
  await mp.waitForTimeout(700)
  const badWiz = await countForbiddenFloating(mp)
  if (badWiz.length) overlays.push('/onboarding/:' + badWiz.join('|'))
  add('9 floating overlay allowlist respected on / and /onboarding', overlays.length === 0, overlays.join(' ; ') || 'clean')

  // ---------- 10: install button vs bottom nav + dismiss ----------
  await mp.goto(base, { waitUntil: 'domcontentloaded' })
  await mp.waitForSelector('.menu-btn', { timeout: 20000 })
  await mp.evaluate(() => window.dispatchEvent(new Event('learnai:test-install')))
  await mp.waitForSelector('[data-testid="install-button"]', { timeout: 8000 })
  const btnBox = await mp.locator('[data-testid="install-button"]').boundingBox()
  const navBox = await mp.locator('.bottom-nav').boundingBox()
  const intersect =
    btnBox && navBox
      ? !(btnBox.x + btnBox.width < navBox.x || navBox.x + navBox.width < btnBox.x || btnBox.y + btnBox.height < navBox.y || navBox.y + navBox.height < btnBox.y)
      : true
  await mp.click('.install-x')
  await mp.waitForTimeout(300)
  const gone = (await mp.locator('[data-testid="install-button"]').count()) === 0
  add('10 install button no-overlap + dismiss persists', !intersect && gone, `intersect=${intersect}, dismissed=${gone}`)
  await mobile.close()

  // ---------- 11: no horizontal scroll at 360px + sample labels not clipped ----------
  const ctx360 = await browser.newContext({ viewport: { width: 360, height: 740 } })
  await ctx360.addInitScript(() => localStorage.setItem('onboarding.v5', 'done'))
  const p360 = await ctx360.newPage()
  p360.setDefaultTimeout(30000)
  const pagesToCheck = ['', 'onboarding/', 'learn/', 'playground/', 'lesson/numpy-01-what-is-numpy/']
  const overflows = []
  for (const sub of pagesToCheck) {
    await p360.goto(base + sub, { waitUntil: 'domcontentloaded' })
    await p360.waitForTimeout(700)
    const m = await p360.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      cw: document.documentElement.clientWidth
    }))
    if (m.sw > m.cw) overflows.push(sub + ' (' + m.sw + '>' + m.cw + ')')
  }
  // sample labels fully readable on the playground carousel
  await p360.goto(base + 'playground/', { waitUntil: 'domcontentloaded' })
  await p360.waitForSelector('[data-testid="sample-card-0"]', { timeout: 15000 })
  await p360.waitForTimeout(500)
  const clippedLabels = await p360.evaluate(() =>
    [...document.querySelectorAll('.pg-sample-name')]
      .map((el) => {
        const cs = getComputedStyle(el)
        return cs.textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth
      })
      .filter(Boolean).length
  )
  add(
    '11 no h-scroll at 360px on 5 pages + sample labels not clipped',
    overflows.length === 0 && clippedLabels === 0,
    (overflows.join(', ') || 'scroll ok') + (clippedLabels ? ', clipped labels=' + clippedLabels : ', labels ok')
  )

  // ---------- 12: editor height <= 60vh on mobile ----------
  const h = await p360.evaluate(() => {
    const cm = document.querySelector('.cm-editor')
    return { cm: cm ? cm.getBoundingClientRect().height : null, vh: window.innerHeight }
  })
  add('12 editor height <= 60vh on mobile', h.cm !== null && h.cm <= h.vh * 0.6 + 2 && h.cm >= 300, `h=${Math.round(h.cm)}, 60vh=${Math.round(h.vh * 0.6)}`)
  await ctx360.close()

  // ---------- 13: beginner deep-link -> wizard -> skip -> lesson unlocked ----------
  const fresh2 = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  const dp = await fresh2.newPage()
  dp.setDefaultTimeout(45000)
  await dp.goto(base + 'lesson/numpy-01-what-is-numpy/', { waitUntil: 'domcontentloaded' })
  await dp.waitForURL(/onboarding/, { timeout: 20000 })
  const nextParam = await dp.evaluate(() => new URLSearchParams(window.location.search).get('next'))
  await dp.locator('.wizard-skip').click()
  await dp.waitForTimeout(900)
  const backUrl = dp.url()
  const lessonTitle = await dp.locator('.page-title').first().innerText()
  add(
    '13 beginner deep-link -> wizard(?next kept) -> skip -> lesson unlocked',
    /onboarding/.test(dp.url()) === false && backUrl.includes('lesson/numpy-01') && !!nextParam && lessonTitle.length > 3,
    `next=${nextParam}, title=${lessonTitle.slice(0, 30)}`
  )
  await fresh2.close()

  // ---------- 15: zh locale — native sidebar titles + coverage chip ----------
  const ctxZh = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  await ctxZh.addInitScript(() => {
    localStorage.setItem('onboarding.v5', 'done')
    localStorage.setItem('learnai.locale.v', '2') // v6.1 stamp: zh choice is post-migration
    localStorage.setItem('learnai.locale', 'zh')
  })
  const zp = await ctxZh.newPage()
  zp.setDefaultTimeout(45000)
  await zp.goto(base, { waitUntil: 'domcontentloaded' })
  await zp.waitForSelector('.tree-lib-row', { timeout: 20000 })
  await zp.waitForTimeout(1500) // native zh title chunk arrives
  await zp.locator('.tree-lib-row').first().click()
  await zp.waitForTimeout(500)
  const zhTitles = await zp.evaluate(() => [...document.querySelectorAll('.tree-lesson .tl-title')].map((e) => e.innerText.trim()))
  const cjkCount = zhTitles.filter((t) => /[\u4e00-\u9fff]/.test(t)).length
  await zp.goto(base + 'lesson/python-01-variables/', { waitUntil: 'domcontentloaded' })
  await zp.waitForSelector('[data-testid="coverage-chip"]', { timeout: 20000 })
  const chipText = await zp.locator('[data-testid="coverage-chip"]').innerText()
  const zhDocTitle = await zp.title()
  add(
    '15 zh sidebar titles native + coverage chip on lesson page',
    cjkCount >= 5 && /[\u4e00-\u9fff]/.test(chipText) && /[\u4e00-\u9fff]/.test(zhDocTitle),
    `cjkTitles=${cjkCount}/${zhTitles.length}, chip=${chipText.trim().slice(0, 20)}, docTitle=${zhDocTitle.slice(0, 24)}`
  )

  // ---------- 16: fresh visit downloads only active-locale chunks ----------
  if (!swManifest) {
    add('16 fresh visit downloads only active-locale chunks', false, 'out/sw-manifest.json missing (run build)')
  } else {
    const shellSet = new Set(swManifest.shell)
    const locLists = swManifest.locales
    const manifestBase = swManifest.shell[0] ? swManifest.shell[0].split('/_next/')[0] : BASE
    const toPath = (u) => {
      try {
        return decodeURIComponent(new URL(u).pathname)
      } catch {
        return u
      }
    }
    const classify = (u) => {
      const p = toPath(u).replace(manifestBase, BASE)
      if (shellSet.has(p)) return 'shell'
      for (const loc of Object.keys(locLists)) {
        if (locLists[loc].includes(p)) return 'loc:' + loc
      }
      return 'unknown'
    }
    const ctx16 = await browser.newContext({ viewport: { width: 1280, height: 800 } })
    await ctx16.addInitScript(() => {
      localStorage.setItem('onboarding.v5', 'done')
      localStorage.setItem('learnai.locale.v', '2')
      localStorage.setItem('learnai.locale', 'zh')
    })
    const p16 = await ctx16.newPage()
    const scripts = []
    p16.on('response', async (res) => {
      try {
        const ct = (res.headers()['content-type'] || '').toLowerCase()
        const u = res.url()
        if (ct.includes('javascript') && u.includes('/_next/static/')) scripts.push(u)
      } catch {}
    })
    await p16.goto(base, { waitUntil: 'networkidle', timeout: 60000 })
    await p16.waitForTimeout(2500)
    await ctx16.close()
    const classes = scripts.map(classify)
    const foreign = scripts.filter((u, i) => {
      const c = classes[i]
      if (c === 'shell') return false
      if (c === 'loc:zh') return false
      return true
    })
    const unknown = scripts.filter((u, i) => classes[i] === 'unknown')
    // airtight: a fresh home visit must fetch ZERO lesson-body chunks
    const bodyPathSet = new Set([...(swManifest.bodyChunks ? swManifest.bodyChunks.en : []), ...(swManifest.bodyChunks ? swManifest.bodyChunks.fa : [])])
    const bodyHits = scripts.filter((u) => bodyPathSet.has(toPath(u).replace(manifestBase, BASE))).length
    // positive check: the zh native title chunk must have loaded
    const titleZh = (locLists.zh || []).filter((u) => !bodyPathSet.has(u))
    const titleLoaded = titleZh.some((u) => scripts.some((s2) => toPath(s2).replace(manifestBase, BASE) === u))
    add(
      '16 fresh visit downloads only active-locale chunks (zh)',
      foreign.length === 0 && unknown.length === 0 && bodyHits === 0 && titleLoaded && scripts.length > 5,
      `scripts=${scripts.length}, foreign=${foreign.length}, unknown=${unknown.length}, bodyHits=${bodyHits}, zhTitleLoaded=${titleLoaded}` +
        (foreign.length ? ' e.g. ' + foreign[0].split('/').pop() : '')
    )
  }

  // ---------- 17: v6.1 legacy locale (pre-stamp) resets to English once ----------
  const ctxLegacy = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  await ctxLegacy.addInitScript(() => {
    // an old visit saved fa BEFORE the v6.1 schema stamp existed (no stamp)
    localStorage.setItem('onboarding.v5', 'done')
    localStorage.setItem('learnai.locale', 'fa')
  })
  const lp = await ctxLegacy.newPage()
  lp.setDefaultTimeout(45000)
  await lp.goto(base + 'learn/', { waitUntil: 'domcontentloaded' })
  await lp.waitForSelector('.topbar', { timeout: 20000 })
  await lp.waitForTimeout(600) // migration effect + locale side effects settle
  const legacyLang = await lp.evaluate(() => document.documentElement.lang)
  const legacyDir = await lp.evaluate(() => document.documentElement.dir)
  const legacyHeading = await lp.locator('.topbar-title').innerText().catch(() => '')
  const legacySaved = await lp.evaluate(() => localStorage.getItem('learnai.locale'))
  const legacyStamp = await lp.evaluate(() => localStorage.getItem('learnai.locale.v'))
  // ...and an explicit post-migration choice survives: pick fa again and reload
  await lp.evaluate(() => {
    localStorage.setItem('learnai.locale', 'fa')
  })
  await lp.reload({ waitUntil: 'domcontentloaded' })
  await lp.waitForSelector('.topbar', { timeout: 20000 })
  await lp.waitForTimeout(600)
  const afterReloadLang = await lp.evaluate(() => document.documentElement.lang)
  add(
    '17 legacy pre-stamp locale resets to English once, new choice persists',
    legacyLang === 'en' && legacyDir === 'ltr' && legacySaved === null && legacyStamp === '2' && afterReloadLang === 'fa',
    `lang=${legacyLang}, dir=${legacyDir}, saved=${legacySaved}, stamp=${legacyStamp}, title=${legacyHeading.slice(0, 16)}, afterReload=${afterReloadLang}`
  )
  await ctxLegacy.close()

  await browser.close()
  server.close()

  const failed = results.filter((r) => !r.ok)
  console.log('\nSMOKE SUMMARY: ' + (results.length - failed.length) + '/' + results.length + ' passed')
  process.exit(failed.length ? 1 : 0)
}

main().catch((e) => {
  console.error('SMOKE ERROR:', e)
  process.exit(1)
})
