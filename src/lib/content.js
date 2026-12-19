import { LESSONS as PY } from '../content/lessons-python.mjs'
import { LESSONS as NP } from '../content/lessons-numpy.mjs'
import { LESSONS as PD } from '../content/lessons-pandas.mjs'
import { LESSONS as MP } from '../content/lessons-matplotlib.mjs'
import { GLOSSARY as GLOSSARY_RAW } from '../content/glossary.mjs'
import { CHALLENGES as CHALLENGES_RAW } from '../content/challenges.mjs'
import { SAMPLES as SAMPLES_RAW } from '../content/samples.mjs'

/**
 * D: locale fallback for localized content fields.
 * Every localized dict inside lesson/challenge/glossary objects is wrapped in
 * a Proxy so that `obj[locale]` works for ALL 10 locales: if the exact locale
 * key is missing it falls back to en, then fa. Components keep using
 * `lesson.title[locale]` unchanged.
 */
const LOC_KEYS = new Set(['fa', 'en', 'ar', 'ckb', 'ur', 'tr', 'es', 'fr', 'de', 'ru'])
const wrapped = new WeakMap()

function wrapLocalized(obj) {
  if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) return obj
  const keys = Object.keys(obj)
  const isLocalized =
    keys.length > 0 && keys.every((k) => LOC_KEYS.has(k)) && ('en' in obj || 'fa' in obj)
  if (!isLocalized) return obj
  if (wrapped.has(obj)) return wrapped.get(obj)
  const proxy = new Proxy(obj, {
    get(target, prop, receiver) {
      if (prop in target) return Reflect.get(target, prop, receiver)
      if (typeof prop === 'string' && LOC_KEYS.has(prop)) {
        return Reflect.get(target, 'en', receiver) ?? Reflect.get(target, 'fa', receiver)
      }
      return undefined
    },
    has(target, prop) {
      if (prop in target) return true
      return typeof prop === 'string' && LOC_KEYS.has(prop)
    }
  })
  wrapped.set(obj, proxy)
  return proxy
}

function deepWrap(node, depth = 0) {
  if (node === null || typeof node !== 'object' || depth > 6) return node
  if (Array.isArray(node)) return node.map((x) => deepWrap(x, depth + 1))
  const wrappedNode = wrapLocalized(node)
  if (wrappedNode !== node) return wrappedNode // localized dict: stop descending
  for (const k of Object.keys(node)) node[k] = deepWrap(node[k], depth + 1)
  return node
}

export const GLOSSARY = deepWrap(GLOSSARY_RAW)
export const CHALLENGES = deepWrap(CHALLENGES_RAW)
export const SAMPLES = deepWrap(SAMPLES_RAW)

const RAW_LESSONS = [...PY, ...NP, ...PD, ...MP]
export const LESSONS = deepWrap(RAW_LESSONS)
export const LESSON_MAP = Object.fromEntries(LESSONS.map((l) => [l.id, l]))

export const LIBRARIES = [
  { id: 'python', slug: 'python-basics', route: '/learn/python-basics', icon: '📖', color: '#f59e0b' },
  { id: 'numpy', slug: 'numpy', route: '/learn/numpy', icon: '🔢', color: '#22d3ee' },
  { id: 'pandas', slug: 'pandas', route: '/learn/pandas', icon: '🐼', color: '#34d399' },
  { id: 'matplotlib', slug: 'matplotlib', route: '/learn/matplotlib', icon: '📈', color: '#a78bfa' }
]

export function byOrder(lib, level) {
  return LESSONS.filter((l) => l.library === lib && l.level === level).sort((a, b) => a.order - b.order)
}

export function lessonsOf(lib) {
  return LESSONS.filter((l) => l.library === lib)
}

export function neighborIds(lesson) {
  const list = byOrder(lesson.library, lesson.level)
  const i = list.findIndex((l) => l.id === lesson.id)
  return {
    prev: i > 0 ? list[i - 1].id : null,
    next: i < list.length - 1 ? list[i + 1].id : null,
    index: i + 1,
    total: list.length
  }
}

/**
 * Gating rules (v1.1 — BUG-4):
 * - Beginner lessons of numpy/pandas/matplotlib are NEVER locked (anonymous visitors included).
 * - python-basics lessons are locked only when the wizard was completed with a non-beginner
 *   experience. If the wizard was never done (no profile), python lessons stay open and the
 *   UI shows a soft "do the 30s wizard or skip" banner instead.
 * - Advanced lessons are locked until ALL beginner lessons of the same library are completed.
 *   The lock result carries the exact list of remaining lessons for the lock view.
 */
export function lockState(lesson, progress) {
  const prof = progress && progress.profile
  if (prof && prof.experience === 'pro') return { locked: false, reason: null }

  if (lesson.library === 'python') {
    if (!prof) return { locked: false, reason: null }
    return prof.experience === 'none'
      ? { locked: false, reason: null }
      : { locked: true, reason: 'python' }
  }

  if (lesson.level === 'advanced') {
    const beg = byOrder(lesson.library, 'beginner')
    const remaining = beg.filter((l) => !(progress.completed && progress.completed[l.id]))
    if (remaining.length === 0) return { locked: false, reason: null }
    return { locked: true, reason: 'advanced', remaining, done: beg.length - remaining.length, need: beg.length }
  }

  // beginner / intermediate lessons of numpy, pandas, matplotlib
  return { locked: false, reason: null }
}

export function libCompletion(progress) {
  const res = {}
  for (const lib of ['python', 'numpy', 'pandas', 'matplotlib']) {
    const list = byOrder(lib, 'beginner')
    const done = list.filter((l) => progress.completed[l.id]).length
    res[lib] = list.length > 0 && done === list.length
  }
  return res
}

export const ANIMATIONS = [
  { id: 'array-create', lib: 'numpy' },
  { id: 'reshape', lib: 'numpy' },
  { id: 'broadcasting', lib: 'numpy' },
  { id: 'broadcast-grid', lib: 'numpy' },
  { id: 'indexing', lib: 'numpy' },
  { id: 'slicing', lib: 'numpy' },
  { id: 'axis', lib: 'numpy' },
  { id: 'where-mask', lib: 'numpy' },
  { id: 'concat-stack', lib: 'numpy' },
  { id: 'filter-rows', lib: 'pandas' },
  { id: 'groupby-rows', lib: 'pandas' },
  { id: 'groupby-transform', lib: 'pandas' },
  { id: 'merge-tables', lib: 'pandas' },
  { id: 'pivot-melt', lib: 'pandas' },
  { id: 'resample-rolling', lib: 'pandas' },
  { id: 'str-accessor', lib: 'pandas' },
  { id: 'line-chart', lib: 'matplotlib' },
  { id: 'bar-chart', lib: 'matplotlib' },
  { id: 'scatter-chart', lib: 'matplotlib' },
  { id: 'histogram-chart', lib: 'matplotlib' },
  { id: 'gridspec', lib: 'matplotlib' },
  { id: 'colormap', lib: 'matplotlib' }
]

export const PROJECT_LESSONS = LESSONS.filter((l) => /project/.test(l.id))
export const TOTAL_LESSONS = LESSONS.length
