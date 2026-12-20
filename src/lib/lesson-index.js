/**
 * v6 W-1: slim lesson index — METADATA ONLY, no lesson bodies.
 *
 * This module is part of the app shell and is safe to import statically from
 * Sidebar / roadmap / dashboard / lesson list pages: it carries only the small
 * per-lesson meta (id, library, level, order, minutes, tags, points, animation,
 * docs, title{fa,en}, goal{fa,en}). Lesson BODIES (sections/exercise/quiz/errors)
 * live in src/content/bodies/<lib>-<locale>.mjs and are dynamic-imported per
 * library AND per locale from src/lib/content.js (loadLessonBody), so the first
 * load only fetches the app shell + active-locale chunks.
 *
 * v6 W-2: native lesson titles/goals for the 8 fallback locales live in
 * src/content/titles/<locale>.mjs (lazy chunks). The registry below is filled
 * by loadTitleOverrides(locale); localizedTitle/localizedGoal resolve with the
 * chain native-override -> exact locale -> en -> fa.
 */
import { LESSON_META as PY } from '../content/meta/python.mjs'
import { LESSON_META as NP } from '../content/meta/numpy.mjs'
import { LESSON_META as PD } from '../content/meta/pandas.mjs'
import { LESSON_META as MP } from '../content/meta/matplotlib.mjs'

export const LIBRARIES = [
  { id: 'python', slug: 'python-basics', route: '/learn/python-basics', icon: '📖', color: '#f59e0b' },
  { id: 'numpy', slug: 'numpy', route: '/learn/numpy', icon: '🔢', color: '#22d3ee' },
  { id: 'pandas', slug: 'pandas', route: '/learn/pandas', icon: '🐼', color: '#34d399' },
  { id: 'matplotlib', slug: 'matplotlib', route: '/learn/matplotlib', icon: '📈', color: '#a78bfa' }
]

export const LESSONS = [...PY, ...NP, ...PD, ...MP]
export const LESSON_MAP = Object.fromEntries(LESSONS.map((l) => [l.id, l]))
export const TOTAL_LESSONS = LESSONS.length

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

/**
 * v6 W-2: the 8 fallback locales whose titles/goals are translated natively
 * (fa and en are full translations inside the lesson meta itself).
 * FULL_LOCALES have translated bodies; the others keep English bodies.
 */
export const TITLE_LOCALES = ['zh', 'hi', 'es', 'fr', 'pt', 'ru', 'ja', 'de']
export const FULL_LOCALES = ['en', 'fa']
/** Locales whose lesson body is English (used by the coverage chip, W-3). */
export function bodyLocaleOf(locale) {
  return locale === 'fa' ? 'fa' : 'en'
}

/* ---------------- native title/goal registry (W-2) ---------------- */

const titleOverrides = new Map() // locale -> { [lessonId]: { t, g } }
let titlesVersion = 0

export function titlesLoadedVersion() {
  return titlesVersion
}

/** W-2 test hook (node/vitest): synchronously inject a locale chunk map. */
export function __setTitleOverrides(locale, map) {
  titleOverrides.set(locale, map || {})
  titlesVersion++
}

const TITLE_LOADERS = {
  zh: () => import('../content/titles/zh.mjs'),
  hi: () => import('../content/titles/hi.mjs'),
  es: () => import('../content/titles/es.mjs'),
  fr: () => import('../content/titles/fr.mjs'),
  pt: () => import('../content/titles/pt.mjs'),
  ru: () => import('../content/titles/ru.mjs'),
  ja: () => import('../content/titles/ja.mjs'),
  de: () => import('../content/titles/de.mjs')
}

/** Loads the native title/goal chunk for a fallback locale (once, cached). */
export async function loadTitleOverrides(locale) {
  if (!TITLE_LOADERS[locale] || titleOverrides.has(locale)) return
  try {
    const mod = await TITLE_LOADERS[locale]()
    titleOverrides.set(locale, mod.TITLES || {})
    titlesVersion++
  } catch {
    titleOverrides.set(locale, {})
  }
}

/**
 * W-2 resolution chain: native override -> exact locale key -> en -> fa.
 * Works for both meta objects (title dict {fa,en}) and merged lesson objects.
 */
export function localizedTitle(lesson, locale) {
  const ov = titleOverrides.get(locale)
  const v = ov && ov[lesson.id]
  if (v && v.t) return v.t
  const exact = lesson.title && lesson.title[locale]
  if (typeof exact === 'string' && exact) return exact
  return (lesson.title && lesson.title.en) || (lesson.title && lesson.title.fa) || lesson.id
}

export function localizedGoal(lesson, locale) {
  const ov = titleOverrides.get(locale)
  const v = ov && ov[lesson.id]
  if (v && v.g) return v.g
  const exact = lesson.goal && lesson.goal[locale]
  if (typeof exact === 'string' && exact) return exact
  return (lesson.goal && lesson.goal.en) || (lesson.goal && lesson.goal.fa) || ''
}
