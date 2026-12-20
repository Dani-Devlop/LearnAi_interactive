'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useI18n, usePageMeta } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'
import { LIBRARIES, byOrder, lockState, localizedTitle, localizedGoal, bodyLocaleOf, FULL_LOCALES } from '@/lib/lesson-index'
import { loadLessonBody } from '@/lib/content'
import { useNativeTitles } from '@/lib/useTitles'
import CodeRunner from './CodeRunner'
import AnimationPlayer from './animations/Animations'

const DOCS = {
  python: 'https://docs.python.org/3/',
  numpy: 'https://numpy.org/doc/stable/',
  pandas: 'https://pandas.pydata.org/docs/',
  matplotlib: 'https://matplotlib.org/stable/'
}

function normalizeOut(s) {
  return String(s || '')
    .replace(/\r/g, '')
    .split('\n')
    .map((l) => l.replace(/\s+$/, ''))
    .join('\n')
    .replace(/\n+$/, '')
    .trim()
}

const DISMISS_WIZARD_KEY = 'learnai.wizardSkipped'

/**
 * BUG-4: rich lock view — lesson title, goal, blurred preview of the first section,
 * CTA buttons; for advanced locks it lists exactly which lessons remain (clickable).
 * v6 W-1: sections now arrive from the lazy body chunk; the preview renders as
 * soon as the body is loaded (meta-only render happens instantly).
 */
