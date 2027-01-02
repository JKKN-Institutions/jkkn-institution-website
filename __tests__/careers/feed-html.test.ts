import { describe, expect, it } from 'vitest'
import { feedDescriptionHtml as html } from '@/lib/utils/careers-feed-html'

describe('feedDescriptionHtml', () => {
  it('turns one flat line into bold section names, paragraphs and lists', () => {
    expect(html('About the College: JKKN is a college. Responsibilities: Teach students. Guide Ph.D. Scholars. Note: Salary is open\n\nQualifications: M.D.S.'))
      .toBe('<p><strong>About the College:</strong></p><p>JKKN is a college.</p>'
        + '<p><strong>Responsibilities:</strong></p><ul><li>Teach students.</li><li>Guide Ph.D. Scholars.</li></ul>'
        + '<p><strong>Note:</strong></p><p>Salary is open</p><p><strong>Qualifications:</strong></p><p>M.D.S.</p>')
  })

  it('wraps text that has no section name, and breaks a very long run', () => {
    expect(html('Teach R & D well')).toBe('<p>Teach R & D well</p>')
    const long = html(Array.from({ length: 12 }, (_, i) => `Sentence ${'word '.repeat(12)}number ${i}.`).join(' '))
    expect(long.match(/<p>/g)).toHaveLength(4)
  })

  it('keeps a list number with its own text', () => {
    const text = `1. First point. 2. Second point. ${'More words here. '.repeat(50)}`
    expect(html(text)).toContain('<p>1. First point. 2. Second point. ')
  })

  it('still splits after a sentence that only mentions an abbreviation', () => {
    expect(html('Qualifications: M.Sc. in Physics is needed. Good English.'))
      .toBe('<p><strong>Qualifications:</strong></p><ul><li>M.Sc. in Physics is needed.</li><li>Good English.</li></ul>')
  })

  it('reads the markdown two jobs carry', () => {
    expect(html('### **Lecturer**\n\n**Department:** Physiology\n---\n* Teach\n* Guide'))
      .toBe('<p><strong>Lecturer</strong></p><p><strong>Department:</strong> Physiology</p><ul><li>Teach</li><li>Guide</li></ul>')
  })

  it('uses only the tags Indeed lists and drops empty ones', () => {
    expect(html('<p><u>Role</u></p><p></p><p><br></p><ol><li><p>one</p><p>two</p></li></ol>'))
      .toBe('<p>Role</p><ul><li>one<br>two</li></ul>')
  })

  it('puts loose text and stray list items in a block and closes every tag', () => {
    expect(html('<p>a <strong>b</p>\n\nQualifications: B.E.')).toBe('<p>a <strong>b</strong></p><p><strong>Qualifications:</strong></p><p>B.E.</p>')
    expect(html('<li>one<li>two')).toBe('<ul><li>one</li><li>two</li></ul>')
    expect(html('<ul><li>a<ul><li>b</li></ul></li></ul>')).toBe('<ul><li>a<ul><li>b</li></ul></li></ul>')
  })
})
