'use client'

// Course buttons high on the homepage (lib/enquiry/home-courses.ts says why): Engineering inside its hero
// under the H1, www straight under the hero. Plain links, so they work without JavaScript; the tap is
// counted in GA4 as course_pick (no name, no phone). Renders nothing on any other institution.

import { currentEnquirySite } from '@/lib/enquiry/site'
import { HOME_COURSES } from '@/lib/enquiry/home-courses'
import { sendLeadEvent } from '@/lib/enquiry/lead-events'
import { cn } from '@/lib/utils'

export function HomeCoursePicker({ className }: { className?: string }) {
  const site = currentEnquirySite()
  if (!site) return null
  const courses = HOME_COURSES[site.id]

  return (
    <nav aria-label="Choose your course" className={className}>
      <p className="mb-3 text-base font-semibold text-[#032816]">Which course are you looking for?</p>
      <ul className={cn('grid gap-2 sm:gap-3', site.id === 'engineering' ? 'grid-cols-4' : 'grid-cols-3')}>
        {courses.map(({ label, hint, href }) => (
          <li key={href} className="min-w-0">
            <a
              href={href}
              onClick={() => sendLeadEvent('course_pick', { program: label, button_text: label, event_label: 'home' })}
              className="flex h-full min-h-[56px] flex-col items-center justify-center rounded-xl bg-[#0b6d41] px-1.5 py-2 text-center text-white shadow-sm transition-colors hover:bg-[#032816] active:bg-[#032816] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b6d41] touch-manipulation"
            >
              <span className="text-[13px] sm:text-base font-bold leading-tight">{label}</span>
              <span className="text-[11px] sm:text-xs text-white/85">{hint}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
