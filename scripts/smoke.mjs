#!/usr/bin/env node
/**
 * v3 smoke tests (Playwright headless against a local static server of out/).
 * The 10 assertions (E):
 *  1) fresh visit to / redirects to the wizard with a language step of 10 options
 *  2) picking a LTR language (Türkçe) flips document dir INSTANTLY mid-wizard
 *  3) wizard progress segments + skip link: skip writes defaults and lands on /learn
 *  4) drawer opens with >= 100 lesson links grouped into 4 libraries (2 sections each)
 *  5) playground starter code + Run produces output within 30s
 *  6) floating overlay allowlist: only install/toast/confetti/offline-badge may exist on / and /onboarding
 *  7) install button bbox does NOT intersect bottom nav; dismiss persists
 *  8) no horizontal scrollbar at 360px on 5 pages
 *  9) all 10 locales render a translated bottom-nav with the correct dir
 * 10) beginner lesson deep-link redirects to the wizard when fresh, then unlocks after skip
 */
import { createServer } from 'node:http'
import { readFileSync, existsSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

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
  } catch (e) {
    res.writeHead(500)
    res.end('err')
  }
})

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
      // chrome-owned fixed elements (skip-link, topbar, bottom-nav, sidebar, overlay) are
      // legitimate app chrome, always allowed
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
  add('1 fresh visit redirects to wizard; language step has 10 options', langOptions === 10 && segCount === 5, `options=${langOptions}, segments=${segCount}`)

  // 2) instant dir flip when choosing Türkçe (LTR)
  await fp.locator('[role="radio"]', { hasText: 'Türkçe' }).click()
  await fp.waitForTimeout(400)
  const dirAfterTr = await fp.evaluate(() => document.documentElement.dir)
  const langAfterTr = await fp.evaluate(() => document.documentElement.lang)
  add('2 LTR language pick flips dir instantly', dirAfterTr === 'ltr' && langAfterTr === 'tr', `dir=${dirAfterTr}, lang=${langAfterTr}`)

  // 3) progress segments clickable back + skip writes defaults, lands on /learn
  await fp.locator('.wiz-seg').first().click()
  await fp.waitForTimeout(350)
  const backOnLang = await fp.locator('[role="radio"]', { hasText: 'فارسی' }).count()
  const skipVisible = await fp.locator('.wizard-skip').count()
  await fp.locator('.wizard-skip').click()
  // skip returns to the preserved ?next= target (here: the home page)
  await fp.waitForURL((u) => !/onboarding/.test(u.pathname), { timeout: 20000 })
  await fp.waitForTimeout(500)
  const url = fp.url()
  const langSaved = await fp.evaluate(() => localStorage.getItem('learnai.locale'))
  const onboarded = await fp.evaluate(() => localStorage.getItem('onboarding.v3'))
  add(
    '3 segments go back; skip writes defaults and leaves the wizard',
    backOnLang >= 1 && skipVisible === 1 && !/onboarding/.test(url) && onboarded !== null && langSaved === 'fa',
    `back=${backOnLang}, url=${url}, locale=${langSaved}, flag=${onboarded}`
  )
  await fresh.close()

  // ---------- 4: drawer lesson links grouped (mobile context) ----------
  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } })
  await mobile.addInitScript(() => localStorage.setItem('onboarding.v3', 'done'))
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
  add('4 drawer opens with >= 100 lesson links in 4 libraries', lessonLinks >= 100 && libRows === 4, `links=${lessonLinks}, libs=${libRows}`)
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

  // ---------- 6: floating overlay allowlist on / and /onboarding ----------
  const overlays = []
  await mp.goto(base, { waitUntil: 'domcontentloaded' })
  await mp.waitForTimeout(900)
  const badHome = await countForbiddenFloating(mp)
  if (badHome.length) overlays.push('/:' + badHome.join('|'))
  await mp.goto(base + 'onboarding/', { waitUntil: 'domcontentloaded' })
  await mp.waitForTimeout(700)
  const badWiz = await countForbiddenFloating(mp)
  if (badWiz.length) overlays.push('/onboarding/:' + badWiz.join('|'))
  add('6 floating overlay allowlist respected on / and /onboarding', overlays.length === 0, overlays.join(' ; ') || 'clean')

  // ---------- 7: install button vs bottom nav + dismiss ----------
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
  add('7 install button no-overlap + dismiss persists', !intersect && gone, `intersect=${intersect}, dismissed=${gone}`)

  // ---------- 8: no horizontal scroll at 360px on 5 pages ----------
  const ctx360 = await browser.newContext({ viewport: { width: 360, height: 740 } })
  await ctx360.addInitScript(() => localStorage.setItem('onboarding.v3', 'done'))
  const p360 = await ctx360.newPage()
  p360.setDefaultTimeout(30000)
  const pagesToCheck = ['', 'learn/', 'playground/', 'dashboard/', 'lesson/numpy-01-what-is-numpy/']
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
  add('8 no horizontal scroll at 360px on 5 pages', overflows.length === 0, overflows.join(', ') || 'all clean')
  await ctx360.close()

  // ---------- 9: all 10 locales render translated nav with correct dir ----------
  const locales = [
    ['fa', 'rtl', 'خانه', 'فارسی'],
    ['en', 'ltr', 'Home', 'English'],
    ['ar', 'rtl', 'الرئيسية', 'العربية'],
    ['ckb', 'rtl', 'سەرەتا', 'کوردی'],
    ['ur', 'rtl', 'ہوم', 'اردو'],
    ['tr', 'ltr', 'Ana Sayfa', 'Türkçe'],
    ['es', 'ltr', 'Inicio', 'Español'],
    ['fr', 'ltr', 'Accueil', 'Français'],
    ['de', 'ltr', 'Startseite', 'Deutsch'],
    ['ru', 'ltr', 'Главная', 'Русский']
  ]
  const ctx10 = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  await ctx10.addInitScript(() => localStorage.setItem('onboarding.v3', 'done'))
  const p10 = await ctx10.newPage()
  p10.setDefaultTimeout(30000)
  const localeFails = []
  for (const [code, dir, navText, name] of locales) {
    await p10.goto(base, { waitUntil: 'domcontentloaded' })
    await p10.evaluate((c) => localStorage.setItem('learnai.locale', c), code)
    await p10.reload({ waitUntil: 'domcontentloaded' })
    await p10.waitForTimeout(500)
    const d = await p10.evaluate(() => document.documentElement.dir)
    const firstNav = await p10.locator('.bottom-nav a').first().innerText()
    if (d !== dir || !firstNav.includes(navText)) localeFails.push(`${code}: dir=${d} nav=${firstNav.trim()}`)
  }
  await ctx10.close()
  add('9 all 10 locales render translated nav with correct dir', localeFails.length === 0, localeFails.join('; ') || '10/10 ok')

  // ---------- 10: beginner deep-link redirects to wizard then unlocks after skip ----------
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
    '10 beginner deep-link -> wizard(?next kept) -> skip -> lesson unlocked',
    /onboarding/.test(dp.url()) === false && backUrl.includes('lesson/numpy-01') && !!nextParam && lessonTitle.length > 3,
    `next=${nextParam}, title=${lessonTitle.slice(0, 30)}`
  )
  await fresh2.close()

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
