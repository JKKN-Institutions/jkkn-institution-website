import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ENGG_DEFAULT_PROGRAMME_BY_SLUG } from '@/lib/enquiry/crm-programmes'

// The enquiry form after the hero on the course pages (2026-12-26): one per page, opening on that page's programme.
const FILES: Record<string, string> = {
  'be-cse': 'be-cse', 'be-ece': 'be-ece', 'be-eee': 'be-eee', 'be-mechanical': 'be-mechanical', 'btech-it': 'be-it', mba: 'mba', 'me-cse': 'me-cse',
}

describe('top enquiry form on the Engineering course pages', () => {
  it('covers every programme the form can pre-select', () => {
    expect(Object.keys(FILES).sort()).toEqual(Object.keys(ENGG_DEFAULT_PROGRAMME_BY_SLUG).sort())
  })

  it('sits once per page, right after the hero, with its own slug', () => {
    for (const [slug, file] of Object.entries(FILES)) {
      const src = readFileSync(`components/cms-blocks/content/${file}-course-page.tsx`, 'utf8')
      expect(src.match(/<CourseTopEnquiry\b/g), file).toHaveLength(1)
      expect(src, file).toMatch(new RegExp(`<HeroSection\\b[\\s\\S]*?/>\\r?\\n\\s*<CourseTopEnquiry slug="${slug}"`))
    }
  })
})