function LockView({ reason, lesson, body, lockInfo }) {
  const { t, locale } = useI18n()
  useNativeTitles(locale)
  const map = { python: 'lesson.lockedPython', advanced: 'lesson.lockedAdvanced' }
  const preview = body && body.sections.find((s) => s.t === 'p')
  return (
    <div className="page">
      <div className="card lock-card">
        <div className="big" aria-hidden="true">🔒</div>
        <h2 className="page-title">{localizedTitle(lesson, locale)}</h2>
        <p className="page-sub">{t(map[reason] || 'lesson.lockedWizard')}</p>

        <div className="goal-box" style={{ textAlign: 'start' }}>
          <b>🎯 {t('lesson.goal')}:</b> {localizedGoal(lesson, locale)}
        </div>

        {reason === 'advanced' && lockInfo && lockInfo.remaining && lockInfo.remaining.length > 0 && (
          <div className="lock-remaining">
            <p className="muted" style={{ fontSize: 14, marginTop: 0 }}>
              {t('lesson.remainingCount')}: {lockInfo.remaining.length}
            </p>
            <div className="table-list" style={{ textAlign: 'start' }}>
              {lockInfo.remaining.map((l) => (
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
        )}

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 18 }}>
          {reason === 'python' ? (
            <>
              <Link className="btn btn-primary" href="/onboarding">
                {t('common.wizard')}
              </Link>
              <Link className="btn" href="/learn/numpy">
                {t('lesson.lockGoNumpy')}
              </Link>
            </>
          ) : (
            <>
              <Link className="btn btn-primary" href={'/learn/' + lesson.library}>
                ← {t('lesson.backLib')}
              </Link>
              <Link className="btn" href="/learn">
                🎯 {t('nav.learn')}
              </Link>
            </>
          )}
        </div>

        {preview && (
          <div className="lock-preview" aria-hidden="true">
            <div className="lock-preview-inner">{preview.x}</div>
          </div>
        )}
      </div>
    </div>
  )
}

function ExerciseBox({ lesson }) {
  const { t } = useI18n()
  const { actions } = useProgress()
  const [state, setState] = useState(null)
  const [showHint, setShowHint] = useState(false)
  const [showSol, setShowSol] = useState(false)
  const awardedRef = useRef(false)
  const failedRef = useRef(false)

  const handle = (res) => {
    const expected = lesson.exercise && lesson.exercise.expected
    if (expected && res.ok && normalizeOut(res.output) === normalizeOut(expected)) {
      setState('correct')
      if (!awardedRef.current) {
        awardedRef.current = true
        actions.exerciseResult(true)
      }
    } else if (expected) {
      setState('wrong')
      if (!failedRef.current) {
        failedRef.current = true
        actions.exerciseResult(false)
      }
    }
  }

  return (
    <section className="exercise-box">
      <h2 style={{ marginTop: 0 }}>🎯 {t('lesson.exercise')}</h2>
      <p>{lesson.exercise.prompt}</p>
      <CodeRunner initialCode={lesson.exercise.starter} height="190px" onResult={handle} />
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
      <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
        <button className="btn btn-sm" onClick={() => setShowHint(!showHint)}>
          💡 {t('common.hint')}
        </button>
        <button className="btn btn-sm" onClick={() => setShowSol(!showSol)}>
          {showSol ? '🙈 ' + t('common.hideSolution') : '👀 ' + t('lesson.showSol')}
        </button>
      </div>
      {showHint && <div className="note-box">{lesson.exercise.hint}</div>}
      {showSol && (
        <div className="code-wrap" style={{ marginTop: 10 }}>
          <pre style={{ margin: 0, padding: '14px 16px', fontFamily: 'var(--font-mono)', fontSize: 13, overflowX: 'auto' }}>
            {lesson.exercise.solution}
          </pre>
        </div>
      )}
    </section>
  )
}

function QuizBox({ lesson, onPass }) {
  const { t } = useI18n()
  const { actions } = useProgress()
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const awardedRef = useRef(false)

  const score = useMemo(
    () => lesson.quiz.reduce((acc, q, i) => acc + (answers[i] === q.answer ? 1 : 0), 0),
    [answers, lesson.quiz]
  )

  const submit = () => {
    setSubmitted(true)
    if (!awardedRef.current) {
      awardedRef.current = true
      actions.quizResult(score, lesson.quiz.length)
    }
    if (score >= 2 && onPass) onPass()
  }

  const retry = () => {
    setAnswers({})
    setSubmitted(false)
    awardedRef.current = false
  }

  return (
    <section className="exercise-box">
      <h2 style={{ marginTop: 0 }}>❓ {t('lesson.quiz')}</h2>
      {lesson.quiz.map((q, qi) => (
        <div key={qi}>
          <div className="quiz-q">
            {qi + 1}. {q.q}
          </div>
          {q.options.map((op, oi) => {
            const sel = answers[qi] === oi
            let cls = 'quiz-opt'
            if (submitted && oi === q.answer) cls += ' correct'
            else if (submitted && sel && oi !== q.answer) cls += ' wrong'
            else if (sel) cls += ' selected'
            return (
              <button
                key={oi}
                className={cls}
                onClick={() => !submitted && setAnswers((a) => ({ ...a, [qi]: oi }))}
                disabled={submitted}
              >
                <span className="mark" aria-hidden="true">
                  {submitted && oi === q.answer ? '✅' : submitted && sel ? '❌' : sel ? '🔵' : '○'}
                </span>
                <span>{op}</span>
              </button>
            )
          })}
        </div>
      ))}

      {!submitted ? (
        <button className="btn btn-primary" onClick={submit} disabled={Object.keys(answers).length < lesson.quiz.length}>
          {t('lesson.quizSubmit')}
        </button>
      ) : (
        <div>
          <p>
            <b>{t('lesson.quizScore')}:</b>{' '}
            <span className={'chip ' + (score >= 2 ? 'ok' : 'warn')}>
              {score} / {lesson.quiz.length}
            </span>
          </p>
          {score < 2 && <p className="muted">{t('lesson.quizNeedMore')}</p>}
          <button className="btn btn-sm" style={{ marginTop: 8 }} onClick={retry}>
            🔄 {t('lesson.quizRetry')}
          </button>
        </div>
      )}
    </section>
  )
}

/** F-3: quick-jump popover listing all lessons of the current library with status icons */
function LessonJump({ lesson }) {
  const { t, locale } = useI18n()
  const { p } = useProgress()
  useNativeTitles(locale)
  const [open, setOpen] = useState(false)
  const list = byOrder(lesson.library, lesson.level)
  const statusOf = (l) => {
    if (p && p.completed && p.completed[l.id]) return 'done'
    if (p && lockState(l, p).locked) return 'locked'
    return 'open'
  }
  const statusIcon = (s) => (s === 'done' ? '✅' : s === 'locked' ? '🔒' : '⭕')
  const wrapRef = useRef(null)
  useEffect(() => {
    if (!open) return
    const onDoc = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])
  return (
    <div className="jump-wrap" ref={wrapRef}>
      <button className="btn btn-sm" onClick={() => setOpen(!open)} aria-expanded={open}>
        📋 {t('lesson.jumpList')}
      </button>
      {open && (
        <div className="jump-pop" role="menu">
          {list.map((l) => (
            <Link
              key={l.id}
              href={'/lesson/' + l.id}
              className={'jump-item' + (l.id === lesson.id ? ' current' : '')}
              onClick={() => setOpen(false)}
            >
              <span aria-hidden="true">{statusIcon(statusOf(l))}</span>
              <span className="ji-title">{localizedTitle(l, locale)}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

/**
 * v6 W-1: body skeleton shown while the per-library/per-locale body chunk
 * (sections/exercise/quiz/errors) is being fetched.
 */
function BodySkeleton() {
  const { t } = useI18n()
  return (
    <div className="card" data-testid="lesson-body-skeleton" style={{ minHeight: 220, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p className="muted" style={{ margin: 0 }}>
        ⏳ {t('common.loading')}
      </p>
    </div>
  )
}

export default function LessonClient({ lesson, neighbors }) {
  const { t, locale } = useI18n()
  usePageMeta('lesson.lessonOf', 'landing.heroSub')
  const { p, ready, actions } = useProgress()
  const titlesVersion = useNativeTitles(locale)

  // v6 W-1: load the body chunk for this lesson (per library AND per body locale).
  // fa gets the fa chunk; every other locale gets the en chunk (W-2/W-3 coverage).
  const bodyLocale = bodyLocaleOf(locale)
  const [body, setBody] = useState(null)
  useEffect(() => {
    let on = true
    setBody(null)
    loadLessonBody(lesson.library, lesson.id, locale)
      .then((b) => {
        if (on) setBody(b)
      })
      .catch(() => {})
    return () => {
      on = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id, lesson.library, bodyLocale])

  // F-12 + v6 W-2: per-lesson title in the active locale (native when available)
  useEffect(() => {
    if (lesson && ready !== false) document.title = localizedTitle(lesson, locale) + ' — Learn AI Interactive'
  }, [lesson, locale, ready, titlesVersion])

  const [doneState, setDoneState] = useState(false)
  const [wizardSkipped, setWizardSkipped] = useState(true)

  useEffect(() => {
    try {
      setWizardSkipped(localStorage.getItem(DISMISS_WIZARD_KEY) === '1')
    } catch {}
  }, [])

  const skipWizard = () => {
    try {
      localStorage.setItem(DISMISS_WIZARD_KEY, '1')
    } catch {}
    setWizardSkipped(true)
  }

  if (!ready) {
    return (
      <div className="page">
        <div className="card">
          <p className="muted">{t('common.loading')}</p>
        </div>
      </div>
    )
  }

  const locked = lockState(lesson, p)
  if (locked.locked) return <LockView reason={locked.reason} lesson={lesson} body={body} lockInfo={locked} />

  const lib = LIBRARIES.find((l) => l.id === lesson.library)
  const merged = body ? { ...lesson, ...body } : null
  const done = doneState || !!(p.completed && p.completed[lesson.id])
  const nextLesson = neighbors.next || null
  const nextLocked = nextLesson ? lockState(nextLesson, p) : null
  const showWizardBanner = lesson.library === 'python' && !p.profile && !wizardSkipped

  const handleComplete = () => {
    const ok = actions.completeLesson(lesson.id)
    if (ok !== false) setDoneState(true)
  }

  return (
    <div className="page lesson-body">
      <div className="lesson-head">
        <div>
          {/* v6 W-2: breadcrumb with native lesson title */}
          <nav
            data-testid="breadcrumb"
            aria-label={t('common.brand')}
            style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', fontSize: 13, marginBottom: 10 }}
          >
            <Link href="/" style={{ color: 'var(--muted)' }}>🏠 {t('nav.home')}</Link>
            <span aria-hidden="true" style={{ color: 'var(--muted)' }}>/</span>
            <Link href={lib ? lib.route : '/learn'} style={{ color: 'var(--muted)' }}>
              {lib ? lib.icon : ''} {t('nav.' + lesson.library)}
            </Link>
            <span aria-hidden="true" style={{ color: 'var(--muted)' }}>/</span>
            <span style={{ color: 'var(--text)' }}>{localizedTitle(lesson, locale)}</span>
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <Link className="btn btn-sm btn-ghost" href={lib ? lib.route : '/learn'}>
              ← {t('lesson.backLib')}
            </Link>
            <LessonJump lesson={lesson} />
            <span className="chip">
              {t('lesson.lessonOf')} {neighbors.index}/{neighbors.total}
            </span>
            {done && <span className="chip ok">✅ {t('lesson.completed')}</span>}
          </div>
          <h1 className="page-title" style={{ marginTop: 12 }}>
            {localizedTitle(lesson, locale)}
          </h1>
        </div>
        <span className="chip info">✨ +{/project/.test(lesson.id) ? 50 : 10} {t('common.points')}</span>
      </div>

      {showWizardBanner && (
        <div className="wizard-banner" role="status">
          <span>🧭 {t('lesson.wizardBanner')}</span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Link className="btn btn-sm" href="/onboarding">
              {t('learn.goWizard')}
            </Link>
            <button className="btn btn-sm btn-ghost" onClick={skipWizard}>
              {t('lesson.wizardSkip')} →
            </button>
          </div>
        </div>
      )}

      <div className="meta-row">
        <span className="chip">⏱️ {lesson.minutes} {t('common.minutes')}</span>
        <span className="chip">{lesson.level === 'advanced' ? '🚀 ' + t('nav.advanced') : '🌱 ' + t('nav.beginner')}</span>
        <span className="chip">🏷️ {lesson.tags.join(' · ')}</span>
        {/* v6 W-3: coverage transparency — body stays English in the 8 fallback locales */}
        {!FULL_LOCALES.includes(locale) && (
          <span className="chip warn" data-testid="coverage-chip" title={t('lesson.bodyEnglishChip')}>
            🌐 {t('lesson.bodyEnglishChip')}
          </span>
        )}
      </div>

      <div className="goal-box">
        <b>🎯 {t('lesson.goal')}:</b> {localizedGoal(lesson, locale)}
      </div>

      {!merged ? (
        <BodySkeleton />
      ) : (
        <>
          {merged.sections.map((s, i) => {
            if (s.t === 'p') return <p key={i}>{s.x}</p>
            if (s.t === 'note')
              return (
                <div key={i} className="note-box">
                  💡 {s.x}
                </div>
              )
            if (s.t === 'code') return <CodeRunner key={i} initialCode={s.code} height="210px" />
            return null
          })}

          {lesson.animation && (
            <section className="exercise-box" style={{ background: 'rgba(34,211,238,.06)', borderColor: 'rgba(34,211,238,.4)' }}>
              <h2 style={{ marginTop: 0 }}>🎬 {t('lesson.animation')}</h2>
              <p className="muted" style={{ marginTop: 0 }}>
                {t('lesson.animationNote')}
              </p>
              <AnimationPlayer id={lesson.animation} compact />
            </section>
          )}

          <ExerciseBox lesson={merged} />

          <QuizBox lesson={merged} />

          {!done && (
            <div style={{ marginTop: 18, textAlign: 'center' }}>
              <button className="btn btn-primary" onClick={handleComplete}>
                🏁 {t('lesson.completeBtn')}
              </button>
              <p className="muted" style={{ fontSize: 13, marginTop: 8 }}>
                🔥 {p.streak.current} {t('game.streak')} — {t('game.streakKeep')}
              </p>
            </div>
          )}

          <section className="card" style={{ marginTop: 26 }}>
            <h2 style={{ marginTop: 0 }}>⚠️ {t('lesson.errors')}</h2>
            {merged.errors.map((e, i) => (
              <div key={i} className="err-box">
                <code>{e.bad}</code>
                <span style={{ fontSize: 14 }}>{e.why}</span>
              </div>
            ))}
          </section>
        </>
      )}

      <section className="card" style={{ marginTop: 16 }}>
        <h2 style={{ marginTop: 0 }}>📚 {t('lesson.resources')}</h2>
        <a className="btn btn-sm" href={DOCS[lesson.library] || '#'} target="_blank" rel="noreferrer">
          🔗 {t('lesson.resDocs')} — {lesson.library}
        </a>
      </section>

      {/* v6 W-2: prev/next buttons carry the native neighbor titles */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginTop: 30, flexWrap: 'wrap' }}>
        {neighbors.prev ? (
          <Link
            className="btn"
            href={'/lesson/' + neighbors.prev.id}
            style={{ textAlign: 'start', maxWidth: '46%' }}
            data-testid="prev-lesson-btn"
          >
            ← {t('lesson.prevLesson')}
            <span style={{ display: 'block', fontSize: 12, opacity: 0.85, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {localizedTitle(neighbors.prev, locale)}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {nextLesson ? (
          nextLocked && nextLocked.locked ? (
            <span className="chip warn">🔒 {t('lesson.lockedAdvanced')}</span>
          ) : (
            <Link
              className="btn btn-primary"
              href={'/lesson/' + nextLesson.id}
              style={{ textAlign: 'end', maxWidth: '46%', marginLeft: 'auto' }}
              data-testid="next-lesson-btn"
            >
              {t('lesson.nextLesson')} →
              <span style={{ display: 'block', fontSize: 12, opacity: 0.85, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {localizedTitle(nextLesson, locale)}
              </span>
            </Link>
          )
        ) : (
          <Link className="btn" href={lib ? lib.route : '/learn'}>
            🎉 {t('lesson.backLib')}
          </Link>
        )}
      </div>
    </div>
  )
}
