'use client'

import { useEffect, useState } from 'react'
import CodeRunner from '@/components/CodeRunner'
import { SAMPLES } from '@/lib/content'
import { useI18n } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'
import { useToasts } from '@/components/Toasts'
import { warmPackages } from '@/lib/pyodide'

const PKGS = ['numpy', 'pandas', 'matplotlib', 'scipy', 'scikit-learn']

export default function PlaygroundClient() {
  const { t, locale } = useI18n()
  const { p, ready, actions } = useProgress()
  const { push } = useToasts()
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [history, setHistory] = useState([])
  const [pkgReady, setPkgReady] = useState({})
  const [pkgBusy, setPkgBusy] = useState(null)

  useEffect(() => {
    const h = window.location.hash || ''
    if (h.startsWith('#code=')) {
      try {
        const c = decodeURIComponent(atob(h.slice(6)))
        if (c) setCode(c)
      } catch {}
    }
  }, [])

  const onResult = (res) => {
    setHistory((h) => [{ code: res.code || code, ok: res.ok, at: new Date().toLocaleTimeString() }, ...h].slice(0, 12))
  }

  const doShare = () => {
    const url = window.location.origin + window.location.pathname + '#code=' + btoa(encodeURIComponent(code))
    try {
      navigator.clipboard.writeText(url)
    } catch {}
    push({ kind: 'success', icon: '🔗', text: t('play.shareCopied') })
  }

  const doSave = () => {
    if (!code.trim()) return
    actions.saveCode({ id: 'code-' + Date.now(), name: name || 'code ' + new Date().toLocaleTimeString(), code, at: new Date().toISOString() })
    push({ kind: 'success', icon: '💾', text: t('common.saved') || t('common.done') })
    setName('')
  }

  const doExport = () => {
    const data = JSON.stringify({ app: 'learnai-playground', version: 1, current: code, codes: p ? p.savedCodes : [] }, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'learnai-playground.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const doImport = (file) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result))
        if (typeof data.current === 'string') setCode(data.current)
        if (Array.isArray(data.codes) && actions.saveCode) {
          for (const c of data.codes) if (c && c.code) actions.saveCode(c)
        }
      } catch {}
    }
    reader.readAsText(file)
  }

  const preload = async (pkg) => {
    setPkgBusy(pkg)
    try {
      await warmPackages([pkg === 'scikit-learn' ? 'sklearn' : pkg], () => {})
      setPkgReady((s) => ({ ...s, [pkg]: true }))
    } catch {}
    setPkgBusy(null)
  }

  return (
    <div className="page">
      <h1 className="page-title">🎮 {t('play.title')}</h1>
      <p className="page-sub">{t('play.sub')}</p>

      <div className="grid2" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <div>
          <CodeRunner initialCode={code || ''} height="420px" showSave onResult={onResult} onCodeChange={setCode} />
          <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              className="search-input"
              style={{ maxWidth: 220 }}
              placeholder={t('play.codeName')}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <button className="btn btn-sm" onClick={doSave} disabled={!ready}>
              💾 {t('play.saveCode')}
            </button>
            <button className="btn btn-sm" onClick={doShare}>
              🔗 {t('play.share')}
            </button>
            <button className="btn btn-sm" onClick={doExport}>
              ⬇️ {t('play.exportC')}
            </button>
            <label className="btn btn-sm" style={{ cursor: 'pointer' }}>
              ⬆️ {t('play.importC')}
              <input type="file" accept="application/json" style={{ display: 'none' }} onChange={(e) => e.target.files && doImport(e.target.files[0])} />
            </label>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card">
            <h3 style={{ marginTop: 0, fontSize: 16 }}>📦 {t('play.samples')}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {SAMPLES.map((s) => (
                <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ flex: 1, fontSize: 13.5 }}>{s.name[locale]}</span>
                  <button className="btn btn-sm" onClick={() => setCode(s.code)}>
                    {t('play.loadSample')}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginTop: 0, fontSize: 16 }}>🧰 {t('play.pkgTitle')}</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {PKGS.map((pkg) => (
                <button key={pkg} className="pkg-chip" onClick={() => preload(pkg)} disabled={!!pkgBusy}>
                  {pkg} {pkgReady[pkg] ? '✅' : pkgBusy === pkg ? '⏳' : ''}
                </button>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginTop: 0, fontSize: 16 }}>💾 {t('play.myCodes')}</h3>
            {!p || p.savedCodes.length === 0 ? (
              <p className="muted" style={{ fontSize: 13, margin: 0 }}>
                {t('play.empty')}
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {p.savedCodes.slice(0, 8).map((c) => (
                  <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ flex: 1, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {c.name}
                    </span>
                    <button className="btn btn-sm" onClick={() => setCode(c.code)}>
                      ▶
                    </button>
                    <button className="btn btn-sm btn-ghost" onClick={() => actions.deleteCode(c.id)}>
                      🗑
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card">
            <h3 style={{ marginTop: 0, fontSize: 16 }}>🕘 {t('play.history')}</h3>
            {history.length === 0 ? (
              <p className="muted" style={{ fontSize: 13, margin: 0 }}>
                {t('play.empty')}
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {history.map((h, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5 }}>
                    <span>{h.ok ? '✅' : '❌'}</span>
                    <code style={{ flex: 1, fontFamily: 'var(--font-mono)', direction: 'ltr', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {h.code.split('\n')[0]}
                    </code>
                    <span className="muted">{h.at}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
