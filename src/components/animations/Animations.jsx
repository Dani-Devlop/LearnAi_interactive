'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useI18n } from '@/lib/i18n'

function useAnim(maxSteps) {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  useEffect(() => {
    if (!playing) return undefined
    const iv = setInterval(() => {
      setStep((s) => {
        if (s >= maxSteps) {
          setPlaying(false)
          return s
        }
        return s + 1
      })
    }, 900 / speed)
    return () => clearInterval(iv)
  }, [playing, speed, maxSteps])
  return {
    step,
    setStep,
    playing,
    setPlaying,
    speed,
    setSpeed,
    replay: () => {
      setStep(0)
      setPlaying(true)
    }
  }
}

function Shell({ a, maxSteps, children, caption }) {
  const { t } = useI18n()
  return (
    <div>
      <div className="anim-stage">{children}</div>
      <div className="anim-controls">
        <button className="btn btn-sm" onClick={() => a.setPlaying(!a.playing)} aria-label={a.playing ? t('anim.pause') : t('anim.play')}>
          {a.playing ? '⏸ ' + t('anim.pause') : '▶ ' + t('anim.play')}
        </button>
        <button className="btn btn-sm" onClick={a.replay} aria-label={t('anim.replay')}>
          🔄 {t('anim.replay')}
        </button>
        <div className="seg" aria-label={t('anim.speed')}>
          {[0.5, 1, 2].map((s) => (
            <button key={s} className={a.speed === s ? 'active' : ''} onClick={() => a.setSpeed(s)}>
              {s}x
            </button>
          ))}
        </div>
        <button className="btn btn-sm btn-ghost" onClick={() => a.setStep(Math.max(0, a.step - 1))}>
          ⏪
        </button>
        <button className="btn btn-sm btn-ghost" onClick={() => a.setStep(Math.min(maxSteps, a.step + 1))}>
          ⏩
        </button>
        <span className="chip">
          {a.step}/{maxSteps}
        </span>
      </div>
      {caption && <div className="anim-caption">{caption}</div>}
    </div>
  )
}

const listVals = [1, 2, 3, 4, 5]

function ArrayCreateAnim() {
  const a = useAnim(2)
  const cap = {
    fa: 'لیست پایتون → np.array: مقادیر در یک قالب یکنواخت آرایه نشسته‌اند تا عملیات ریاضی سریع شود',
    en: 'python list -> np.array: values move into a uniform array so math gets fast',
    ar: 'قائمة بايثون -> np.array: القيم تدخل مصفوفة موحدة لتصبح العمليات أسرع'
  }
  const { locale } = useI18n()
  return (
    <Shell a={a} maxSteps={2} caption={cap[locale]}>
      <div className="anim-row" style={{ alignItems: 'center' }}>
        {a.step === 0 &&
          listVals.map((v, i) => (
            <motion.span key={i} className="cell" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.08 }}>
              {v}
            </motion.span>
          ))}
        {a.step === 0 && <span className="chip">python list</span>}
      </div>
      {a.step >= 1 && (
        <div>
          <motion.div className="chip info" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginBottom: 12, direction: 'ltr', display: 'inline-flex' }}>
            np.array([1, 2, 3, 4, 5])
          </motion.div>
          <motion.div className="anim-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {listVals.map((v, i) => (
              <motion.span key={i} className="cell good" layout initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ delay: i * 0.07 }}>
                {v}
              </motion.span>
            ))}
            <span className="chip ok">numpy ndarray</span>
          </motion.div>
        </div>
      )}
    </Shell>
  )
}

const rVals = Array.from({ length: 12 }, (_, i) => i)

function ReshapeAnim() {
  const a = useAnim(2)
  const cap = {
    fa: 'reshape(3,4): همان ۱۲ عنصر، فقط قالب عوض می‌شود؛ نه عددی جابه‌جا می‌شود نه داده‌ای از دست می‌رود',
    en: 'reshape(3,4): the same 12 elements, only the shape changes',
    ar: 'reshape(3,4): العناصر نفسها 12 لكن الشكل يتغير فقط'
  }
  const { locale } = useI18n()
  const two = a.step >= 1
  return (
    <Shell a={a} maxSteps={2} caption={cap[locale]}>
      <div
        className="anim-grid"
        style={{ gridTemplateColumns: two ? 'repeat(4, 44px)' : 'repeat(6, 44px)' }}
      >
        {rVals.map((v) => (
          <motion.span key={v} className="cell hl" layout transition={{ type: 'spring', stiffness: 260, damping: 24 }}>
            {v}
          </motion.span>
        ))}
      </div>
      <div style={{ marginTop: 12, direction: 'ltr' }}>
        <span className="chip">{two ? 'shape (3, 4)' : 'shape (12,)'}</span>
      </div>
    </Shell>
  )
}

