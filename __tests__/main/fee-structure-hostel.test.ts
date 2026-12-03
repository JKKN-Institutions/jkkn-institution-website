// www.jkkn.ac.in/fee-structure FAQ: hostel and mess amounts come from the college's fee config (2026-12-03).
import { describe, expect, it } from 'vitest'
import { applyMainCmsPageOverrides, FEE_SLUG, HOSTEL_NEW, HOSTEL_OLD } from '@/lib/institutions/main/cms-page-overrides'

// The FAQ answer as served on 2026-12-03 (other props trimmed).
const blocks = [
  {
    component_name: 'FaqBlock',
    props: {
      faqs: [{ question: 'Are there any hidden costs?', answer: `No hidden costs. Additional optional costs — ${HOSTEL_OLD}, transport (₹25,000–₹48,000/year based on route).` }],
    },
  },
]

describe('main /fee-structure hostel fees', () => {
  it('swaps only the hostel and mess amounts and does not change the blocks passed in', () => {
    const out = JSON.stringify(applyMainCmsPageOverrides(FEE_SLUG, blocks))
    expect(out).toContain(HOSTEL_NEW)
    expect(out).toContain('transport (₹25,000–₹48,000/year based on route)')
    expect(JSON.stringify(blocks)).toContain(HOSTEL_OLD)
  })

  it('leaves every other page alone', () => {
    expect(applyMainCmsPageOverrides('about', blocks)).toBe(blocks)
  })
})
