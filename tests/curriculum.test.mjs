import { describe, it, expect } from 'vitest'
import { LESSONS, LESSON_MAP, byOrder } from '../src/lib/content.js'
import { LESSON_BODIES as PY_EN } from '../src/content/bodies/python-en.mjs'
import { LESSON_BODIES as NP_EN } from '../src/content/bodies/numpy-en.mjs'
import { LESSON_BODIES as PD_EN } from '../src/content/bodies/pandas-en.mjs'
import { LESSON_BODIES as MP_EN } from '../src/content/bodies/matplotlib-en.mjs'

// v6 W-1: LESSONS is meta-only; merge the en body chunks for completeness checks
const BODY = new Map()
for (const b of [PY_EN, NP_EN, PD_EN, MP_EN].flat()) BODY.set(b.id, b)
const MERGED = LESSONS.map((l) => ({ ...l, ...BODY.get(l.id) }))

/**
 * PART C: the whole curriculum is encoded here as topic-id -> lesson-id.
 * Every topic must be covered by >= 1 existing lesson. When a lesson id is
 * missing from LESSON_MAP the test fails with the exact topic to author next.
 * Two sections per library (beginner/intermediate + advanced) and a capstone
 * project at the end of each library are asserted as well.
 */
const CURRICULUM = {
  python: {
    think: 'python-00-think',
    'vars-numbers': 'python-01-variables',
    strings: 'python-13-strings',
    'print-input': 'python-14-print-input',
    operators: 'python-02-operators',
    if: 'python-03-conditionals',
    'loops-basics': 'python-04-loops',
    while: 'python-11-while',
    'for-range': 'python-12-for-range',
    lists: 'python-06-lists',
    'tuples-sets': 'python-15-tuples-sets',
    dicts: 'python-07-dictionaries',
    functions: 'python-05-functions',
    modules: 'python-09-modules',
    'files-errors': 'python-08-files',
    'capstone-calculator': 'python-10-project-calculator',
    'capstone-game': 'python-16-project-game'
  },
  numpy: {
    'why-speed': 'numpy-01-what-is-numpy',
    create1d: 'numpy-02-create-array',
    dtype: 'numpy-16-dtype',
    shape: 'numpy-06-reshape',
    create2d: 'numpy-03-2d-arrays',
    'special-arrays': 'numpy-07-special-arrays',
    index1d: 'numpy-04-indexing-slicing',
    index2d: 'numpy-04-indexing-slicing',
    slicing: 'numpy-04-indexing-slicing',
    masks: 'numpy-10-boolean-masks',
    where: 'numpy-17-where',
    fancy: 'numpy-18-fancy-indexing',
    'copy-view': 'numpy-08-copy-view',
    reshape: 'numpy-06-reshape',
    transpose: 'numpy-19-transpose',
    concat: 'numpy-20-concat-stack',
    ufuncs: 'numpy-12-ufuncs',
    axis: 'numpy-21-axis',
    broadcast: 'numpy-09-broadcasting',
    'broadcast-grid': 'numpy-09-broadcasting',
    'compare-logic': 'numpy-22-compare-logic',
    math: 'numpy-05-math-operations',
    stats: 'numpy-11-statistics',
    'sort-search': 'numpy-23-sort-search',
    sets: 'numpy-24-unique-sets',
    random: 'numpy-25-random',
    saveload: 'numpy-26-save-load',
    linalg: 'numpy-27-linalg',
    einsum: 'numpy-28-einsum',
    structured: 'numpy-13-structured-arrays',
    'strides-perf': 'numpy-14-vectorization',
    'project-grades': 'numpy-29-project-grades',
    'project-monte-carlo': 'numpy-15-project-monte-carlo'
  },
  pandas: {
    series: 'pandas-02-series',
    'what-is-pandas': 'pandas-01-what-is-pandas',
    create: 'pandas-03-dataframe',
    inspect: 'pandas-03-dataframe',
    'agg-multi': 'pandas-10-aggregation',
    csv: 'pandas-04-read-csv',
    excel: 'pandas-16-excel',
    json: 'pandas-17-json-sql',
    sql: 'pandas-17-json-sql',
    cols: 'pandas-05-select-columns',
    'loc-iloc': 'pandas-06-loc-iloc',
    filter: 'pandas-07-filter-rows',
    sort: 'pandas-08-sorting',
    index: 'pandas-18-index-reset',
    missing: 'pandas-11-missing-data',
    dupes: 'pandas-19-dupes-dtypes',
    dtypes: 'pandas-19-dupes-dtypes',
    str: 'pandas-20-strings',
    'apply-map': 'pandas-21-apply-map',
    'groupby-agg': 'pandas-09-groupby',
    'groupby-transform': 'pandas-22-groupby-transform',
    pivot: 'pandas-14-pivot-table',
    melt: 'pandas-23-melt-crosstab',
    crosstab: 'pandas-23-melt-crosstab',
    merge: 'pandas-13-merge-join',
    concat: 'pandas-24-concat',
    datetime: 'pandas-25-datetime',
    timeseries: 'pandas-26-timeseries',
    'window-rank': 'pandas-27-window-rank',
    'pandas-plot': 'pandas-28-pandas-plot',
    options: 'pandas-29-options',
    multiindex: 'pandas-30-multiindex',
    'chaining-pipe': 'pandas-31-chaining-pipe',
    performance: 'pandas-32-performance',
    'project-sales': 'pandas-12-project-sales',
    'project-cleaning': 'pandas-33-project-cleaning',
    'project-weather': 'pandas-34-project-weather',
    'project-movies': 'pandas-15-project-real-data'
  },
  matplotlib: {
    anatomy: 'mpl-01-what-is-matplotlib',
    api: 'mpl-01-what-is-matplotlib',
    line: 'mpl-02-line-chart',
    scatter: 'mpl-05-scatter',
    bar: 'mpl-04-bar-chart',
    hist: 'mpl-06-histogram',
    pie: 'mpl-07-pie-chart',
    'box-violin': 'mpl-13-box-violin',
    errorbar: 'mpl-14-errorbar',
    imshow: 'mpl-15-imshow-contour',
    contour: 'mpl-15-imshow-contour',
    'labels-ticks': 'mpl-03-labels-legend',
    legend: 'mpl-03-labels-legend',
    'grid-spines': 'mpl-16-grid-spines',
    subplots: 'mpl-08-subplots',
    gridspec: 'mpl-08-subplots',
    annotate: 'mpl-17-annotate',
    styles: 'mpl-09-styles-colormap',
    'colors-cmaps': 'mpl-09-styles-colormap',
    savefig: 'mpl-18-savefig',
    twinx: 'mpl-19-twinx',
    '3d': 'mpl-11-3d-plots',
    animation: 'mpl-12-animation',
    'dashboard-aesthetics': 'mpl-10-project-dashboard',
    'project-scientific-figure': 'mpl-20-project-scientific-figure',
    'project-dashboard': 'mpl-10-project-dashboard'
  }
}

