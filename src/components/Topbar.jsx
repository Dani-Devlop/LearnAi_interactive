'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useI18n } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'

const TITLE_MAP = [
  ['/learn', 'nav.learn'],
  ['/lesson', 'nav.learn'],
  ['/playground', 'nav.playground'],
  ['/animations', 'nav.animations'],
  ['/projects', 'nav.projects'],
  ['/challenges', 'nav.challenges'],
  ['/dashboard', 'nav.dashboard'],
  ['/glossary', 'nav.glossary'],
  ['/settings', 'nav.settings'],
  ['/onboarding', 'common.wizard']
]

function useOnline() {
  const [online, setOnline] = useState(true)
  useEffect(() => {
    const on = () => setOnline(true)
    const off = () => setOnline(false)
    window.addEventListener('online', on)
    window.addEventListener('offline', off)
    setOnline(navigator.onLine)
    return () => {
      window.removeEventListener('online', on)
      window.removeEventListener('offline', off)
    }
  }, [])
  return online
}

export default function Topbar({ onMenu }) {
  const pathname = usePathname()
  const { t, locale, setLocale } = useI18n()
  const { p, level, ready, actions } = useProgress()
  const online = useOnline()

  const pair = TITLE_MAP.find(([prefix]) => pathname.startsWith(prefix))
  const title = pair ? t(pair[1]) : t('nav.home')

  const themeSetting = p && p.settings ? p.settings.theme : 'dark'
  const resolvedTheme =
    themeSetting === 'auto'
      ? typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
        ? 'light'
        : 'dark'
      : themeSetting
  const toggleTheme = () => actions.setSetting && actions.setSetting('theme', resolvedTheme === 'dark' ? 'light' : 'dark')

  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label={t('nav.menu')} aria-expanded="false">
        ☰
      </button>
      <div className="topbar-title">{title}</div>

      {!online && (
        <span className="top-chip off" role="status">
          ⚡ {t('common.offline')}
        </span>
      )}

      {ready && p && (
        <>
          <span className="top-chip fire" title={t('game.streak')}>
            🔥 {p.streak.current}
          </span>
          <span className="top-chip star" title={t('common.points')}>
            ✨ {p.points} · {t(level ? level.key : 'game.level1')} {level ? level.index : 1}
          </span>
        </>
      )}

      <div className="seg" role="group" aria-label={t('common.language')}>
        {['fa', 'en', 'ar'].map((l) => (
          <button
            key={l}
            className={locale === l ? 'active' : ''}
            onClick={() => setLocale(l)}
            aria-pressed={locale === l}
          >
            {l === 'fa' ? 'فا' : l === 'en' ? 'EN' : 'ع'}
          </button>
        ))}
      </div>

      <button className="icon-btn" onClick={toggleTheme} aria-label={t('common.theme')} title={t('common.theme')}>
        {resolvedTheme === 'dark' ? '☀️' : '🌙'}
      </button>
    </header>
  )
}
