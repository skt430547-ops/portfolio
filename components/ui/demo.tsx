'use client'

import Elias from '@/components/ui/elias-author-hero'
import { ELIAS_HERO_CONFIG } from '@/data/portfolio'

export { ELIAS_HERO_CONFIG as skTamimEliasConfig }

export default function Demo() {
  return (
    <main className="w-full min-h-screen bg-[#0d0f14]">
      <Elias {...ELIAS_HERO_CONFIG} />
    </main>
  )
}
