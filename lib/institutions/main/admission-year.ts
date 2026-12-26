/**
 * Admission year on www.jkkn.ac.in CMS pages, corrected when the page is read (the user's choice 2026-12-26:
 * 2027-28, as already live on the college sites). TN counselling for 2026-27 ended on 28 November 2026.
 * Texts read from the live pages on 2026-12-26; a text edited in the CMS no longer matches and passes through
 * unchanged. No database row is edited.
 *
 * What stays on its own year, on purpose:
 * - Fees: the published fees are the 2026-27 fees. The fee pages keep that year and say 2027-28 is not announced.
 * - Scholarship schemes and placement highlights: the year is the year of the data.
 * - The enquiry form address (jkkn-admission-2026): the CRM team changes only its title.
 */
import { HOME_SLUG } from './claim-corrections'

type Swap = readonly [old: string, next: string]

const APPLY: Swap = ['Apply for 2026-27', 'Apply for 2027-28']
const LABEL: Swap = ['Admissions 2026-27', 'Admissions 2027-28']

/** Page text and the title / description row alike. Longer texts first. */
const BY_SLUG: Readonly<Record<string, readonly Swap[]>> = {
  [HOME_SLUG]: [
    ['Admissions 2026 open now!', 'Enquiries for 2027-28 are open.'],
    LABEL,
    ['ONLINE ADMISSIONS 2026-27', 'ONLINE ADMISSIONS 2027-28'],
    ['How can I apply for admission at JKKN for 2026-27?', 'How can I apply for admission at JKKN for 2027-28?'],
  ],
  about: [LABEL],
  'how-to-reach': [LABEL],
  'rankings-and-recognitions': [APPLY],
  'courses-offered': [
    ['JKKN Institutions Admissions 2026-27 are now open. Secure your seat today.', 'Enquiries for 2027-28 are open.'],
    ['Applications for 2026-27 are open.', 'Enquiries for 2027-28 are open.'],
    ['Admissions 2026-27 Open', 'Admissions 2027-28'],
    APPLY,
  ],
  placements: [['Admissions 2026-27 open now.', 'Enquiries for 2027-28 are open.'], ['Apply Now for 2026-27', 'Apply Now for 2027-28'], APPLY],
  'nursing-courses': [['Admissions 2026-27 open.', 'Enquiries for 2027-28 are open.']],
  'admission-guide': [['2025-26', '2027-28']],
  'how-to-apply': [
    ['JKKN Admissions 2025-26', 'JKKN Admissions 2027-28'],
    ['When is the last date to apply for JKKN 2025-26?', 'When is the last date to apply for JKKN 2027-28?'],
    [
      'Application deadlines vary by program. For most UG programs, applications close by 30th June 2025. For medical programs (BDS, Pharm.D, B.Sc Nursing), deadlines follow NEET counselling schedules usually July-September. PG deadlines typically close by 31st July 2025. Late applications may be accepted with a late fee subject to seat availability.',
      'The 2027-28 dates are not announced yet. Dental, pharmacy, nursing and allied health dates come from the TN Selection Committee (tnmedicalselection.net), and engineering dates from TNEA (tneaonline.org). For Arts and Science and B.Ed, ask the admission office on +91 93458 55001.',
    ],
  ],
  // No year belongs on these: nothing on the page is tied to one.
  'why-jkkn': [
    ['8 Reasons to Pick JKKN Institutions 2025-26', '8 Reasons to Pick JKKN Institutions'],
    [' Limited seats for 2025-26.', ''],
  ],
  'counseling-guide': [['TN Counselling Guide 2025-26', 'TN Counselling Guide']],
  news: [['Latest Updates 2025-26', 'Latest Updates']],
  scholarships: [['JKKN Scholarships 2025-26', 'JKKN Scholarships']],
  // The page prints the 2026-27 fees; its title still said 2025-26.
  'fee-structure': [
    ['JKKN Fee Structure 2025-26', 'JKKN Fee Structure 2026-27'],
    ['JKKN Fees 2025-26', 'JKKN Fees 2026-27'],
  ],
}

export const NEXT_YEAR_FEE_NOTE = '2027-28 fees are not announced yet.'
const FEE_INTRO = /((?:fee breakdown across all JKKN colleges|course-wise fees|B\.Ed fee structure|programs) for academic year 2026-27\.)(?! 2027-28)/

function isFeePage(slug: string): boolean {
  return slug === 'fee-structure' || slug.startsWith('fee-structure/')
}

function yearText(slug: string, text: string): string {
  return (BY_SLUG[slug] ?? []).reduce((out, [old, next]) => out.split(old).join(next), text)
}

/** Changes every string inside a plain JSON value. A part with nothing to change is returned as it came. */
function mapStrings(value: unknown, change: (text: string) => string): unknown {
  if (typeof value === 'string') return change(value)
  if (Array.isArray(value)) {
    const out = value.map((item) => mapStrings(item, change))
    return out.some((item, i) => item !== value[i]) ? out : value
  }
  if (typeof value === 'object' && value !== null) {
    const before = Object.entries(value)
    const after = before.map(([key, item]) => [key, mapStrings(item, change)] as const)
    return after.some(([, item], i) => item !== before[i][1]) ? Object.fromEntries(after) : value
  }
  return value
}

/** Block props of a www page. The fee pages also get one line saying the 2027-28 fees are not announced. */
export function yearInProps<T>(slug: string, props: T): T {
  if (!(slug in BY_SLUG) && !isFeePage(slug)) return props
  let noted = false
  return mapStrings(props, (text) => {
    const out = yearText(slug, text)
    // The hub repeats the year in a second line ("Select a college to view ..."); one note per block is enough.
    if (!isFeePage(slug) || noted || out.startsWith('Select a college') || !FEE_INTRO.test(out)) return out
    noted = true
    return out.replace(FEE_INTRO, `$1 ${NEXT_YEAR_FEE_NOTE}`)
  }) as T
}

/** Title and description row of a www page. */
export function yearInSeo<T extends object>(slug: string, seo: T): T {
  return slug in BY_SLUG ? (mapStrings(seo, (text) => yearText(slug, text)) as T) : seo
}
