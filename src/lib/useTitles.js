'use client'

import { useEffect, useState } from 'react'
import { loadTitleOverrides, titlesLoadedVersion } from '@/lib/lesson-index'

/**
 * v6 W-2: loads the native title/goal chunk for the active fallback locale
 * (zh/hi/es/fr/pt/ru/ja/de — en/fa are inside the lesson meta already) and
 * returns a version counter that increments once the chunk has arrived.
 * Components call localizedTitle/localizedGoal with `locale`; the returned
 * version only exists so they re-render when native strings land.
 */
export function useNativeTitles(locale) {
  const [version, setVersion] = useState(() => titlesLoadedVersion())
  useEffect(() => {
    let on = true
    loadTitleOverrides(locale).then(() => {
      if (on) setVersion(titlesLoadedVersion())
    })
    return () => {
      on = false
    }
  }, [locale])
  return version
}
