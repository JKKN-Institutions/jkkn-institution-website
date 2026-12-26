// www admission year 2027-28 (2026-12-26). Texts are the ones the live pages served that day.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { NEXT_YEAR_FEE_NOTE } from '@/lib/institutions/main/admission-year'
import { applyMainCmsPageOverrides, applyMainCmsSeoOverrides } from '@/lib/institutions/main/cms-page-overrides'
import { courseCatalogConfig } from '@/lib/seo/course-catalog-config'

const props = (slug: string, value: Record<string, unknown>) =>
  applyMainCmsPageOverrides(slug, [{ component_name: 'X', props: value }])[0].props

describe('www admission year', () => {
  it('home: button, question and title move to 2027-28; the form address stays', () => {
    const link = 'https://www.jkkn.ai/apply/jkkn-admission-2026'
    const input = { cta: { label: 'ONLINE ADMISSIONS 2026-27', link }, faqs: [{ question: 'How can I apply for admission at JKKN for 2026-27?' }] }
    expect(props('home', input)).toEqual({
      cta: { label: 'ONLINE ADMISSIONS 2027-28', link },
      faqs: [{ question: 'How can I apply for admission at JKKN for 2027-28?' }],
    })
    expect(input.cta.label).toContain('2026-27')
    const seo = applyMainCmsSeoOverrides('home', { meta_title: 'Best College Near Erode | JKKN Institutions – Admissions 2026-27', meta_description: 'x. Admissions 2026 open now!', robots: null })
    expect(seo).toEqual({ meta_title: 'Best College Near Erode | JKKN Institutions – Admissions 2027-28', meta_description: 'x. Enquiries for 2027-28 are open.', robots: null })
  })

  it('placements: buttons move, the 2025-26 highlights year stays, and claim corrections still run', () => {
    expect(props('placements', { a: 'Apply Now for 2026-27', b: '2025-26', c: '500+ Recruiting Partners' })).toEqual({ a: 'Apply Now for 2027-28', b: '2025-26', c: 'Recruiting Partners' })
  })

  it('fee pages keep the 2026-27 fees and say once that 2027-28 is not announced', () => {
    const out = props('fee-structure/dental', { t: 'Dental Fees 2026-27', d: 'BDS (5 years) and MDS (3 years) course-wise fees for academic year 2026-27. Government Quota follows norms.' }) as Record<string, string>
    expect(out.t).toBe('Dental Fees 2026-27')
    expect(out.d).toBe(`BDS (5 years) and MDS (3 years) course-wise fees for academic year 2026-27. ${NEXT_YEAR_FEE_NOTE} Government Quota follows norms.`)
    // Allied Health and Arts word the line differently.
    expect((props('fee-structure/allied-health', { d: 'radiology, dialysis, and more, for academic year 2026-27. X' }) as Record<string, string>).d).toContain(NEXT_YEAR_FEE_NOTE)
    const hub = JSON.stringify(props('fee-structure', { a: 'Select a college to view detailed course-wise fees for academic year 2026-27.', b: 'Course-wise fee breakdown across all JKKN colleges for academic year 2026-27. X' }))
    expect(hub.split(NEXT_YEAR_FEE_NOTE)).toHaveLength(2)
  })

  it('a page outside the list, and a text already edited in the CMS, pass through', () => {
    expect(props('scholarships/dental', { a: 'Dental Scholarships 2026-27' })).toEqual({ a: 'Dental Scholarships 2026-27' })
    expect(props('about', { a: 'Admissions 2028-29' })).toEqual({ a: 'Admissions 2028-29' })
  })

  it('course list data: next year, no past dates, no B.E. Civil', () => {
    expect(courseCatalogConfig.academicYear).toBe('2027-28')
    const schema = readFileSync('components/seo/course-catalog-schema.tsx', 'utf8')
    expect(schema).not.toMatch(/applicationDeadline|validThrough|"startDate"|be-civil/i)
  })
})
