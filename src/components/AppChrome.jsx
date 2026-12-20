'use client'

import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import { ConfettiLayer, InstallPrompt } from './Misc'
import { useI18n } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'

const NAV = [
  { href: '/', icon: '🏠', key: 'nav.home' },
  { href: '/learn', icon: '🎯', key: 'nav.learn' },
  { href: '/playground', icon: '🎮', key: 'nav.playground' },
  { href: '/challenges', icon: '🏆', key: 'nav.challenges' },
  { href: '/dashboard', icon: '📊', key: 'nav.dashboard' }
]

/**
 * BUG-9: /learn, /learn/<lib> and /lesson/<id> all belong to the same
 * active group, so bottom-nav + sidebar highlight stays on when browsing lessons.
 */
export function activeForNav(pathname, href) {
  if (href === '/') return pathname === '/'
  if (href === '/learn') return pathname === '/learn' || pathname.startsWith('/learn/') || pathname.startsWith('/lesson/')
  return pathname === href || pathname.startsWith(href + '/') || pathname.startsWith(href)
}

export default function AppChrome({ children }) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const { p } = useProgress()
  const { t, locale } = useI18n()

  /**
   * A-1: first visit to ANY route redirects to /onboarding (client guard).
   * localStorage flag `onboarding.v5` marks completed onboarding; the original
   * path is preserved in ?next= so the wizard can return the user where they
   * were heading. The guard is skipped on /onboarding itself and until the
   * first client render (avoids SSR mismatch).
   */
  const [guardReady, setGuardReady] = useState(false)
  useEffect(() => {
    let onboarded = null
    try {
      onboarded = localStorage.getItem('onboarding.v5')
    } catch {}
    setGuardReady(true)
    if (!onboarded && pathname !== '/onboarding') {
      router.replace('/onboarding?next=' + encodeURIComponent(pathname || '/'))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem('learnai.sidebar') === '1')
    } catch {}
  }, [])

  const toggleCollapsed = () => {
    setCollapsed((c) => {
      try {
        localStorage.setItem('learnai.sidebar', !c ? '1' : '0')
      } catch {}
      return !c
    })
  }

  useEffect(() => {
    if (!p) return
    const s = p.settings || {}
    const prefersLight = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
    const theme = s.theme === 'auto' ? (prefersLight ? 'light' : 'dark') : s.theme || 'dark'
    document.documentElement.dataset.theme = theme
    document.documentElement.classList.toggle('reduce-motion', !!s.reducedMotion)
    document.documentElement.classList.remove('fs-s', 'fs-m', 'fs-l')
    document.documentElement.classList.add('fs-' + (s.fontSize || 'm'))
  }, [p])

  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      const bp = process.env.NEXT_PUBLIC_BASE_PATH || ''
      navigator.serviceWorker.register(bp + '/sw.js').catch(() => {})
    }
  }, [])

  // v6 W-1: tell the Service Worker which locale is active so its title/body
  // chunks are precached (other locales stay on-demand, cached after first use).
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return
    const send = () => {
      try {
        navigator.serviceWorker.controller &&
          navigator.serviceWorker.controller.postMessage({ type: 'learnai:locale', locale })
      } catch {}
    }
    send()
    navigator.serviceWorker.ready.then((reg) => {
      try {
        reg.active && reg.active.postMessage({ type: 'learnai:locale', locale })
      } catch {}
    })
  }, [locale])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <div className={'shell' + (collapsed ? ' sb-collapsed' : '')}>
      {/* F-11: skip-to-content */}
      <a className="skip-link" href="#main">
        {t('common.skipToContent')}
      </a>
      <Sidebar open={mobileOpen} collapsed={collapsed} onToggle={toggleCollapsed} onClose={() => setMobileOpen(false)} />
      {mobileOpen && <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} aria-hidden="true" />}
      <div className="main-col">
        <Topbar onMenu={() => setMobileOpen(true)} />
        <main id="main" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {children}
        </main>
      </div>
      <nav className="bottom-nav" aria-label={t('nav.menu')}>
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={activeForNav(pathname, n.href) ? 'active' : ''}
            aria-current={activeForNav(pathname, n.href) ? 'page' : undefined}
          >
            <span className="ic" aria-hidden="true">
              {n.icon}
            </span>
            <span>{t(n.key)}</span>
          </Link>
        ))}
      </nav>
      <ConfettiLayer />
      <InstallPrompt />
    </div>
  )
}
