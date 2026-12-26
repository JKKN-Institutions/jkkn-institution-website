// The 3-box enquiry form right after the hero on Engineering's /courses-offered/<course> pages and /admissions
// (2026-12-26). Measured live that day at 375 px: the only form on these 8 pages sat 13.9 to 26.9 phone screens
// down. Same card as the /admissions/<course> pages (blog-enquiry-box.tsx); the form above the footer stays.
// Leads carry utm_campaign engg-courses-<slug>-top or engg-admissions-top. Engineering only: www serves some of
// the same course pages and is left as it is.

import { BlogEnquiryBox } from '@/components/lead/blog-enquiry-box'
import { ENGG_DEFAULT_PROGRAMME_BY_SLUG } from '@/lib/enquiry/crm-programmes'
import { currentEnquirySite } from '@/lib/enquiry/site'

type Props = {
  /** Course slug, e.g. be-cse: the form opens on that programme. Left out on /admissions - the visitor picks. */
  slug?: string
  /** Card title; defaults to the site's enquiry heading. */
  title?: string
}

export function CourseTopEnquiry({ slug, title }: Props) {
  if (currentEnquirySite()?.id !== 'engineering') return null
  return (
    <div className="bg-[#f6faf7] px-4 sm:px-6">
      {/* The box brings its own my-10; flow-root keeps that space inside the band. */}
      <div className="flow-root">
        <BlogEnquiryBox
          sourcePage={slug ? `courses-${slug}-top` : 'admissions-top'}
          programmeId={slug ? ENGG_DEFAULT_PROGRAMME_BY_SLUG[slug] : undefined}
          title={title}
        />
      </div>
    </div>
  )
}
