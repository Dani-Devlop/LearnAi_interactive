/* Live v6.1 checks against the deployed Pages site. */
import { chromium } from 'playwright'

const BASE = 'https://dani-devlop.github.io/LearnAi_interactive/'
const browser = await chromium.launch()
const results = []
const add = (name, ok, detail) => {
  results.push({ ok })
  console.log((ok ? 'PASS' : 'FAIL') + ' — ' + name + ' (' + detail + ')')
}

// 1) golden flag is live and is the NEW svg (gold lion colors, no red lion shapes)
const fr = await fetch(BASE + 'icons/fa.svg')
const svg = await fr.text()
const redCount = (svg.match(/#da0000/g) || []).length
add(
  'live fa.svg is the golden Lion-and-Sun (gold present, no red lion)',
  fr.ok && svg.includes('#f2b00a') && svg.includes('#e09e00') && !svg.includes('#b30000') && !svg.includes('#9e0000') && redCount === 1,
  `status=${fr.status}, gold=${svg.includes('#f2b00a')}, redOccurrences=${redCount} (stripe only), oldLionReds=${svg.includes('#b30000') || svg.includes('#9e0000')}`
)

// 2) legacy pre-stamp locale -> app opens in English on the live site
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } })
await ctx.addInitScript(() => {
  localStorage.setItem('onboarding.v5', 'done')
  localStorage.setItem('learnai.locale', 'fa') // pre-v6.1 save, NO stamp
})
const p = await ctx.newPage()
await p.goto(BASE + 'learn/', { waitUntil: 'domcontentloaded', timeout: 60000 })
await p.waitForSelector('.topbar', { timeout: 30000 })
await p.waitForTimeout(800)
const lang = await p.evaluate(() => document.documentElement.lang)
const stamp = await p.evaluate(() => localStorage.getItem('learnai.locale.v'))
const saved = await p.evaluate(() => localStorage.getItem('learnai.locale'))
add('live: legacy fa (no stamp) opens in English, stamp written', lang === 'en' && stamp === '2' && saved === null, `lang=${lang}, stamp=${stamp}, saved=${saved}`)

// 3) balanced topbar live: uniform icon buttons + visible title on mobile fa
const ctx2 = await browser.newContext({ viewport: { width: 412, height: 892 }, isMobile: true, deviceScaleFactor: 2 })
await ctx2.addInitScript(() => {
  localStorage.setItem('onboarding.v5', 'done')
  localStorage.setItem('learnai.locale.v', '2')
  localStorage.setItem('learnai.locale', 'fa')
})
const p2 = await ctx2.newPage()
await p2.goto(BASE + 'learn/', { waitUntil: 'domcontentloaded', timeout: 60000 })
await p2.waitForSelector('.topbar', { timeout: 30000 })
await p2.waitForTimeout(800)
const m = await p2.evaluate(() => {
  const btns = [...document.querySelectorAll('.topbar .icon-btn')]
  const sizes = btns.map((b) => Math.round(b.getBoundingClientRect().height))
  const chip = document.querySelector('.top-chip.star')
  const chipH = chip ? Math.round(chip.getBoundingClientRect().height) : null
  const title = document.querySelector('.topbar-title')
  const tw = title ? Math.round(title.getBoundingClientRect().width) : null
  const flagImg = document.querySelector('.topbar [data-testid="fa-lion-sun-icon"]')
  return { uniform: new Set(sizes).size === 1 && sizes.length >= 4, h: sizes[0], chipH, titleW: tw, flagLoaded: flagImg && flagImg.complete && flagImg.naturalWidth > 0, overflow: document.documentElement.scrollWidth <= window.innerWidth + 1 }
})
add('live: topbar uniform 44px buttons, compact 34px chips, title visible, no h-scroll', m.uniform && m.h === 44 && m.chipH === 34 && m.titleW > 20 && m.flagLoaded && m.overflow, `btnH=${m.h}, chipH=${m.chipH}, titleW=${m.titleW}, flagLoaded=${m.flagLoaded}, noHScroll=${m.overflow}`)
await p2.screenshot({ path: '/tmp/render/live-topbar-fa.png', clip: { x: 0, y: 0, width: 412, height: 60 } })

await browser.close()
console.log('LIVE v6.1: ' + results.filter((r) => r.ok).length + '/' + results.length + ' passed')
process.exit(results.some((r) => !r.ok) ? 1 : 0)
