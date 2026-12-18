'use client'

import { useState } from 'react'
import { GLOSSARY } from '@/lib/content'
import { useI18n } from '@/lib/i18n'

const LIB_COLORS = {
  general: 'var(--muted)',
  python: '#f59e0b',
  numpy: '#22d3ee',
  pandas: '#34d399',
  matplotlib: '#a78bfa',
  ml: '#f87171'
}

export default function GlossaryPage() {
  const { t, locale } = useI18n()
  const [q, setQ] = useState('')

  const items = GLOSSARY.filter((g) => {
    if (!q.trim()) return true
    const s = q.trim().toLowerCase()
    return (
      g.term.en.toLowerCase().includes(s) ||
      g.term.fa.includes(q.trim()) ||
      g.term.ar.includes(q.trim()) ||
      g.def.fa.includes(q.trim()) ||
      g.def.en.toLowerCase().includes(s)
    )
  })

  return (
    <div className="page">
      <h1 className="page-title">📖 {t('glossary.title')}</h1>
      <p className="page-sub">{t('glossary.sub')}</p>

      <input
        className="search-input"
        placeholder={t('glossary.searchPh')}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        style={{ maxWidth: 480, marginBottom: 24 }}
      />

      {items.length === 0 ? (
        <p className="muted">{t('glossary.noResults')}</p>
      ) : (
        <div className="glossary-grid">
          {items.map((g) => (
            <div className="card hover" key={g.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <b style={{ fontSize: 15.5 }}>{g.term[locale]}</b>
                <span className="chip" style={{ color: LIB_COLORS[g.lib] || 'var(--muted)', borderColor: LIB_COLORS[g.lib] || 'var(--muted)' }}>
                  {g.lib}
                </span>
              </div>
              <p className="muted" style={{ fontSize: 13.5, margin: '8px 0 0' }}>
                {g.def[locale]}
              </p>
              <p style={{ fontSize: 12, margin: '6px 0 0', color: 'var(--accent)', direction: 'ltr', textAlign: 'start' }}>{g.term.en}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
