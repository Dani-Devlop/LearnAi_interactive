'use client'

import AnimationPlayer, { ANIM_MAP } from '@/components/animations/Animations'
import { useI18n } from '@/lib/i18n'

const CAPTIONS = {
  'array-create': { fa: 'ساخت آرایه از لیست', en: 'Create an array from a list', ar: 'إنشاء مصفوفة من قائمة' },
  reshape: { fa: 'تغییر شکل آرایه', en: 'Reshape an array', ar: 'تغيير شكل المصفوفة' },
  broadcasting: { fa: 'برودکستینگ', en: 'Broadcasting', ar: 'البث (Broadcasting)' },
  indexing: { fa: 'ایندکس‌گذاری', en: 'Indexing', ar: 'الفهرسة' },
  slicing: { fa: 'برش آرایه', en: 'Slicing', ar: 'التقطيع' },
  'filter-rows': { fa: 'فیلتر ردیف‌ها', en: 'Filter rows', ar: 'تصفية الصفوف' },
  'groupby-rows': { fa: 'گروه‌بندی داده‌ها', en: 'Group rows', ar: 'تجميع الصفوف' },
  'merge-tables': { fa: 'ترکیب جدول‌ها', en: 'Merge tables', ar: 'دمج الجداول' },
  'line-chart': { fa: 'نمودار خطی', en: 'Line chart', ar: 'مخطط خطي' },
  'bar-chart': { fa: 'نمودار میله‌ای', en: 'Bar chart', ar: 'مخطط أعمدة' },
  'scatter-chart': { fa: 'نمودار پراکنده', en: 'Scatter chart', ar: 'مخطط انتشار' },
  'histogram-chart': { fa: 'هیستوگرام', en: 'Histogram', ar: 'مدرج تكراري' }
}

export default function AnimationsPage() {
  const { t, locale } = useI18n()
  const ids = Object.keys(ANIM_MAP)
  return (
    <div className="page">
      <h1 className="page-title">🎬 {t('anim.title')}</h1>
      <p className="page-sub">{t('anim.sub')}</p>
      <div className="grid2">
        {ids.map((id) => (
          <div className="card" key={id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <b>{CAPTIONS[id][locale]}</b>
              <code className="chip" style={{ direction: 'ltr' }}>
                {id}
              </code>
            </div>
            <AnimationPlayer id={id} compact />
          </div>
        ))}
      </div>
    </div>
  )
}
