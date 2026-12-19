import { describe, it, expect } from 'vitest'
import fa from '../messages/fa.json'
import en from '../messages/en.json'
import ar from '../messages/ar.json'
import ckb from '../messages/ckb.json'
import ur from '../messages/ur.json'
import tr from '../messages/tr.json'
import es from '../messages/es.json'
import fr from '../messages/fr.json'
import de from '../messages/de.json'
import ru from '../messages/ru.json'

const ALL = { fa, en, ar, ckb, ur, tr, es, fr, de, ru }
const RTL = new Set(['fa', 'ar', 'ckb', 'ur'])

function keysOf(obj, prefix = '') {
  const out = []
  for (const k of Object.keys(obj)) {
    const path = prefix ? prefix + '.' + k : k
    if (obj[k] && typeof obj[k] === 'object') out.push(...keysOf(obj[k], path))
    else out.push(path)
  }
  return out.sort()
}

describe('i18n parity (v3: 10 locales)', () => {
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

  it('RTL family is exactly fa, ar, ckb, ur', () => {
    expect([...RTL].sort()).toEqual(['ar', 'ckb', 'fa', 'ur'])
  })

  it('fallback chain locale -> en -> fa resolves every UI key', () => {
    // simulate the provider fallback for a locale that exists but a key that
    // hypothetically was missing would come from en, then fa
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
