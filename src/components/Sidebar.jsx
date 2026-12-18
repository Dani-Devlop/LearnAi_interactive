'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useI18n } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'
import { byOrder, TOTAL_LESSONS } from '@/lib/content'

export default function Sidebar({ open, collapsed, onToggle, onClose }) {
  const pathname = usePathname()
  const { t } = useI18n()
  const { p } = useProgress()

  const profile = p && p.profile
  const pythonLocked = profile ? profile.experience !== 'none' : true

  const isActive = (route) => (route === '/' ? pathname === '/' : pathname.startsWith(route))

  const libs = [
    { id: 'python', slug: 'python-basics', icon: '📖', key: 'nav.python', locked: pythonLocked },
    { id: 'numpy', slug: 'numpy', icon: '🔢', key: 'nav.numpy', locked: false },
    { id: 'pandas', slug: 'pandas', icon: '🐼', key: 'nav.pandas', locked: false },
    { id: 'matplotlib', slug: 'matplotlib', icon: '📈', key: 'nav.matplotlib', locked: false }
  ]

  const Item = ({ href, icon, label, count, locked, onClick }) => (
    <Link href={href} onClick={onClick} className={'nav-item' + (isActive(href) ? ' active' : '')} title={label}>
      <span className="nav-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="nav-label">{label}</span>
      {locked ? <span className="nav-lock" aria-hidden="true">🔒</span> : count ? <span className="nav-count">{count}</span> : null}
    </Link>
  )

  return (
    <aside className={'sidebar' + (collapsed ? ' collapsed' : '') + (open ? ' open' : '')} aria-label={t('nav.menu')}>
      <button className="sidebar-toggle" onClick={onToggle} aria-label="collapse">
        {collapsed ? '»' : '«'}
      </button>
      <Link href="/" className="brand" onClick={onClose}>
        <span className="brand-logo">AI</span>
        <span className="brand-text">
          <span className="brand-name">Learn AI</span>
          <br />
          <span className="brand-sub">{t('common.tagline')}</span>
        </span>
      </Link>

      <div className="nav-group-title">
        <span>🏠</span>
        <span>{t('nav.main')}</span>
      </div>
      <Item href="/" icon="🏠" label={t('nav.home')} onClick={onClose} />
      <Item href="/dashboard" icon="📊" label={t('nav.dashboard')} onClick={onClose} />
      <Item href="/learn" icon="🎯" label={t('nav.learn')} count={TOTAL_LESSONS} onClick={onClose} />

      <div className="nav-group-title">
        <span>📚</span>
        <span>{t('nav.libraries')}</span>
      </div>
      {libs.map((l) => (
        <div key={l.id}>
          <Item
            href={'/learn/' + l.slug}
            icon={l.icon}
            label={t(l.key)}
            locked={l.locked}
            count={byOrder(l.id, 'beginner').length + byOrder(l.id, 'advanced').length}
            onClick={onClose}
          />
        </div>
      ))}

      <div className="nav-group-title">
        <span>🧰</span>
        <span>{t('nav.menu')}</span>
      </div>
      <Item href="/playground" icon="🎮" label={t('nav.playground')} onClick={onClose} />
      <Item href="/animations" icon="🎬" label={t('nav.animations')} onClick={onClose} />
      <Item href="/projects" icon="🏆" label={t('nav.projects')} onClick={onClose} />
      <Item href="/challenges" icon="🎯" label={t('nav.challenges')} onClick={onClose} />
      <Item href="/glossary" icon="📖" label={t('nav.glossary')} onClick={onClose} />
      <Item href="/settings" icon="⚙️" label={t('nav.settings')} onClick={onClose} />
    </aside>
  )
}
