import { describe, it, expect } from 'vitest'
import {
  LESSONS,
  LESSON_MAP,
  byOrder,
  lockState,
  TOTAL_LESSONS,
  LIBRARIES,
  GLOSSARY,
  CHALLENGES,
  SAMPLES,
  PROJECT_LESSONS,
  bodyLocaleOf
} from '../src/lib/content.js'
import { localizedTitle, localizedGoal, __setTitleOverrides } from '../src/lib/lesson-index.js'
import { LESSON_BODIES as PY_EN } from '../src/content/bodies/python-en.mjs'
import { LESSON_BODIES as PY_FA } from '../src/content/bodies/python-fa.mjs'
import { LESSON_BODIES as NP_EN } from '../src/content/bodies/numpy-en.mjs'
import { LESSON_BODIES as NP_FA } from '../src/content/bodies/numpy-fa.mjs'
import { LESSON_BODIES as PD_EN } from '../src/content/bodies/pandas-en.mjs'
import { LESSON_BODIES as PD_FA } from '../src/content/bodies/pandas-fa.mjs'
import { LESSON_BODIES as MP_EN } from '../src/content/bodies/matplotlib-en.mjs'
import { LESSON_BODIES as MP_FA } from '../src/content/bodies/matplotlib-fa.mjs'

/**
 * v6 W-1 data model:
 * - LESSONS        = meta only (id/library/level/order/minutes/tags/points/animation/
 *                    docs + title{fa,en} + goal{fa,en})
 * - bodies         = per-library AND per-locale chunks (en + fa), locale-resolved strings
 * - MERGED / FA    = meta + en body / meta + fa body (what loadLessonBody returns)
 */
const EN_BODIES = [PY_EN, NP_EN, PD_EN, MP_EN].flat()
const FA_BODIES = [PY_FA, NP_FA, PD_FA, MP_FA].flat()

const BODY = new Map()
for (const b of EN_BODIES) BODY.set(b.id, { en: b })
for (const b of FA_BODIES) BODY.get(b.id).fa = b

const MERGED = LESSONS.map((l) => ({ ...l, ...BODY.get(l.id).en }))
const MERGED_FA = LESSONS.map((l) => ({ ...l, ...BODY.get(l.id).fa }))
const MERGED_MAP = Object.fromEntries(MERGED.map((l) => [l.id, l]))

const ALL_LOCALES = ['en', 'fa', 'zh', 'hi', 'es', 'fr', 'pt', 'ru', 'ja', 'de']
const VALID_ANIMS = new Set([
  'array-create', 'reshape', 'broadcasting', 'broadcast-grid', 'indexing', 'slicing', 'axis', 'where-mask', 'concat-stack',
  'filter-rows', 'groupby-rows', 'groupby-transform', 'merge-tables', 'pivot-melt', 'resample-rolling', 'str-accessor',
  'line-chart', 'bar-chart', 'scatter-chart', 'histogram-chart', 'gridspec', 'colormap'
])

