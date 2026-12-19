'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import fa from '../../messages/fa.json'
import en from '../../messages/en.json'
import ar from '../../messages/ar.json'
import ckb from '../../messages/ckb.json'
import ur from '../../messages/ur.json'
import tr from '../../messages/tr.json'
import es from '../../messages/es.json'
import fr from '../../messages/fr.json'
import de from '../../messages/de.json'
import ru from '../../messages/ru.json'

/**
 * D: 10-locale registry. fa is the default; the RTL family is
 * {fa, ar, ckb, ur}. Everything else is LTR. UI strings fall back
 * locale -> en -> fa -> key. Lesson-level fields fall back through
 * the same chain via the proxy built in lib/content.js.
 */
export const LOCALES = [
  { code: 'fa', native: 'فارسی', dir: 'rtl', flag: '🇮🇷' },
  { code: 'en', native: 'English', dir: 'ltr', flag: '🇬🇧' },
  { code: 'ar', native: 'العربية', dir: 'rtl', flag: '🇸🇦' },
  { code: 'ckb', native: 'کوردی', dir: 'rtl', flag: '🌅' },
  { code: 'ur', native: 'اردو', dir: 'rtl', flag: '🇵🇰' },
  { code: 'tr', native: 'Türkçe', dir: 'ltr', flag: '🇹🇷' },
  { code: 'es', native: 'Español', dir: 'ltr', flag: '🇪🇸' },
  { code: 'fr', native: 'Français', dir: 'ltr', flag: '🇫🇷' },
  { code: 'de', native: 'Deutsch', dir: 'ltr', flag: '🇩🇪' },
  { code: 'ru', native: 'Русский', dir: 'ltr', flag: '🇷🇺' }
]

const MESSAGES = { fa, en, ar, ckb, ur, tr, es, fr, de, ru }
const RTL_SET = new Set(['fa', 'ar', 'ckb', 'ur'])
export const RTL_LOCALES = [...RTL_SET]
export const DEFAULT_LOCALE = 'fa'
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
      const saved = localStorage.getItem('learnai.locale')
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
      localStorage.setItem('learnai.locale', l)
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
    const ogLocale = { fa: 'fa_IR', ar: 'ar_AR', tr: 'tr_TR', es: 'es_ES', fr: 'fr_FR', de: 'de_DE', ru: 'ru_RU', ur: 'ur_PK' }[locale] || 'en_US'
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
