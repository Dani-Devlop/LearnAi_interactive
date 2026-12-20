'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useI18n, usePageMeta, LOCALES, dirOf } from '@/lib/i18n'
import { FULL_LOCALES } from '@/lib/lesson-index'
import { useProgress } from '@/lib/progress'
import { LocaleFlag } from './Misc'

/**
 * v3 wizard (A-2): fixed step order
 *  1) language  — 10 native names + RTL/LTR badge, applies INSTANTLY (the whole
 *     wizard flips direction and language the moment you tap an option)
 *  2) level     — experience
 *  3) goal
 *  4) daily time
 *  5) display mode (kid / simple / pro)
 * A-1: the discreet skip link writes sensible defaults and marks onboarding.v5
 * as done so nobody can get stuck. A-4: progress segments are clickable,
 * targets are >=48px, keyboard navigation works (roving tabindex + arrows).
 */
const STEPS = [
  { key: 'lang' },
  { key: 'experience', qkey: 'wizard.q1', options: [['none', 'wizard.q1o1', '🌱'], ['some', 'wizard.q1o2', '🌿'], ['intermediate', 'wizard.q1o3', '🌳'], ['pro', 'wizard.q1o4', '🏔️']] },
  { key: 'goal', qkey: 'wizard.q2', options: [['ai', 'wizard.q2o1', '🤖'], ['data-analysis', 'wizard.q2o2', '📊'], ['data-science', 'wizard.q2o3', '🔬'], ['curiosity', 'wizard.q2o4', '✨']] },
  { key: 'time', qkey: 'wizard.q3', options: [['10', 'wizard.q3o1', '⏱️'], ['30', 'wizard.q3o2', '🕒'], ['60', 'wizard.q3o3', '🕐'], ['more', 'wizard.q3o4', '♾️']] },
  { key: 'displayMode', qkey: 'wizard.q4', options: [['kid', 'wizard.q4o1', '🧒'], ['simple', 'wizard.q4o2', '🙂'], ['pro', 'wizard.q4o3', '🧑‍💻']] }
]

const ONBOARDING_KEY = 'onboarding.v5'

