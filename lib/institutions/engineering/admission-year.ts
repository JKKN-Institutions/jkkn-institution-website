import { withoutDegreeLinks } from './official-exam-names'

/**
 * Admission-cycle wording for engg.jkkn.ac.in (2026-12-23), same idea as the Dental, Pharmacy, Nursing and AHS sites.
 *
 * Fees stay labelled 2026-27 until the college announces the 2027-28 fees; the note below says so.
 *
 * The blog posts live in MyJKKN, so their wording is corrected when a post is read. Only exact phrases that name the
 * admission cycle move to 2027. Fee headings, market figures ("$350 billion by 2026") and event dates stay as they are.
 * Posts published from this day on are left alone: their writers already know the cycle.
 */
export const NEXT_YEAR_FEE_NOTE = 'Fees for 2027-28 will be added here when they are announced.'

type Pair = readonly [from: string, to: string]

const WRITTEN_BEFORE = '2026-12-23'
const LAST_CYCLE = 'Important Dates — 2026–27 cycle (2027–28 dates are not announced yet)'

export const ENGG_BLOG_YEAR_PHRASES: readonly Pair[] = [
  ['Admission Guide for 2026', 'Admission Guide for 2027'],
  ['Complete Guide 2026–27', 'Complete Guide 2027–28'],
  ['Complete Guide 2026-27', 'Complete Guide 2027-28'],
  ['– 2026 Guide', '– 2027 Guide'],
  // section headings: the admission is for 2027-28, the fee table below them is still 2026-27
  ['Admission, Eligibility &amp; Fees for 2026–27', 'Admission 2027–28, Eligibility &amp; Fees'],
  ['Admission, Eligibility &amp; Fee Structure (2026–27)', 'Admission 2027–28, Eligibility &amp; Fee Structure'],
  ['Admission, Eligibility &amp; Fees — 2026–27', 'Admission 2027–28, Eligibility &amp; Fees'],
  // career headings
  ['jobs that pay well in 2026', 'jobs that pay well in 2027'],
  ['Mechanical jobs in 2026', 'Mechanical jobs in 2027'],
  ['Career Paths in 2026', 'Career Paths in 2027'],
  ['Salaries in 2026', 'Salaries in 2027'],
  ['Cybersecurity Demand in 2026', 'Cybersecurity Demand in 2027'],
  ['career opportunities in 2026', 'career opportunities in 2027'],
  ['In 2026, the answer', 'In 2027, the answer'],
  // rules and windows
  ['as of July 1, 2026', 'as of July 1 of the admission year'],
  ['Admission window: <strong>May 1 – July 31, 2026</strong>', 'Admission enquiries for 2027–28: <strong>open now</strong>'],
  ['<h3>Admission Window</h3><p>May 1, 2026 – July 31, 2026</p>', '<h3>Admission Window</h3><p>Enquiries for 2027–28 are open</p>'],
  ['Admissions open from May 1 to July 31, 2026.', 'Enquiries for 2027–28 are open.'],
  // date tables: the rows are last cycle's dates, so the heading says so
  ['<h1>Important Admission Dates (2026)</h1>', `<h1>${LAST_CYCLE}</h1>`],
  ['<h1>Important Dates — 2026 Admissions</h1>', `<h1>${LAST_CYCLE}</h1>`],
  ['<h1>Important Dates — 2026 Admission Cycle</h1>', `<h1>${LAST_CYCLE}</h1>`],
  ['<h1>Important Dates (Tentative)</h1>', `<h1>${LAST_CYCLE}</h1>`],
  ['<h1>Important Dates</h1>', `<h1>${LAST_CYCLE}</h1>`],
]

interface YearPost {
  title: string
  excerpt: string | null
  published_at: string | null
  content_html?: string
  seo: { title: string; description: string | null }
}

/** Every engineering post: dead degree links removed, then the admission wording. */
export function withEngineeringPostFixes<T extends YearPost>(post: T): T {
  const html = post.content_html
  return withEngineeringAdmissionYear(typeof html === 'string' ? { ...post, content_html: withoutDegreeLinks(html) } : post)
}

/** The same MyJKKN post with its admission wording moved to 2027. */
export function withEngineeringAdmissionYear<T extends YearPost>(post: T): T {
  if (post.published_at && post.published_at >= WRITTEN_BEFORE) return post
  const fix = <S extends string | null | undefined>(text: S): S =>
    (typeof text === 'string'
      ? ENGG_BLOG_YEAR_PHRASES.reduce<string>((out, [from, to]) => out.split(from).join(to), text)
      : text) as S
  return {
    ...post,
    title: fix(post.title),
    excerpt: fix(post.excerpt),
    content_html: fix(post.content_html),
    seo: { ...post.seo, title: fix(post.seo.title), description: fix(post.seo.description) },
  }
}
