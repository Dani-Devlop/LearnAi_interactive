'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import en from '../../messages/en.json'
import fa from '../../messages/fa.json'
import zh from '../../messages/zh.json'
import hi from '../../messages/hi.json'
import es from '../../messages/es.json'
import fr from '../../messages/fr.json'
import pt from '../../messages/pt.json'
import ru from '../../messages/ru.json'
import ja from '../../messages/ja.json'
import de from '../../messages/de.json'

/**
 * v5 (V-2): exactly 10 locales chosen by world speaker stats + major countries:
 * en, fa, zh, hi, es, fr, pt, ru, ja, de. The RTL family is {fa} ONLY (V-2).
 * V-3: fa is represented by the Lion-and-Sun icon; since v6.2 that is the
 * authentic state-flag standardisation of 1964–1979 as a high-res PNG
 * (public/icons/fa.png, public domain), other locales keep their emoji flags.
 * V-1: English is the DEFAULT locale — first run (no localStorage) renders
 * everything in English; no browser-language auto-detect anywhere.
 * UI strings fall back locale -> en -> key. Lesson-level fields fall back
 * through the same chain via the proxy built in lib/content.js.
 */
export const LOCALES = [
  { code: 'en', native: 'English', dir: 'ltr', flag: '🇬🇧' },
  { code: 'fa', native: 'فارسی', dir: 'rtl', flag: '/icons/fa.png', flagRatio: 1.75 },
  { code: 'zh', native: '中文', dir: 'ltr', flag: '🇨🇳' },
  { code: 'hi', native: 'हिन्दी', dir: 'ltr', flag: '🇮🇳' },
  { code: 'es', native: 'Español', dir: 'ltr', flag: '🇪🇸' },
  { code: 'fr', native: 'Français', dir: 'ltr', flag: '🇫🇷' },
  { code: 'pt', native: 'Português', dir: 'ltr', flag: '🇧🇷' },
  { code: 'ru', native: 'Русский', dir: 'ltr', flag: '🇷🇺' },
  { code: 'ja', native: '日本語', dir: 'ltr', flag: '🇯🇵' },
  { code: 'de', native: 'Deutsch', dir: 'ltr', flag: '🇩🇪' }
]

const MESSAGES = { en, fa, zh, hi, es, fr, pt, ru, ja, de }
const RTL_SET = new Set(['fa'])
export const RTL_LOCALES = [...RTL_SET]
export const DEFAULT_LOCALE = 'en'
export const LOCALE_CODES = LOCALES.map((l) => l.code)

// v6.1: the saved-locale storage got a schema stamp. Any locale choice written
// before this stamp existed predates the "English is the default" policy (V-1),
// so it is cleared exactly ONCE on first load; after that, an explicit user
// choice (menu or wizard) keeps being restored on every visit.
export const LOCALE_STORE_KEY = 'learnai.locale'
export const LOCALE_SCHEMA_KEY = 'learnai.locale.v'
export const LOCALE_SCHEMA_VERSION = 2
const LocaleContext = createContext(null)

export function dirOf(locale) {
  return RTL_SET.has(locale) ? 'rtl' : 'ltr'
}

function lookup(obj, path) {
  return path.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), obj)
}

export function LocaleProvider({ children }) {
  const [locale, setLocaleState] = useState(DEFAULT_LOCALE)

  useEffect(() => {
    try {
      if (localStorage.getItem(LOCALE_SCHEMA_KEY) !== String(LOCALE_SCHEMA_VERSION)) {
        // one-time migration: drop a pre-v6.1 saved locale so the app opens in
        // English (the default); the stamp prevents this from repeating.
        localStorage.removeItem(LOCALE_STORE_KEY)
        localStorage.setItem(LOCALE_SCHEMA_KEY, String(LOCALE_SCHEMA_VERSION))
        return
      }
      const saved = localStorage.getItem(LOCALE_STORE_KEY)
      if (saved && MESSAGES[saved]) setLocaleState(saved)
    } catch {}
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = dirOf(locale)
  }, [locale])

  const setLocale = useCallback((l) => {
    if (!MESSAGES[l]) return
    try {
      localStorage.setItem(LOCALE_STORE_KEY, l)
    } catch {}
    setLocaleState(l)
  }, [])

  const t = useCallback(
    (key) => {
      const v = lookup(MESSAGES[locale], key)
      if (v !== undefined) return v
      const fbEn = lookup(MESSAGES.en, key)
      if (fbEn !== undefined) return fbEn
      const fbFa = lookup(MESSAGES.fa, key)
      return fbFa !== undefined ? fbFa : key
    },
    [locale]
  )

  const dir = dirOf(locale)
  const value = useMemo(() => ({ locale, dir, setLocale, t }), [locale, dir, setLocale, t])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useI18n() {
  const ctx = useContext(LocaleContext)
  if (ctx)
    return ctx
  return { locale: DEFAULT_LOCALE, dir: dirOf(DEFAULT_LOCALE), setLocale: () => {}, t: (k) => k }
}

/**
 * F-12: per-page SEO/meta in the active locale.
 * Sets <title>, description, og:* tags and a canonical URL (basePath included).
 * Works on static export since it runs client-side per locale.
 */
export function usePageMeta(titleKey, descKey) {
  const { t, locale } = useI18n()
  useEffect(() => {
    const bp = process.env.NEXT_PUBLIC_BASE_PATH || ''
    const title = t(titleKey)
    const desc = descKey ? t(descKey) : t('landing.heroSub')
    document.title = title + ' — Learn AI Interactive'
    const setMeta = (attr, key, content) => {
      let el = document.head.querySelector('meta[' + attr + '="' + key + '"]')
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, key)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }
    setMeta('name', 'description', desc)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', desc)
    setMeta('property', 'og:image', window.location.origin + bp + '/og-image.png')
    setMeta('property', 'og:url', window.location.origin + bp + window.location.pathname)
    const ogLocale = { fa: 'fa_IR', zh: 'zh_CN', hi: 'hi_IN', es: 'es_ES', fr: 'fr_FR', pt: 'pt_BR', de: 'de_DE', ru: 'ru_RU', ja: 'ja_JP' }[locale] || 'en_US'
    setMeta('property', 'og:locale', ogLocale)
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', window.location.origin + bp + window.location.pathname)
  }, [t, locale, titleKey, descKey])
}