export default function Wizard() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { t, locale, setLocale } = useI18n()
  usePageMeta('wizard.title', 'wizard.sub')
  const { actions } = useProgress()
  const [step, setStep] = useState(0)
  const [ans, setAns] = useState({ lang: null, experience: null, goal: null, time: null, displayMode: null })
  const [done, setDone] = useState(false)
  const optRefs = useRef([])

  const total = STEPS.length
  const nextUrl = searchParams && searchParams.get('next') ? searchParams.get('next') : '/learn'

  // keep ans.lang in sync when the language step is first shown
  useEffect(() => {
    setAns((a) => (a.lang ? a : { ...a, lang: locale }))
  }, [locale])

  const focusOption = (i) => {
    const el = optRefs.current[i]
    if (el) el.focus()
  }

  const choose = (key, value, final = false) => {
    setAns((a) => ({ ...a, [key]: value }))
    if (key === 'lang' && value !== locale) setLocale(value) // A-2: applies instantly
    setTimeout(() => {
      if (final) finish({ ...ans, [key]: value })
      else setStep((s) => Math.min(s + 1, total - 1))
    }, 260)
  }

  const persistDefaults = () => {
    try {
      localStorage.setItem(ONBOARDING_KEY, 'skipped')
    } catch {}
  }

  const finish = (finalAns) => {
    const profile = {
      experience: finalAns.experience || 'none',
      goal: finalAns.goal || 'curiosity',
      time: finalAns.time || '30',
      displayMode: finalAns.displayMode || 'simple',
      locale: finalAns.lang || locale
    }
    actions.setProfile(profile)
    actions.setSetting('displayMode', profile.displayMode)
    if (profile.displayMode === 'kid') actions.setSetting('fontSize', 'l')
    try {
      localStorage.setItem(ONBOARDING_KEY, 'done')
    } catch {}
    setDone(true)
    setTimeout(() => router.push(nextUrl), 700)
  }

  const skipAll = () => {
    // A-1 + V-1: skip must never trap the user — write defaults (en/beginner/simple)
    setAns({ lang: 'en', experience: 'none', goal: 'curiosity', time: '30', displayMode: 'simple' })
    if (locale !== 'en') setLocale('en')
    persistDefaults()
    const profile = { experience: 'none', goal: 'curiosity', time: '30', displayMode: 'simple', locale: 'en' }
    actions.setProfile(profile)
    setTimeout(() => router.push(nextUrl), 400)
  }

  const onKeyDownNav = (e, i, n) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault()
      focusOption((i + 1) % n)
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault()
      focusOption((i - 1 + n) % n)
    } else if (e.key === ' ' || e.key === 'Enter') {
      // buttons handle Enter/Space natively
    }
  }

  const expLabel = { none: 'wizard.q1o1', some: 'wizard.q1o2', intermediate: 'wizard.q1o3', pro: 'wizard.q1o4' }
  const goalLabel = { ai: 'wizard.q2o1', 'data-analysis': 'wizard.q2o2', 'data-science': 'wizard.q2o3', curiosity: 'wizard.q2o4' }
  const timeLabel = { 10: 'wizard.q3o1', 30: 'wizard.q3o2', 60: 'wizard.q3o3', more: 'wizard.q3o4' }
  const modeLabel = { kid: 'wizard.q4o1', simple: 'wizard.q4o2', pro: 'wizard.q4o3' }

  const current = STEPS[step]

  const optionsForStep = useMemo(() => {
    if (current.key === 'lang') {
      return LOCALES.map((l) => [l.code, l.native, l.flag, l.dir])
    }
    return current.options || []
  }, [current])

  if (done) {
    return (
      <div className="page" style={{ maxWidth: 640, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 44, marginBottom: 8 }} aria-hidden="true">
              🎉
            </div>
            <h2 className="page-title">{t('wizard.finishTitle')}</h2>
            <div className="grid2" style={{ marginTop: 18, textAlign: 'start' }}>
              <div className="chip">🎓 {t('wizard.planExp')}: {t(expLabel[ans.experience || 'none'])}</div>
              <div className="chip">🎯 {t('wizard.planGoal')}: {t(goalLabel[ans.goal || 'curiosity'])}</div>
              <div className="chip">⏰ {t('wizard.planTime')}: {t(timeLabel[ans.time || '30'])}</div>
              <div className="chip">🖥️ {t('wizard.planMode')}: {t(modeLabel[ans.displayMode || 'simple'])}</div>
            </div>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="page wizard-page" style={{ maxWidth: 640, margin: '0 auto' }}>
      <h1 className="page-title" style={{ textAlign: 'center' }}>
        🧭 {t('wizard.title')}
      </h1>
      <p className="page-sub" style={{ textAlign: 'center' }}>
        {t('wizard.sub')}
      </p>

      {/* A-4: clickable progress segments (backwards only), >=48px, labelled */}
      <div className="wizard-progress wizard-progress-v3" role="group" aria-label={t('wizard.title')}>
        {STEPS.map((s, i) => (
          <button
            key={s.key}
            type="button"
            className={'wiz-seg' + (i <= step ? ' on' : '') + (i === step ? ' cur' : '')}
            style={{ minHeight: 48 }}
            disabled={i >= step}
            aria-label={(i < step ? t('wizard.back') + ' — ' : '') + t('wizard.step') + ' ' + (i + 1) + (i < step ? ' ✓' : '')}
            aria-current={i === step ? 'step' : undefined}
            onClick={() => i < step && setStep(i)}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.key + '-' + (current.key === 'lang' ? 'always' : step)}
          initial={{ opacity: 0, x: dirOf(locale) === 'rtl' ? -40 : 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: dirOf(locale) === 'rtl' ? 40 : -40 }}
          transition={{ duration: 0.25 }}
        >
          <div className="card">
            <p className="muted" style={{ marginTop: 0 }}>
              {t('wizard.step')} {step + 1} {t('wizard.of')} {total}
            </p>
            <h2 style={{ margin: '6px 0 6px', fontSize: 21 }}>{t(current.key === 'lang' ? 'wizard.langTitle' : current.qkey)}</h2>
            {current.key === 'lang' && (
              <p className="muted" style={{ marginTop: 0, marginBottom: 14, fontSize: 14 }}>
                {t('wizard.langSub')}
              </p>
            )}
            <div role="radiogroup" aria-label={t(current.key === 'lang' ? 'wizard.langTitle' : current.qkey)} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {optionsForStep.map(([val, label, icon, dirFlag], i) => (
                <button
                  key={val}
                  ref={(el) => (optRefs.current[i] = el)}
                  type="button"
                  role="radio"
                  aria-checked={(current.key === 'lang' ? ans.lang || locale : ans[current.key]) === val}
                  tabIndex={i === 0 ? 0 : -1}
                  className={'opt-card' + ((current.key === 'lang' ? ans.lang || locale : ans[current.key]) === val ? ' selected' : '')}
                  style={{ minHeight: 48 }}
                  onClick={() => choose(current.key, val, current.key === 'displayMode')}
                  onKeyDown={(e) => onKeyDownNav(e, i, optionsForStep.length)}
                >
                  {icon && (
                    <span className="locale-flag" aria-hidden="true">
                      <LocaleFlag flag={icon} size={20} />
                    </span>
                  )}
                  <span style={{ flex: 1, textAlign: 'start' }}>{current.key === 'lang' ? label : t(label)}</span>
                  {current.key === 'lang' && (
                    <>
                      <span
                        data-testid={'wizard-cov-' + val}
                        style={{ fontSize: 10.5, opacity: 0.75, whiteSpace: 'nowrap' }}
                      >
                        {FULL_LOCALES.includes(val) ? t('lang.covFull') : t('lang.covUiTitles')}
                      </span>
                      <span className={'chip locale-dirchip ' + (dirFlag === 'rtl' ? 'warn' : 'info')} style={{ direction: 'ltr', fontSize: 11.5, padding: '2px 8px', minWidth: 44, textAlign: 'center' }}>
                        {dirFlag.toUpperCase()}
                      </span>
                    </>
                  )}
                </button>
              ))}
            </div>
            {step > 0 && (
              <button className="btn btn-ghost btn-sm" style={{ marginTop: 14, minHeight: 48 }} onClick={() => setStep((s) => s - 1)}>
                ← {t('wizard.back')}
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* A-1: discreet skip — always available, writes defaults, never traps */}
      <div style={{ textAlign: 'center', marginTop: 18 }}>
        <button className="wizard-skip btn btn-ghost btn-sm" style={{ minHeight: 44 }} onClick={skipAll}>
          {t('wizard.skip')} ⏭
        </button>
      </div>
    </div>
  )
}
