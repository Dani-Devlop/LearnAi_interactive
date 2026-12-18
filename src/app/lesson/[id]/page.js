import { notFound } from 'next/navigation'
import { LESSONS, LESSON_MAP, neighborIds } from '@/lib/content'
import LessonClient from '@/components/LessonClient'

export function generateStaticParams() {
  return LESSONS.map((l) => ({ id: l.id }))
}

export default function LessonPage({ params }) {
  const lesson = LESSON_MAP[params.id]
  if (!lesson) notFound()
  const n = neighborIds(lesson)
  const prev = n.prev ? LESSON_MAP[n.prev] : null
  const next = n.next ? LESSON_MAP[n.next] : null
  return <LessonClient lesson={lesson} neighbors={{ prev, next, index: n.index, total: n.total }} />
}
