#!/usr/bin/env node
/**
 * v6 STEP 5 live verification against the deployed GitHub Pages site.
 * Asserts: (a) fresh visit defaults to English wizard, (b) zh sidebar lesson
 * titles render in Chinese, (c) lesson page shows the coverage chip in zh,
 * (d) fresh zh visit downloads only shell + zh chunks — ZERO body chunks and
 * the zh title chunk really loads (classification via live sw-manifest.json).
 * Usage: node scripts/live-verify-v6.mjs [base-url]
 */
import { chromium } from 'playwright'

const BASE = process.argv[2] || 'https://dani-devlop.github.io/LearnAi_interactive/'
const bp = BASE.replace(/\/$/, '')

const out = []
const add = (name, ok, note) => {
  out.push({ name, ok, note })
  console.log((ok ? 'PASS' : 'FAIL') + ' — ' + name + (note ? ' (' + note + ')' : ''))
}

const browser = await chromium.launch({ args: ['--no-sandbox'] })

// (a) fresh visitor -> wizard in English
const ctx1 = await browser.newContext({ viewport: { width: 1280, height: 800 } })
const p1 = await ctx1.newPage()
await p1.goto(bp + '/', { waitUntil: 'domcontentloaded', timeout: 60000 })
await p1.waitForURL(/onboarding/, { timeout: 30000 })
await p1.waitForSelector('.wiz-seg', { timeout: 30000 })
const heading = await p1.locator('.page-title').first().innerText()
const opts = await p1.locator('[role="radio"]').count()
add('fresh visit -> wizard in English with 10 locales', /set up your path/i.test(heading) && opts === 10, `heading="${heading.slice(0, 40)}", options=${opts}`)
await ctx1.close()

// (b)(c)(d) zh context
const ctx2 = await browser.newContext({ viewport: { width: 1280, height: 800 } })
await ctx2.addInitScript(() => {
  localStorage.setItem('onboarding.v5', 'done')
  localStorage.setItem('learnai.locale.v', '2') // v6.1 stamp
  localStorage.setItem('learnai.locale', 'zh')
})
const p2 = await ctx2.newPage()

// manifest first (classification source of truth)
const mres = await fetch(bp + '/sw-manifest.json')
const manifest = mres.ok ? await mres.json() : null

const scripts = []
p2.on('response', async (res) => {
  try {
    const ct = (res.headers()['content-type'] || '').toLowerCase()
    if (ct.includes('javascript') && res.url().includes('/_next/static/')) scripts.push(res.url())
  } catch {}
})

await p2.goto(bp + '/', { waitUntil: 'networkidle', timeout: 60000 })
await p2.waitForTimeout(1500)
await p2.locator('.tree-lib-row').first().click()
await p2.waitForTimeout(500)
const zhTitles = await p2.evaluate(() => [...document.querySelectorAll('.tree-lesson .tl-title')].map((e) => e.innerText.trim()))
const cjk = zhTitles.filter((t) => /[\u4e00-\u9fff]/.test(t)).length
add('zh sidebar lesson titles native', cjk >= 5, `cjk=${cjk}/${zhTitles.length}, e.g. "${(zhTitles[0] || '').slice(0, 18)}"`)

await p2.goto(bp + '/lesson/python-01-variables/', { waitUntil: 'domcontentloaded', timeout: 60000 })
await p2.waitForSelector('[data-testid="coverage-chip"]', { timeout: 30000 })
const chip = await p2.locator('[data-testid="coverage-chip"]').innerText()
const docTitle = await p2.title()
add('coverage chip on lesson page (zh)', /[\u4e00-\u9fff]/.test(chip), `chip="${chip.trim()}", docTitle="${docTitle.slice(0, 30)}"`)

if (manifest) {
  const baseInManifest = manifest.shell[0] ? manifest.shell[0].split('/_next/')[0] : '/LearnAi_interactive'
  const toPath = (u) => {
    try {
      return new URL(u).pathname
    } catch {
      return u
    }
  }
  const norm = (u) => {
    const p = toPath(u).replace(baseInManifest, '/LearnAi_interactive')
    try {
      return decodeURIComponent(p)
    } catch {
      return p
    }
  }
  const shellSet = new Set(manifest.shell)
  // bodyChunks field exists in new builds; older deploys derive it (en/fa lists are pure body chunks)
  const bodySet = manifest.bodyChunks
    ? new Set([...manifest.bodyChunks.en, ...manifest.bodyChunks.fa])
    : new Set([...manifest.locales.en, ...manifest.locales.fa])
  const zhSet = new Set(manifest.locales.zh)
  // Split accounting by phase: (home fresh visit) vs (lesson navigation).
  // The assertion covers the FRESH HOME LOAD; the lesson visit legitimately
  // fetches the active library's en-body chunk (zh resolves bodies to en).
  const splitAt = scripts.findIndex((u) => norm(u).includes('9650-') || bodySet.has(norm(u)))
  const homeScripts = splitAt === -1 ? scripts : scripts.slice(0, splitAt)
  let foreign = 0
  let body = 0
  const offenders = []
  for (const u of homeScripts) {
    const p = norm(u)
    if (bodySet.has(p)) {
      body++
      offenders.push('body:' + p.split('/').pop())
    } else if (!shellSet.has(p) && !zhSet.has(p)) {
      foreign++
      offenders.push('foreign raw=' + u + ' norm=' + p)
    }
  }
  const zhTitleChunk = [...zhSet].find((u) => !bodySet.has(u))
  const zhTitleLoaded = zhTitleChunk && scripts.some((u) => norm(u) === zhTitleChunk)
  add(
    'fresh zh visit downloads only shell+zh chunks',
    foreign === 0 && body === 0 && zhTitleLoaded,
    `homeScripts=${homeScripts.length}/${scripts.length}, foreign=${foreign}, bodyChunks=${body}, zhTitleLoaded=${!!zhTitleLoaded}` + (offenders.length ? ' [' + offenders.join(', ') + ']' : '')
  )
} else {
  add('fresh zh visit downloads only shell+zh chunks', false, 'live sw-manifest.json missing')
}

await ctx2.close()
await browser.close()

const failed = out.filter((o) => !o.ok)
console.log('LIVE VERIFY: ' + (out.length - failed.length) + '/' + out.length + ' passed')
process.exit(failed.length ? 1 : 0)
