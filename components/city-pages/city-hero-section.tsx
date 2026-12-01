'use client'

import type { CityPageConfig } from '@/lib/config/city-pages'

interface CityHeroSectionProps {
  cityConfig: CityPageConfig
}

export function CityHeroSection({ cityConfig }: CityHeroSectionProps) {
  // A city that carries its own stat row uses it. The template row is sourced too:
  // 372 seats = AICTE EOA 2026-27; autonomous status conferred by UGC (UGC autonomous list). No placement
  // number is shown (user's choice 2026-11-24).
  const stats = cityConfig.heroStatItems ?? [
    { num: cityConfig.heroStats.distanceStat, label: cityConfig.heroStats.distanceLabel },
    { num: '372', label: 'AICTE-approved seats, 2026-27' },
    { num: cityConfig.heroStats.programmes, label: 'UG + PG programmes' },
    { num: 'Autonomous', label: 'status conferred by UGC' },
  ]

  return (
    <header className="hero">
      <div className="hero-inner">
        {/* Badge */}
        <div className="hero-badge">
          AICTE Approved &bull; Autonomous &bull; 2027-28 Enquiry Open
        </div>

        {/* H1 */}
        <h1>
          {cityConfig.h1 ?? (
            <>
              Engineering College near{' '}
              <span className="city-highlight">{cityConfig.displayName}</span>
            </>
          )}
        </h1>

        {/* Subheading */}
        <p className="hero-sub">{cityConfig.heroSubheading}</p>

        {/* Stats row */}
        <div className="hero-stats">
          {stats.map((stat) => (
            <div key={stat.label} className="hero-stat">
              <span className="hero-stat-num">{stat.num}</span>
              <span className="hero-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="hero-cta">
          {/* 2026-12-01 (GL6-400, user D1 = A): was "Apply Now - 2026-27" to /admission/, while the
              same page says 2026-27 admissions are closed and 2027-28 enquiries are open. Now it jumps
              to the page's enquiry form: the shared EnquirySection that app/(public)/layout.tsx renders
              on every city page (heading id "enquiry-section-title"). city-enquiry-form.tsx
              (#enquiry-form) is NOT rendered by city-landing-page.tsx - the first push pointed there
              and the jump went nowhere (fixed the same day). */}
          <a
            href="#enquiry-section-title"
            className="btn btn-accent"
          >
            Enquire for 2027-28
          </a>
          <a
            href="#programmes"
            className="btn btn-outline"
          >
            About Courses
          </a>
        </div>
      </div>
    </header>
  )
}
