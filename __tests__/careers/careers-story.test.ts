import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  CLINICAL_COLLEGES, REPLY_TIME_NOTE, STAFF_VOICES, STAFF_VOICES_ENABLED, clinicalCollegeFor, roleKindFor,
} from '@/lib/content/careers-story'

// Guards the trust rules of the careers story (Director, 3 Dec 2026).
const source = readFileSync('lib/content/careers-story.ts', 'utf8')
// Copy only: strip comments, where the rules themselves name the banned words.
const copy = source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')

describe('careers story content', () => {
  it('says learner and solution, never student or project', () => {
    expect(copy).not.toMatch(/\bstudents?\b/i)
    expect(copy).not.toMatch(/\bprojects?\b/i)
  })

  it('uses none of the unsourced figures', () => {
    for (const banned of ['92%', '400+', '50,000', 'placement']) expect(copy).not.toContain(banned)
  })

  it('keeps the reply-time and staff-voices slots switched off', () => {
    expect(REPLY_TIME_NOTE).toBeNull()
    expect(STAFF_VOICES_ENABLED).toBe(false)
    expect(STAFF_VOICES).toEqual([])
  })

  it('matches the four health-science colleges by their feed names', () => {
    expect(clinicalCollegeFor('JKKN Dental College and Hospital')?.key).toBe('dental')
    expect(clinicalCollegeFor('JKKN College of Nursing and Research')?.key).toBe('nursing')
    expect(clinicalCollegeFor('JKKN College of Pharmacy')?.key).toBe('pharmacy')
    expect(clinicalCollegeFor('JKKN College of Allied Health Sciences')?.key).toBe('allied-health')
    expect(clinicalCollegeFor('JKKN College of Engineering and Technology')).toBeNull()
    expect(clinicalCollegeFor(null)).toBeNull()
    expect(CLINICAL_COLLEGES).toHaveLength(4)
  })

  it('never gives a non-clinical college the clinical story', () => {
    expect(roleKindFor('teaching_faculty', 'JKKN Dental College and Hospital')).toBe('clinical-teaching')
    expect(roleKindFor('non_teaching', 'JKKN Dental College and Hospital')).toBe('clinical-support')
    expect(roleKindFor('teaching_faculty', 'JKKN College of Engineering and Technology')).toBe('teaching')
    expect(roleKindFor('non_teaching', 'JKKN Main Office')).toBe('support')
  })
})
