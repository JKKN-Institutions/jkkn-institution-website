// www.jkkn.ac.in/fee-structure FAQ: hostel, mess and bus amounts are the college's own (2026-12-03).
import { describe, expect, it } from 'vitest'
import { applyMainCmsPageOverrides, BUS_NEW, BUS_OLD, FEE_SLUG, HOSTEL_NEW, HOSTEL_OLD } from '@/lib/institutions/main/cms-page-overrides'

// The FAQ answer as served on 2026-12-03 (other props trimmed).
const blocks = [
  {
    component_name: 'FaqBlock',
    props: {
      faqs: [{ question: 'Are there any hidden costs?', answer: `No hidden costs. Additional optional costs — ${HOSTEL_OLD}, ${BUS_OLD}.` }],
    },
  },
]

describe('main /fee-structure hostel and bus fees', () => {
  it('swaps the hostel, mess and bus amounts and does not change the blocks passed in', () => {
    const out = JSON.stringify(applyMainCmsPageOverrides(FEE_SLUG, blocks))
    expect(out).toContain(HOSTEL_NEW)
    expect(out).toContain(BUS_NEW)
    expect(out).not.toContain(BUS_OLD)
    expect(JSON.stringify(blocks)).toContain(HOSTEL_OLD)
  })

  it('leaves every other page alone', () => {
    expect(applyMainCmsPageOverrides('contact', blocks)).toBe(blocks)
  })
})
