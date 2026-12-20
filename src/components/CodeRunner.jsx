'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { runPython, splitOutput, normalizeOutput, onPyodideStatus, preloadPyodide } from '@/lib/pyodide'
import { useI18n } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'

const Editor = dynamic(() => import('./CodeMirrorInner'), {
  ssr: false,
  loading: () => <div style={{ padding: '14px', color: '#97a3c7', fontFamily: 'monospace', fontSize: 13 }}>...</div>
})

/**
 * BUG-3: run button is disabled (with a loading state) until Pyodide is ready;
 * Pyodide boot is pre-triggered on mount so runs (and offline runs) are instant later.
 * Empty content shows a visible placeholder; editor always dir="ltr" with line numbers.
 */
export default function CodeRunner({
  initialCode,
  height,
  minHeight = '320px',
  maxHeight,
  fitContent,
  storageKey,
  onResult,
  onCodeChange,
  showSave = false,
  saveId,
  placeholder,
  afterToolbar
}) {
  const { t } = useI18n()
  const { actions } = useProgress()
  const [code, setCodeState] = useState(initialCode || '')
  const [seg, setSeg] = useState(null)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('idle')
  const [pyReady, setPyReady] = useState(false)
  const startedRef = useRef(false)
  const busyRef = useRef(false)
  const lastInitRef = useRef(initialCode || '')

  // V-6: the parent may load new code (ready-made samples, saved codes,
  // #code= hash). Sync the editor when initialCode changes externally —
  // typing flows through onCodeChange so parent and editor stay equal and
  // this effect only fires for real external loads.
  useEffect(() => {
    const v = initialCode || ''
    if (v !== lastInitRef.current) {
      lastInitRef.current = v
      setCodeState(v)
    }
  }, [initialCode])

  // BUG-3: preload Pyodide and gate the Run button on readiness
  useEffect(() => {
    const off = onPyodideStatus((s) => {
      setPyReady(s === 'ready')
      if (!busyRef.current) setStatus(s === 'ready' ? s : s)
    })
    preloadPyodide()
    return () => {
      off()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const setCode = (v) => {
    setCodeState(v)
    if (onCodeChange) onCodeChange(v)
  }

  const doRun = async () => {
    setBusy(true)
    busyRef.current = true
    setSeg(null)
    setStatus('busy')
    const res = await runPython(code, {
      onStatus: (s) => setStatus(s),
      onStderr: () => {}
    })
    setSeg(splitOutput(res.output))
    setBusy(false)
    busyRef.current = false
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

  const booting = !pyReady
  const statusText = () => {
    if (booting && !busy) return t('play.loadingPy')
    if (busy) {
      if (String(status).startsWith('packages:')) return t('play.loadingPkgs')
      if (status === 'boot' || status === 'init') return t('play.loadingPy')
      return t('common.running')
    }
    if (status === 'ready') return t('play.ready')
    return 'Python / Pyodide'
  }

  return (
    <div>
      <div className="code-wrap" data-testid="code-editor">
        <Editor
          value={code}
          onChange={setCode}
          height={height || (fitContent ? undefined : '240px')}
          minHeight={minHeight}
          maxHeight={maxHeight}
          fitContent={fitContent}
          placeholder={placeholder || '# python'}
          ariaLabel={t('common.codeEditor')}
        />
        <div className="code-toolbar">
          <button
            className="btn btn-primary btn-sm"
            onClick={doRun}
            disabled={busy || booting}
            aria-label={t('common.run')}
            data-testid="run-button"
          >
            {busy ? '⏳' : booting ? '⏳' : '▶'} {busy ? t('common.running') : booting ? t('play.loadingPy') : t('common.run')}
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
            <i className={'status-dot ' + (busy || booting ? 'busy' : status === 'ready' ? 'on' : '')} />
            {statusText()}
          </span>
        </div>
        {afterToolbar}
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
      {seg === null && (
        <div className="output-box">
          <span className="output-empty">{booting ? t('play.loadingPy') : t('play.runToSee')}</span>
        </div>
      )}
    </div>
  )
}

export { normalizeOutput }