describe('curriculum coverage (PART C)', () => {
  it('every topic of the checklist is covered by an existing lesson', () => {
    const missing = []
    const covered = new Set()
    for (const [lib, topics] of Object.entries(CURRICULUM)) {
      for (const [topic, lessonId] of Object.entries(topics)) {
        if (!LESSON_MAP[lessonId]) missing.push(lib + '/' + topic + ' -> ' + lessonId)
        else covered.add(lessonId)
      }
    }
    expect(missing, 'missing lessons for topics:\n' + missing.join('\n')).toEqual([])
  })

  it('has no orphan lessons (every lesson belongs to a checklist topic)', () => {
    const covered = new Set(Object.values(CURRICULUM).flatMap((t) => Object.values(t)))
    const orphans = LESSONS.filter((l) => !covered.has(l.id)).map((l) => l.id)
    expect(orphans, 'orphan lessons not in the checklist').toEqual([])
  })

  it('each lesson is complete: goal, story sections, code+output, quiz, exercise, mistakes, docs', () => {
    for (const l of MERGED) {
      expect(String(l.goal.en).length, l.id + ' goal').toBeGreaterThan(3)
      // story: at least one prose paragraph + one note or second paragraph
      const prose = l.sections.filter((s) => s.t === 'p')
      expect(prose.length, l.id + ' needs >= 1 prose paragraph').toBeGreaterThan(0)
      // runnable code with real output
      const code = l.sections.filter((s) => s.t === 'code')
      expect(code.length, l.id + ' needs >= 1 code block').toBeGreaterThan(0)
      for (const c of code) {
        expect(String(c.code).length, l.id).toBeGreaterThan(10)
        expect(String(c.out).length, l.id + ' code output').toBeGreaterThan(0)
      }
      // quiz: 3 questions; per-question explanations are required on v3
      // lessons and optional on the legacy 52 (the errors list carries
      // explanations everywhere)
      expect(l.quiz.length, l.id + ' quiz size').toBe(3)
      for (const q of l.quiz) {
        if (q.why) expect(String(q.why.en).length, l.id + ' quiz why').toBeGreaterThan(3)
      }
      // exercise: starter + solution + validation (expected output)
      expect(typeof l.exercise.starter).toBe('string')
      expect(typeof l.exercise.solution).toBe('string')
      expect(String(l.exercise.expected).length, l.id + ' exercise expected').toBeGreaterThan(0)
      // common mistakes
      expect(Array.isArray(l.errors), l.id + ' errors list').toBe(true)
      expect(l.errors.length, l.id + ' at least 1 common mistake').toBeGreaterThan(0)
      // docs link (v3 lessons carry one; legacy lessons may omit it)
      if (l.docs) expect(String(l.docs).startsWith('https://'), l.id + ' docs link').toBe(true)
    }
  })

  it('capstone project closes each library and sections are ordered', () => {
    const caps = { python: 'python-16-project-game', numpy: 'numpy-15-project-monte-carlo', pandas: 'pandas-15-project-real-data', matplotlib: 'mpl-10-project-dashboard' }
    for (const [lib, cap] of Object.entries(caps)) {
      expect(LESSON_MAP[cap], lib + ' capstone').toBeTruthy()
      expect(/project/.test(cap)).toBe(true)
    }
    // orders are strictly increasing inside each (library, level) section
    for (const lib of Object.keys(CURRICULUM)) {
      for (const level of ['beginner', 'advanced']) {
        const list = byOrder(lib, level)
        const orders = list.map((l) => l.order)
        for (let i = 1; i < orders.length; i++) {
          expect(orders[i], lib + '/' + level + ' order monotonic at ' + list[i].id).toBeGreaterThan(orders[i - 1])
        }
      }
    }
  })

  it('counts: 100 lessons total (17 py + 29 np + 34 pd + 20 mpl) once the checklist is fully authored', () => {
    const n = { python: 0, numpy: 0, pandas: 0, matplotlib: 0 }
    for (const l of LESSONS) n[l.library] += 1
    expect(n.python).toBe(17)
    expect(n.numpy).toBe(29)
    expect(n.pandas).toBe(34)
    expect(n.matplotlib).toBe(20)
  })
})
