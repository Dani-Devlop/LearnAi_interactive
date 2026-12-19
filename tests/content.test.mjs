import { describe, it, expect } from 'vitest'
import { LESSONS, LESSON_MAP, byOrder, lockState, TOTAL_LESSONS, LIBRARIES, GLOSSARY, CHALLENGES, SAMPLES, PROJECT_LESSONS } from '../src/lib/content.js'

const LANGS = ['fa', 'en', 'ar']
const ALL_LOCALES = ['fa', 'en', 'ar', 'ckb', 'ur', 'tr', 'es', 'fr', 'de', 'ru']
const VALID_ANIMS = new Set([
  'array-create', 'reshape', 'broadcasting', 'broadcast-grid', 'indexing', 'slicing', 'axis', 'where-mask', 'concat-stack',
  'filter-rows', 'groupby-rows', 'groupby-transform', 'merge-tables', 'pivot-melt', 'resample-rolling', 'str-accessor',
  'line-chart', 'bar-chart', 'scatter-chart', 'histogram-chart', 'gridspec', 'colormap'
])

describe('content integrity', () => {
  // v3: counts grow with the curriculum — assert structure invariants and a
  // floor (the original 52) instead of exact totals.
  it('has >= 52 lessons across 4 libraries and every library has 2 sections', () => {
    expect(TOTAL_LESSONS).toBeGreaterThanOrEqual(52)
    for (const lib of ['python', 'numpy', 'pandas', 'matplotlib']) {
      expect(byOrder(lib, 'beginner').length).toBeGreaterThanOrEqual(10)
      if (lib !== 'python') expect(byOrder(lib, 'advanced').length).toBeGreaterThanOrEqual(2)
      for (const l of byOrder(lib, 'beginner')) expect(l.library).toBe(lib)
    }
    expect(TOTAL_LESSONS).toBe(
      LESSONS.length
    )
  })

  it('ids are unique and LESSON_MAP is complete', () => {
    const ids = LESSONS.map((l) => l.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(LESSON_MAP[id]).toBeTruthy()
  })

  it('every text field is trilingual', () => {
    for (const l of LESSONS) {
      for (const lang of LANGS) {
        expect(String(l.title[lang]).length).toBeGreaterThan(1)
        expect(String(l.goal[lang]).length).toBeGreaterThan(1)
      }
      for (const s of l.sections) {
        if (s.t === 'p' || s.t === 'note') {
          for (const lang of LANGS) expect(String(s.x[lang]).length).toBeGreaterThan(1)
        }
      }
      for (const q of l.quiz) {
        for (const lang of LANGS) expect(String(q.q[lang]).length).toBeGreaterThan(1)
        for (const op of q.options) for (const lang of LANGS) expect(String(op[lang]).length).toBeGreaterThan(0)
      }
      for (const lang of LANGS) {
        expect(String(l.exercise.prompt[lang]).length).toBeGreaterThan(1)
        expect(String(l.exercise.hint[lang]).length).toBeGreaterThan(1)
      }
      for (const e of l.errors) for (const lang of LANGS) expect(String(e.why[lang]).length).toBeGreaterThan(1)
    }
  })

  it('quiz structure is 3 questions x 3 options with valid answers', () => {
    for (const l of LESSONS) {
      expect(l.quiz.length).toBe(3)
      for (const q of l.quiz) {
        expect(q.options.length).toBe(3)
        expect([0, 1, 2]).includes(q.answer)
      }
    }
  })

  it('every lesson has runnable code and a verified expected answer for the exercise', () => {
    for (const l of LESSONS) {
      const codes = l.sections.filter((s) => s.t === 'code')
      expect(codes.length).toBeGreaterThan(0)
      expect(typeof l.exercise.solution).toBe('string')
      expect(l.exercise.solution).toContain('print')
      expect(typeof l.exercise.expected).toBe('string')
      expect(l.exercise.expected.length).toBeGreaterThan(0)
    }
  })

  it('animation references are valid', () => {
    for (const l of LESSONS) {
      if (l.animation !== null) expect(VALID_ANIMS.has(l.animation)).toBe(true)
    }
  })

  it('advanced lessons exist for numpy, pandas, matplotlib', () => {
    for (const lib of ['numpy', 'pandas', 'matplotlib']) {
      expect(byOrder(lib, 'advanced').length).toBeGreaterThan(0)
    }
  })

  it('extras are complete', () => {
    expect(GLOSSARY.length).toBeGreaterThanOrEqual(24)
    expect(CHALLENGES.length).toBeGreaterThanOrEqual(10)
    expect(SAMPLES.length).toBeGreaterThanOrEqual(6)
    for (const c of CHALLENGES) {
      expect(typeof c.expected).toBe('string')
      expect(c.expected.length).toBeGreaterThan(0)
    }
    for (const s of SAMPLES) expect(typeof s.code).toBe('string')
    expect(PROJECT_LESSONS.length).toBeGreaterThanOrEqual(4)
  })

  it('has no placeholder text', () => {
    const blob = JSON.stringify(LESSONS)
    expect(blob).not.toContain('TODO')
    expect(blob).not.toContain('XXX')
  })

  it('locale fallback proxies resolve every locale for localized dicts (v3 D)', () => {
    for (const l of LESSONS) {
      for (const lang of ALL_LOCALES) {
        expect(String(l.title[lang]).length, l.id + ' title[' + lang + ']').toBeGreaterThan(1)
      }
    }
  })

  it('docs links, when present, are valid https URLs', () => {
    for (const l of LESSONS) {
      if (l.docs) expect(l.docs).toMatch(/^https:\/\//)
    }
  })
})

describe('lock logic (v1.1 rules — BUG-4)', () => {
  const pyLesson = LESSON_MAP['python-01-variables']
  const numpyBeg = LESSON_MAP['numpy-01-what-is-numpy']
  const numpyAdv = byOrder('numpy', 'advanced')[0]

  it('beginner lessons of numpy/pandas/matplotlib are NEVER locked, even for anonymous visitors', () => {
    const p = { profile: null, completed: {} }
    expect(lockState(numpyBeg, p).locked).toBe(false)
    const p2 = { completed: {} }
    expect(lockState(numpyBeg, p2).locked).toBe(false)
    for (const lib of ['numpy', 'pandas', 'matplotlib']) {
      for (const l of byOrder(lib, 'beginner')) {
        expect(lockState(l, { profile: null, completed: {} }).locked).toBe(false)
      }
    }
  })

  it('python basics are open when the wizard was never done (soft banner instead of hard lock)', () => {
    const p = { profile: null, completed: {} }
    expect(lockState(pyLesson, p).locked).toBe(false)
    expect(lockState(pyLesson, p).reason).toBe(null)
  })

  it('python basics only open for absolute beginners once the wizard is done', () => {
    const p = { profile: { experience: 'none' }, completed: {} }
    expect(lockState(pyLesson, p).locked).toBe(false)
    const p2 = { profile: { experience: 'some' }, completed: {} }
    expect(lockState(pyLesson, p2).locked).toBe(true)
    const p3 = { profile: { experience: 'pro' }, completed: {} }
    expect(lockState(pyLesson, p3).locked).toBe(false)
  })

  it('advanced unlocks only after ALL beginner lessons are completed, and lists the remaining ones', () => {
    const beg = byOrder('numpy', 'beginner')
    const p = { profile: { experience: 'none' }, completed: {} }
    const st = lockState(numpyAdv, p)
    expect(st.locked).toBe(true)
    expect(st.remaining.map((l) => l.id).sort()).toEqual(beg.map((l) => l.id).sort())
    const p2 = { profile: { experience: 'none' }, completed: {} }
    // one missing beginner keeps the lock
    for (const l of beg.slice(1)) p2.completed[l.id] = { at: 'x' }
    const st2 = lockState(numpyAdv, p2)
    expect(st2.locked).toBe(true)
    expect(st2.remaining.length).toBe(1)
    expect(st2.remaining[0].id).toBe(beg[0].id)
    // all done -> open
    const p3 = { profile: { experience: 'none' }, completed: {} }
    for (const l of beg) p3.completed[l.id] = { at: 'x' }
    expect(lockState(numpyAdv, p3).locked).toBe(false)
  })

  it('pro unlocks everything', () => {
    const p = { profile: { experience: 'pro' }, completed: {} }
    for (const l of LESSONS) expect(lockState(l, p).locked).toBe(false)
  })

  it('libraries are exposed with slugs', () => {
    expect(LIBRARIES.map((l) => l.slug)).toEqual(['python-basics', 'numpy', 'pandas', 'matplotlib'])
  })
})
