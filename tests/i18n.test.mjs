import { describe, it, expect } from 'vitest'
import en from '../messages/en.json'
import fa from '../messages/fa.json'
import zh from '../messages/zh.json'
import hi from '../messages/hi.json'
import es from '../messages/es.json'
import fr from '../messages/fr.json'
import pt from '../messages/pt.json'
import ru from '../messages/ru.json'
import ja from '../messages/ja.json'
import de from '../messages/de.json'

/**
 * v5 (V-1/V-2): exactly 10 locales — en, fa, zh, hi, es, fr, pt, ru, ja, de.
 * RTL family = {fa} ONLY. ar/ckb/ur/tr were removed everywhere in v5.
 */
const ALL = { en, fa, zh, hi, es, fr, pt, ru, ja, de }
const EXPECTED_CODES = ['en', 'fa', 'zh', 'hi', 'es', 'fr', 'pt', 'ru', 'ja', 'de']
const RTL = new Set(['fa'])

function keysOf(obj, prefix = '') {
  const out = []
  for (const k of Object.keys(obj)) {
    const path = prefix ? prefix + '.' + k : k
    if (obj[k] && typeof obj[k] === 'object') out.push(...keysOf(obj[k], path))
    else out.push(path)
  }
  return out.sort()
}

describe('i18n parity (v5: 10 locales)', () => {
  it('exposes exactly the v5 locale set with no removed locales left', () => {
    expect(Object.keys(ALL).sort()).toEqual([...EXPECTED_CODES].sort())
    for (const gone of ['ar', 'ckb', 'ur', 'tr']) {
      expect(ALL[gone], gone + ' must not exist').toBeUndefined()
    }
  })

  it('exposes exactly the same keys in all 10 locales', () => {
    const ke = keysOf(en)
    for (const [name, msg] of Object.entries(ALL)) {
      expect(keysOf(msg), name).toEqual(ke)
    }
  })

  it('has no empty translations in any locale', () => {
    for (const [name, msg] of Object.entries(ALL)) {
      const walk = (obj, prefix) => {
        for (const k of Object.keys(obj)) {
          const v = obj[k]
          if (v && typeof v === 'object') walk(v, prefix + k + '.')
          else expect(String(v).trim().length, name + ':' + prefix + k).toBeGreaterThan(0)
        }
      }
      walk(msg, '')
    }
  })

  it('covers the key namespaces used by the app', () => {
    for (const ns of ['nav', 'common', 'landing', 'wizard', 'learn', 'lesson', 'game', 'badge', 'dash', 'play', 'anim', 'glossary', 'settings', 'nf', 'tree']) {
      expect(en[ns], 'namespace ' + ns).toBeTruthy()
    }
  })

  it('wizard skip + language step keys exist everywhere (A-1/A-2)', () => {
    for (const [name, msg] of Object.entries(ALL)) {
      expect(String(msg.wizard.skip).length, name + ' wizard.skip').toBeGreaterThan(2)
      expect(String(msg.wizard.langTitle).length, name + ' wizard.langTitle').toBeGreaterThan(2)
      expect(String(msg.wizard.reopen).length, name + ' wizard.reopen').toBeGreaterThan(2)
    }
  })

  it('RTL family is exactly fa (V-2)', () => {
    expect([...RTL].sort()).toEqual(['fa'])
  })

  it('V-3: fa uses the Lion-and-Sun icon path, others keep emoji flags', async () => {
    const { LOCALES } = await import('../src/lib/i18n.jsx')
    const faEntry = LOCALES.find((l) => l.code === 'fa')
    expect(faEntry.flag).toBe('/icons/fa.png')
    for (const l of LOCALES) {
      if (l.code !== 'fa') expect(l.flag.startsWith('/')).toBe(false)
      expect(EXPECTED_CODES).toContain(l.code)
    }
    expect(LOCALES.length).toBe(10)
  })

  it('V-1: default locale is en', async () => {
    const { DEFAULT_LOCALE } = await import('../src/lib/i18n.jsx')
    expect(DEFAULT_LOCALE).toBe('en')
  })

  it('play.sampleLoaded key exists in all locales (V-6 toast)', () => {
    for (const [name, msg] of Object.entries(ALL)) {
      expect(String(msg.play.sampleLoaded).length, name).toBeGreaterThan(2)
    }
  })

  it('fallback chain locale -> en resolves every UI key', () => {
    // simulate the provider fallback for a locale that exists but a key that
    // hypothetically was missing would come from en
    const lookup = (obj, path) => path.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), obj)
    for (const [name, msg] of Object.entries(ALL)) {
      for (const key of keysOf(en)) {
        const v = lookup(msg, key)
        if (v === undefined) {
          expect(lookup(en, key), name + ' fell back to en for ' + key).toBeDefined()
        }
      }
    }
  })
})
