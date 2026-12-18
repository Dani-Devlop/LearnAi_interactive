#!/usr/bin/env node
/**
 * PART C: smoke tests (Playwright headless against a local static server of out/).
 * 1) home renders hero + 3 library cards
 * 2) hamburger opens the drawer and the drawer contains >= 52 lesson links
 * 3) /learn renders the roadmap with 4 library cards
 * 4) playground editor contains the starter code and Run produces output within 30s
 * 5) install button bbox does NOT intersect bottom nav bbox
 * 6) no horizontal scrollbar at 360px on /, /learn/, /playground/ and one lesson page
 * 7) switching language to EN flips document dir to ltr and translates nav labels
 */
import { createServer } from 'node:http'
import { readFileSync, existsSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(root, 'out')
const BASE = '/LearnAi_interactive-'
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

async function main() {
  await new Promise((r) => server.listen(PORT, r))
  const base = 'http://127.0.0.1:' + PORT + BASE + '/'

  const browser = await chromium.launch({ args: ['--no-sandbox'] })

  // ---------- desktop context ----------
  const desktop = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  const page = await desktop.newPage()
  page.setDefaultTimeout(45000)

  // 1) home: hero + 3 library cards
  await page.goto(base, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('.hero', { timeout: 20000 })
  await page.waitForSelector('.grid3 .card.hover', { timeout: 20000 })
  const libCards = await page.locator('.grid3').first().locator('.card.hover').count()
  add('1 home renders hero + 3 library cards', (await page.locator('.hero').count()) === 1 && libCards === 3, libCards + ' cards')

  // 3) /learn roadmap with 4 library cards
  await page.goto(base + 'learn/', { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('.learn-lib-card', { timeout: 20000 })
  const roadmapCards = await page.locator('.learn-lib-card').count()
  const phases = await page.locator('.phase').count()
  add('3 /learn renders roadmap with 4 library cards', roadmapCards === 4 && phases === 4, roadmapCards + ' cards, ' + phases + ' phases')

  // ---------- mobile context ----------
  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } })
  const mp = await mobile.newPage()
  mp.setDefaultTimeout(60000)

  // 2) hamburger opens drawer with >= 52 lesson links
  await mp.goto(base, { waitUntil: 'domcontentloaded' })
  await mp.waitForSelector('.menu-btn', { timeout: 20000 })
  await mp.click('.menu-btn')
  await mp.waitForSelector('.sidebar.open', { timeout: 10000 })
  // expand every library row
  const rows = await mp.locator('.tree-lib-row').all()
  for (const r of rows) await r.click()
  await mp.waitForTimeout(400)
  const lessonLinks = await mp.locator('.sidebar .tree-lesson').count()
  add('2 drawer opens with >= 52 lesson links', lessonLinks >= 52, lessonLinks + ' lesson links')
  await mp.keyboard.press('Escape')
  await mp.waitForTimeout(300)

  // 4) playground starter code + run output within 30s
  await mp.goto(base + 'playground/', { waitUntil: 'domcontentloaded' })
  await mp.waitForSelector('.cm-content', { timeout: 20000 })
  const starter = await mp.locator('.cm-content').first().innerText()
  const hasStarter = starter.includes('np.array') && starter.includes('sum()')
  const runBtn = mp.locator('[data-testid="run-button"]')
  await mp.waitForFunction(
    () => {
      const b = document.querySelector('[data-testid="run-button"]')
      return b && !b.disabled
    },
    { timeout: 60000 }
  )
  await runBtn.click()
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
  add('4 playground starter code + Run output within 30s', hasStarter && outputOk, hasStarter ? (outputOk ? 'output OK' : 'no output') : 'starter missing')

  // 5) install button vs bottom nav
  await mp.evaluate(() => window.dispatchEvent(new Event('learnai:test-install')))
  await mp.waitForSelector('[data-testid="install-button"]', { timeout: 8000 })
  const btnBox = await mp.locator('[data-testid="install-button"]').boundingBox()
  const navBox = await mp.locator('.bottom-nav').boundingBox()
  const intersect =
    btnBox && navBox
      ? !(btnBox.x + btnBox.width < navBox.x || navBox.x + navBox.width < btnBox.x || btnBox.y + btnBox.height < navBox.y || navBox.y + navBox.height < btnBox.y)
      : true
  add('5 install button does not intersect bottom nav', !intersect, JSON.stringify({ btn: btnBox, nav: navBox }))
  // dismiss persists
  await mp.click('.install-x')
  await mp.waitForTimeout(300)
  const gone = (await mp.locator('[data-testid="install-button"]').count()) === 0
  add('5b install button dismiss persists (X)', gone, gone ? 'hidden after dismiss' : 'still visible')

  // 6) no horizontal scrollbar at 360px
  const ctx360 = await browser.newContext({ viewport: { width: 360, height: 740 } })
  const p360 = await ctx360.newPage()
  p360.setDefaultTimeout(30000)
  const pagesToCheck = ['', 'learn/', 'playground/', 'lesson/numpy-01-what-is-numpy/']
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
  add('6 no horizontal scroll at 360px on /, /learn/, /playground/, one lesson', overflows.length === 0, overflows.join(', ') || 'all clean')

  // 7) language switch to EN flips dir + translates nav labels
  await p360.goto(base, { waitUntil: 'domcontentloaded' })
  await p360.waitForSelector('.seg button', { timeout: 20000 })
  await p360.locator('.seg button', { hasText: 'EN' }).click()
  await p360.waitForTimeout(600)
  const dir = await p360.evaluate(() => document.documentElement.dir)
  const navText = await p360.locator('.bottom-nav a').first().innerText()
  add('7 EN switch flips dir to ltr + translates nav', dir === 'ltr' && /home/i.test(navText), 'dir=' + dir + ', nav=' + navText.trim())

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