function BroadcastingAnim() {
  const a = useAnim(3)
  const cap = {
    fa: 'broadcasting: ستون (3,1) و سطر (1,4) مثل کاغذ شفاف روی هم می‌افتند و نتیجه (3,4) می‌شود',
    en: 'broadcasting: column (3,1) and row (1,4) combine into (3,4)',
    ar: 'broadcasting: عمود (3,1) وسطر (1,4) ينتجان (3,4)'
  }
  const { locale } = useI18n()
  const col = [100, 200, 300]
  const row = [1, 2, 3, 4]
  return (
    <Shell a={a} maxSteps={3} caption={cap[locale]}>
      <div style={{ display: 'flex', gap: 26, justifyContent: 'center', flexWrap: 'wrap', direction: 'ltr' }}>
        <div className="anim-grid" style={{ gridTemplateColumns: '44px' }}>
          {col.map((v) => (
            <span key={v} className="cell">
              {v}
            </span>
          ))}
        </div>
        <div style={{ alignSelf: 'center', fontSize: 22 }}>+</div>
        <div className="anim-row">
          {row.map((v) => (
            <span key={v} className="cell">
              {v}
            </span>
          ))}
        </div>
        <div style={{ alignSelf: 'center', fontSize: 22 }}>=</div>
        <div className="anim-grid" style={{ gridTemplateColumns: 'repeat(4, 44px)' }}>
          {col.map((c, ri) =>
            row.map((r, ci) => (
              <motion.span
                key={ri + '-' + ci}
                className="cell good"
                initial={{ scale: 0, opacity: 0 }}
                animate={a.step > ri ? { scale: 1, opacity: 1 } : { scale: 0.4, opacity: 0.15 }}
              >
                {c + r}
              </motion.span>
            ))
          )}
        </div>
      </div>
    </Shell>
  )
}

const idxVals = [10, 20, 30, 40, 50, 60, 70, 80]

