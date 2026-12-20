'use client'

import { useRef, useState } from 'react'
import { useI18n, usePageMeta, LOCALES } from '@/lib/i18n'
import { LocaleFlag } from '@/components/Misc'
import { useProgress } from '@/lib/progress'
import { useToasts } from '@/components/Toasts'

export default function SettingsPage() {
  const { t, locale, setLocale } = useI18n()
  usePageMeta('settings.title', 'settings.sub')
  const { p, ready, actions } = useProgress()
  const { push } = useToasts()
  const [resetDone, setResetDone] = useState(false)
  const fileRef = useRef(null)

  const settings = (p && p.settings) || { theme: 'dark', fontSize: 'm', displayMode: 'simple', reducedMotion: false }

  const Seg = ({ value, options, onChange }) => (
    <div className="seg">
      {options.map(([v, label]) => (
        <button key={v} className={value === v ? 'active' : ''} onClick={() => onChange(v)} aria-pressed={value === v}>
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

  // F-8: export progress as JSON
  const doExport = () => {
    if (!p) return
    const data = JSON.stringify({ app: 'learnai-progress', version: 1, exportedAt: new Date().toISOString(), progress: p }, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'learnai-progress.json'
    a.click()
    URL.revokeObjectURL(a.href)
    push({ kind: 'success', icon: '⬇️', text: t('settings.exportDone') })
  }

  // F-8: import progress from JSON
  const doImport = (file) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result))
        const prog = data && data.progress ? data.progress : data
        if (!prog || typeof prog !== 'object' || !prog.points) throw new Error('bad shape')
        actions.importProgress(prog)
        push({ kind: 'success', icon: '⬆️', text: t('settings.importDone') })
        setTimeout(() => window.location.reload(), 700)
      } catch {
        push({ kind: 'error', icon: '⚠️', text: t('settings.importBad') })
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="page" style={{ maxWidth: 720, margin: '0 auto' }}>
      <h1 className="page-title">⚙️ {t('settings.title')}</h1>
      <p className="page-sub">{t('settings.sub')}</p>

      <div className="card" style={{ marginBottom: 16 }}>
        <h2 style={{ marginTop: 0 }}>🎨 {t('settings.appearance')}</h2>

        <p className="muted" style={{ marginBottom: 6, fontSize: 14 }}>{t('common.language')}</p>
        <div className="seg seg-wrap">
          {LOCALES.map((l) => (
            <button key={l.code} className={locale === l.code ? 'active' : ''} onClick={() => setLocale(l.code)} aria-pressed={locale === l.code}>
              <LocaleFlag flag={l.flag} size={15} alt={l.native} /> {l.native}
            </button>
          ))}
        </div>

        <p className="muted" style={{ margin: '16px 0 6px', fontSize: 14 }}>{t('wizard.reopen')}</p>
        <button className="btn btn-sm" style={{ minHeight: 44 }} onClick={() => (window.location.href = (process.env.NEXT_PUBLIC_BASE_PATH || '') + '/onboarding')}>
          🧭 {t('wizard.reopen')}
        </button>

        <p className="muted" style={{ margin: '16px 0 6px', fontSize: 14 }}>{t('settings.themeTitle')}</p>
        <Seg
          value={settings.theme}
          options={[
            ['dark', '🌙 ' + t('common.dark')],
            ['light', '☀️ ' + t('common.light')],
            ['auto', '🌗 ' + t('settings.themeAuto')]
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

        <p className="muted" style={{ margin: '16px 0 6px', fontSize: 14 }}>{t('settings.reducedMotion')}</p>
        <button
          className={'switch' + (settings.reducedMotion ? ' on' : '')}
          role="switch"
          aria-checked={!!settings.reducedMotion}
          onClick={() => actions.setSetting && actions.setSetting('reducedMotion', !settings.reducedMotion)}
        >
          <span className="knob" aria-hidden="true" />
          <span className="switch-label">{settings.reducedMotion ? t('common.yes') : t('common.no')}</span>
        </button>
      </div>

      <div className="card" style={{ marginBottom: 16, borderColor: 'rgba(248,113,113,.4)' }}>
        <h2 style={{ marginTop: 0 }}>🗑 {t('settings.dataTitle')}</h2>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <button className="btn btn-sm" onClick={doExport} disabled={!ready}>
            ⬇️ {t('settings.exportBtn')}
          </button>
          <button className="btn btn-sm" onClick={() => fileRef.current && fileRef.current.click()} disabled={!ready}>
            ⬆️ {t('settings.importBtn')}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={(e) => e.target.files && doImport(e.target.files[0])}
          />
          <button className="btn btn-sm" data-testid="settings-reset-btn" style={{ borderColor: 'rgba(248,113,113,.5)', color: 'var(--danger)' }} onClick={doReset}>
            {t('settings.resetBtn')}
          </button>
        </div>
        {resetDone && <p className="chip ok" style={{ marginTop: 10 }}>{t('settings.resetDone')}</p>}
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>💡 {t('settings.aboutTitle')}</h2>
        <p className="muted" style={{ fontSize: 14 }}>{t('settings.aboutText')}</p>
        <p style={{ fontSize: 13.5, margin: 0 }}>
          {t('settings.author')}: <b>Dani-Devlop</b> · MIT License
        </p>
      </div>
    </div>
  )
}
