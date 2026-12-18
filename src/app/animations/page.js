'use client'

import { useEffect, useMemo, useRef } from 'react'
import AnimationPlayer, { ANIM_MAP } from '@/components/animations/Animations'
import { useI18n, usePageMeta } from '@/lib/i18n'

const META = {
  'array-create': {
    cap: { fa: 'ساخت آرایه از لیست', en: 'Create an array from a list', ar: 'إنشاء مصفوفة من قائمة' },
    why: {
      fa: 'لیست پایتون آدرس‌های پراکنده در حافظه دارد ولی آرایه numpy داده‌ها را در یک بلوک یکنواخت می‌نشیند؛ برای همین ضرب و جمع روی همه‌ی خانه‌ها با یک دستور و چندین برابر سریع‌تر انجام می‌شود.',
      en: 'A python list stores scattered pointers, while a numpy array keeps all values in one uniform memory block. That is why one command can multiply or add every element, orders of magnitude faster.',
      ar: 'القائمة في بايثون تخزّن مؤشرات متفرقة، بينما المصفوفة في numpy تحفظ القيم في كتلة ذاكرة موحدة. لهذا ينفّذ أمر واحد الضرب أو الجمع على كل عنصر بسرعة أكبر بكثير.'
    }
  },
  reshape: {
    cap: { fa: 'تغییر شکل آرایه', en: 'Reshape an array', ar: 'تغيير شكل المصفوفة' },
    why: {
      fa: 'reshape هیچ داده‌ی جدیدی نمی‌سازد؛ فقط دید ما به همان خانه‌های حافظه را عوض می‌کند. تعداد عناصر باید ثابت بماند: ۶ عنصر می‌تواند (۲،۳) یا (۳،۲) باشد ولی نمی‌تواند (۴،۲) شود.',
      en: 'reshape never copies data; it only changes how we view the same memory cells. The element count must stay fixed: 6 elements can be (2,3) or (3,2) but never (4,2).',
      ar: 'عملية reshape لا تنسخ البيانات؛ بل تغيّر طريقة عرض خلايا الذاكرة نفسها فقط. يجب أن يبقى عدد العناصر ثابتا: ٦ عنصرا يمكن أن تكون (2,3) أو (3,2) لكن ليست (4,2).'
    }
  },
  broadcasting: {
    cap: { fa: 'برودکستینگ', en: 'Broadcasting', ar: 'البث (Broadcasting)' },
    why: {
      fa: 'وقتی شکل دو آرایه یکی نیست، numpy ابعاد کوچک‌تر را به‌صورت مجازی تکرار می‌کند تا عملیات ممکن شود؛ بدون کپی واقعی داده. قانونش این است که هر بعد یا برابر باشد یا یکی از آن‌ها ۱ باشد.',
      en: 'When shapes differ, numpy virtually stretches the smaller dimensions instead of copying data. The rule: each dimension must be equal or one of them must be 1.',
      ar: 'عندما تختلف الأشكال، يمدد numpy الأبعاد الأصغر افتراضيا دون نسخ البيانات. القاعدة: يجب أن يكون كل بعد متساويا أو أحدها يساوي ١.'
    }
  },
  indexing: {
    cap: { fa: 'ایندکس‌گذاری', en: 'Indexing', ar: 'الفهرسة' },
    why: {
      fa: 'با ایندکس شماره‌ای یا شرطی می‌توانی مستقیم به هر خانه برسی. ایندکس‌گذاری بولی مثل a[a>3] یک آرایه‌ی تازه با خانه‌هایی که شرط را دارند می‌سازد و پایه‌ی فیلتر کردن داده است.',
      en: 'Numeric or boolean indexing reaches any cell directly. Boolean masking like a[a>3] builds a new array of only the cells meeting the condition, the base of data filtering.',
      ar: 'الفهرسة الرقمية أو المنطقية تتيح الوصول لأي خلية مباشرة. القناع المنطقي مثل a[a>3] ينشئ مصفوفة جديدة بالخلايا التي تحقق الشرط فقط، وهو أساس تصفية البيانات.'
    }
  },
  slicing: {
    cap: { fa: 'برش آرایه', en: 'Slicing', ar: 'التقطيع' },
    why: {
      fa: 'برش با start:stop:step بخشی از آرایه را می‌گیرد ولی بر خلاف لیست پایتون، برش numpy یک نمای همان داده است نه کپی؛ پس تغییر برش، آرایه‌ی اصلی را هم عوض می‌کند.',
      en: 'Slicing with start:stop:step takes a part of the array, but unlike python lists a numpy slice is a view of the same data: changing the slice changes the original array too.',
      ar: 'التقطيع بـ start:stop:step يأخذ جزءا من المصفوفة، لكن بخلاف قوائم بايثون فإن الشريحة في numpy عرض للبيانات نفسها: تغيير الشريحة يغيّر الأصل أيضا.'
    }
  },
  'filter-rows': {
    cap: { fa: 'فیلتر ردیف‌ها', en: 'Filter rows', ar: 'تصفية الصفوف' },
    why: {
      fa: 'فیلتر کردن یعنی ساختن ماسک بولی روی ستون‌ها و گذاشتن آن به‌عنوان ایندکس دیتافریم؛ فقط ردیف‌هایی که مقدارشان True است در نتیجه می‌مانند. دقیقا همان کاری که در اکسل با فیلتر می‌کنی.',
      en: 'Filtering builds a boolean mask over a column and uses it as the dataframe index; only rows whose mask is True survive. It is exactly what the Excel filter does.',
      ar: 'التصفية تنشئ قناعا منطقيا على عمود ويستخدم كمؤشر للإطار؛ تبقى فقط الصفوف التي قناعها True، وهذا ما يفعله مرشح إكسل تماما.'
    }
  },
  'groupby-rows': {
    cap: { fa: 'گروه‌بندی داده‌ها', en: 'Group rows', ar: 'تجميع الصفوف' },
    why: {
      fa: 'groupby سه قدم دارد: split (ردیف‌ها به گروه‌های هم‌کلید می‌شکنند)، apply (روی هر گروه یک تابع مثل sum اجرا می‌شود) و combine (نتیجه‌ها در یک جدول تازه ترکیب می‌شوند).',
      en: 'groupby has three steps: split (rows break into key groups), apply (a function like sum runs per group) and combine (results merge into a fresh table).',
      ar: 'عملية groupby ثلاث خطوات: split (تقسيم الصفوف إلى مجموعات بالمفتاح)، apply (تطبيق دالة مثل المجموع على كل مجموعة) و combine (دمج النتائج في جدول جديد).'
    }
  },
  'merge-tables': {
    cap: { fa: 'ترکیب جدول‌ها', en: 'Merge tables', ar: 'دمج الجداول' },
    why: {
      fa: 'merge مثل join در پایگاه داده است: روی ستون کلید، ردیف‌های دو جدول که مقدار یکسان دارند کنار هم می‌نشینند. how=inner فقط مشترک‌ها را می‌گذارد و how=outer همه را نگه می‌دارد.',
      en: 'merge works like a database join: on the key column, rows of both tables with equal values sit side by side. how=inner keeps only matches, how=outer keeps everything.',
      ar: 'الدمج يعمل مثل الانضمام في قواعد البيانات: على عمود المفتاح تقف صفوف الجدولين ذات القيم المتساوية جنبا إلى جنب. how=inner يبقي المتطابقات فقط و how=outer يبقي الجميع.'
    }
  },
  'line-chart': {
    cap: { fa: 'نمودار خطی', en: 'Line chart', ar: 'مخطط خطي' },
    why: {
      fa: 'نمودار خطی برای دیدن روند در طول زمان بهترین است؛ هر نقطه یک (x,y) است و خط اتصال، چشم را به شیب و تغییر جهت می‌برد تا افزایش یا کاهش سریع فورا دیده شود.',
      en: 'A line chart is the best way to see a trend over time; each point is an (x,y) pair and the connecting line makes slopes and turning points instantly visible.',
      ar: 'المخطط الخطي هو الأفضل لرؤية الاتجاه عبر الزمن؛ كل نقطة زوج (x,y) والخط الواصل يجعل الميل ونقاط الانعطاف مرئية فورا.'
    }
  },
  'bar-chart': {
    cap: { fa: 'نمودار میله‌ای', en: 'Bar chart', ar: 'مخطط أعمدة' },
    why: {
      fa: 'نمودار میله‌ای برای مقایسه‌ی چند دسته به کار می‌رود؛ ارتفاع میله نسبت مقدار هر دسته است و مقایسه‌ی چشمی ارتفاع‌ها سریع‌تر از خواندن اعداد است.',
      en: 'A bar chart compares categories; each bar height encodes its value and visually comparing heights is much faster than reading raw numbers.',
      ar: 'المخطط الأعمدة يقارن الفئات؛ ارتفاع كل عمود يمثل قيمته والمقارنة البصرية بين الارتفاعات أسرع من قراءة الأرقام.'
    }
  },
  'scatter-chart': {
    cap: { fa: 'نمودار پراکنده', en: 'Scatter chart', ar: 'مخطط انتشار' },
    why: {
      fa: 'هر نقطه‌ی پراکنده یک ردیف داده با دو مقدار است؛ خوشه‌ها، حفره‌ها و رابطه‌ی بین دو متغیر (مثلا ساعت مطالعه و نمره) در یک نگاه پیدا می‌شوند.',
      en: 'Each scatter point is one data row with two values; clusters, gaps and the relationship between two variables (like study hours vs grade) appear at a glance.',
      ar: 'كل نقطة في مخطط الانتشار صف بيانات بقيمتين؛ تظهر العناقيد والفراغات والعلاقة بين متغيرين بنظرة واحدة.'
    }
  },
  'histogram-chart': {
    cap: { fa: 'هیستوگرام', en: 'Histogram', ar: 'مدرج تكراري' },
    why: {
      fa: 'هیستوگرام محدوده‌ی داده را به سطل‌ها می‌شکند و تعداد نمونه‌های هر سطل را می‌شمارد؛ شکل ستون‌ها نشان می‌دهد داده‌ی تو متقارن است، چولو دارد یا چند قله.',
      en: 'A histogram splits the value range into bins and counts samples per bin; the bar shape reveals whether your data is symmetric, skewed or multi-modal.',
      ar: 'الهيستوغرام يقسم مدى القيم إلى حيوز ويعد العينات في كل حيوز؛ شكل الأعمدة يكشف إن كانت البيانات متناظرة أم ملتوية أم متعددة القمم.'
    }
  }
}

