'use client'

import { useRef, useState } from 'react'
import CodeRunner from '@/components/CodeRunner'
import { CHALLENGES } from '@/lib/content'
import { todayKey } from '@/lib/gamification'
import { useI18n, usePageMeta } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'

export default function ChallengesPage() {
  const { t, locale } = useI18n()
  usePageMeta('game.dailyChallenge', 'game.streakKeep')
  const { p, ready, actions } = useProgress()
  const [state, setState] = useState(null)
  const awardedRef = useRef(false)
  const failedRef = useRef(false)

  const dayIndex = Math.floor(Date.now() / 86400000)
  const ch = CHALLENGES[dayIndex % CHALLENGES.length]
  const doneToday = ready && p && p.challenges[todayKey()]

  const handle = (res) => {
    const expected = ch.expected
    if (expected && res.ok && norm(res.output) === norm(expected)) {
      setState('correct')
      if (!awardedRef.current) {
        awardedRef.current = true
        actions.completeChallenge(ch.id)
      }
    } else if (expected) {
      setState('wrong')
    }
  }

  return (
    <div className="page" style={{ maxWidth: 780, margin: '0 auto' }}>
      <h1 className="page-title">🎯 {t('game.dailyChallenge')}</h1>
      <p className="page-sub">
        🎁 {t('game.reward')}: +50 ✨ · {ready && p ? (doneToday ? t('game.doneToday') : t('game.streakKeep')) : ''}
      </p>

      <div className="card" style={{ borderColor: 'rgba(34,211,238,.4)' }}>
        {doneToday ? (
          <div style={{ textAlign: 'center', padding: 20 }}>
            <div style={{ fontSize: 44 }} aria-hidden="true">🎉</div>
            <h2>{t('game.doneToday')}</h2>
            <p className="muted">{t('game.comeTomorrow')}</p>
          </div>
        ) : (
          <>
            <h2 style={{ marginTop: 0 }}>{ch.title[locale]}</h2>
            <p className="muted">{ch.desc[locale]}</p>
            <CodeRunner initialCode={ch.starter} height="220px" onResult={handle} />
            {state === 'correct' && (
              <p style={{ marginTop: 10 }}>
                <span className="chip ok">✅ {t('lesson.correctMsg')}</span>
              </p>
            )}
            {state === 'wrong' && (
              <p style={{ marginTop: 10 }}>
                <span className="chip warn">🤔 {t('lesson.incorrectMsg')}</span>
              </p>
            )}
          </>
        )}
      </div>

      <h2 className="section-title">📅 {t('common.all')}</h2>
      <div className="table-list">
        {CHALLENGES.map((c, i) => (
          <div key={c.id} className={'lesson-row' + (c.id === ch.id ? ' done' : '')}>
            <span className="num">{i + 1}</span>
            <span className="t">
              <b>{c.title[locale]}</b>
              <span>{c.id === ch.id ? '⭐ ' + t('game.dailyChallenge') : ''}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function norm(s) {
  return String(s || '')
    .replace(/\r/g, '')
    .split('\n')
    .map((l) => l.replace(/\s+$/, ''))
    .join('\n')
    .replace(/\n+$/, '')
    .trim()
}
