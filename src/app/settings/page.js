'use client'

import { useState } from 'react'
import { useI18n } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'

export default function SettingsPage() {
  const { t, locale, setLocale } = useI18n()
  const { p, ready, actions } = useProgress()
  const [resetDone, setResetDone] = useState(false)

  const settings = (p && p.settings) || { theme: 'dark', fontSize: 'm', displayMode: 'simple' }

  const Seg = ({ value, options, onChange }) => (
    <div className="seg">
      {options.map(([v, label]) => (
        <button key={v} className={value === v ? 'active' : ''} onClick={() => onChange(v)}>
          {label}
        </button>
      ))}
    </div>
  )

  const doReset = () => {
    if (window.confirm(t('settings.resetConfirm'))) {
      actions.resetAll()
      setResetDone(true)
      setTimeout(() => window.location.reload(), 800)
    }
  }

  return (
    <div className="page" style={{ maxWidth: 720, margin: '0 auto' }}>
      <h1 className="page-title">⚙️ {t('settings.title')}</h1>
      <p className="page-sub">{t('settings.sub')}</p>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginTop: 0 }}>🎨 {t('settings.appearance')}</h3>

        <p className="muted" style={{ marginBottom: 6, fontSize: 14 }}>{t('common.language')}</p>
        <Seg
          value={locale}
          options={[
            ['fa', 'فارسی'],
            ['en', 'English'],
            ['ar', 'العربية']
          ]}
          onChange={setLocale}
        />

        <p className="muted" style={{ margin: '16px 0 6px', fontSize: 14 }}>{t('settings.themeTitle')}</p>
        <Seg
          value={settings.theme}
          options={[
            ['dark', '🌙 ' + t('common.dark')],
            ['light', '☀️ ' + t('common.light')]
          ]}
          onChange={(v) => actions.setSetting && actions.setSetting('theme', v)}
        />

        <p className="muted" style={{ margin: '16px 0 6px', fontSize: 14 }}>{t('settings.fontSize')}</p>
        <Seg
          value={settings.fontSize}
          options={[
            ['s', t('settings.s')],
            ['m', t('settings.m')],
            ['l', t('settings.l')]
          ]}
          onChange={(v) => actions.setSetting && actions.setSetting('fontSize', v)}
        />

        <p className="muted" style={{ margin: '16px 0 6px', fontSize: 14 }}>{t('settings.displayMode')}</p>
        <Seg
          value={settings.displayMode}
          options={[
            ['kid', '🧒 ' + t('settings.modeKid')],
            ['simple', '🙂 ' + t('settings.modeSimple')],
            ['pro', '🧑‍💻 ' + t('settings.modePro')]
          ]}
          onChange={(v) => actions.setSetting && actions.setSetting('displayMode', v)}
        />
      </div>

      <div className="card" style={{ marginBottom: 16, borderColor: 'rgba(248,113,113,.4)' }}>
        <h3 style={{ marginTop: 0 }}>🗑 {t('settings.dataTitle')}</h3>
        <button className="btn btn-sm" style={{ borderColor: 'rgba(248,113,113,.5)', color: 'var(--danger)' }} onClick={doReset}>
          {t('settings.resetBtn')}
        </button>
        {resetDone && <p className="chip ok" style={{ marginTop: 10 }}>{t('settings.resetDone')}</p>}
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>💡 {t('settings.aboutTitle')}</h3>
        <p className="muted" style={{ fontSize: 14 }}>{t('settings.aboutText')}</p>
        <p style={{ fontSize: 13.5, margin: 0 }}>
          {t('settings.author')}: <b>Dani-Devlop</b> · MIT License
        </p>
      </div>
    </div>
  )
}
