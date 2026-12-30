// engg.jkkn.ac.in/contact (values as the live page served them on 2026-12-30).
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { applyEngineeringCmsPageOverrides, applyEngineeringCmsSeoOverrides } from '@/lib/institutions/engineering/cms-page-overrides'

const block = () => ({
  component_name: 'ContactPage',
  props: {
    headerTitle: 'Contact Us',
    contactCards: [
      { id: 'phone', type: 'phone', link: 'tel:+919345855001', value: '+(91) 93458 55001' },
      { id: 'email', type: 'email', link: 'mailto:engg@jkkn.ac.in', value: 'engg@jkkn.ac.in' },
      {
        id: 'address',
        type: 'address',
        link: 'https://maps.google.com/?q=JKKN+Educational+Institutions',
        value: 'JKKN College of Engineering and Technologyy,Natarajapuram, NH-544 (Salem to Coimbatore), Kumarapalayam - 638183, Namakkal (DT)',
      },
    ],
  },
})
type Out = { props: { contactCards: { value: string; link: string }[] } }

describe('Engineering /contact', () => {
  it('corrects the address and the phone format, and nothing else', () => {
    const input = block()
    const [out] = applyEngineeringCmsPageOverrides('contact', [input]) as unknown as Out[]
    expect(out.props.contactCards.map((c) => c.value)).toEqual([
      '+91 93458 55001',
      'engg@jkkn.ac.in',
      'JKKN College of Engineering and Technology, Natarajapuram, NH-544 (Salem to Coimbatore), Kumarapalayam - 638183, Namakkal (DT)',
    ])
    expect(out.props.contactCards[2].link).toContain('query=JKKN+College+of+Engineering+and+Technology')
    expect(input).toEqual(block())
    expect(applyEngineeringCmsPageOverrides('about', [block()])[0]).toEqual(block())
  })

  it('says 18 km from Erode in the description, and leaves an edited text alone', () => {
    const old = 'NH-544, Komarapalayam, 15 km from Erode. Call +91-9345855001'
    const seo = { meta_title: 'Contact', meta_description: old, og_description: null, twitter_description: 'Edited in the CMS' }
    expect(applyEngineeringCmsSeoOverrides('contact', seo)).toEqual({ ...seo, meta_description: old.replace('15 km', '18 km') })
  })

  it('has one enquiry form: in the page, not again above the footer', () => {
    const page = readFileSync('components/public/engineering/contact-page.tsx', 'utf8')
    expect(page.match(/<EnquiryForm\b/g)).toHaveLength(1)
    expect(readFileSync('components/lead/enquiry-section.tsx', 'utf8')).toContain(
      "site.id === 'engineering' && segments.length === 1 && segments[0] === 'contact'"
    )
  })
})
