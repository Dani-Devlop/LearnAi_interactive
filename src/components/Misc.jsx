'use client'

import { useEffect, useRef, useState } from 'react'
import { useI18n } from '@/lib/i18n'

export function fireConfetti() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('learnai:confetti'))
}

function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  try {
    if (document.documentElement.classList.contains('reduce-motion')) return true
  } catch {}
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
}

export function ConfettiLayer() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let parts = []
    let raf = null
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)
    const colors = ['#6366f1', '#8b5cf6', '#22d3ee', '#34d399', '#fbbf24', '#f87171']
    const onFire = () => {
      // F-4: respect prefers-reduced-motion / user reduced-motion setting
      if (prefersReducedMotion()) return
      for (let i = 0; i < 150; i++) {
        parts.push({
          x: Math.random() * canvas.width,
          y: -20 - Math.random() * canvas.height * 0.35,
          w: 6 + Math.random() * 6,
          h: 8 + Math.random() * 8,
          c: colors[i % colors.length],
          vy: 2 + Math.random() * 3.5,
          vx: -1.6 + Math.random() * 3.2,
          rot: Math.random() * Math.PI,
          vr: -0.12 + Math.random() * 0.24
        })
      }
      if (!raf) loop()
    }
    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      parts = parts.filter((pt) => pt.y < canvas.height + 30)
      for (const pt of parts) {
        pt.y += pt.vy
        pt.x += pt.vx
        pt.rot += pt.vr
        ctx.save()
        ctx.translate(pt.x, pt.y)
        ctx.rotate(pt.rot)
        ctx.fillStyle = pt.c
        ctx.fillRect(-pt.w / 2, -pt.h / 2, pt.w, pt.h)
        ctx.restore()
      }
      raf = parts.length ? requestAnimationFrame(loop) : null
      if (!parts.length) ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    window.addEventListener('learnai:confetti', onFire)
    return () => {
      window.removeEventListener('learnai:confetti', onFire)
      window.removeEventListener('resize', resize)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return <canvas ref={ref} className="confetti-canvas" aria-hidden="true" />
}

export function CursorDot() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) return
    const move = (e) => {
      el.style.left = e.clientX + 'px'
      el.style.top = e.clientY + 'px'
      el.style.opacity = '1'
    }
    const leave = () => {
      el.style.opacity = '0'
    }
    window.addEventListener('mousemove', move)
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseleave', leave)
    }
  }, [])

  return <div ref={ref} className="cursor-dot" aria-hidden="true" style={{ opacity: 0 }} />
}

const DISMISS_KEY = 'learnai.installDismissed'

/**
 * BUG-5: floating install button must sit ABOVE the bottom navigation
 * (never covering خانه / مسیر یادگیری labels), on the inline-end edge,
 * with a dismiss X persisted in localStorage and auto-hide once installed.
 */
export function InstallPrompt() {
  const [evt, setEvt] = useState(null)
  const [dismissed, setDismissed] = useState(true) // hidden until we know
  const [installed, setInstalled] = useState(false)
  const { t } = useI18n()

  useEffect(() => {
    try {
      if (localStorage.getItem(DISMISS_KEY) === '1') {
        setDismissed(true)
      } else {
        setDismissed(false)
      }
    } catch {}
    const standalone =
      window.matchMedia && window.matchMedia('(display-mode: standalone)').matches
    if (standalone) setInstalled(true)
    const onInstalled = () => {
      setInstalled(true)
      try {
        localStorage.setItem(DISMISS_KEY, '1')
      } catch {}
    }
    window.addEventListener('appinstalled', onInstalled)
    // test hook used by scripts/smoke.mjs to measure the real bbox
    const onTest = () => setEvt({ __test: true, prompt: () => {} })
    window.addEventListener('learnai:test-install', onTest)
    const handler = (e) => {
      e.preventDefault()
      setEvt(e)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => {
      window.removeEventListener('appinstalled', onInstalled)
      window.removeEventListener('learnai:test-install', onTest)
      window.removeEventListener('beforeinstallprompt', handler)
    }
  }, [])

  const doDismiss = () => {
    setDismissed(true)
    try {
      localStorage.setItem(DISMISS_KEY, '1')
    } catch {}
  }

  if (!evt || dismissed || installed) return null

  return (
    <div className="install-float" role="region" aria-label={t('common.installApp')}>
      <button
        className="btn btn-primary btn-sm install-btn"
        data-testid="install-button"
        onClick={async () => {
          if (evt.prompt) evt.prompt()
          setEvt(null)
        }}
      >
        ⬇️ {t('common.installApp')}
      </button>
      <button className="install-x" onClick={doDismiss} aria-label={t('common.close')} title={t('common.close')}>
        ✕
      </button>
    </div>
  )
}
