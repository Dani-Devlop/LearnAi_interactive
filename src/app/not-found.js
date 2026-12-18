'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <div className="page">
      <div className="card lock-card">
        <div className="big" aria-hidden="true">🛰️</div>
        <h1 className="page-title">404 — {t('nf.title')}</h1>
        <p className="page-sub">{t('nf.back')}</p>
        <Link className="btn btn-primary" href="/">
          🏠 {t('nav.home')}
        </Link>
      </div>
    </div>
  )
}
