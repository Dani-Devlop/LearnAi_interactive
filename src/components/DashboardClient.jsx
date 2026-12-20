'use client'


import Link from 'next/link'
import { useI18n, usePageMeta } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'
import { LESSONS, LIBRARIES, byOrder, lockState, localizedTitle } from '@/lib/lesson-index'
import { useNativeTitles } from '@/lib/useTitles'
import { BADGES } from '@/lib/gamification'

// v5 (V-2): Intl date locales for the active locale set
const LOCALE_DATE = { fa: 'fa-IR', zh: 'zh-CN', hi: 'hi-IN', es: 'es-ES', fr: 'fr-FR', pt: 'pt-BR', ru: 'ru-RU', ja: 'ja-JP', de: 'de-DE' }


function last7Keys() {
  const keys = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000)
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    keys.push({ key: y + '-' + m + '-' + dd, d })
  }
  return keys
}

/** F-5: last 12 weeks (84 days) activity heatmap, weeks as columns, RTL-safe */
function heatmapCells(daily) {
  const cells = []
  const today = new Date()
  // end of grid = today; start = 83 days ago; align columns to weeks (7 rows)
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 83)
  for (let i = 0; i < 84; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    const key = y + '-' + m + '-' + dd
    cells.push({ key, v: daily[key] || 0, isFuture: d > today })
  }
  return cells
}

const HEAT_MAX = 60

function heatLevel(v) {
  if (!v) return 0
  if (v < 10) return 1
  if (v < 30) return 2
  if (v < HEAT_MAX) return 3
  return 4
}

