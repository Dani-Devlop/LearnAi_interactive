'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useI18n, LOCALES } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'
import { FULL_LOCALES } from '@/lib/lesson-index'
import { LocaleFlag } from './Misc'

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

/**
 * v5: 10-locale switcher (V-2 set). V-4: fully opaque panel, elevation shadow,
 * fixed grid rows (flag | native name | RTL/LTR badge), max-height 60vh with
 * internal scroll, closes on outside click + ESC, correct in both themes.
 * V-3: fa row shows the Lion-and-Sun icon.
 */
function LocaleSwitcher() {
  const { t, locale, setLocale } = useI18n()
  const [open, setOpen] = useState(false)
  const boxRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const close = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false)
    }
    const esc = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('click', close)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('click', close)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  const cur = LOCALES.find((l) => l.code === locale) || LOCALES[0]

  return (
    <div className="locale-switcher" ref={boxRef}>
      <button
        className="icon-btn"
        style={{ minWidth: 48, minHeight: 44, fontWeight: 700, fontSize: 13 }}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('common.language') + ': ' + cur.native}
        title={cur.native}
        data-testid="locale-switcher"
      >
        <LocaleFlag flag={cur.flag} size={18} alt={cur.native} />
      </button>
      {open && (
        <div className="locale-menu" role="listbox" aria-label={t('common.language')} data-testid="locale-menu">
          {LOCALES.map((l) => (
            <button
              key={l.code}
              role="option"
              aria-selected={l.code === locale}
              className={'locale-item' + (l.code === locale ? ' active' : '')}
              style={{ minHeight: 44, direction: l.dir }}
              data-testid={'locale-option-' + l.code}
              onClick={() => {
                setLocale(l.code)
                setOpen(false)
              }}
            >
              <span className="locale-flag" aria-hidden="true">
                <LocaleFlag flag={l.flag} size={16} alt={l.native} />
              </span>
              <span className="locale-native" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15, gap: 1 }}>
                <span>{l.native}</span>
                <span
                  data-testid={'locale-cov-' + l.code}
                  style={{ fontSize: 10, opacity: 0.75, whiteSpace: 'nowrap' }}
                >
                  {FULL_LOCALES.includes(l.code) ? t('lang.covFull') : t('lang.covUiTitles')}
                </span>
              </span>
              <span className={'chip locale-dirchip ' + (l.dir === 'rtl' ? 'warn' : 'info')} style={{ direction: 'ltr', fontSize: 10.5, padding: '2px 7px', minWidth: 44, textAlign: 'center' }}>
                {l.dir.toUpperCase()}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Topbar({ onMenu }) {
  const pathname = usePathname()
  const { t } = useI18n()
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

      {/* A-1: reopen the onboarding wizard from the topbar */}
      <button
        className="icon-btn"
        onClick={() => (window.location.href = (process.env.NEXT_PUBLIC_BASE_PATH || '') + '/onboarding')}
        aria-label={t('wizard.reopen')}
        title={t('wizard.reopen')}
        style={{ minHeight: 44, minWidth: 44 }}
      >
        🧭
      </button>

      <LocaleSwitcher />

      <button className="icon-btn" onClick={toggleTheme} aria-label={t('common.theme')} title={t('common.theme')}>
        {resolvedTheme === 'dark' ? '☀️' : '🌙'}
      </button>
    </header>
  )
}
