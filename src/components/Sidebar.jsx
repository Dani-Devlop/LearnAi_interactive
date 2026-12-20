'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useI18n } from '@/lib/i18n'
import { useProgress } from '@/lib/progress'
import { byOrder, LESSONS, LESSON_MAP, LIBRARIES, lockState, TOTAL_LESSONS, localizedTitle } from '@/lib/lesson-index'
import { useNativeTitles } from '@/lib/useTitles'

const TREE_KEY = 'learnai.sbTree'

/**
 * BUG-2 / F-1: sidebar with a full collapsible lesson tree.
 * - library rows expand/collapse (animated chevron), state persisted in localStorage
 * - two groups per library: beginner (🌱) and advanced (🚀) with lesson count badges
 * - lesson links show status: ✅ completed / 🔒 locked / ⭕ not started
 * - current lesson highlighted with an accent bar; its library auto-expands + scrolls into view
 * - search input filters lesson titles across all locales
 * - on mobile the same tree is the drawer: overlay + ESC + focus trap + scroll lock
 * - BUG-9: /learn, /learn/<lib> and /lesson/<id> of that lib share the same active group
 */

function readTreeState() {
  try {
    return JSON.parse(localStorage.getItem(TREE_KEY) || '{}')
  } catch {
    return {}
  }
}

function matchesQuery(lesson, q, locale, overrideTitle) {
  if (!q) return true
  const s = q.trim().toLowerCase()
  if (!s) return true
  // search across fa/en plus the active locale's native title (W-2) and the id
  const titles = new Set()
  for (const k of ['en', 'fa']) {
    const v = lesson.title[k]
    if (typeof v === 'string' && v) titles.add(v.toLowerCase())
  }
  if (overrideTitle) titles.add(String(overrideTitle).toLowerCase())
  titles.add(lesson.id.toLowerCase())
  for (const tv of titles) if (tv.includes(s)) return true
  return false
}

