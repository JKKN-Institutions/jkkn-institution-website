/**
 * Entrance test and counselling names on engg.jkkn.ac.in, from the official notices (2026-12-23).
 *
 * - M.E. / M.Tech.: CEETA-PG. TANCET is for MBA and MCA (TANCET / CEETA-PG 2026 information brochure, Anna University).
 * - TNEA is conducted by the Directorate of Technical Education, Chennai (heading of the official TNEA 2026 schedule).
 *
 * The /admissions sections can come from Supabase site_settings, so the old lines are also swapped at render time.
 * No database row is edited; once the rows are corrected this is a no-op. MBA lines (TANCET) are not touched.
 */
export const TNEA_AUTHORITY = 'the Directorate of Technical Education, Tamil Nadu'

type Rule = readonly [old: string, next: string]

const HUB_RULES: readonly Rule[] = [
  ['TANCET score preferred', 'CEETA-PG score preferred'],
  ['TNEA counselling administered by Anna University, Chennai,', `TNEA counselling conducted by ${TNEA_AUTHORITY},`],
  ['TNEA counselling (Anna University)', 'TNEA counselling'],
  ['TNEA is conducted by Anna University.', `TNEA is conducted by ${TNEA_AUTHORITY}.`],
]

/** A copy of the data with the official names in every string; the input is not changed. */
export function withOfficialExamNames<T>(value: T): T {
  if (typeof value === 'string') {
    return HUB_RULES.reduce<string>((text, [old, next]) => text.split(old).join(next), value) as T
  }
  if (Array.isArray(value)) return value.map((item) => withOfficialExamNames(item)) as T
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, withOfficialExamNames(item)])) as T
  }
  return value
}

/** Degree names the blog editor turned into links to addresses that do not exist (http://B.Tech, http://M.Tech, http://B.Com). */
const DEGREE_LINK = /<a [^>]*href="https?:\/\/(?:B|M)\.(?:Tech|Com)\/?"[^>]*>(.*?)<\/a>/gi

export function withoutDegreeLinks(html: string): string {
  return html.replace(DEGREE_LINK, '$1')
}
