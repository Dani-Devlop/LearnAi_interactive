#!/usr/bin/env node
/* E: Lighthouse mobile-audit (desktop preset per repo baseline) of the home page
   against a local build (out/). Two runs: first (cold) and returning (same
   chrome profile dir reused -> warm cache). Prints category scores. */
import { spawn } from 'node:child_process'
import { mkdirSync, existsSync, readFileSync } from 'node:fs'
import { chromium } from 'playwright'

const PORT = 8179
mkdirSync('/tmp/lh', { recursive: true })

// ensure a Chromium binary exists for chrome-launcher
process.env.CHROME_PATH = process.env.CHROME_PATH || '/home/z/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome'

// warm the SW cache once with playwright so the "second" run behaves like a returning visit
const browser = await chromium.launch({ args: ['--no-sandbox'] })
const ctx = await browser.newContext()
await ctx.addInitScript(() => {
  localStorage.setItem('onboarding.v5', 'done')
  localStorage.setItem('learnai.locale', 'en')
})
const warm = await ctx.newPage()
await warm.goto('http://127.0.0.1:' + PORT + '/LearnAi_interactive/', { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {})
await warm.waitForTimeout(1500)
await browser.close()
console.log('warm-up done')

const server = spawn('node', ['scripts/lh-server.mjs'], { stdio: 'inherit' })
await new Promise((r) => setTimeout(r, 1200))

const url = 'http://127.0.0.1:' + PORT + '/LearnAi_interactive/'
const only = ['performance', 'accessibility', 'best-practices', 'seo']

function runLH(label) {
  return new Promise((resolve) => {
    const args = [
      'lighthouse', url,
      '--preset=desktop',
      '--only-categories=' + only.join(','),
      '--output=json',
      '--output-path=/tmp/lh/report-' + label + '.json',
      '--chrome-flags=--headless=new --no-sandbox',
      '--quiet'
    ]
    const p = spawn('npx', args, { stdio: 'ignore' })
    p.on('close', (code) => resolve(code))
  })
}

console.log('lighthouse run 1 (first visit)...')
await runLH('first')
console.log('lighthouse run 2 (returning visit)...')
await runLH('second')
server.kill()

for (const label of ['first', 'second']) {
  const f = '/tmp/lh/report-' + label + '.json'
  if (!existsSync(f)) {
    console.log(label + ': NO REPORT')
    continue
  }
  const j = JSON.parse(readFileSync(f, 'utf8'))
  const c = j.categories
  const fmt = (k) => (c[k] ? Math.round(c[k].score * 100) : 'n/a')
  console.log(label.toUpperCase() + ' scores: performance=' + fmt('performance') + ' accessibility=' + fmt('accessibility') + ' best-practices=' + fmt('best-practices') + ' seo=' + fmt('seo'))
}
process.exit(0)
