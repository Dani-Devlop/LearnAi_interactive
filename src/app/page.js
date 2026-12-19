'use client'

import Link from 'next/link'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useI18n, usePageMeta } from '@/lib/i18n'
import { TOTAL_LESSONS, ANIMATIONS } from '@/lib/content'

// three.js is heavy — lazy-load the 3D hero so it never blocks first paint
const Hero3D = dynamic(() => import('@/components/Hero3D'), {
  ssr: false,
  loading: () => <div className="hero-canvas hero-canvas-fallback" aria-hidden="true" />
})

export default function Landing() {
  const { t } = useI18n()
  usePageMeta('landing.heroTitle1', 'landing.heroSub')
  // perf: three.js is skipped entirely on small viewports (the canvas is hidden
  // there, so downloading/parsing ~700KB would only burn main-thread time)
  const [isDesktop, setIsDesktop] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 901px)')
    const apply = () => setIsDesktop(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  const features = [
    ['featOfflineT', 'featOfflineD', '📶'],
    ['featCodeT', 'featCodeD', '🐍'],
    ['featGameT', 'featGameD', '🔥'],
    ['featI18nT', 'featI18nD', '🌐'],
    ['featAnimT', 'featAnimD', '🎬'],
    ['featAgesT', 'featAgesD', '🧑‍🤝‍🧑']
  ]

  const libs = [
    { slug: 'numpy', icon: '🔢', n: 15, d: 'Arrays, broadcasting, vectorization, Monte-Carlo' },
    { slug: 'pandas', icon: '🐼', n: 15, d: 'DataFrames, groupby, merge, pivot, real projects' },
    { slug: 'matplotlib', icon: '📈', n: 12, d: 'Line, bar, scatter, histogram, 3D, dashboard' }
  ]

  return (
    <div>
      <section className="hero">
        {isDesktop && <Hero3D />}
        <div className="hero-content">
          <span className="hero-badge hero-in d0">
            ⚡ {t('landing.heroBadge')}
          </span>
          <h1 className="hero-title hero-in d1">
            {t('landing.heroTitle1')}
            <br />
            <span className="grad-text">{t('landing.heroTitle2')}</span>
          </h1>
          <p className="hero-sub hero-in d2">
            {t('landing.heroSub')}
          </p>
          <div className="hero-ctas hero-in d3">
            <Link className="btn btn-primary" href="/onboarding">
              🚀 {t('landing.ctaStart')}
            </Link>
            <Link className="btn" href="/playground">
              🎮 {t('landing.ctaPlayground')}
            </Link>
          </div>
          <div className="hero-chips hero-in d4">
            <div className="hero-stat">
              <b>{TOTAL_LESSONS}</b>
              <span>{t('landing.statsLessons')}</span>
            </div>
            <div className="hero-stat">
              <b>{ANIMATIONS.length}</b>
              <span>{t('landing.statsAnims')}</span>
            </div>
            <div className="hero-stat">
              <b>3</b>
              <span>{t('landing.statsLangs')}</span>
            </div>
            <div className="hero-stat">
              <b>100%</b>
              <span>{t('landing.statsOffline')}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="page" style={{ paddingBottom: 0 }}>
        <h2 className="section-title" style={{ textAlign: 'center' }}>
          ✨ {t('landing.libTitle')}
        </h2>
        <p className="page-sub" style={{ textAlign: 'center' }}>
          {t('landing.libSub')}
        </p>
        <div className="grid3">
          {libs.map((lib, i) => (
            <motion.div
              key={lib.slug}
              className="card hover"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div style={{ fontSize: 34 }} aria-hidden="true">
                {lib.icon}
              </div>
              <h2 style={{ margin: '10px 0 6px' }}>{t('nav.' + lib.slug === 'nav.numpy' ? 'nav.numpy' : 'nav.' + lib.slug)}</h2>
              <p className="muted" style={{ fontSize: 14, margin: '0 0 14px' }}>
                {lib.d}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="chip info">
                  {lib.n} {t('common.lessons')}
                </span>
                <Link className="btn btn-sm" href={'/learn/' + lib.slug}>
                  {t('common.open')} →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <h2 className="section-title" style={{ textAlign: 'center' }}>
          🧩 چرا این پلتفرم؟
        </h2>
        <div className="grid3">
          {features.map(([title, desc, icon], i) => (
            <motion.div
              key={title}
              className="card hover"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <div style={{ fontSize: 28 }} aria-hidden="true">
                {icon}
              </div>
              <h2 style={{ margin: '8px 0 6px', fontSize: 17 }}>{t('landing.' + title)}</h2>
              <p className="muted" style={{ fontSize: 14, margin: 0 }}>
                {t('landing.' + desc)}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="card" style={{ marginTop: 30, textAlign: 'center', background: 'var(--grad-soft)', borderColor: 'rgba(99,102,241,.4)' }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: 16 }}>🌱 {t('landing.agesLine')}</p>
        </div>
      </div>

      <footer className="site-footer">
        <p style={{ margin: '0 0 4px' }}>{t('landing.footer')}</p>
        <p style={{ margin: 0, fontSize: 12.5 }}>
          {t('landing.footerLicense')} · v1.0.0
        </p>
      </footer>
    </div>
  )
}
