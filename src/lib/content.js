import { GLOSSARY as GLOSSARY_RAW } from '../content/glossary.mjs'
import { CHALLENGES as CHALLENGES_RAW } from '../content/challenges.mjs'
import { SAMPLES as SAMPLES_RAW } from '../content/samples.mjs'
import { LESSON_MAP, bodyLocaleOf } from './lesson-index.js'

/**
 * v6 W-1: this module no longer statically bundles lesson BODIES.
 * - Lesson METADATA (id/library/level/order/minutes/tags/points/animation/docs/
 *   title{fa,en}/goal{fa,en}) comes from the slim shell module ./lesson-index.js
 *   and is re-exported here for compatibility.
 * - Lesson BODIES (sections/exercise/quiz/errors) live in per-library AND
 *   per-locale chunks (src/content/bodies/<lib>-<en|fa>.mjs) and are loaded on
 *   demand by loadLessonBody(). Body locale rule: fa users get the fa chunk,
 *   every other locale gets the en chunk (bodies stay English in the 8 fallback
 *   locales — v6 W-2/W-3).
 * - GLOSSARY / CHALLENGES / SAMPLES are small and keep their {fa,en} dicts,
 *   wrapped in the fallback Proxy below (all v5 locales resolve).
 */

export {
  LESSONS,
  LESSON_MAP,
  TOTAL_LESSONS,
  LIBRARIES,
  byOrder,
  lessonsOf,
  neighborIds,
  lockState,
  libCompletion,
  ANIMATIONS,
  PROJECT_LESSONS,
  TITLE_LOCALES,
  FULL_LOCALES,
  bodyLocaleOf,
  localizedTitle,
  localizedGoal,
  loadTitleOverrides,
  titlesLoadedVersion
} from './lesson-index.js'

/**
 * D: locale fallback for localized content fields (glossary/challenges/samples).
 * Every localized dict inside these objects is wrapped in a Proxy so that
 * `obj[locale]` works for ALL v5 locales (V-2 set): if the exact locale key is
 * missing it falls back to en. Components keep using `item.title[locale]`.
 */
const LOC_KEYS = new Set(['en', 'fa', 'zh', 'hi', 'es', 'fr', 'pt', 'ru', 'ja', 'de'])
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

/* ---------------- lazy body chunks (W-1) ---------------- */

// Explicit loader map: webpack emits one lazy chunk per entry — exactly one
// chunk per library AND per body locale (8 chunks total).
const BODY_CHUNK_LOADERS = {
  'python-en': () => import('../content/bodies/python-en.mjs'),
  'python-fa': () => import('../content/bodies/python-fa.mjs'),
  'numpy-en': () => import('../content/bodies/numpy-en.mjs'),
  'numpy-fa': () => import('../content/bodies/numpy-fa.mjs'),
  'pandas-en': () => import('../content/bodies/pandas-en.mjs'),
  'pandas-fa': () => import('../content/bodies/pandas-fa.mjs'),
  'matplotlib-en': () => import('../content/bodies/matplotlib-en.mjs'),
  'matplotlib-fa': () => import('../content/bodies/matplotlib-fa.mjs')
}

const bodyChunkCache = new Map()

async function loadBodyChunk(key) {
  if (!bodyChunkCache.has(key)) bodyChunkCache.set(key, BODY_CHUNK_LOADERS[key]())
  return bodyChunkCache.get(key)
}

const bodyIndexCache = new Map() // chunkKey -> Map(id -> body)

/**
 * Loads one lesson's full body for the given UI locale and merges it with the
 * meta object. Resolves to a complete lesson (meta + sections/exercise/quiz/
 * errors) with locale-resolved plain strings. Throws when the id is unknown.
 */
export async function loadLessonBody(lib, id, locale) {
  const meta = LESSON_MAP[id]
  if (!meta) throw new Error('unknown lesson: ' + id)
  const chunkKey = lib + '-' + bodyLocaleOf(locale)
  if (!BODY_CHUNK_LOADERS[chunkKey]) throw new Error('no body chunk: ' + chunkKey)
  const mod = await loadBodyChunk(chunkKey)
  let index = bodyIndexCache.get(chunkKey)
  if (!index) {
    index = new Map(mod.LESSON_BODIES.map((b) => [b.id, b]))
    bodyIndexCache.set(chunkKey, index)
  }
  const body = index.get(id)
  if (!body) throw new Error('no body for ' + id + ' in ' + chunkKey)
  return { ...meta, ...body }
}

/** True once the given library+locale body chunk has been fetched (tests). */
export function bodyChunkLoaded(lib, locale) {
  return bodyChunkCache.has(lib + '-' + bodyLocaleOf(locale))
}
