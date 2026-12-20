import { describe, it, expect } from 'vitest'
import { LESSONS } from '../src/lib/content.js'
import { TITLE_LOCALES } from '../src/lib/lesson-index.js'
import { TITLES as zh } from '../src/content/titles/zh.mjs'
import { TITLES as hi } from '../src/content/titles/hi.mjs'
import { TITLES as es } from '../src/content/titles/es.mjs'
import { TITLES as fr } from '../src/content/titles/fr.mjs'
import { TITLES as pt } from '../src/content/titles/pt.mjs'
import { TITLES as ru } from '../src/content/titles/ru.mjs'
import { TITLES as ja } from '../src/content/titles/ja.mjs'
import { TITLES as de } from '../src/content/titles/de.mjs'

/**
 * v6 W-2: EVERY lesson must carry a non-empty native title AND goal in all
 * 10 locales. fa/en live inside the lesson meta; the 8 fallback locales live
 * in the lazy title chunks. The strict test ships together with the final
 * translation batch, so CI is green exactly when the data is complete.
 */
const CHUNKS = { zh, hi, es, fr, pt, ru, ja, de }

describe('W-2 native short fields (100 lessons x 10 locales)', () => {
  it('title chunk files cover exactly the 8 fallback locales', () => {
    expect(Object.keys(CHUNKS).sort()).toEqual([...TITLE_LOCALES].sort())
  })

  it('every lesson has non-empty title and goal in all 10 locales', () => {
    const problems = []
    for (const l of LESSONS) {
      for (const lang of ['en', 'fa']) {
        if (!String(l.title[lang] || '').trim()) problems.push(l.id + '/title/' + lang)
        if (!String(l.goal[lang] || '').trim()) problems.push(l.id + '/goal/' + lang)
      }
      for (const loc of TITLE_LOCALES) {
        const e = CHUNKS[loc][l.id]
        if (!e) problems.push(l.id + '/entry/' + loc)
        else {
          if (!String(e.t || '').trim()) problems.push(l.id + '/title/' + loc)
          if (!String(e.g || '').trim()) problems.push(l.id + '/goal/' + loc)
        }
      }
    }
    expect(problems, problems.slice(0, 30).join(', ')).toEqual([])
  })

  it('no chunk entry is a copy of the English title (real translation authored)', () => {
    const same = []
    for (const l of LESSONS) {
      const en = l.title.en.trim().toLowerCase()
      for (const loc of TITLE_LOCALES) {
        const t = String(CHUNKS[loc][l.id]?.t || '').trim().toLowerCase()
        if (t && t === en) same.push(l.id + '/' + loc)
      }
    }
    // English titles like "Operators" legitimately repeat in es/fr/de/pt —
    // but zh/hi/ru/ja must always differ script-wise.
    const scriptLocales = ['zh', 'hi', 'ru', 'ja']
    expect(same.filter((p) => scriptLocales.includes(p.split('/')[1]))).toEqual([])
  })

  it('titles are short (chip/button-friendly) and goals are real sentences', () => {
    for (const l of LESSONS) {
      for (const loc of TITLE_LOCALES) {
        expect(CHUNKS[loc][l.id].t.length, l.id + '/' + loc + ' title length').toBeLessThanOrEqual(60)
        expect(CHUNKS[loc][l.id].g.length, l.id + '/' + loc + ' goal length').toBeGreaterThan(10)
      }
    }
  })
})
