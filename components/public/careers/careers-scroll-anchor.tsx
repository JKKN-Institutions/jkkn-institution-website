'use client'

// /careers shows the full story when nothing is searched, and a short header
// when something is. Searching and clearing change the URL without scrolling
// (careers-nav.tsx), so when the page switches between the two layouts the
// reader would be left at a meaningless scroll position. This puts them back
// on the job list. It never runs on the first load of either layout.

import { useEffect, useRef } from 'react'

export function CareersScrollAnchor({ mode, targetId }: { mode: 'story' | 'results'; targetId: string }) {
  const previous = useRef(mode)

  useEffect(() => {
    if (previous.current === mode) return
    previous.current = mode
    if (mode === 'results') {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto', block: 'start' })
  }, [mode, targetId])

  return null
}
