import { createPublicSupabaseClient } from '@/lib/supabase/server'
import {
  OVERVIEW,
  PROGRAMS_TABLE,
  DETAILED_ELIGIBILITY,
  ADMISSION_STEPS,
  PROCESS_GUIDELINES,
  REQUIRED_DOCUMENTS,
  FEE_STRUCTURE,
  ADMISSION_DATES,
  SCHOLARSHIP_GROUPS,
  FAQS,
  type ProgramTableRow,
  type DetailedEligibilityItem,
  type AdmissionStep,
  type DocumentItem,
  type FeeEntry,
  type ScholarshipGroup,
  type FAQItem,
} from './admissions-data'
import type { AdmissionDateItem } from '@/lib/cms/registry-types'
import { withOfficialMbaText } from './admissions-mba-override'
import { withHonestAdmissionsFaqs } from './admissions-faq-override'
import { withOfficialExamNames } from './official-exam-names'

export interface EngineeringAdmissionsData {
  overview: string
  programs: ProgramTableRow[]
  eligibility: DetailedEligibilityItem[]
  steps: AdmissionStep[]
  guidelines: string[]
  documents: { common: DocumentItem[]; ugOnly: DocumentItem[]; pgOnly: DocumentItem[] }
  feeStructure: FeeEntry[]
  dates: AdmissionDateItem[]
  scholarshipGroups: ScholarshipGroup[]
  faqs: FAQItem[]
}

/**
 * Fetch all engineering admissions page data from site_settings (category = 'admissions').
 * Falls back to static data from admissions-data.ts if Supabase is unreachable or rows are missing.
 *
 * Uses createPublicSupabaseClient() — no cookies — so the page can be statically rendered (ISR).
 *
 * To update any section: run an UPDATE on site_settings WHERE setting_key = 'admissions_<section>'
 * The page will reflect changes within the next ISR revalidation cycle (86400s / 24h).
 * To force an immediate update, trigger a revalidation or redeploy.
 */
export async function fetchEngineeringAdmissionsData(): Promise<EngineeringAdmissionsData> {
  try {
    const supabase = createPublicSupabaseClient()

    const { data, error } = await supabase
      .from('site_settings')
      .select('setting_key, setting_value')
      .eq('category', 'admissions')
      .eq('is_public', true)

    if (error || !data || data.length === 0) {
      return staticFallback()
    }

    // Build a map: setting_key → parsed value
    const map = Object.fromEntries(
      data.map((row) => [row.setting_key, row.setting_value])
    )

    // Validate that fee structure from DB matches the new shape (gqFee/mqFee/category).
    // If not, fall back to static data to avoid empty tables from legacy rows.
    const rawFees = map.admissions_fee_structure as unknown
    const isValidFeeStructure =
      Array.isArray(rawFees) &&
      rawFees.length > 0 &&
      rawFees.every(
        (f): f is FeeEntry =>
          f !== null &&
          typeof f === 'object' &&
          'gqFee' in f &&
          'mqFee' in f &&
          'category' in f
      )

    // DB rows can still carry unsourced MBA lines; map them to the official text (2026-11-03, GL6-376).
    return withOfficialExamNames(withOfficialMbaText({
      overview:          (map.admissions_overview          as string)                                                ?? OVERVIEW,
      programs:          (map.admissions_programs          as ProgramTableRow[])                                     ?? PROGRAMS_TABLE,
      eligibility:       (map.admissions_eligibility       as DetailedEligibilityItem[])                             ?? DETAILED_ELIGIBILITY,
      steps:             (map.admissions_steps             as AdmissionStep[])                                       ?? ADMISSION_STEPS,
      guidelines:        (map.admissions_guidelines        as string[])                                              ?? PROCESS_GUIDELINES,
      documents:         (map.admissions_documents         as EngineeringAdmissionsData['documents'])                ?? REQUIRED_DOCUMENTS,
      feeStructure:      isValidFeeStructure ? (rawFees as FeeEntry[]) : FEE_STRUCTURE,
      // The admissions_dates row still holds the 2026 cycle (April 1, 2026 ...), so the official table is used instead.
      dates:             ADMISSION_DATES,
      scholarshipGroups: (map.admissions_scholarship_groups as ScholarshipGroup[])                                   ?? SCHOLARSHIP_GROUPS,
      faqs:              withHonestAdmissionsFaqs((map.admissions_faqs as FAQItem[]) ?? FAQS),
    }))
  } catch {
    // Network error or misconfigured env — silently fall back to static data
    return staticFallback()
  }
}

function staticFallback(): EngineeringAdmissionsData {
  return {
    overview:          OVERVIEW,
    programs:          PROGRAMS_TABLE,
    eligibility:       DETAILED_ELIGIBILITY,
    steps:             ADMISSION_STEPS,
    guidelines:        PROCESS_GUIDELINES,
    documents:         REQUIRED_DOCUMENTS,
    feeStructure:      FEE_STRUCTURE,
    dates:             ADMISSION_DATES,
    scholarshipGroups: SCHOLARSHIP_GROUPS,
    faqs:              withHonestAdmissionsFaqs(FAQS),
  }
}
