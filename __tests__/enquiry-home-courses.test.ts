import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { ENGG_DEFAULT_PROGRAMME_BY_SLUG } from '@/lib/enquiry/crm-programmes'
import { HOME_COURSES } from '@/lib/enquiry/home-courses'

describe('homepage course buttons', () => {
  it('Engineering: every button opens a page that exists', () => {
    for (const { href } of HOME_COURSES.engineering) {
      expect(existsSync(join(process.cwd(), 'app/(public)', href, 'page.tsx')), href).toBe(true)
    }
  })

  it('Engineering: every course whose page pre-selects a programme has a button, and only those', () => {
    const slugs = HOME_COURSES.engineering.map((c) => c.href.replace('/admissions', '').replace('/', '')).filter(Boolean)
    expect(slugs.sort()).toEqual(Object.keys(ENGG_DEFAULT_PROGRAMME_BY_SLUG).sort())
  })

  it('www: every button goes to a JKKN college site over https, with no utm', () => {
    for (const { href } of HOME_COURSES.main) {
      const url = new URL(href)
      expect(url.protocol).toBe('https:')
      expect(url.hostname.endsWith('.jkkn.ac.in')).toBe(true)
      expect(url.search).toBe('')
    }
    expect(new Set(HOME_COURSES.main.map((c) => new URL(c.href).hostname)).size).toBe(7)
  })

  it('no label or address twice', () => {
    for (const list of Object.values(HOME_COURSES)) {
      expect(new Set(list.map((c) => c.label)).size).toBe(list.length)
      expect(new Set(list.map((c) => c.href)).size).toBe(list.length)
    }
  })
})
