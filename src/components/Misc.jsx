'use client'

import { useEffect, useRef, useState } from 'react'
import { useI18n } from '@/lib/i18n'

export function fireConfetti() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('learnai:confetti'))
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
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [])

  return <div ref={ref} className="cursor-dot" aria-hidden="true" style={{ opacity: 0 }} />
}

export function OfflineBar() {
  const [offline, setOffline] = useState(false)
  const { t } = useI18n()

  useEffect(() => {
    const on = () => setOffline(false)
    const off = () => setOffline(true)
    window.addEventListener('online', on)
    window.addEventListener('offline', off)
    setOffline(typeof navigator !== 'undefined' && !navigator.onLine)
    return () => {
      window.removeEventListener('online', on)
      window.removeEventListener('offline', off)
    }
  }, [])

  if (!offline) return null
  return <div className="offline-bar">{t('common.offline')}</div>
}

export function InstallPrompt() {
  const [evt, setEvt] = useState(null)
  const { t } = useI18n()

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault()
      setEvt(e)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  if (!evt) return null
  return (
    <button
      className="btn btn-primary btn-sm"
      style={{ position: 'fixed', bottom: 20, insetInlineStart: 20, zIndex: 80 }}
      onClick={async () => {
        evt.prompt()
        setEvt(null)
      }}
    >
      ⬇️ {t('common.installApp')}
    </button>
  )
}
