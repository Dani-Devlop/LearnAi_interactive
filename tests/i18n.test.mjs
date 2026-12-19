import { describe, it, expect } from 'vitest'
import fa from '../messages/fa.json'
import en from '../messages/en.json'
import ar from '../messages/ar.json'

function keysOf(obj, prefix = '') {
  const out = []
  for (const k of Object.keys(obj)) {
    const path = prefix ? prefix + '.' + k : k
    if (obj[k] && typeof obj[k] === 'object') out.push(...keysOf(obj[k], path))
    else out.push(path)
  }
  return out.sort()
}

describe('i18n parity', () => {
  it('fa, en and ar expose exactly the same keys', () => {
    const ke = keysOf(en)
    expect(keysOf(fa)).toEqual(ke)
    expect(keysOf(ar)).toEqual(ke)
  })

  it('has no empty translations', () => {
    for (const [name, msg] of [['fa', fa], ['en', en], ['ar', ar]]) {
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
    for (const ns of ['nav', 'common', 'landing', 'wizard', 'learn', 'lesson', 'game', 'badge', 'dash', 'play', 'anim', 'glossary', 'settings', 'nf']) {
      expect(en[ns], 'namespace ' + ns).toBeTruthy()
    }
  })
})