export default function AnimationsPage() {
  const { t, locale } = useI18n()
  usePageMeta('anim.title', 'anim.sub')
  const ids = Object.keys(ANIM_MAP)

  // F-9: deep links like /animations#reshape scroll + highlight the card
  useEffect(() => {
    const h = (window.location.hash || '').replace('#', '')
    if (!h) return
    const el = document.getElementById('anim-' + h)
    if (el) {
      setTimeout(() => el.scrollIntoView({ block: 'center', behavior: 'smooth' }), 250)
      el.classList.add('flash')
    }
  }, [])

  const list = useMemo(() => ids, [ids])

  return (
    <div className="page">
      <h1 className="page-title">🎬 {t('anim.title')}</h1>
      <p className="page-sub">{t('anim.sub')}</p>
      <div className="grid2">
        {list.map((id) => (
          <div className="card anim-card" key={id} id={'anim-' + id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, gap: 8, flexWrap: 'wrap' }}>
              <b>{META[id] ? META[id].cap[locale] : id}</b>
              <code className="chip" style={{ direction: 'ltr' }}>
                {id}
              </code>
            </div>
            <AnimationPlayer id={id} compact />
            {META[id] && (
              <details className="anim-why">
                <summary>❓ {t('anim.whyTitle')}</summary>
                <p>{META[id].why[locale]}</p>
              </details>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
