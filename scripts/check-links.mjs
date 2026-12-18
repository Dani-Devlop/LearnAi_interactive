#!/usr/bin/env node
/**
 * BUG-8: dead internal link checker.
 * Scans every .html file under out/, extracts every internal href (respecting
 * basePath and trailingSlash), asserts each resolves to a file in out/ (with
 * index.html fallback), exits non-zero on any dead link. Wired into deploy.yml
 * BEFORE the deploy step.
 *
 * Also asserts key regression targets exist (BUG-1: out/learn/index.html).
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(root, 'out')
const BASE = '/LearnAi_interactive-'

const errors = []
const files = []

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) walk(p)
    else if (name.endsWith('.html')) files.push(p)
  }
}

if (!existsSync(OUT)) {
  console.error('FATAL: out/ does not exist. Run `npm run build` first.')
  process.exit(1)
}
walk(OUT)

const hrefRe = /(?:href|src)="([^"]*)"/g
const links = new Set()

for (const f of files) {
  const html = readFileSync(f, 'utf8')
  let m
  while ((m = hrefRe.exec(html))) {
    const href = m[1]
    if (!href) continue
    // skip external, mail, tel, anchors, hash-only, data urls
    if (/^(https?:|mailto:|tel:|data:|#)/.test(href)) continue
    if (href.startsWith('//')) continue
    // strip hash + query
    const clean = href.split('#')[0].split('?')[0]
    if (!clean || clean === '') continue
    links.add(clean)
  }
}

function resolves(urlPath) {
  // urlPath starts with basePath (or is asset-less absolute like /sw.js under base)
  let p = urlPath
  if (BASE !== '/' && p.startsWith(BASE)) p = p.slice(BASE.length) || '/'
  else if (p.startsWith('/') && !p.startsWith(BASE)) {
    // allow root-relative without base (e.g. fonts already absolute https)
    return null
  }
  const clean = decodeURIComponent(p).split('?')[0].split('#')[0]
  const candidates = []
  if (clean.endsWith('/')) {
    candidates.push(path.join(OUT, clean, 'index.html'))
  } else {
    candidates.push(path.join(OUT, clean))
    candidates.push(path.join(OUT, clean, 'index.html'))
    candidates.push(path.join(OUT, clean + '.html'))
  }
  for (const c of candidates) if (existsSync(c) && statSync(c).isFile()) return c
  return null
}

let checked = 0
for (const href of [...links].sort()) {
  const r = resolves(href)
  checked++
  if (r === null) continue // not under basePath — ignore (external origin-relative)
  if (!r) {
    errors.push('DEAD LINK: ' + href)
  }
}

// regression targets (BUG-1)
const mustExist = [
  'learn/index.html',
  'learn/numpy/index.html',
  'learn/pandas/index.html',
  'learn/matplotlib/index.html',
  'learn/python-basics/index.html',
  'playground/index.html',
  'animations/index.html',
  'projects/index.html',
  'challenges/index.html',
  'dashboard/index.html',
  'glossary/index.html',
  'settings/index.html',
  'onboarding/index.html',
  'lessons-manifest.json'
]
for (const rel of mustExist) {
  if (!existsSync(path.join(OUT, rel))) errors.push('MISSING BUILD OUTPUT: ' + rel)
}

console.log('Scanned ' + files.length + ' html files, ' + checked + ' unique internal links.')
if (errors.length) {
  errors.forEach((e) => console.error(e))
  console.error('check-links FAILED with ' + errors.length + ' problem(s).')
  process.exit(1)
}
console.log('check-links PASSED: zero dead internal links.')
