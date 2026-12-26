'use client'

// Course cards high on the homepage (lib/enquiry/home-courses.ts says why): Engineering inside its hero
// under the H1, www straight under the hero. White icon cards = the user's pick of 6 designs, 2026-12-26;
// the same card is on the Dental and Arts homepages. Plain links, so they work without JavaScript; the tap
// is counted in GA4 as course_pick (no name, no phone). Renders nothing on any other institution.

import type { ComponentType } from 'react'
import {
  BookOpen, Briefcase, CircuitBoard, Cog, Cpu, FlaskConical, Globe, GraduationCap, HeartPulse, LayoutGrid, Monitor,
  Pill, Stethoscope, Syringe, Zap,
} from 'lucide-react'
import { currentEnquirySite } from '@/lib/enquiry/site'
import { HOME_COURSES, type HomeCourseIcon } from '@/lib/enquiry/home-courses'
import { sendLeadEvent } from '@/lib/enquiry/lead-events'
import { cn } from '@/lib/utils'

/** Lucide has no tooth, so this one is drawn on the same 24 px grid and stroke. */
function ToothIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 5.6C10.5 4 8.6 3.5 7 4.2 4.6 5.2 4 8 4.8 10.8c.5 1.8 1 2.6 1.3 4.6.3 2 .6 5.1 2.2 5.1 1.9 0 1.5-5.5 3.7-5.5s1.8 5.5 3.7 5.5c1.6 0 1.9-3.1 2.2-5.1.3-2 .8-2.8 1.3-4.6C20 8 19.4 5.2 17 4.2c-1.6-.7-3.5-.2-5 1.4z" />
    </svg>
  )
}

const ICONS: Record<HomeCourseIcon, ComponentType<{ className?: string }>> = {
  tooth: ToothIcon,
  pill: Pill,
  flask: FlaskConical,
  stethoscope: Stethoscope,
  syringe: Syringe,
  heart: HeartPulse,
  cpu: Cpu,
  book: BookOpen,
  cap: GraduationCap,
  monitor: Monitor,
  circuit: CircuitBoard,
  globe: Globe,
  zap: Zap,
  cog: Cog,
  briefcase: Briefcase,
  grid: LayoutGrid,
}

export function HomeCoursePicker({ className }: { className?: string }) {
  const site = currentEnquirySite()
  if (!site) return null
  // Engineering's names are short: four across, icon on top at every width. www: three across, and the
  // icon moves to the left of the name from sm up.
  const engg = site.id === 'engineering'

  return (
    <nav aria-label="Choose your course" className={className}>
      <p className="mb-3 text-base font-semibold text-[#032816]">Which course are you looking for?</p>
      <ul className={cn('grid', engg ? 'grid-cols-4 gap-2 sm:gap-3' : 'grid-cols-3 gap-2.5 sm:gap-3.5')}>
        {HOME_COURSES[site.id].map(({ label, hint, href, icon }) => {
          const Icon = ICONS[icon]
          return (
            <li key={href} className="min-w-0">
              <a
                href={href}
                onClick={() => sendLeadEvent('course_pick', { program: label, button_text: label, event_label: 'home' })}
                className={cn(
                  'group flex h-full flex-col gap-[7px] rounded-[14px] bg-white p-2.5 shadow-[0_1px_2px_rgba(3,40,22,0.08),0_6px_16px_rgba(3,40,22,0.07)] transition-colors hover:bg-[#0b6d41] active:bg-[#0b6d41] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b6d41] touch-manipulation',
                  !engg && 'sm:flex-row sm:items-center sm:gap-3.5 sm:p-4'
                )}
              >
                <span
                  className={cn(
                    'grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-[#dff1e6] text-[#0b6d41] transition-colors group-hover:bg-[#ffde59] group-hover:text-[#032816]',
                    !engg && 'sm:h-[46px] sm:w-[46px]'
                  )}
                >
                  <Icon className={cn('h-5 w-5', !engg && 'sm:h-6 sm:w-6')} />
                </span>
                <span className="min-w-0">
                  <span
                    className={cn(
                      'block text-[14px] font-bold leading-[1.2] text-[#032816] transition-colors group-hover:text-white group-active:text-white',
                      !engg && 'sm:text-base'
                    )}
                  >
                    {label}
                  </span>
                  <span className="mt-0.5 block text-xs leading-[1.35] text-[#53625a] transition-colors group-hover:text-white group-active:text-white">{hint}</span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
