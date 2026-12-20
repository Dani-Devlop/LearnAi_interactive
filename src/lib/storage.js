import { openDB } from 'idb'

const DB_NAME = 'learnai'
const STORE = 'kv'

export const DEFAULT_PROGRESS = {
  profile: null,
  points: 0,
  streak: { current: 0, longest: 0, lastActive: null },
  badges: [],
  completed: {},
  savedCodes: [],
  challenges: {},
  daily: {},
  dayCounts: {},
  weeklyPoints: {},
  exerciseCorrect: 0,
  correctRunStreak: 0,
  settings: { theme: 'dark', fontSize: 'medium', displayMode: 'simple' },
  startedAt: null
}

let dbPromise = null

function getDB() {
  if (typeof indexedDB === 'undefined') return null
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE)
      }
    })
  }
  return dbPromise
}

export async function loadProgress() {
  let base
  try {
    base = JSON.parse(JSON.stringify(DEFAULT_PROGRESS))
  } catch {
    base = DEFAULT_PROGRESS
  }
  try {
    const db = await getDB()
    if (db) {
      const v = await db.get(STORE, 'progress')
      if (v) return { ...base, ...v, streak: { ...base.streak, ...(v.streak || {}) }, settings: { ...base.settings, ...(v.settings || {}) } }
    }
  } catch {}
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem('learnai.progress')
      if (raw) {
        const v = JSON.parse(raw)
        return { ...base, ...v, streak: { ...base.streak, ...(v.streak || {}) }, settings: { ...base.settings, ...(v.settings || {}) } }
      }
    }
  } catch {}
  return base
}

export async function saveProgress(p) {
  try {
    const db = await getDB()
    if (db) {
      await db.put(STORE, p, 'progress')
      return
    }
  } catch {}
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem('learnai.progress', JSON.stringify(p))
  } catch {}
}

export async function clearAllData() {
  try {
    const db = await getDB()
    if (db) await db.clear(STORE)
  } catch {}
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('learnai.progress')
      // v6.1: removing the schema stamp too means the next load re-runs the
      // one-time locale migration -> the app opens in English again.
      localStorage.removeItem('learnai.locale')
      localStorage.removeItem('learnai.locale.v')
    }
  } catch {}
}
