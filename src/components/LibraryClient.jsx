'use client'

import Link from 'next/link'
import { useI18n, usePageMeta } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'
import { LIBRARIES, byOrder, lockState, localizedTitle } from '@/lib/lesson-index'
import { useNativeTitles } from '@/lib/useTitles'

export default function LibraryClient({ libId }) {
  const { t, locale } = useI18n()
  useNativeTitles(locale)
  usePageMeta('nav.' + libId, 'learn.sub')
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

  const lib = LIBRARIES.find((l) => l.id === libId)
  const beg = byOrder(libId, 'beginner')
  const adv = byOrder(libId, 'advanced')
  const all = [...beg, ...adv]
  const done = all.filter((l) => p.completed && p.completed[l.id]).length

  const pythonLocked = p.profile ? p.profile.experience !== 'none' : true

  const Row = ({ lesson, lockedReason }) => {
    const isDone = p.completed && p.completed[lesson.id]
    const inner = (
      <>
        <span className={'num' + (isDone ? ' done' : '')}>{isDone ? '✓' : lesson.order}</span>
        <span className="t">
          <b>{localizedTitle(lesson, locale)}</b>
          <span>
            ⏱️ {lesson.minutes} {t('common.minutes')} · +{lesson.points} ✨
            {lockedReason ? ' · 🔒 ' + t('lesson.locked' + (lockedReason === 'python' ? 'Python' : 'Advanced')) : ''}
          </span>
        </span>
        <span className="chip">{lesson.level === 'advanced' ? '🚀' : '🌱'}</span>
      </>
    )
    if (lockedReason) return <div className="lesson-row locked">{inner}</div>
    return (
      <Link className={'lesson-row' + (isDone ? ' done' : '')} href={'/lesson/' + lesson.id}>
        {inner}
      </Link>
    )
  }

  return (
    <div className="page">
      <h1 className="page-title">
        {lib.icon} {t('nav.' + libId)}
      </h1>
      <p className="page-sub">
        {t('learn.progress')}: {done}/{all.length}
      </p>
      <div className="progress-line" style={{ marginBottom: 26 }}>
        <div style={{ width: all.length ? (done / all.length) * 100 + '%' : '0%' }} />
      </div>

      <h2 className="section-title" style={{ marginTop: 0 }}>
        🌱 {t('learn.secBeginner')} <span className="chip">({beg.length} {t('common.lessons')})</span>
      </h2>
      <div className="table-list">
        {beg.map((l) => (
          <Row key={l.id} lesson={l} />
        ))}
      </div>

      <h2 className="section-title">
        🚀 {t('learn.secAdvanced')} <span className="chip">({adv.length} {t('common.lessons')})</span>
      </h2>
      {libId === 'python' ? (
        <>
          <div className="note-box">🔒 {t('learn.pythonLocked')}</div>
          <div className="table-list">
            {adv.map((l) => (
              <Row key={l.id} lesson={l} lockedReason="python" />
            ))}
          </div>
        </>
      ) : (
        <>
          {(() => {
            const doneB = beg.filter((l) => p.completed[l.id]).length
            const need = beg.length
            const advOpen = doneB >= need
            if (!advOpen)
              return (
                <div className="note-box">
                  🔒 {t('learn.advLocked')} ({doneB}/{need})
                </div>
              )
            return null
          })()}
          <div className="table-list">
            {adv.map((l) => {
              const st = lockState(l, p)
              return <Row key={l.id} lesson={l} lockedReason={st.locked ? st.reason : null} />
            })}
          </div>
        </>
      )}

      {pythonLocked && libId !== 'python' ? null : null}
    </div>
  )
}
