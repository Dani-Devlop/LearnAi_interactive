'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import fa from '../../messages/fa.json'
import en from '../../messages/en.json'
import ar from '../../messages/ar.json'

const MESSAGES = { fa, en, ar }
const LocaleContext = createContext(null)

function lookup(obj, path) {
  return path.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), obj)
}

export function LocaleProvider({ children }) {
  const [locale, setLocaleState] = useState('fa')

  useEffect(() => {
    try {
      const saved = localStorage.getItem('learnai.locale')
      if (saved && MESSAGES[saved]) setLocaleState(saved)
    } catch {}
  }, [])

  useEffect(() => {
    const dir = locale === 'en' ? 'ltr' : 'rtl'
    document.documentElement.lang = locale
    document.documentElement.dir = dir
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
      const fb = lookup(MESSAGES.en, key)
      return fb !== undefined ? fb : key
    },
    [locale]
  )

  const dir = locale === 'en' ? 'ltr' : 'rtl'
  const value = useMemo(() => ({ locale, dir, setLocale, t }), [locale, dir, setLocale, t])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useI18n() {
  const ctx = useContext(LocaleContext)
  if (!ctx) return { locale: 'fa', dir: 'rtl', setLocale: () => {}, t: (k) => k }
  return ctx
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
    setMeta('property', 'og:locale', locale === 'fa' ? 'fa_IR' : locale === 'ar' ? 'ar_AR' : 'en_US')
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', window.location.origin + bp + window.location.pathname)
  }, [t, locale, titleKey, descKey])
}