describe('content integrity (v6 W-1 model)', () => {
  it('has >= 52 lessons across 4 libraries and every library has 2 sections', () => {
    expect(TOTAL_LESSONS).toBeGreaterThanOrEqual(52)
    for (const lib of ['python', 'numpy', 'pandas', 'matplotlib']) {
      expect(byOrder(lib, 'beginner').length).toBeGreaterThanOrEqual(10)
      if (lib !== 'python') expect(byOrder(lib, 'advanced').length).toBeGreaterThanOrEqual(2)
      for (const l of byOrder(lib, 'beginner')) expect(l.library).toBe(lib)
    }
    expect(TOTAL_LESSONS).toBe(LESSONS.length)
  })

  it('ids are unique and LESSON_MAP is complete', () => {
    const ids = LESSONS.map((l) => l.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(LESSON_MAP[id]).toBeTruthy()
  })

  it('every lesson has meta (title/goal fa+en) and BOTH body chunks', () => {
    for (const l of LESSONS) {
      for (const lang of ['fa', 'en']) {
        expect(String(l.title[lang]).length, l.id + ' title.' + lang).toBeGreaterThan(1)
        expect(String(l.goal[lang]).length, l.id + ' goal.' + lang).toBeGreaterThan(1)
      }
      const pair = BODY.get(l.id)
      expect(pair, l.id).toBeTruthy()
      expect(pair.en, l.id + ' en body').toBeTruthy()
      expect(pair.fa, l.id + ' fa body').toBeTruthy()
      expect(pair.en.sections.length, l.id + ' section count parity').toBe(pair.fa.sections.length)
    }
    expect(EN_BODIES.length).toBe(LESSONS.length)
    expect(FA_BODIES.length).toBe(LESSONS.length)
  })

  it('body text fields are complete in en AND fa (same section count/order)', () => {
    for (const l of LESSONS) {
      const { en, fa } = BODY.get(l.id)
      en.sections.forEach((s, i) => {
        expect(s.t, l.id + '#' + i).toBe(fa.sections[i].t)
        if (s.t === 'code') {
          expect(String(s.code).length, l.id + '#code' + i).toBeGreaterThan(0)
          expect(String(fa.sections[i].code).length).toBeGreaterThan(0)
        } else {
          expect(String(s.x).length, l.id + '#' + i + ' en').toBeGreaterThan(1)
          expect(String(fa.sections[i].x).length, l.id + '#' + i + ' fa').toBeGreaterThan(1)
        }
      })
      for (const [loc, b] of [['en', en], ['fa', fa]]) {
        expect(String(b.exercise.prompt).length, l.id + ' prompt ' + loc).toBeGreaterThan(1)
        expect(String(b.exercise.hint).length, l.id + ' hint ' + loc).toBeGreaterThan(1)
        for (const q of b.quiz) {
          expect(String(q.q).length, l.id + ' quiz ' + loc).toBeGreaterThan(1)
          for (const op of q.options) expect(String(op).length, l.id + ' option ' + loc).toBeGreaterThan(0)
        }
        for (const e of b.errors) expect(String(e.why).length, l.id + ' err ' + loc).toBeGreaterThan(1)
      }
    }
  })

  it('code bodies are identical across locales (code is language-neutral)', () => {
    for (const l of LESSONS) {
      const { en, fa } = BODY.get(l.id)
      en.sections.forEach((s, i) => {
        if (s.t === 'code') {
          expect(s.code, l.id + '#' + i).toBe(fa.sections[i].code)
          expect(s.out).toBe(fa.sections[i].out)
        }
      })
      expect(en.exercise.starter).toBe(fa.exercise.starter)
      expect(en.exercise.solution).toBe(fa.exercise.solution)
      expect(en.exercise.expected).toBe(fa.exercise.expected)
    }
  })

  it('quiz structure is 3 questions x 3 options with valid answers', () => {
    for (const l of MERGED) {
      expect(l.quiz.length).toBe(3)
      for (const q of l.quiz) {
        expect(q.options.length).toBe(3)
        expect([0, 1, 2]).includes(q.answer)
      }
    }
  })

  it('every lesson has runnable code and a verified expected answer for the exercise', () => {
    for (const l of MERGED) {
      const codes = l.sections.filter((s) => s.t === 'code')
      expect(codes.length).toBeGreaterThan(0)
      expect(typeof l.exercise.solution).toBe('string')
      expect(l.exercise.solution).toContain('print')
      expect(typeof l.exercise.expected).toBe('string')
      expect(l.exercise.expected.length).toBeGreaterThan(0)
    }
  })

  it('body locale rule: fa gets fa chunk, every other locale gets the en chunk', () => {
    expect(bodyLocaleOf('fa')).toBe('fa')
    for (const loc of ['en', 'zh', 'hi', 'es', 'fr', 'pt', 'ru', 'ja', 'de']) {
      expect(bodyLocaleOf(loc), loc).toBe('en')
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
    const blob = JSON.stringify(LESSONS) + JSON.stringify(EN_BODIES) + JSON.stringify(FA_BODIES)
    expect(blob).not.toContain('TODO')
    expect(blob).not.toContain('XXX')
  })

  it('localizedTitle/localizedGoal resolve every locale without native overrides (en fallback)', () => {
    for (const l of LESSONS) {
      for (const lang of ALL_LOCALES) {
        expect(String(localizedTitle(l, lang)).length, l.id + ' title[' + lang + ']').toBeGreaterThan(1)
        expect(String(localizedGoal(l, lang)).length, l.id + ' goal[' + lang + ']').toBeGreaterThan(1)
      }
    }
  })

  it('localizedTitle prefers a native override when one is registered (W-2)', () => {
    __setTitleOverrides('zz', { [LESSONS[0].id]: { t: 'Native Title', g: 'Native Goal' } })
    expect(localizedTitle(LESSONS[0], 'zz')).toBe('Native Title')
    expect(localizedGoal(LESSONS[0], 'zz')).toBe('Native Goal')
    expect(localizedTitle(LESSONS[1], 'zz')).toBe(LESSONS[1].title.en)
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

  it('merged lessons keep meta fields alongside body fields (loadLessonBody shape)', () => {
    for (const l of MERGED) {
      expect(l.library, l.id).toBeTruthy()
      expect(l.title.en.length).toBeGreaterThan(1)
      expect(typeof l.sections).toBe('object')
      expect(Array.isArray(l.quiz)).toBe(true)
      expect(MERGED_MAP[l.id].id).toBe(l.id)
    }
  })
})
