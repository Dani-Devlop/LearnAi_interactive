'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useI18n, usePageMeta } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'

const QUESTIONS = [
  { key: 'experience', qkey: 'wizard.q1', options: [['none', 'wizard.q1o1', '🌱'], ['some', 'wizard.q1o2', '🌿'], ['intermediate', 'wizard.q1o3', '🌳'], ['pro', 'wizard.q1o4', '🏔️']] },
  { key: 'goal', qkey: 'wizard.q2', options: [['ai', 'wizard.q2o1', '🤖'], ['data-analysis', 'wizard.q2o2', '📊'], ['data-science', 'wizard.q2o3', '🔬'], ['curiosity', 'wizard.q2o4', '✨']] },
  { key: 'time', qkey: 'wizard.q3', options: [['10', 'wizard.q3o1', '⏱️'], ['30', 'wizard.q3o2', '🕒'], ['60', 'wizard.q3o3', '🕐'], ['more', 'wizard.q3o4', '♾️']] },
  { key: 'displayMode', qkey: 'wizard.q4', options: [['kid', 'wizard.q4o1', '🧒'], ['simple', 'wizard.q4o2', '🙂'], ['pro', 'wizard.q4o3', '🧑‍💻']] }
]

export default function Wizard() {
  const router = useRouter()
  const { t, locale, setLocale } = useI18n()
  usePageMeta('wizard.title', 'wizard.sub')
  const { actions } = useProgress()
  const [step, setStep] = useState(0)
  const [ans, setAns] = useState({ experience: null, goal: null, time: null, displayMode: null, lang: 'fa' })

  const total = 5

  const choose = (key, value, final = false) => {
    setAns((a) => ({ ...a, [key]: value }))
    if (key === 'lang' && value !== locale) setLocale(value)
    setTimeout(() => setStep((s) => (final ? 5 : s + 1)), 260)
  }

  const finish = () => {
    const profile = {
      experience: ans.experience || 'none',
      goal: ans.goal || 'curiosity',
      time: ans.time || '30',
      displayMode: ans.displayMode || 'simple',
      locale: ans.lang || locale
    }
    actions.setProfile(profile)
    actions.setSetting('displayMode', profile.displayMode)
    if (profile.displayMode === 'kid') actions.setSetting('fontSize', 'l')
    setTimeout(() => router.push('/learn'), 500)
  }

  const expLabel = {
    none: 'wizard.q1o1',
    some: 'wizard.q1o2',
    intermediate: 'wizard.q1o3',
    pro: 'wizard.q1o4'
  }
  const goalLabel = { ai: 'wizard.q2o1', 'data-analysis': 'wizard.q2o2', 'data-science': 'wizard.q2o3', curiosity: 'wizard.q2o4' }
  const timeLabel = { 10: 'wizard.q3o1', 30: 'wizard.q3o2', 60: 'wizard.q3o3', more: 'wizard.q3o4' }
  const modeLabel = { kid: 'wizard.q4o1', simple: 'wizard.q4o2', pro: 'wizard.q4o3' }

  return (
    <div className="page" style={{ maxWidth: 640, margin: '0 auto' }}>
      <h1 className="page-title" style={{ textAlign: 'center' }}>
        🧭 {t('wizard.title')}
      </h1>
      <p className="page-sub" style={{ textAlign: 'center' }}>
        {t('wizard.sub')}
      </p>

      <div className="wizard-progress" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <i key={i} className={i <= step ? 'on' : ''} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step < 4 && (
          <motion.div key={step} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }}>
            <div className="card">
              <p className="muted" style={{ marginTop: 0 }}>
                {t('wizard.step')} {step + 1} {t('wizard.of')} {total}
              </p>
              <h2 style={{ margin: '6px 0 18px', fontSize: 21 }}>{t(QUESTIONS[step].qkey)}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {QUESTIONS[step].options.map(([val, key, icon]) => (
                  <button
                    key={val}
                    className={'opt-card' + (ans[QUESTIONS[step].key] === val ? ' selected' : '')}
                    onClick={() => choose(QUESTIONS[step].key, val)}
                  >
                    <span style={{ fontSize: 22 }} aria-hidden="true">
                      {icon}
                    </span>
                    {t(key)}
                  </button>
                ))}
              </div>
              {step > 0 && (
                <button className="btn btn-ghost btn-sm" style={{ marginTop: 14 }} onClick={() => setStep((s) => s - 1)}>
                  ← {t('wizard.back')}
                </button>
              )}
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div key={4} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }}>
            <div className="card">
              <p className="muted" style={{ marginTop: 0 }}>
                {t('wizard.step')} 5 {t('wizard.of')} {total}
              </p>
              <h2 style={{ margin: '6px 0 18px', fontSize: 21 }}>{t('wizard.q5')}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  ['fa', 'wizard.q5o1'],
                  ['en', 'wizard.q5o2'],
                  ['ar', 'wizard.q5o3']
                ].map(([val, key]) => (
                  <button
                    key={val}
                    className={'opt-card' + (ans.lang === val ? ' selected' : '')}
                    onClick={() => choose('lang', val, true)}
                  >
                    <span style={{ fontSize: 22 }} aria-hidden="true">
                      🌐
                    </span>
                    {t(key)}
                  </button>
                ))}
              </div>
              <button className="btn btn-ghost btn-sm" style={{ marginTop: 14 }} onClick={() => setStep(3)}>
                ← {t('wizard.back')}
              </button>
            </div>
          </motion.div>
        )}

        {step === 5 && (
          <motion.div key={5} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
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
              <p className="muted" style={{ marginTop: 16, fontSize: 14 }}>
                {(ans.experience || 'none') === 'none' ? t('wizard.planPythonOn') : t('wizard.planPythonOff')}
              </p>
              <button className="btn btn-primary" style={{ marginTop: 14 }} onClick={finish}>
                🚀 {t('wizard.startBtn')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
