'use client'

import Link from 'next/link'
import { useI18n, usePageMeta } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'
import { LESSONS, LIBRARIES, byOrder, lockState, localizedTitle } from '@/lib/lesson-index'
import { useNativeTitles } from '@/lib/useTitles'

/**
 * BUG-1 / F-2: /learn roadmap ("مسیر یادگیری") overview page.
 * Phases: Python Basics (only if unlocked) -> NumPy -> Pandas -> Matplotlib,
 * connected with a progress line, per-library progress and jump-to-next-lesson.
 */
export default function LearnRoadmap() {
  const { t, locale } = useI18n()
  useNativeTitles(locale)
  usePageMeta('learn.title', 'learn.roadmapSub')
  const { p, ready, level } = useProgress()

  if (!ready) {
    return (
      <div className="page">
        <div className="card">
          <p className="muted">{t('common.loading')}</p>
        </div>
      </div>
    )
  }

  const total = LESSONS.length
  const doneTotal = p.completed ? Object.keys(p.completed).length : 0
  const pct = total ? Math.round((doneTotal / total) * 100) : 0

  const pythonUnlocked = !p.profile || p.profile.experience === 'none' || p.profile.experience === 'pro'
  const libs = LIBRARIES.filter((l) => l.id !== 'python' || pythonUnlocked)

  const nextLessonOf = (libId) => {
    const all = [...byOrder(libId, 'beginner'), ...byOrder(libId, 'advanced')]
    return all.find((l) => !(p.completed && p.completed[l.id]) && !lockState(l, p).locked) || null
  }

  const R = 30
  const C = 2 * Math.PI * R

  return (
    <div className="page">
      <h1 className="page-title">🎯 {t('learn.title')}</h1>
      <p className="page-sub">{t('learn.roadmapSub')}</p>

      {/* Top summary: overall ring + streak + points + level */}
      <div className="learn-summary card">
        <div className="stat-ring" role="img" aria-label={t('learn.overallProgress') + ' ' + pct + '%'}>
          <svg width="80" height="80" viewBox="0 0 80 80" aria-hidden="true">
            <circle cx="40" cy="40" r={R} stroke="var(--surface-2)" strokeWidth="8" fill="none" />
            <circle
              cx="40" cy="40" r={R}
              stroke="url(#learnRing)"
              strokeWidth="8" fill="none" strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - pct / 100)}
            />
            <defs>
              <linearGradient id="learnRing" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>
          <div className="center">
            <div>
              <b>{pct}%</b>
            </div>
          </div>
        </div>
        <div className="learn-summary-stats">
          <div className="sum-chip" aria-label={t('dash.totalPoints')}>
            ✨ {p.points} <span>{t('common.points')}</span>
          </div>
          <div className="sum-chip fire" aria-label={t('game.streak')}>
            🔥 {p.streak.current} <span>{t('game.streak')}</span>
          </div>
          <div className="sum-chip lvl" aria-label={t('common.level')}>
            {level ? level.index : 1} <span>{t(level ? level.key : 'game.level1')}</span>
          </div>
          <div className="sum-chip" aria-label={t('common.lessons')}>
            ✅ {doneTotal}/{total} <span>{t('common.lessons')}</span>
          </div>
        </div>
      </div>

      {/* Visual roadmap with connecting progress line */}
      <div className="roadmap" aria-label={t('learn.title')}>
        <div className="roadmap-line" aria-hidden="true" style={{ width: pct + '%' }} />
        <div className="roadmap-phases">
          {libs.map((lib, i) => {
            const beg = byOrder(lib.id, 'beginner')
            const adv = byOrder(lib.id, 'advanced')
            const all = [...beg, ...adv]
            const done = all.filter((l) => p.completed && p.completed[l.id]).length
            const libPct = all.length ? Math.round((done / all.length) * 100) : 0
            const next = nextLessonOf(lib.id)
            const complete = done === all.length && all.length > 0
            return (
              <div className={'phase' + (complete ? ' complete' : '')} key={lib.id}>
                <span className="phase-dot" aria-hidden="true" style={{ background: lib.color }}>
                  {lib.icon}
                </span>
                <span className="phase-step">{i + 1}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Per-library cards */}
      <div className="learn-libs">
        {libs.map((lib) => {
          const beg = byOrder(lib.id, 'beginner')
          const adv = byOrder(lib.id, 'advanced')
          const all = [...beg, ...adv]
          const done = all.filter((l) => p.completed && p.completed[l.id]).length
          const libPct = all.length ? Math.round((done / all.length) * 100) : 0
          const next = nextLessonOf(lib.id)
          const complete = done === all.length && all.length > 0
          const descKey = 'learn.desc_' + lib.id
          return (
            <div className={'card hover learn-lib-card' + (complete ? ' complete' : '')} key={lib.id}>
              <div className="learn-lib-head">
                <span className="learn-lib-icon" style={{ borderColor: lib.color }} aria-hidden="true">
                  {lib.icon}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h2 style={{ margin: 0, fontSize: 19 }}>{t('nav.' + lib.id)}</h2>
                  <p className="muted" style={{ margin: '2px 0 0', fontSize: 13.5 }}>
                    {t(descKey)}
                  </p>
                </div>
                <span className="chip info">{libPct}%</span>
              </div>

              <div className="progress-line" style={{ margin: '14px 0 12px' }}>
                <div style={{ width: libPct + '%' }} />
              </div>

              <div className="learn-lib-meta">
                <span className="chip">
                  🌱 {t('learn.secBeginner')} · {beg.length}
                </span>
                <span className="chip">
                  🚀 {t('learn.secAdvanced')} · {adv.length}
                </span>
                <span className="chip ok">
                  ✅ {done}/{all.length}
                </span>
              </div>

              <div style={{ marginTop: 14 }}>
                {complete ? (
                  <Link className="btn" href={'/learn/' + lib.slug}>
                    🏆 {t('learn.doneLib')}
                  </Link>
                ) : next ? (
                  <Link className="btn btn-primary" href={'/lesson/' + next.id} style={{ maxWidth: '100%' }}>
                    <span>{t('learn.continueLearning')} →</span>
                    <span
                      data-testid="roadmap-next-title"
                      style={{ display: 'block', fontSize: 12, opacity: 0.85, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                    >
                      {localizedTitle(next, locale)}
                    </span>
                  </Link>
                ) : (
                  <Link className="btn" href={'/learn/' + lib.slug}>
                    {t('common.open')} →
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
