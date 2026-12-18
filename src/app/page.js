'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useI18n } from '@/lib/i18n'
import { TOTAL_LESSONS, ANIMATIONS } from '@/lib/content'
import Hero3D from '@/components/Hero3D'

export default function Landing() {
  const { t } = useI18n()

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
        <Hero3D />
        <div className="hero-content">
          <motion.span
            className="hero-badge"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            ⚡ {t('landing.heroBadge')}
          </motion.span>
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {t('landing.heroTitle1')}
            <br />
            <span className="grad-text">{t('landing.heroTitle2')}</span>
          </motion.h1>
          <motion.p className="hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.25 }}>
            {t('landing.heroSub')}
          </motion.p>
          <motion.div className="hero-ctas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.35 }}>
            <Link className="btn btn-primary" href="/onboarding">
              🚀 {t('landing.ctaStart')}
            </Link>
            <Link className="btn" href="/playground">
              🎮 {t('landing.ctaPlayground')}
            </Link>
          </motion.div>
          <motion.div className="hero-chips" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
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
          </motion.div>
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
              <h3 style={{ margin: '10px 0 6px' }}>{t('nav.' + lib.slug === 'nav.numpy' ? 'nav.numpy' : 'nav.' + lib.slug)}</h3>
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
              <h3 style={{ margin: '8px 0 6px', fontSize: 17 }}>{t('landing.' + title)}</h3>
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
