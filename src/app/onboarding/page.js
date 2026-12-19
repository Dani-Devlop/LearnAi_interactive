import { Suspense } from 'react'
import Wizard from '@/components/Wizard'

export default function OnboardingPage() {
  return (
    <Suspense fallback={<div className="page" style={{ maxWidth: 640, margin: '0 auto' }} />}>
      <Wizard />
    </Suspense>
  )
}
