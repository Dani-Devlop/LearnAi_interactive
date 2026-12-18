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
