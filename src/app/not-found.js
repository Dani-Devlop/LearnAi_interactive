'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n'
import { byOrder, localizedTitle } from '@/lib/lesson-index'
import { useNativeTitles } from '@/lib/useTitles'

/**
 * BUG-6: the 404 keeps brand chrome (header + bottom nav come from AppChrome)
 * and never leaves users stuck: quick links + 3 suggested beginner lessons.
 */
export default function NotFound() {
  const { t, locale } = useI18n()
  useNativeTitles(locale)
  const suggested = [
    byOrder('numpy', 'beginner')[0],
    byOrder('pandas', 'beginner')[0],
    byOrder('matplotlib', 'beginner')[0]
  ].filter(Boolean)

  return (
    <div className="page">
      <div className="card lock-card">
        <div className="big" aria-hidden="true">🛰️</div>
        <h1 className="page-title">404 — {t('nf.title')}</h1>
        <p className="page-sub">{t('nf.back')}</p>

        <div className="nf-links">
          <Link className="btn btn-primary" href="/">
            🏠 {t('nav.home')}
          </Link>
          <Link className="btn" href="/learn">
            🎯 {t('nav.learn')}
          </Link>
          <Link className="btn" href="/playground">
            🎮 {t('nav.playground')}
          </Link>
          <Link className="btn" href="/dashboard">
            📊 {t('nav.dashboard')}
          </Link>
        </div>

        <div className="nf-suggested">
          <p className="muted" style={{ marginTop: 22, marginBottom: 10 }}>
            {t('nf.suggested')}
          </p>
          <div className="table-list" style={{ textAlign: 'start' }}>
            {suggested.map((l) => (
              <Link key={l.id} className="lesson-row" href={'/lesson/' + l.id}>
                <span className="num">⭕</span>
                <span className="t">
                  <b>{localizedTitle(l, locale)}</b>
                  <span>⏱️ {l.minutes} {t('common.minutes')}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
