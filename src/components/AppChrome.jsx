'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import { ConfettiLayer, CursorDot, OfflineBar, InstallPrompt } from './Misc'
import { useI18n } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'

const NAV = [
  { href: '/', icon: '🏠', key: 'nav.home' },
  { href: '/learn', icon: '🎯', key: 'nav.learn' },
  { href: '/playground', icon: '🎮', key: 'nav.playground' },
  { href: '/challenges', icon: '🏆', key: 'nav.challenges' },
  { href: '/dashboard', icon: '📊', key: 'nav.dashboard' }
]

export default function AppChrome({ children }) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const { p } = useProgress()
  const { t } = useI18n()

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
    document.documentElement.dataset.theme = s.theme || 'dark'
    document.documentElement.classList.remove('fs-s', 'fs-m', 'fs-l')
    document.documentElement.classList.add('fs-' + (s.fontSize || 'm'))
  }, [p])

  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      const bp = process.env.NEXT_PUBLIC_BASE_PATH || ''
      navigator.serviceWorker.register(bp + '/sw.js').catch(() => {})
    }
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <div className={'shell' + (collapsed ? ' sb-collapsed' : '')}>
      <Sidebar open={mobileOpen} collapsed={collapsed} onToggle={toggleCollapsed} onClose={() => setMobileOpen(false)} />
      {mobileOpen && <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />}
      <div className="main-col">
        <Topbar onMenu={() => setMobileOpen(true)} />
        <main id="main" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {children}
        </main>
      </div>
      <nav className="bottom-nav" aria-label={t('nav.menu')}>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className={n.href === '/' ? (pathname === '/' ? 'active' : '') : pathname.startsWith(n.href) ? 'active' : ''}>
            <span className="ic" aria-hidden="true">
              {n.icon}
            </span>
            <span>{t(n.key)}</span>
          </Link>
        ))}
      </nav>
      <OfflineBar />
      <ConfettiLayer />
      <CursorDot />
      <InstallPrompt />
    </div>
  )
}
