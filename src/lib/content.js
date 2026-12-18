import { LESSONS as PY } from '../content/lessons-python.mjs'
import { LESSONS as NP } from '../content/lessons-numpy.mjs'
import { LESSONS as PD } from '../content/lessons-pandas.mjs'
import { LESSONS as MP } from '../content/lessons-matplotlib.mjs'
import { GLOSSARY } from '../content/glossary.mjs'
import { CHALLENGES } from '../content/challenges.mjs'
import { SAMPLES } from '../content/samples.mjs'

export { GLOSSARY, CHALLENGES, SAMPLES }

export const LESSONS = [...PY, ...NP, ...PD, ...MP]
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

export function lockState(lesson, progress) {
  const prof = progress && progress.profile
  if (!prof) return { locked: true, reason: 'wizard' }
  if (prof.experience === 'pro') return { locked: false, reason: null }
  if (lesson.library === 'python') {
    return prof.experience === 'none'
      ? { locked: false, reason: null }
      : { locked: true, reason: 'python' }
  }
  if (lesson.level === 'advanced') {
    const beg = byOrder(lesson.library, 'beginner')
    const done = beg.filter((l) => progress.completed[l.id]).length
    const need = Math.max(1, Math.ceil(beg.length * 0.8))
    if (done >= need) return { locked: false, reason: null }
    return { locked: true, reason: 'advanced', need, done }
  }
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
  { id: 'indexing', lib: 'numpy' },
  { id: 'slicing', lib: 'numpy' },
  { id: 'filter-rows', lib: 'pandas' },
  { id: 'groupby-rows', lib: 'pandas' },
  { id: 'merge-tables', lib: 'pandas' },
  { id: 'line-chart', lib: 'matplotlib' },
  { id: 'bar-chart', lib: 'matplotlib' },
  { id: 'scatter-chart', lib: 'matplotlib' },
  { id: 'histogram-chart', lib: 'matplotlib' }
]

export const PROJECT_LESSONS = LESSONS.filter((l) => /project/.test(l.id))
export const TOTAL_LESSONS = LESSONS.length
