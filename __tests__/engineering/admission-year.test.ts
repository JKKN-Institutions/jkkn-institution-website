// Admission year 2027-28 on engg.jkkn.ac.in (2026-12-23): admission wording moves, fees and facts stay 2026-27.
import { describe, expect, it } from 'vitest'
import { BE_IT_SAMPLE_DATA } from '@/lib/cms/templates/engineering/be-it-data'
import { SH_SAMPLE_DATA as shPageData } from '@/lib/cms/templates/engineering/sh-data'
import { ADMISSION_DATES, MBA_DATES, ME_DATES, TNEA_DATES } from '@/lib/institutions/engineering/admissions-data'
import { NEXT_YEAR_FEE_NOTE, withEngineeringAdmissionYear } from '@/lib/institutions/engineering/admission-year'
import { FEE_SUBTITLE_OLD, applyEngineeringCmsPageOverrides } from '@/lib/institutions/engineering/cms-page-overrides'
import { withVerifiedItClaims } from '@/lib/institutions/engineering/course-claims-override'

const post = {
  title: 'B.E CSE at JKKN — Career, Learning Framework, Fees & Admission Guide for 2026',
  excerpt: null,
  published_at: '2026-05-20T00:00:00Z',
  content_html:
    '<h1>3. Admission, Eligibility &amp; Fees for 2026–27</h1><p>$350 billion by 2026</p><h1>Fee Structure (2026–27)</h1><a href="/blog/x-admission-guide-for-2026">x</a>',
  seo: { title: 'Admission Guide for 2026', description: null },
}

describe('blog posts', () => {
  it('moves the admission year and keeps fees, market figures and links', () => {
    const out = withEngineeringAdmissionYear(post)
    expect(out.title).toContain('Admission Guide for 2027')
    expect(out.seo.title).toBe('Admission Guide for 2027')
    expect(out.content_html).toContain('Admission 2027–28, Eligibility &amp; Fees')
    expect(out.content_html).toContain('Fee Structure (2026–27)')
    expect(out.content_html).toContain('$350 billion by 2026')
    expect(out.content_html).toContain('href="/blog/x-admission-guide-for-2026"')
  })

  it('leaves posts published from 23 December 2026 alone', () => {
    const later = { ...post, published_at: '2026-12-23T05:00:00Z' }
    expect(withEngineeringAdmissionYear(later)).toBe(later)
  })
})

describe('course and content pages', () => {
  it('asks for 2027-28 enquiries on the B.Tech IT and S&H pages', () => {
    const it_ = withVerifiedItClaims(BE_IT_SAMPLE_DATA)
    expect(it_.heroCTAs[0].label).toBe('Enquire for 2027-28')
    expect(it_.ctaDescription).toContain('Enquiries for 2027-28 are open.')
    expect(JSON.stringify(shPageData)).not.toMatch(/for 2026-27/)
  })

  it('adds the 2027-28 fee note to the /fee-structure hero', () => {
    const [block] = applyEngineeringCmsPageOverrides('fee-structure', [
      { component_name: 'AdmissionHero', props: { subtitle: FEE_SUBTITLE_OLD } },
    ])
    expect((block.props as { subtitle: string }).subtitle).toBe(`${FEE_SUBTITLE_OLD} ${NEXT_YEAR_FEE_NOTE}`)
  })
})

describe('date tables', () => {
  it('never prints a 2027 date and marks 2027 as not announced', () => {
    for (const table of [TNEA_DATES, MBA_DATES, ME_DATES, ADMISSION_DATES]) {
      expect(table.some((d) => d.event.includes('2027') && d.date === 'Not announced yet')).toBe(true)
      expect(table.every((d) => !d.date.includes('2027'))).toBe(true)
    }
  })
})
