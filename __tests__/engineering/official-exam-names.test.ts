// M.E. = CEETA-PG, TNEA = Directorate of Technical Education, no dead degree links in posts (2026-12-23).
import { describe, expect, it } from 'vitest'
import * as COURSES from '@/lib/institutions/engineering/course-admissions-data'
import { DETAILED_ELIGIBILITY, FAQS, OVERVIEW } from '@/lib/institutions/engineering/admissions-data'
import { withEngineeringPostFixes } from '@/lib/institutions/engineering/admission-year'
import { withOfficialExamNames, withoutDegreeLinks } from '@/lib/institutions/engineering/official-exam-names'

describe('official exam names', () => {
  it('swaps the old lines that can still come from the database', () => {
    const out = withOfficialExamNames({ a: ['TANCET score preferred; x'], b: { c: 'TNEA is conducted by Anna University. Next' }, n: 60 })
    expect(out).toEqual({
      a: ['CEETA-PG score preferred; x'],
      b: { c: 'TNEA is conducted by the Directorate of Technical Education, Tamil Nadu. Next' },
      n: 60,
    })
  })

  it('keeps TANCET for MBA only', () => {
    for (const [name, course] of Object.entries(COURSES)) {
      if (name === 'MBA_ADMISSION' || typeof course !== 'object') continue
      expect(JSON.stringify(course).replace('TANCET is for MBA and MCA', '')).not.toContain('TANCET')
    }
    const me = DETAILED_ELIGIBILITY.find((e) => e.programme.includes('M.E'))
    expect(JSON.stringify(me)).toContain('CEETA-PG')
    expect(JSON.stringify([OVERVIEW, FAQS])).not.toMatch(/TNEA[^.]{0,40}(administered|conducted) by Anna University/)
  })
})

describe('blog posts', () => {
  it('removes only the dead degree links', () => {
    expect(withoutDegreeLinks('<p><a target="_blank" href="http://B.Tech"><strong>B.Tech</strong></a> and <a href="/fees">fees</a></p>')).toBe(
      '<p><strong>B.Tech</strong> and <a href="/fees">fees</a></p>'
    )
    const post = { title: 't', excerpt: null, published_at: '2027-01-02T00:00:00Z', content_html: '<a href="http://M.Tech">M.Tech</a>', seo: { title: 't', description: null } }
    expect(withEngineeringPostFixes(post).content_html).toBe('M.Tech')
  })
})
