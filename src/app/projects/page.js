'use client'

import Link from 'next/link'
import { useI18n, usePageMeta } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'
import { PROJECT_LESSONS, lockState, LIBRARIES, localizedTitle, localizedGoal } from '@/lib/lesson-index'
import { useNativeTitles } from '@/lib/useTitles'

export default function ProjectsPage() {
  const { t, locale } = useI18n()
  useNativeTitles(locale)
  usePageMeta('nav.projects', 'landing.libSub')
  const { p, ready } = useProgress()

  if (!ready) {
    return (
      <div className="page">
        <div className="card">
          <p className="muted">{t('common.loading')}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <h1 className="page-title">🏆 {t('nav.projects')}</h1>
      <p className="page-sub">+50 ✨ {t('common.points')}</p>
      <div className="grid2">
        {PROJECT_LESSONS.map((lesson) => {
          const lib = LIBRARIES.find((l) => l.id === lesson.library)
          const st = lockState(lesson, p)
          const done = p.completed && p.completed[lesson.id]
          return (
            <div className="card hover" key={lesson.id}>
              <div style={{ fontSize: 30 }} aria-hidden="true">
                {lib ? lib.icon : '📦'}
              </div>
              <h2 style={{ margin: '8px 0 6px' }}>{localizedTitle(lesson, locale)}</h2>
              <p className="muted" style={{ fontSize: 14, margin: '0 0 12px' }}>
                {localizedGoal(lesson, locale)}
              </p>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                <span className="chip">{lesson.library}</span>
                {done ? <span className="chip ok">✅ {t('lesson.completed')}</span> : null}
                {st.locked ? (
                  <span className="chip warn">🔒 {t('lesson.lockedAdvanced')}</span>
                ) : (
                  <Link className="btn btn-primary btn-sm" href={'/lesson/' + lesson.id}>
                    {done ? t('common.review') : t('common.start')} →
                  </Link>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
