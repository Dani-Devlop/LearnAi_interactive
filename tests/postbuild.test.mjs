import { describe, it, expect } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Post-build regression tests (BUG-1 + PART C).
 * Run AFTER `npm run build` (CI step / npm run test:postbuild).
 * Skips with a pass when out/ is absent (local unit-test runs).
 */
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(root, 'out')
const hasOut = existsSync(path.join(OUT, 'index.html'))

const mustExist = (rel) => existsSync(path.join(OUT, rel))

describe.skipIf(!hasOut)('post-build checks', () => {
  it('out/learn/index.html exists (BUG-1 regression)', () => {
    expect(mustExist('learn/index.html')).toBe(true)
  })

  it('all library pages exist', () => {
    for (const lib of ['numpy', 'pandas', 'matplotlib', 'python-basics']) {
      expect(mustExist('learn/' + lib + '/index.html'), 'learn/' + lib).toBe(true)
    }
  })

  it('all quality-bar routes exist (PART C)', () => {
    for (const r of [
      'index.html',
      'learn/index.html',
      'learn/numpy/index.html',
      'learn/pandas/index.html',
      'learn/matplotlib/index.html',
      'learn/python-basics/index.html',
      'lesson/numpy-01-what-is-numpy/index.html',
      'playground/index.html',
      'animations/index.html',
      'projects/index.html',
      'challenges/index.html',
      'dashboard/index.html',
      'glossary/index.html',
      'settings/index.html',
      'onboarding/index.html'
    ]) {
      expect(mustExist(r), r).toBe(true)
    }
  })

  it('all lesson pages exported', async () => {
    const { LESSONS } = await import(path.join(root, 'src/lib/content.js'))
    const missing = LESSONS.filter((l) => !mustExist('lesson/' + l.id + '/index.html'))
    expect(missing.map((l) => l.id)).toEqual([])
  })

  it('lessons-manifest.json for SW precache exists with all lessons', async () => {
    const mf = mustExist('lessons-manifest.json')
    expect(mf).toBe(true)
    if (mf) {
      const list = JSON.parse(readFileSync(path.join(OUT, 'lessons-manifest.json'), 'utf8'))
      const { LESSONS } = await import(path.join(root, 'src/lib/content.js'))
      expect(list.filter((r) => r.startsWith('./lesson/')).length).toBe(LESSONS.length)
    }
  })
})