export default function DashboardClient() {
  const { t, locale } = useI18n()
  usePageMeta('dash.title', 'dash.sub')
  const { p, ready, level, completion, thisWeek, lastWeek } = useProgress()

  if (!ready || !p) {
    return (
      <div className="page">
        <div className="card">
          <p className="muted">{t('common.loading')}</p>
        </div>
      </div>
    )
  }

  if (!p.profile) {
    return (
      <div className="page">
        <div className="card lock-card">
          <div className="big" aria-hidden="true">🧭</div>
          <h2 className="page-title">{t('learn.wizardFirst')}</h2>
          <Link className="btn btn-primary" href="/onboarding">
            {t('learn.goWizard')}
          </Link>
        </div>
      </div>
    )
  }

  const days = last7Keys()
  const maxDay = Math.max(10, ...days.map((d) => p.daily[d.key] || 0))
  const weekDelta = thisWeek - lastWeek

  const nextLesson = LESSONS.find((l) => !p.completed[l.id] && !lockState(l, p).locked)

  const badgeName = (b) => t(b.key)

  return (
    <div className="page">
      <h1 className="page-title">📊 {t('dash.title')}</h1>
      <p className="page-sub">{t('dash.sub')}</p>

      <div className="grid4">
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="stat-ring">
            <svg width="130" height="130" viewBox="0 0 130 130">
              <circle cx="65" cy="65" r="54" stroke="var(--surface-2)" strokeWidth="11" fill="none" />
              <circle
                cx="65"
                cy="65"
                r="54"
                stroke="url(#gr)"
                strokeWidth="11"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 54}
                strokeDashoffset={2 * Math.PI * 54 * (1 - (level ? level.pct : 0) / 100)}
              />
              <defs>
                <linearGradient id="gr" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </svg>
            <div className="center">
              <div>
                <b>{level ? level.index : 1}</b>
                <span>{t('common.level')}</span>
              </div>
            </div>
          </div>
          <div>
            <b style={{ fontSize: 17 }}>{t(level ? level.key : 'game.level1')}</b>
            <p className="muted" style={{ fontSize: 13, margin: '6px 0 0' }}>
              {level && level.nextMin ? (
                <>
                  {level.remain} {t('common.points')} {t('dash.toNext')}
                </>
              ) : (
                t('game.level6')
              )}
            </p>
          </div>
        </div>

        <div className="card">
          <span className="muted" style={{ fontSize: 13 }}>{t('dash.totalPoints')}</span>
          <div style={{ fontSize: 30, fontWeight: 900 }}>✨ {p.points}</div>
          <span className="chip star">
            {t('dash.todayPoints')}: +{p.daily[days[6].key] || 0}
          </span>
        </div>

        <div className="card">
          <span className="muted" style={{ fontSize: 13 }}>{t('game.streak')}</span>
          <div style={{ fontSize: 30, fontWeight: 900 }}>🔥 {p.streak.current}</div>
          <span className="chip warn">
            {t('game.longest')}: {p.streak.longest}
          </span>
        </div>

        <div className="card">
          <span className="muted" style={{ fontSize: 13 }}>{t('game.weekly')}</span>
          <div style={{ fontSize: 30, fontWeight: 900 }}>📅 {thisWeek}</div>
          <span className={'chip ' + (weekDelta >= 0 ? 'ok' : 'warn')}>
            {t('game.lastWeek')}: {lastWeek} ({weekDelta >= 0 ? '+' : ''}
            {weekDelta})
          </span>
        </div>
      </div>

      <h2 className="section-title">🎯 {t('dash.continueLearning')}</h2>
      {nextLesson ? (
        <div className="card hover" style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 26 }} aria-hidden="true">
            {LIBRARIES.find((l) => l.id === nextLesson.library)?.icon}
          </span>
          <div style={{ flex: 1, minWidth: 180 }}>
            <b>{localizedTitle(nextLesson, locale)}</b>
            <div className="muted" style={{ fontSize: 13 }}>
              {nextLesson.library} · {nextLesson.level === 'advanced' ? t('nav.advanced') : t('nav.beginner')} · ⏱️ {nextLesson.minutes} {t('common.minutes')}
            </div>
          </div>
          <Link className="btn btn-primary" href={'/lesson/' + nextLesson.id}>
            {t('common.continue')} →
          </Link>
        </div>
      ) : (
        <div className="card">
          <p className="muted" style={{ margin: 0 }}>
            {t('dash.nothingYet')}
          </p>
        </div>
      )}

      <h2 className="section-title">📈 {t('dash.activity')}</h2>
      <div className="card">
        <div className="bars-chart">
          {days.map((d) => {
            const v = p.daily[d.key] || 0
            const label = d.d.toLocaleDateString(LOCALE_DATE[locale] || 'en-US', { weekday: 'short' })
            return (
              <div className="col" key={d.key}>
                <div className="bar-b" style={{ height: Math.max(3, (v / maxDay) * 100) + '%' }} title={String(v)} />
                <span className="bar-l">{label}</span>
              </div>
            )
          })}
        </div>
      </div>

      <h2 className="section-title">🗓️ {t('dash.heatmapTitle')}</h2>
      <div className="card">
        <div className="heatmap" dir="ltr" role="img" aria-label={t('dash.heatmapTitle')}>
          {heatmapCells(p.daily).map((c) => (
            <span
              key={c.key}
              className={'heat-cell lv' + (c.isFuture ? ' empty' : heatLevel(c.v))}
              title={c.key + (c.v ? ': +' + c.v : '')}
            />
          ))}
        </div>
        <div className="heat-legend" dir="ltr">
          <span className="muted" style={{ fontSize: 11 }}>{t('dash.heatLess')}</span>
          {[0, 1, 2, 3, 4].map((lv) => (
            <span key={lv} className={'heat-cell lv' + lv} aria-hidden="true" />
          ))}
          <span className="muted" style={{ fontSize: 11 }}>{t('dash.heatMore')}</span>
        </div>
      </div>

      <h2 className="section-title">📚 {t('dash.byLibrary')}</h2>
      <div className="grid2">
        {LIBRARIES.map((lib) => {
          const beg = byOrder(lib.id, 'beginner')
          const adv = byOrder(lib.id, 'advanced')
          const doneB = beg.filter((l) => p.completed[l.id]).length
          const doneA = adv.filter((l) => p.completed[l.id]).length
          const total = beg.length + adv.length
          const doneAll = doneB + doneA
          return (
            <div className="card hover" key={lib.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <b>
                  {lib.icon} {t('nav.' + lib.id)}
                </b>
                <span className="chip">
                  {doneAll}/{total} · {total ? Math.round((doneAll / total) * 100) : 0}%
                </span>
              </div>
              <div className="progress-line">
                <div style={{ width: total ? (doneAll / total) * 100 + '%' : '0%' }} />
              </div>
              <p className="muted" style={{ fontSize: 12.5, margin: '8px 0 0' }}>
                {t('learn.secBeginner')}: {doneB}/{beg.length} · {t('learn.secAdvanced')}: {doneA}/{adv.length}
                {completion[lib.id] ? ' · 🏆' : ''}
              </p>
            </div>
          )
        })}
      </div>

      <h2 className="section-title">🏅 {t('dash.badgesEarned')}</h2>
      <div className="grid4">
        {BADGES.map((b) => {
          const earned = p.badges.includes(b.id)
          return (
            <div key={b.id} className={'badge-tile ' + (earned ? 'earned' : 'locked')} title={badgeName(b)}>
              <span className="ic" aria-hidden="true">
                {earned ? b.icon : '🔒'}
              </span>
              <span className="nm">{badgeName(b)}</span>
            </div>
          )
        })}
      </div>

      <h2 className="section-title">💾 {t('dash.savedCodes')}</h2>
      <div className="card">
        {!p.savedCodes || p.savedCodes.length === 0 ? (
          <p className="muted" style={{ margin: 0, fontSize: 14 }}>
            {t('play.empty')}
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {p.savedCodes.slice(0, 6).map((c) => (
              <div key={c.id} className="dash-code-row">
                <code style={{ fontFamily: 'var(--font-mono)', direction: 'ltr', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1 }}>
                  {String(c.code || '').split('\n')[0] || c.name}
                </code>
                <span className="muted" style={{ fontSize: 11.5, whiteSpace: 'nowrap' }}>
                  {new Date(c.at).toLocaleDateString(LOCALE_DATE[locale] || 'en-US')}
                </span>
                <Link className="btn btn-sm" href={'/playground/#code=' + btoa(encodeURIComponent(c.code || ''))}>
                  ▶
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
