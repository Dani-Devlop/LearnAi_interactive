'use client'

import { useMemo, useState } from 'react'
import { GLOSSARY } from '@/lib/content'
import { useI18n, usePageMeta } from '@/lib/i18n'

const LIB_COLORS = {
  general: 'var(--muted)',
  python: '#f59e0b',
  numpy: '#22d3ee',
  pandas: '#34d399',
  matplotlib: '#a78bfa',
  ml: '#f87171'
}

const PERSIAN_ORDER = ['آ', 'ا', 'ب', 'پ', 'ت', 'ث', 'ج', 'چ', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'ژ', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ک', 'گ', 'ل', 'م', 'ن', 'و', 'ه', 'ی']

function letterKey(term) {
  const c = (term || ' ').trim().charAt(0)
  return c === 'آ' ? 'ا' : c
}

/** F-7: glossary grouped by Persian alphabet letters, RTL-safe, with search */
export default function GlossaryPage() {
  const { t, locale } = useI18n()
  usePageMeta('glossary.title', 'glossary.sub')
  const [q, setQ] = useState('')

  const groups = useMemo(() => {
    const s = q.trim().toLowerCase()
    const items = GLOSSARY.filter((g) => {
      if (!s) return true
      return (
        g.term.en.toLowerCase().includes(s) ||
        g.term.fa.includes(q.trim()) ||
        g.term.ar.includes(q.trim()) ||
        g.def.fa.includes(q.trim()) ||
        g.def.en.toLowerCase().includes(s)
      )
    })
    const byLetter = new Map()
    for (const g of items) {
      const k = letterKey(g.term.fa)
      if (!byLetter.has(k)) byLetter.set(k, [])
      byLetter.get(k).push(g)
    }
    const keys = Array.from(byLetter.keys()).sort((a, b) => {
      const ia = PERSIAN_ORDER.indexOf(a)
      const ib = PERSIAN_ORDER.indexOf(b)
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib)
    })
    return keys.map((k) => ({ letter: k, items: byLetter.get(k) }))
  }, [q])

  const count = groups.reduce((a, g) => a + g.items.length, 0)

  return (
    <div className="page">
      <h1 className="page-title">📖 {t('glossary.title')}</h1>
      <p className="page-sub">{t('glossary.sub')}</p>

      <input
        className="search-input"
        placeholder={t('glossary.searchPh')}
        aria-label={t('glossary.searchPh')}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        style={{ maxWidth: 480, marginBottom: 24 }}
      />

      {count === 0 ? (
        <p className="muted">{t('glossary.noResults')}</p>
      ) : (
        groups.map((g) => (
          <section key={g.letter} className="glossary-letter">
            <h2 className="letter-head" aria-label={g.letter}>
              {g.letter}
            </h2>
            <div className="glossary-grid">
              {g.items.map((g2) => (
                <div className="card hover" key={g2.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <b style={{ fontSize: 15.5 }}>{g2.term[locale]}</b>
                    <span className="chip" style={{ color: LIB_COLORS[g2.lib] || 'var(--muted)', borderColor: LIB_COLORS[g2.lib] || 'var(--muted)' }}>
                      {g2.lib}
                    </span>
                  </div>
                  <p className="muted" style={{ fontSize: 13.5, margin: '8px 0 0' }}>
                    {g2.def[locale]}
                  </p>
                  <p style={{ fontSize: 12, margin: '6px 0 0', color: 'var(--accent)', direction: 'ltr', textAlign: 'start' }}>{g2.term.en}</p>
                </div>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  )
}
