import { notFound } from 'next/navigation'
import { LIBRARIES, lessonsOf } from '@/lib/content'
import LibraryClient from '@/components/LibraryClient'

export function generateStaticParams() {
  return LIBRARIES.map((l) => ({ lib: l.slug }))
}

// F-12: per-library static title/description/canonical (fa default;
// LibraryClient/usePageMeta updates for the active locale in the browser).
const FA_NAMES = { python: 'پایتون', numpy: 'NumPy', pandas: 'Pandas', matplotlib: 'Matplotlib' }

export function generateMetadata({ params }) {
  const lib = LIBRARIES.find((l) => l.slug === params.lib)
  if (!lib) return {}
  const bp = process.env.NEXT_PUBLIC_BASE_PATH || ''
  const n = lessonsOf(lib.id).length
  const name = FA_NAMES[lib.id] || lib.id
  const url = 'https://dani-devlop.github.io' + bp + '/learn/' + lib.slug + '/'
  const title = name + ' — مسیر یادگیری | Learn AI Interactive'
  const description = n + ' درس تعاملی ' + name + ' در سه سطح مقدماتی، متوسط و پیشرفته با تمرین، آزمون و اجرای زنده‌ی کد.'
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Learn AI Interactive',
      images: [{ url: 'https://dani-devlop.github.io' + bp + '/og-image.png', width: 1200, height: 630 }],
      locale: 'fa_IR',
      type: 'website'
    }
  }
}

export default function LibraryPage({ params }) {
  const lib = LIBRARIES.find((l) => l.slug === params.lib)
  if (!lib) notFound()
  return <LibraryClient libId={lib.id} />
}
