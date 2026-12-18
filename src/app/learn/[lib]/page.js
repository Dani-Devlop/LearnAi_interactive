import { notFound } from 'next/navigation'
import { LIBRARIES } from '@/lib/content'
import LibraryClient from '@/components/LibraryClient'

export function generateStaticParams() {
  return LIBRARIES.map((l) => ({ lib: l.slug }))
}

export default function LibraryPage({ params }) {
  const lib = LIBRARIES.find((l) => l.slug === params.lib)
  if (!lib) notFound()
  return <LibraryClient libId={lib.id} />
}
