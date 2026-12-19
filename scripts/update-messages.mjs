import { readFileSync, writeFileSync } from 'node:fs'

const ADD = {
  fa: {
    tree: { searchPh: 'جستجوی درس‌ها...' },
    common: { skipToContent: 'پرش به محتوا' },
    learn: {
      roadmapSub: 'نقشه‌ی راه تو: از مبانی Python تا Matplotlib، قدم به قدم با پیشرفت واقعی',
      overallProgress: 'پیشرفت کل',
      desc_python: 'از صفر مطلق: متغیرها، شرط‌ها، حلقه‌ها و توابع با مثال‌های ساده',
      desc_numpy: 'آرایه‌ها، برودکستینگ، برداری‌سازی و شبیه‌سازی مونت‌کارلو',
      desc_pandas: 'دیتافریم، groupby، merge، pivot و پروژه‌های واقعی داده',
      desc_matplotlib: 'نمودار خطی، میله‌ای، پراکنده، هیستوگرام، سه‌بعدی و داشبورد',
      continueLearning: 'ادامه یادگیری'
    },
    lesson: {
      jumpList: 'فهرست درس‌ها',
      wizardBanner: 'ویزارد ۳۰ ثانیه‌ای را انجام بده تا مسیرت دقیق‌تر شود، یا همین حالا رد شو.',
      wizardSkip: 'رد شدن و ادامه',
      remainingCount: 'درس‌هایی که باید اول کامل کنی',
      lockGoNumpy: 'برو سراغ NumPy'
    },
    dash: {
      heatmapTitle: 'نقشه‌ی فعالیت ۱۲ هفته اخیر',
      heatLess: 'کمتر',
      heatMore: 'بیشتر',
      savedCodes: 'کدهای ذخیره‌شده اخیر'
    },
    settings: {
      themeAuto: 'خودکار',
      reducedMotion: 'کاهش انیمیشن‌ها',
      exportBtn: 'خروجی گرفتن پیشرفت',
      importBtn: 'ورود پیشرفت',
      exportDone: 'فایل پیشرفت ذخیره شد',
      importDone: 'پیشرفت بازیابی شد',
      importBad: 'فایل پیشرفت معتبر نیست'
    },
    anim: { whyTitle: 'چرا این اتفاق می‌افتد؟' },
    nf: { suggested: 'یا یکی از این درس‌های مقدماتی را شروع کن:' }
  },
  en: {
    tree: { searchPh: 'Search lessons...' },
    common: { skipToContent: 'Skip to content' },
    learn: {
      roadmapSub: 'Your roadmap: from Python basics to Matplotlib, step by step with real progress',
      overallProgress: 'Overall progress',
      desc_python: 'Absolute zero: variables, conditionals, loops and functions with simple examples',
      desc_numpy: 'Arrays, broadcasting, vectorization and Monte-Carlo simulation',
      desc_pandas: 'DataFrames, groupby, merge, pivot and real data projects',
      desc_matplotlib: 'Line, bar, scatter, histogram, 3D and dashboard charts',
      continueLearning: 'Continue learning'
    },
    lesson: {
      jumpList: 'Lesson list',
      wizardBanner: 'Take the 30-second wizard to tune your path, or skip it right now.',
      wizardSkip: 'Skip and continue',
      remainingCount: 'Lessons you need to finish first',
      lockGoNumpy: 'Go to NumPy instead'
    },
    dash: {
      heatmapTitle: 'Last 12 weeks activity',
      heatLess: 'Less',
      heatMore: 'More',
      savedCodes: 'Recently saved codes'
    },
    settings: {
      themeAuto: 'Auto',
      reducedMotion: 'Reduce motion',
      exportBtn: 'Export progress',
      importBtn: 'Import progress',
      exportDone: 'Progress file saved',
      importDone: 'Progress restored',
      importBad: 'Invalid progress file'
    },
    anim: { whyTitle: 'Why does this happen?' },
    nf: { suggested: 'Or start one of these beginner lessons:' }
  },
  ar: {
    tree: { searchPh: 'ابحث في الدروس...' },
    common: { skipToContent: 'الانتقال إلى المحتوى' },
    learn: {
      roadmapSub: 'خارطة طريقك: من أساسيات بايثون إلى Matplotlib، خطوة بخطوة مع تقدم حقيقي',
      overallProgress: 'التقدم الكلي',
      desc_python: 'من الصفر: المتغيرات والشروط والحلقات والدوال بأمثلة بسيطة',
      desc_numpy: 'المصفوفات والبث والتوجيه الشعاعي ومحاكاة مونت كارلو',
      desc_pandas: 'الجداول والتجميع والدمج والجداول المحورية ومشاريع بيانات حقيقية',
      desc_matplotlib: 'مخططات خطية وأعمدة وانتشار ومدرج تكراري وثلاثية الأبعاد ولوحات',
      continueLearning: 'متابعة التعلم'
    },
    lesson: {
      jumpList: 'قائمة الدروس',
      wizardBanner: 'أكمل المعالج الذي يستغرق ٣٠ ثانية لضبط مسارك، أو تجاوزه الآن.',
      wizardSkip: 'تخطَّ ومتابعة',
      remainingCount: 'دروس يجب إكمالها أولا',
      lockGoNumpy: 'انتقل إلى NumPy'
    },
    dash: {
      heatmapTitle: 'نشاط ١٢ أسبوعا الأخيرة',
      heatLess: 'أقل',
      heatMore: 'أكثر',
      savedCodes: 'الأكواد المحفوظة حديثا'
    },
    settings: {
      themeAuto: 'تلقائي',
      reducedMotion: 'تقليل الحركة',
      exportBtn: 'تصدير التقدم',
      importBtn: 'استيراد التقدم',
      exportDone: 'تم حفظ ملف التقدم',
      importDone: 'تم استعادة التقدم',
      importBad: 'ملف التقدم غير صالح'
    },
    anim: { whyTitle: 'لماذا يحدث هذا؟' },
    nf: { suggested: 'أو ابدأ بأحد هذه الدروس للمبتدئين:' }
  }
}

const FIX = {
  fa: { advLocked: 'برای باز شدن درس‌های پیشرفته، همه درس‌های بخش مقدماتی همان کتابخانه را کامل کن.' },
  en: { advLocked: 'To unlock advanced lessons, complete ALL beginner lessons of the same library.' },
  ar: { advLocked: 'لفتح الدروس المتقدمة، أكمل جميع دروس القسم المبتدئ من المكتبة نفسها.' }
}

for (const loc of ['fa', 'en', 'ar']) {
  const file = 'messages/' + loc + '.json'
  const data = JSON.parse(readFileSync(file, 'utf8'))
  const add = ADD[loc]
  for (const [group, keys] of Object.entries(add)) {
    if (!data[group]) data[group] = {}
    for (const [k, v] of Object.entries(keys)) data[group][k] = v
  }
  // fix the advanced-lock wording to match the new gating rule
  data.learn.advLocked = FIX[loc].advLocked
  writeFileSync(file, JSON.stringify(data, null, 2) + '\n')
  console.log(loc, 'keys updated')
}
