'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { runPython, splitOutput, normalizeOutput } from '@/lib/pyodide'
import { useI18n } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'

const Editor = dynamic(() => import('./CodeMirrorInner'), {
  ssr: false,
  loading: () => <div style={{ padding: '14px', color: '#97a3c7', fontFamily: 'monospace', fontSize: 13 }}>...</div>
})

export default function CodeRunner({
  initialCode,
  height,
  storageKey,
  onResult,
  onCodeChange,
  showSave = false,
  saveId
}) {
  const { t } = useI18n()
  const { actions } = useProgress()
  const [code, setCodeState] = useState(initialCode || '')
  const [seg, setSeg] = useState(null)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('idle')
  const startedRef = useRef(false)

  const setCode = (v) => {
    setCodeState(v)
    if (onCodeChange) onCodeChange(v)
  }

  const doRun = async () => {
    setBusy(true)
    setSeg(null)
    setStatus('busy')
    const res = await runPython(code, {
      onStatus: (s) => setStatus(s),
      onStderr: () => {}
    })
    setSeg(splitOutput(res.output))
    setBusy(false)
    setStatus('ready')
    const hasPlot = segHasPlot(res.output)
    if (onResult) onResult({ ok: res.ok, output: res.output, error: res.error, hasPlot, code })
  }

  useEffect(() => {
    if (onCodeChange && code) onCodeChange(code)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const segHasPlot = (output) => String(output || '').includes('__PLOT__')

  const doReset = () => {
    setCode(initialCode || '')
    setSeg(null)
  }

  const doSave = () => {
    if (!actions.saveCode) return
    const id = saveId || 'code-' + Date.now()
    actions.saveCode({ id, name: (storageKey || 'code') + ' — ' + new Date().toLocaleString(), code, at: new Date().toISOString() })
  }

  const statusText = () => {
    if (busy) {
      if (String(status).startsWith('packages:')) return t('play.loadingPkgs')
      if (status === 'boot' || status === 'init') return t('play.loadingPy')
      return t('common.running')
    }
    if (status === 'ready') return t('play.ready')
    return ''
  }

  return (
    <div>
      <div className="code-wrap">
        <Editor value={code} onChange={setCode} height={height || '240px'} />
        <div className="code-toolbar">
          <button className="btn btn-primary btn-sm" onClick={doRun} disabled={busy} aria-label={t('common.run')}>
            {busy ? '⏳' : '▶'} {busy ? t('common.running') : t('common.run')}
          </button>
          <button className="btn btn-sm" onClick={doReset} disabled={busy} aria-label={t('common.reset')}>
            ↺ {t('common.reset')}
          </button>
          {showSave && (
            <button className="btn btn-sm" onClick={doSave} disabled={busy} aria-label={t('common.save')}>
              💾 {t('common.save')}
            </button>
          )}
          <span className="chip" style={{ marginInlineStart: 'auto' }}>
            <i className={'status-dot ' + (busy ? 'busy' : status === 'ready' ? 'on' : '')} />
            {statusText() || 'Python / Pyodide'}
          </span>
        </div>
      </div>

      {seg !== null && (
        <div className="output-box" aria-live="polite">
          {seg.length === 0 ? (
            <span className="output-empty">—</span>
          ) : (
            seg.map((s, i) =>
              s.type === 'plot' ? (
                <img key={i} className="plot-img" src={s.data} alt="chart" />
              ) : (
                <pre key={i}>{s.text}</pre>
              )
            )
          )}
        </div>
      )}
      {seg === null && <div className="output-box"><span className="output-empty">{t('play.runToSee')}</span></div>}
    </div>
  )
}

export { normalizeOutput }
