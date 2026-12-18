'use client'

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

export default function Topbar({ onMenu }) {
  const pathname = usePathname()
  const { t, locale, setLocale } = useI18n()
  const { p, level, ready, actions } = useProgress()

  const pair = TITLE_MAP.find(([prefix]) => pathname.startsWith(prefix))
  const title = pair ? t(pair[1]) : t('nav.home')

  const theme = p && p.settings ? p.settings.theme : 'dark'
  const toggleTheme = () => actions.setSetting && actions.setSetting('theme', theme === 'dark' ? 'light' : 'dark')

  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label={t('nav.menu')}>
        ☰
      </button>
      <div className="topbar-title">{title}</div>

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
          <button key={l} className={locale === l ? 'active' : ''} onClick={() => setLocale(l)}>
            {l === 'fa' ? 'فا' : l === 'en' ? 'EN' : 'ع'}
          </button>
        ))}
      </div>

      <button className="icon-btn" onClick={toggleTheme} aria-label={t('common.theme')} title={t('common.theme')}>
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
    </header>
  )
}
