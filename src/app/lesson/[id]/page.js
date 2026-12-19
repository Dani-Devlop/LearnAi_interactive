import { notFound } from 'next/navigation'
import { LESSONS, LESSON_MAP, neighborIds } from '@/lib/content'
import LessonClient from '@/components/LessonClient'

export function generateStaticParams() {
  return LESSONS.map((l) => ({ id: l.id }))
}

// F-12: per-lesson static title/description/canonical (fa default; usePageMeta
// updates them for the active locale in the browser).
export function generateMetadata({ params }) {
  const lesson = LESSON_MAP[params.id]
  if (!lesson) return {}
  const bp = process.env.NEXT_PUBLIC_BASE_PATH || ''
  const url = 'https://dani-devlop.github.io' + bp + '/lesson/' + lesson.id + '/'
  const title = lesson.title.fa + ' — Learn AI Interactive'
  const description = lesson.goal ? lesson.goal.fa : lesson.title.fa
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
      type: 'article'
    }
  }
}

export default function LessonPage({ params }) {
  const lesson = LESSON_MAP[params.id]
  if (!lesson) notFound()
  const n = neighborIds(lesson)
  const prev = n.prev ? LESSON_MAP[n.prev] : null
  const next = n.next ? LESSON_MAP[n.next] : null
  return <LessonClient lesson={lesson} neighbors={{ prev, next, index: n.index, total: n.total }} />
}