function IndexingAnim() {
  const a = useAnim(2)
  const cap = {
    fa: 'indexing: با یک عدد به خانه‌ی دلخواه می‌رسی؛ a[2] یعنی خانه‌ی شماره ۲ (از صفر بشمار!)',
    en: 'indexing: pick a single cell; a[2] is cell number 2 (count from zero!)',
    ar: 'الفهرسة: اختر خلية واحدة؛ a[2] هي الخلية رقم 2 (العد من الصفر)'
  }
  const { locale } = useI18n()
  return (
    <Shell a={a} maxSteps={2} caption={cap[locale]}>
      <div className="anim-row">
        {idxVals.map((v, i) => (
          <motion.span
            key={i}
            className={'cell ' + (a.step >= 1 && i === 2 ? 'hl' : '') + (a.step >= 2 && i === 5 ? ' good' : '')}
            animate={{ scale: (a.step >= 1 && i === 2) || (a.step >= 2 && i === 5) ? 1.18 : 1 }}
          >
            {v}
          </motion.span>
        ))}
      </div>
      <div style={{ marginTop: 12, direction: 'ltr', display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
        {a.step >= 1 && <span className="chip info">a[2] = 30</span>}
        {a.step >= 2 && <span className="chip ok">a[5] = 60</span>}
      </div>
    </Shell>
  )
}

function SlicingAnim() {
  const a = useAnim(2)
  const cap = {
    fa: 'slicing: a[2:6] یعنی از خانه ۲ تا قبل از ۶؛ خانه‌های بیرون برش کم‌رنگ می‌شوند',
    en: 'slicing: a[2:6] takes cells 2 to 5; the rest fades out',
    ar: 'التقطيع: a[2:6] يأخذ الخلايا من 2 إلى 5 والبقية تبهت'
  }
  const { locale } = useI18n()
  return (
    <Shell a={a} maxSteps={2} caption={cap[locale]}>
      <div className="anim-row">
        {idxVals.map((v, i) => (
          <span key={i} className={'cell ' + (a.step >= 1 ? (i >= 2 && i < 6 ? 'hl' : 'dim') : '')}>
            {v}
          </span>
        ))}
      </div>
      {a.step >= 1 && (
        <div style={{ marginTop: 12, direction: 'ltr' }}>
          <span className="chip ok">a[2:6] = [30 40 50 60]</span>
        </div>
      )}
    </Shell>
  )
}

const people = [
  { n: 'علی', a: 25 },
  { n: 'سارا', a: 16 },
  { n: 'رضا', a: 32 },
  { n: 'مریم', a: 14 },
  { n: 'حسین', a: 19 }
]

function FilterRowsAnim() {
  const a = useAnim(2)
  const cap = {
    fa: 'فیلتر df[df.age >= 18]: ردیف‌هایی که شرط را رد نمی‌کنند از نتیجه حذف می‌شوند',
    en: 'filter df[df.age >= 18]: rows failing the condition drop out of the result',
    ar: 'التصفية df[df.age >= 18]: الصفوف التي لا تحقق الشرط تخرج من النتيجة'
  }
  const { locale } = useI18n()
  return (
    <Shell a={a} maxSteps={2} caption={cap[locale]}>
      <table className="mini-table">
        <thead>
          <tr>
            <th>name</th>
            <th>age</th>
          </tr>
        </thead>
        <tbody>
          {people.map((row, i) => {
            const keep = row.a >= 18
            const hide = a.step >= 1 && !keep
            const mark = a.step >= 2 && keep
            return (
              <motion.tr
                key={i}
                animate={{ opacity: hide ? 0.12 : 1 }}
                style={mark ? { background: 'rgba(52,211,153,.15)' } : undefined}
              >
                <td>{row.n}</td>
                <td>{row.a}</td>
              </motion.tr>
            )
          })}
        </tbody>
      </table>
      {a.step >= 2 && <div className="chip ok" style={{ marginTop: 12 }}>3 rows kept</div>}
    </Shell>
  )
}

const sales = [
  { n: 'علی', c: 'تهران', v: 120 },
  { n: 'سارا', c: 'شیراز', v: 90 },
  { n: 'رضا', c: 'تهران', v: 60 },
  { n: 'مریم', c: 'شیراز', v: 75 },
  { n: 'حسین', c: 'مشهد', v: 110 },
  { n: 'زهرا', c: 'مشهد', v: 45 }
]

function GroupbyRowsAnim() {
  const a = useAnim(3)
  const cap = {
    fa: 'groupby: اول ردیف‌ها به گروه شهر می‌روند، بعد sum روی هر گروه اجرا می‌شود',
    en: 'groupby: rows first fly to their city group, then sum runs per group',
    ar: 'groupby: تذهيب الصفوف إلى مجموعات المدن ثم جمع كل مجموعة'
  }
  const { locale } = useI18n()
  const groups = ['تهران', 'شیراز', 'مشهد']
  const color = { تهران: '#6366f1', شیراز: '#34d399', مشهد: '#fbbf24' }
  const sums = groups.map((g) => sales.filter((s) => s.c === g).reduce((x, y) => x + y.v, 0))
  return (
    <Shell a={a} maxSteps={3} caption={cap[locale]}>
      {a.step === 0 && (
        <table className="mini-table">
          <thead>
            <tr><th>name</th><th>city</th><th>value</th></tr>
          </thead>
          <tbody>
            {sales.map((s, i) => (
              <tr key={i}><td>{s.n}</td><td>{s.c}</td><td>{s.v}</td></tr>
            ))}
          </tbody>
        </table>
      )}
      {a.step >= 1 && (
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          {groups.map((g, gi) => (
            <motion.div key={g} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: gi * 0.12 }} style={{ minWidth: 120 }}>
              <div className="chip" style={{ borderColor: color[g], color: color[g], marginBottom: 8 }}>
                {g}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {sales.filter((s) => s.c === g).map((s, i) => (
                  <motion.span key={i} className="cell" style={{ fontSize: 12 }} layout>
                    {s.n} · {s.v}
                  </motion.span>
                ))}
              </div>
              {a.step >= 2 && (
                <motion.div className="chip ok" style={{ marginTop: 8 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  sum = {sums[gi]}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </Shell>
  )
}

function MergeTablesAnim() {
  const a = useAnim(2)
  const cap = {
    fa: 'merge on=id: دو جدول با ستون مشترک مثل پازل به هم می‌چسبند',
    en: 'merge on=id: two tables click together like a puzzle on the shared key',
    ar: 'merge على id: يلتقى الجدولان عبر المفتاح المشترك'
  }
  const { locale } = useI18n()
  const ids = [1, 2, 3]
  return (
    <Shell a={a} maxSteps={2} caption={cap[locale]}>
      <div style={{ display: 'flex', gap: 18, justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', direction: 'ltr' }}>
        <motion.table className="mini-table" animate={a.step >= 1 ? { scale: 0.85, opacity: 0.6 } : {}}>
          <thead><tr><th>id</th><th>name</th></tr></thead>
          <tbody>
            {ids.map((i) => (
              <tr key={i} style={a.step >= 1 ? { outline: '1px solid #22d3ee' } : undefined}>
                <td>{i}</td><td>{['Ali', 'Sara', 'Reza'][i - 1]}</td>
              </tr>
            ))}
          </tbody>
        </motion.table>
        <span style={{ fontSize: 20 }}>🔗</span>
        <motion.table className="mini-table" animate={a.step >= 1 ? { scale: 0.85, opacity: 0.6 } : {}}>
          <thead><tr><th>id</th><th>score</th></tr></thead>
          <tbody>
            {ids.map((i) => (
              <tr key={i} style={a.step >= 1 ? { outline: '1px solid #22d3ee' } : undefined}>
                <td>{i}</td><td>{[18, 15, 20][i - 1]}</td>
              </tr>
            ))}
          </tbody>
        </motion.table>
        {a.step >= 2 && (
          <motion.table className="mini-table" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
            <thead><tr><th>id</th><th>name</th><th>score</th></tr></thead>
            <tbody>
              {ids.map((i) => (
                <tr key={i}>
                  <td>{i}</td><td>{['Ali', 'Sara', 'Reza'][i - 1]}</td><td>{[18, 15, 20][i - 1]}</td>
                </tr>
              ))}
            </tbody>
          </motion.table>
        )}
      </div>
    </Shell>
  )
}

const linePts = [0, 3, 4, 6, 5, 8, 9, 11]

function LineChartAnim() {
  const a = useAnim(7)
  const cap = {
    fa: 'plt.plot: هر بار که حلقه جلو می‌رود یک نقطه به خط اضافه می‌شود',
    en: 'plt.plot: the line grows point by point as steps advance',
    ar: 'plt.plot: يكبر الخط نقطة بنقطة مع كل خطوة'
  }
  const { locale } = useI18n()
  const w = 460
  const h = 200
  const px = (i) => 30 + (i * (w - 60)) / (linePts.length - 1)
  const py = (v) => h - 30 - v * 13
  const shown = linePts.slice(0, a.step + 1)
  const d = shown.map((v, i) => (i === 0 ? 'M' : 'L') + px(i) + ',' + py(v)).join(' ')
  return (
    <Shell a={a} maxSteps={7} caption={cap[locale]}>
      <svg width="100%" height={h} viewBox={'0 0 ' + w + ' ' + h} style={{ maxWidth: 520 }}>
        <line x1="20" x2={w - 10} y1={h - 30} y2={h - 30} stroke="rgba(255,255,255,.25)" />
        <line x1="20" x2="20" y1="16" y2={h - 30} stroke="rgba(255,255,255,.25)" />
        <path d={d} fill="none" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" />
        {shown.map((v, i) => (
          <motion.circle key={i} cx={px(i)} cy={py(v)} r="5" fill="#8b5cf6" initial={{ scale: 0 }} animate={{ scale: 1 }} />
        ))}
      </svg>
    </Shell>
  )
}

const barVals = [4, 7, 3, 9]

function BarChartAnim() {
  const a = useAnim(4)
  const cap = {
    fa: 'plt.bar: ارتفاع هر میله برابر مقدار داده است',
    en: 'plt.bar: each bar grows to its data value',
    ar: 'plt.bar: يكبر كل عمود حتى قيمته'
  }
  const { locale } = useI18n()
  return (
    <Shell a={a} maxSteps={4} caption={cap[locale]}>
      <div style={{ display: 'flex', gap: 18, alignItems: 'flex-end', justifyContent: 'center', height: 170 }}>
        {barVals.map((v, i) => (
          <motion.div
            key={i}
            style={{ width: 54, borderRadius: '10px 10px 4px 4px', background: 'var(--grad)' }}
            initial={{ height: 0 }}
            animate={{ height: a.step > i ? v * 16 : 4 }}
            transition={{ type: 'spring', stiffness: 120, damping: 16 }}
          />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 18, justifyContent: 'center', marginTop: 8 }}>
        {barVals.map((v, i) => (
          <span key={i} style={{ width: 54, textAlign: 'center', color: 'var(--muted)', fontSize: 12 }}>
            {v}
          </span>
        ))}
      </div>
    </Shell>
  )
}

const scatter = [
  [10, 20], [25, 40], [35, 30], [45, 60], [55, 45], [65, 70], [75, 58], [85, 80], [30, 70], [60, 25]
]

function ScatterChartAnim() {
  const a = useAnim(5)
  const cap = {
    fa: 'plt.scatter: هر نقطه یک مشاهده است؛ الگوی پراکندگی را ببین',
    en: 'plt.scatter: each dot is one observation; watch the pattern appear',
    ar: 'plt.scatter: كل نقطة ملاحظة؛ شاهد الظهور النمط'
  }
  const { locale } = useI18n()
  return (
    <Shell a={a} maxSteps={5} caption={cap[locale]}>
      <svg width="100%" height={210} viewBox="0 0 300 210" style={{ maxWidth: 420 }}>
        <line x1="20" x2="290" y1="190" y2="190" stroke="rgba(255,255,255,.25)" />
        <line x1="20" x2="20" y1="10" y2="190" stroke="rgba(255,255,255,.25)" />
        {scatter.map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={190 - y * 2}
            r="6"
            fill={i % 2 ? '#22d3ee' : '#8b5cf6'}
            initial={{ scale: 0, opacity: 0 }}
            animate={a.step >= Math.floor(i / 2) ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          />
        ))}
      </svg>
    </Shell>
  )
}

const histBins = [2, 5, 8, 4, 1]

function HistogramChartAnim() {
  const a = useAnim(5)
  const cap = {
    fa: 'hist: داده‌ها در سطل‌ها (bins) می‌ریزند و ارتفاع هر سطل تعدادشان است',
    en: 'hist: values fall into bins; each bar height is the bin count',
    ar: 'hist: القيم تسقط في الحيوز وارتفاع كل عمود عددها'
  }
  const { locale } = useI18n()
  return (
    <Shell a={a} maxSteps={5} caption={cap[locale]}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', justifyContent: 'center', height: 170 }}>
        {histBins.map((v, i) => (
          <motion.div
            key={i}
            style={{ width: 54, borderRadius: '8px 8px 3px 3px', background: 'linear-gradient(180deg,#22d3ee,#6366f1)' }}
            initial={{ height: 0 }}
            animate={{ height: a.step > i ? v * 16 : 4 }}
            transition={{ type: 'spring', stiffness: 130, damping: 15 }}
          />
        ))}
      </div>
    </Shell>
  )
}

const ANIM_MAP = {
  'array-create': ArrayCreateAnim,
  reshape: ReshapeAnim,
  broadcasting: BroadcastingAnim,
  indexing: IndexingAnim,
  slicing: SlicingAnim,
  'filter-rows': FilterRowsAnim,
  'groupby-rows': GroupbyRowsAnim,
  'merge-tables': MergeTablesAnim,
  'line-chart': LineChartAnim,
  'bar-chart': BarChartAnim,
  'scatter-chart': ScatterChartAnim,
  'histogram-chart': HistogramChartAnim
}

export default function AnimationPlayer({ id, compact = false }) {
  const C = ANIM_MAP[id]
  if (!C) return null
  return (
    <div style={compact ? { margin: '18px 0' } : undefined}>
      <C />
    </div>
  )
}

export { ANIM_MAP }
