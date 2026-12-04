// www CMS pages: hospital size, NAAC grade and placement figures without a source are corrected when the page is read.
// Texts below are the ones served on 2026-12-04 (other props trimmed).
import { describe, expect, it } from 'vitest'
import { HOME_SLUG, HOSPITAL_FAQS } from '@/lib/institutions/main/claim-corrections'
import { applyMainCmsPageOverrides, applyMainCmsSeoOverrides, NAAC_BY_COLLEGE } from '@/lib/institutions/main/cms-page-overrides'

const block = (component_name: string, props: Record<string, unknown>) => ({ component_name, props })

describe('main site claim corrections', () => {
  it('home: the placement stat becomes the NAAC-accredited college count and the input is not changed', () => {
    const blocks = [block('StatsCounter', { stats: [{ label: 'Placement Rate', value: '92', suffix: '%+' }], tagline: 'NAAC A Accredited | AICTE' })]
    const out = applyMainCmsPageOverrides(HOME_SLUG, blocks)
    expect(out[0].props).toEqual({
      stats: [{ label: 'NAAC-Accredited Colleges', value: '5', suffix: '' }],
      tagline: '5 NAAC-Accredited Colleges | AICTE',
    })
    expect(JSON.stringify(blocks)).toContain('Placement Rate')
  })

  it('hospital: 500-bed questions are replaced and the sample stories block is dropped', () => {
    const faq = { question: 'q', answer: 'The JKKN Teaching Hospital is a 500-bed multi-specialty tertiary care facility attached to the campus.' }
    const out = applyMainCmsPageOverrides('hospital', [block('FAQSectionBlock', { faqs: [faq] }), block('EducationStories', {})])
    expect(out).toHaveLength(1)
    expect(out[0].props).toEqual({ faqs: HOSPITAL_FAQS })
  })

  it('hospital: questions rewritten in the CMS are left alone', () => {
    const faqs = [{ question: 'Timings?', answer: '9 am to 4 pm' }]
    expect(applyMainCmsPageOverrides('hospital', [block('FAQSectionBlock', { faqs })])[0].props).toEqual({ faqs })
  })

  it('testimonials: a quote with a 500-bed hospital or a pay figure is left out, never reworded', () => {
    const keep = { name: 'A', content: 'The hostel is secure.' }
    const drop = { name: 'B', content: 'Clinical exposure at the 500-bed teaching hospital.' }
    expect(applyMainCmsPageOverrides('testimonials', [block('Testimonials', { testimonials: [keep, drop] })])[0].props).toEqual({ testimonials: [keep] })
  })

  it('accreditation: the title and description no longer say NAAC A+', () => {
    const seo = applyMainCmsSeoOverrides('accreditation', {
      meta_title: 'JKKN Accreditations | NAAC A+, NIRF, DCI, PCI, INC, AICTE',
      og_description: 'NAAC A+ accredited and approved by DCI, PCI, INC, AICTE, UGC.',
      robots: null,
    })
    expect(JSON.stringify(seo)).not.toContain('A+,')
    expect(seo?.robots).toBeNull()
    expect(NAAC_BY_COLLEGE).toContain('Nursing B++')
  })
})
