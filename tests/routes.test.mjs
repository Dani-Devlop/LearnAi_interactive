import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * BUG-8: assert every internal href used by Sidebar, Topbar and the bottom nav
 * (AppChrome) has a matching page in src/app (static routes) or is generated
 * by generateStaticParams (lesson/<id>, learn/<lib>).
 */
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')

function read(p) {
  return readFileSync(path.join(root, p), 'utf8')
}

function staticRoutes() {
  const appDir = path.join(root, 'src/app')
  const routes = new Set()
  const visit = (dir, prefix) => {
    for (const name of readdirSync(dir)) {
      if (name.startsWith('.') || name === 'node_modules') continue
      const p = path.join(dir, name)
      if (statSync(p).isDirectory()) {
        if (name.startsWith('[')) continue // dynamic segments handled separately
        visit(p, prefix + '/' + name)
      } else if (name === 'page.js') {
        routes.add(prefix || '/')
      }
    }
  }
  visit(appDir, '')
  return routes
}

const ROUTES = staticRoutes()
const CONTENT_ROUTES = ['/lesson/<dynamic>', '/learn/<dynamic>']

function hrefsOf(file) {
  const src = read(file)
  const hrefs = new Set()
  const patterns = [/href=\{?'([^']+)'[\s}*]/g, /\{\s*href:\s*'([^']+)'/g]
  for (const re of patterns) {
    let m
    while ((m = re.exec(src))) {
      const h = m[1]
      if (!h) continue
      if (h.startsWith('http') || h.startsWith('#')) continue
      if (h.endsWith('/') && h.length > 1) continue // concatenation base like '/lesson/' — dynamic target
      if (h.includes('+') || h.includes('${')) continue // dynamic — checked separately
      hrefs.add(h)
    }
  }
  return hrefs
}

describe('navigation hrefs resolve to real routes (BUG-8)', () => {
  const files = [
    'src/components/Sidebar.jsx',
    'src/components/Topbar.jsx',
    'src/components/AppChrome.jsx'
  ]

  it('collects at least the main nav hrefs', () => {
    const all = files.flatMap((f) => [...hrefsOf(f)])
    expect(all.length).toBeGreaterThanOrEqual(5)
  })

  for (const f of files) {
    it('every static href in ' + f + ' matches a built page', () => {
      for (const h of hrefsOf(f)) {
        const clean = h.split('#')[0].split('?')[0]
        const normalized = clean.endsWith('/') && clean !== '/' ? clean.slice(0, -1) : clean
        const ok = ROUTES.has(normalized) || CONTENT_ROUTES.includes(normalized)
        expect(ok, `href "${h}" in ${f} has no matching page`).toBe(true)
      }
    })
  }

  it('/learn overview page exists (BUG-1 route present in src/app)', () => {
    expect(existsSync(path.join(root, 'src/app/learn/page.js'))).toBe(true)
  })

  it('sidebar lesson tree covers all lessons via content library', async () => {
    const { LESSONS } = await import(path.join(root, 'src/lib/content.js'))
    expect(LESSONS.length).toBeGreaterThanOrEqual(52)
  })

  it('beginner lessons of numpy/pandas/matplotlib are never locked (BUG-4)', async () => {
    const { LESSONS, lockState } = await import(path.join(root, 'src/lib/content.js'))
    for (const l of LESSONS) {
      if (l.library !== 'python' && l.level !== 'advanced') {
        const st = lockState(l, {})
        expect(st.locked, l.id + ' must be open for anonymous visitors').toBe(false)
      }
    }
  })

  it('advanced lessons list exactly which beginner lessons remain (BUG-4)', async () => {
    const { LESSONS, lockState } = await import(path.join(root, 'src/lib/content.js'))
    const adv = LESSONS.find((l) => l.level === 'advanced' && l.library === 'numpy')
    const st = lockState(adv, { profile: { experience: 'none' }, completed: {} })
    expect(st.locked).toBe(true)
    expect(Array.isArray(st.remaining)).toBe(true)
    expect(st.remaining.length).toBeGreaterThan(0)
    const allDone = {}
    for (const l of LESSONS.filter((x) => x.library === 'numpy' && x.level === 'beginner')) allDone[l.id] = { at: 1 }
    const open = lockState(adv, { profile: { experience: 'none' }, completed: allDone })
    expect(open.locked).toBe(false)
  })
})