export default function Sidebar({ open, collapsed, onToggle, onClose }) {
  const pathname = usePathname()
  const { t, locale } = useI18n()
  const { p, ready } = useProgress()
  useNativeTitles(locale)
  const asideRef = useRef(null)

  const [tree, setTree] = useState({})
  const [query, setQuery] = useState('')

  // load persisted expand/collapse state (SSR-safe)
  useEffect(() => {
    setTree(readTreeState())
  }, [])

  const profile = p && p.profile
  const pythonUnlocked = !profile || profile.experience === 'none' || profile.experience === 'pro'

  // current lesson (when on /lesson/<id>)
  const currentLesson = useMemo(() => {
    if (!pathname.startsWith('/lesson/')) return null
    const id = decodeURIComponent(pathname.split('/')[2] || '')
    return LESSON_MAP[id] || null
  }, [pathname])

  // active group helper (BUG-9): /learn, /learn/<lib>, /lesson/<id of lib> are one group
  const isActiveGroup = (libId) => {
    if (libId) {
      if (pathname.startsWith('/learn/')) {
        const slug = decodeURIComponent(pathname.split('/')[2] || '')
        const lib = LIBRARIES.find((l) => l.slug === slug)
        return lib && lib.id === libId
      }
      if (currentLesson) return currentLesson.library === libId
      return false
    }
    return pathname === '/learn' || pathname.startsWith('/learn/')
  }

  // auto-expand the library of the current lesson + scroll it into view
  useEffect(() => {
    if (!currentLesson) return
    setTree((prev) => {
      if (prev[currentLesson.library]) return prev
      return { ...prev, [currentLesson.library]: true }
    })
    const t = setTimeout(() => {
      const el = asideRef.current && asideRef.current.querySelector('[data-current="true"]')
      if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center', behavior: 'smooth' })
    }, 250)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  // drawer behaviour: ESC to close + body scroll lock + focus trap
  useEffect(() => {
    if (!open) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose && onClose()
        return
      }
      if (e.key === 'Tab' && asideRef.current) {
        const nodes = asideRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
        )
        if (!nodes.length) return
        const list = Array.from(nodes).filter((n) => n.offsetParent !== null)
        if (!list.length) return
        const first = list[0]
        const last = list[list.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    const t = setTimeout(() => {
      const target = asideRef.current && asideRef.current.querySelector('input, a[href], button')
      target && target.focus && target.focus()
    }, 120)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      clearTimeout(t)
    }
  }, [open, onClose])

  const toggleLib = (id) => {
    setTree((prev) => {
      const next = { ...prev, [id]: !prev[id] }
      try {
        localStorage.setItem(TREE_KEY, JSON.stringify(next))
      } catch {}
      return next
    })
  }

  const statusOf = (lesson) => {
    if (ready && p && p.completed && p.completed[lesson.id]) return 'done'
    if (ready && p && lockState(lesson, p).locked) return 'locked'
    return 'open'
  }

  const navActive = (href) => {
    if (href === '/') return pathname === '/'
    if (href === '/learn') return isActiveGroup(null)
    return pathname.startsWith(href)
  }

  const q = query.trim()
  const searching = q.length > 0

  const Item = ({ href, icon, label, count, locked, onClick, current }) => (
    <Link
      href={href}
      onClick={onClick}
      className={'nav-item' + (navActive(href) ? ' active' : '') + (current ? ' current' : '')}
      title={label}
      aria-current={navActive(href) ? 'page' : undefined}
    >
      <span className="nav-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="nav-label">{label}</span>
      {locked ? (
        <span className="nav-lock" aria-hidden="true">🔒</span>
      ) : count ? (
        <span className="nav-count">{count}</span>
      ) : null}
    </Link>
  )

  const LessonLink = ({ lesson }) => {
    const st = statusOf(lesson)
    const isCurrent = currentLesson && currentLesson.id === lesson.id
    const icon = st === 'done' ? '✅' : st === 'locked' ? '🔒' : '⭕'
    const nat = localizedTitle(lesson, locale)
    return (
      <Link
        href={'/lesson/' + lesson.id}
        onClick={onClose}
        data-current={isCurrent ? 'true' : undefined}
        className={'tree-lesson' + (isCurrent ? ' current' : '') + (st === 'locked' ? ' locked' : '')}
        aria-current={isCurrent ? 'page' : undefined}
        title={nat}
      >
        <span className="tl-status" aria-hidden="true">
          {icon}
        </span>
        <span className="tl-title">{nat}</span>
      </Link>
    )
  }

  const LibTree = ({ lib }) => {
    const beg = byOrder(lib.id, 'beginner')
    const adv = byOrder(lib.id, 'advanced')
    const expanded = searching || !!tree[lib.id]
    const begVisible = beg.filter((l) => matchesQuery(l, q, locale, localizedTitle(l, locale)))
    const advVisible = adv.filter((l) => matchesQuery(l, q, locale, localizedTitle(l, locale)))
    if (searching && begVisible.length + advVisible.length === 0) return null
    const active = isActiveGroup(lib.id)
    const doneCount = ready && p ? [...beg, ...adv].filter((l) => p.completed && p.completed[l.id]).length : 0
    return (
      <div className={'tree-lib' + (active ? ' active' : '')}>
        <button
          className={'tree-lib-row' + (expanded ? ' expanded' : '')}
          onClick={() => toggleLib(lib.id)}
          aria-expanded={expanded}
        >
          <span className={'tree-chevron' + (expanded ? ' open' : '')} aria-hidden="true">
            ▸
          </span>
          <span className="nav-icon" aria-hidden="true">
            {lib.icon}
          </span>
          <span className="nav-label">{t('nav.' + lib.id)}</span>
          <span className="nav-count">
            {doneCount}/{beg.length + adv.length}
          </span>
        </button>
        {expanded && (
          <div className="tree-groups">
            {begVisible.length > 0 && (
              <>
                <div className="tree-group-title">
                  🌱 {t('learn.secBeginner')} <span className="tree-badge">{begVisible.length}</span>
                </div>
                {begVisible.map((l) => (
                  <LessonLink key={l.id} lesson={l} />
                ))}
              </>
            )}
            {advVisible.length > 0 && (
              <>
                <div className="tree-group-title">
                  🚀 {t('learn.secAdvanced')} <span className="tree-badge">{advVisible.length}</span>
                </div>
                {advVisible.map((l) => (
                  <LessonLink key={l.id} lesson={l} />
                ))}
              </>
            )}
          </div>
        )}
      </div>
    )
  }

  const libs = LIBRARIES.filter((l) => l.id !== 'python' || pythonUnlocked)

  return (
    <aside
      ref={asideRef}
      className={'sidebar' + (collapsed ? ' collapsed' : '') + (open ? ' open' : '')}
      aria-label={t('common.brand')}
    >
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

      {/* search/filter across all locales (BUG-2) */}
      <div className="tree-search">
        <input
          type="search"
          className="search-input"
          style={{ padding: '9px 12px', fontSize: 13.5 }}
          placeholder={t('tree.searchPh')}
          aria-label={t('tree.searchPh')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {searching && (
          <button className="tree-search-clear" onClick={() => setQuery('')} aria-label={t('common.close')}>
            ✕
          </button>
        )}
      </div>

      <div className="nav-group-title">
        <span>🏠</span>
        <span>{t('nav.main')}</span>
      </div>
      <Item href="/" icon="🏠" label={t('nav.home')} onClick={onClose} />
      <Item href="/learn" icon="🎯" label={t('nav.learn')} count={TOTAL_LESSONS} onClick={onClose} />
      <Item href="/dashboard" icon="📊" label={t('nav.dashboard')} onClick={onClose} />

      <div className="nav-group-title">
        <span>📚</span>
        <span>{t('nav.libraries')}</span>
      </div>
      {libs.map((l) => (
        <LibTree key={l.id} lib={l} />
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
