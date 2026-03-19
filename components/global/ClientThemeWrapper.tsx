'use client'

import { useEffect } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { LuxuryToggle } from '@/components/ui/LuxuryToggle'
import { StoryModeOverlay } from '@/components/ui/StoryModeOverlay'

export default function ClientThemeWrapper({ children }: { children: React.ReactNode }) {
  const { isLuxuryMode } = useAppStore()

  useEffect(() => {
    if (isLuxuryMode) {
      document.body.classList.add('luxury-mode')
    } else {
      document.body.classList.remove('luxury-mode')
    }
  }, [isLuxuryMode])

  return (
    <>
      {children}
      <LuxuryToggle />
      <StoryModeOverlay />
    </>
  )
}
