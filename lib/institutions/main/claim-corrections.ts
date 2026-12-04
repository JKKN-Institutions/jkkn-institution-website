/**
 * Claims on www.jkkn.ac.in CMS pages that no official record supports, corrected when the page is read
 * (the user's choice 2026-12-04). Texts read from the live pages on 2026-12-04; a text edited in the CMS
 * no longer matches and passes through unchanged. No database row is edited.
 *
 * - Hospital: pages said 500-bed and 350-bed. The Dental college's NAAC self-study report (2024) describes a
 *   dental hospital and prints no bed count; the Dental site says 200+ chairs. B.Sc Nursing, Pharm.D and allied
 *   health learners train at partner hospitals (each college's own site).
 * - NAAC: pages said a group grade of A or A+. NAAC grades each college separately (see NAAC_BY_COLLEGE).
 * - Placement: pages said 92% and 95% and named packages. No source exists for a group-wide figure.
 */
import { NAAC_BY_COLLEGE } from './naac'

type Props = Record<string, unknown>
type Swap = readonly [old: string, next: string]

export const HOME_SLUG = 'home'

/** Same wrong text on several pages. Longer texts first, so a short one never breaks a long one. */
const EVERYWHERE: readonly Swap[] = [
  ['NAAC A Accredited Quality', 'Five NAAC-Accredited Colleges'],
  ['NAAC A Accredited', '5 NAAC-Accredited Colleges'],
  ['Clinical training at attached hospital.', 'Clinical training at four partner hospitals in Erode.'],
]

const BY_SLUG: Readonly<Record<string, readonly Swap[]>> = {
  [HOME_SLUG]: [
    [' with 92% Placement Success.', '.'],
    ['92% Placement Success Rate', 'Dedicated Placement Cell'],
    [
      'With comprehensive soft skills training, mock interviews, industry internships, and on-campus recruitment drives, 92%+ of our eligible Learners secure placements before graduation.',
      'It offers soft skills training, mock interviews, industry internships and on-campus recruitment drives.',
    ],
    [
      'JKKN A accreditation from the National Assessment and Accreditation Council validates our world-class infrastructure, qualified Learning Facilitators, innovative learning framework, and Learner-centric governance. This recognition ensures your education meets national benchmarks of excellence.',
      `NAAC accredits each college separately: ${NAAC_BY_COLLEGE}.`,
    ],
    ['500-bed multi-specialty hospital', '200+ chair dental hospital'],
    [
      'Multi-Specialty Hospital for clinical training and community healthcare',
      'Dental hospital on campus and partner hospitals for clinical training',
    ],
    [
      'We are also NAAC A accredited, ensuring the highest quality standards in education.',
      `Five colleges are NAAC accredited, each with its own grade: ${NAAC_BY_COLLEGE}.`,
    ],
    [
      'JKKN Institutions boasts an impressive 92%+ placement rate across all programs. Our dedicated placement cell',
      'Placement results differ by college and course, so ask for the latest figures of your course. Our dedicated placement cell',
    ],
    ['(3) 92%+ placement rate with 100+ recruiting partners', '(3) Placement cell with 100+ recruiting partners'],
    ['(4) NAAC A accredited ensuring quality education', '(4) Five NAAC-accredited colleges'],
    [' We are consistently ranked as the best college in Erode region for academics, placements, and infrastructure.', ''],
    ['Top-ranked for placements & academics. ', ''],
  ],
  hospital: [
    ['JKKN 500-Bed Teaching Hospital | Multi-Specialty Clinical Campus', 'JKKN Dental Hospital, Komarapalayam | 200+ Dental Chairs'],
    [
      'JKKN operates a 500-bed multi-specialty teaching hospital — clinical backbone for dental, pharmacy, nursing and allied health education in Tamil Nadu.',
      'JKKN dental hospital in Komarapalayam has 200+ dental chairs. See its departments and where nursing, pharmacy and allied health learners train.',
    ],
    [
      'JKKN hospital,JKKN teaching hospital,JKKN 500-bed,medical college Kumarapalayam,teaching hospital Tamil Nadu',
      'JKKN hospital,JKKN dental hospital,dental hospital Komarapalayam',
    ],
    ['500-bed multi-specialty teaching hospital at JKKN campus — clinical excellence for healthcare learners.', 'Dental teaching hospital with 200+ chairs on the JKKN campus.'],
    ['500-bed multi-specialty teaching hospital.', 'Dental teaching hospital with 200+ chairs.'],
    ['500-Bed Multi-Specialty Teaching Hospital', 'JKKN Dental Teaching Hospital'],
    [
      'Clinical excellence at scale — the beating heart of JKKN medical, dental, pharmacy and nursing education.',
      '200+ dental chairs on campus. Nursing, pharmacy and allied health learners train at partner hospitals.',
    ],
    ['The clinical infrastructure behind every JKKN healthcare program', 'The dental hospital on campus and the partner hospitals'],
    [
      'Apply to JKKN healthcare programs and access clinical exposure from day one at our 500-bed teaching hospital.',
      'Dental learners train in the campus dental hospital; nursing, pharmacy and allied health learners train at partner hospitals.',
    ],
  ],
  'why-jkkn': [
    [
      'A 74-year legacy, NAAC A+ accreditation, 500-bed teaching hospital, AI-integrated campus and 95% placement rate — all at the heart of Tamil Nadu.',
      'A 74-year legacy, seven colleges, five of them NAAC accredited, and a 200+ chair dental hospital — all on one campus in Tamil Nadu.',
    ],
    [
      "JKKN offers a rare combination — a 74-year legacy, NAAC A+ accreditation, an on-campus 500-bed teaching hospital, India's first AI-integrated campus, 95% placement rate with international pathways, and transparent fees with generous scholarships. Few private groups in Tamil Nadu match this breadth of credentials and infrastructure at our price point.",
      'JKKN has a 74-year legacy, seven colleges on one campus, five of them NAAC accredited, a dental hospital with 200+ chairs, and a published fee for every course.',
    ],
    [
      'JKKN rivals SRM and Saveetha in healthcare programs (BDS, MDS, Nursing, Pharmacy) with comparable NAAC grades and clinical exposure at a lower fee point. Against PSG and Kongu, JKKN offers broader discipline coverage (dental, pharmacy, nursing, allied health in addition to engineering). Our international placement pathway through NHS UK is a distinct advantage versus most competitors.',
      `Compare the course approval, the NAAC grade, the yearly fee and the distance from home. JKKN's NAAC grades are: ${NAAC_BY_COLLEGE}. Every yearly fee is on the fee structure page.`,
    ],
    [
      "JKKN programs deliver strong ROI. B.Sc Nursing graduates placed abroad earn INR 25–45 lakh per annum, recovering 4-year fees within 18 months. BDS graduates in private practice earn INR 8–15 LPA within 3 years. B.E CSE placements start at INR 3.6–8 LPA. When combined with scholarships (25–100% off), JKKN's ROI is among the best in Tamil Nadu.",
      'It depends on your course, your quota and the job you take. Add up the yearly fee on the fee structure page, take away any scholarship, and ask the placement cell for the latest figures of your course.',
    ],
    ['500-bed multi-specialty teaching hospital (few Indian private groups own one)', 'a 200+ chair dental hospital'],
    [
      '8 reasons to choose JKKN — 74-year legacy, NAAC A+, 500-bed hospital, AI campus, 95% placements. Your complete decision guide.',
      '8 reasons to choose JKKN: a 74-year legacy, seven colleges on one campus, five of them NAAC accredited, a dental hospital and published fees.',
    ],
    ['NAAC A+, 500-bed hospital, AI campus, 95% placements.', 'Seven colleges on one campus, five of them NAAC accredited.'],
  ],
  'faculty-directory': [
    ['150+ clinicians actively practising at the 500-bed teaching hospital', '150+ practising clinicians'],
    ['continue active clinical practice at the JKKN teaching hospital', 'continue active clinical practice'],
  ],
  'campus-tour': [
    ['Tour highlights include — 500-bed multi-specialty teaching hospital', 'Tour highlights include — the 200+ chair dental hospital'],
    ['500-bed hospital', 'dental hospital'],
  ],
  'community-outreach': [
    ['refer serious cases to the JKKN teaching hospital', 'refer serious cases to hospitals'],
    [' During COVID-19, JKKN Teaching Hospital operated as a treatment centre.', ''],
  ],
  'courses-offered': [
    ['with clinical training at the attached 500-bed hospital.', 'with clinical training in its own 200+ chair dental hospital.'],
  ],
  'industry-partnerships': [["Healthcare MoUs are particularly deep given JKKN's in-campus 500-bed hospital. ", '']],
  accreditation: [
    ['JKKN Accreditations | NAAC A+, NIRF, DCI, PCI, INC, AICTE', 'JKKN Accreditations | NAAC, DCI, PCI, INC, AICTE, UGC'],
    [
      'All JKKN accreditations and approvals — NAAC A+, NIRF, DCI, PCI, INC, AICTE, UGC. Verified quality assurance and degree validity.',
      `NAAC grades of each JKKN college (${NAAC_BY_COLLEGE}) and the DCI, PCI, INC, AICTE and UGC approvals.`,
    ],
    ['NAAC A+ accredited and approved by DCI, PCI, INC, AICTE, UGC.', 'Five NAAC-accredited colleges; DCI, PCI, INC, AICTE and UGC approvals.'],
    ['NAAC A+ | DCI | PCI | INC | AICTE | UGC', 'NAAC | DCI | PCI | INC | AICTE | UGC'],
    [
      "Every JKKN programme is approved by India's top regulatory bodies — NAAC A+, NIRF, DCI, PCI, INC, AICTE, UGC and more.",
      `NAAC grades: ${NAAC_BY_COLLEGE}. Approvals: DCI, PCI, INC, AICTE and UGC.`,
    ],
    [
      'Yes. JKKN Institutions holds NAAC A+ accreditation from the National Assessment and Accreditation Council. NAAC A+ is the second-highest tier and signals consistent academic excellence, strong research output, quality infrastructure and effective governance. The accreditation is renewed periodically through rigorous peer review.',
      `Five JKKN colleges are NAAC accredited, each with its own grade: ${NAAC_BY_COLLEGE} (NAAC list as on 14 August 2025).`,
    ],
    [
      'Yes. Multiple JKKN institutions appear in the National Institutional Ranking Framework (NIRF) conducted by the Ministry of Education, Government of India. Rankings are published annually across categories including Pharmacy, Dental, Nursing and Engineering. Latest NIRF data sheets and rankings are available on the dedicated /nirf page.',
      'JKKN colleges file data for NIRF every year. J.K.K. Nattraja College of Pharmacy was in the 102-125 rank band of the Pharmacy list in 2022. The data sheets are on the /nirf page.',
    ],
  ],
  nirf: [
    ['NIRF-ranked JKKN — pharmacy, dental, nursing, engineering.', 'NIRF data of JKKN pharmacy, dental, nursing and engineering.'],
    ['Explore NIRF-ranked JKKN programs', 'Explore JKKN programmes'],
    ['Join a nationally-ranked institution with verified quality metrics.', "See each college's NIRF data sheet before you choose."],
    [
      'JKKN holds both — NAAC A+ accreditation and active NIRF participation across 4 categories — providing dual quality signals.',
      `Five JKKN colleges hold a NAAC grade (${NAAC_BY_COLLEGE}), and JKKN colleges also file NIRF data.`,
    ],
  ],
  placements: [
    ['Placements at JKKN Institutions — 92% Success Rate, 500+ Recruiters', 'Placements at JKKN | Placement Cell and Recruiters'],
    ['Campus Placements at JKKN — 95%+ Success Rate, 100+ Recruiters', 'Campus Placements at JKKN Institutions'],
    [
      'JKKN Institutions placement record: 92%+ placement rate, highest package 8.5 LPA, 500+ recruiting companies including TCS, Infosys, Apollo Hospitals, Cipla, Sun Pharma. Dedicated placement cell with pre-placement training.',
      'The JKKN placement cell gives aptitude training, mock interviews and on-campus drives. Recruiters include TCS, Infosys, Apollo Hospitals, Cipla and Sun Pharma.',
    ],
    [
      '92% Placement Rate | 500+ Recruiting Companies | Highest Package 8.5 LPA | Dedicated Placement Cell Supporting Every Learner',
      'Dedicated Placement Cell | Pre-Placement Training | On-Campus Drives',
    ],
    [' | and 500+ more', ' | and more'],
    ['500+ Recruiting Partners', 'Recruiting Partners'],
    [', and 500+ more companies', ' and more companies'],
    [
      'JKKN Institutions maintains a 92%+ placement rate for eligible graduates across all colleges. The placement cell actively engages with 500+ companies annually to ensure maximum placement opportunities for every learner.',
      'Placement results differ by college and course. Ask the placement cell for the latest figures of your course before you join.',
    ],
    [
      'The highest package offered to JKKN graduates is Rs 8.5 LPA, with an average package of Rs 3.5 LPA. Healthcare graduates from Dental and Pharmacy programs command strong salaries in clinical and pharmaceutical roles.',
      'Packages differ by course, role and company, so there is no single JKKN figure. Ask the placement cell for the latest data of your course.',
    ],
    ['benefit from our 92% placement rate, 500+ recruiting partners, and dedicated placement support.', 'get dedicated placement support.'],
  ],
  recruiters: [
    [
      'Placement packages vary by program and company. B.E CSE/IT average: INR 4.5–7 LPA, with top offers reaching INR 12 LPA from Zoho and Foxconn. B.Sc Nursing international placements: INR 25–45 LPA. BDS/MDS private practice: INR 8–15 LPA after 3 years. Pharm.D Gulf roles: INR 15–25 LPA. MBA: INR 4–8 LPA. These numbers exclude benefits, housing allowances and bonuses that often add 20–40% to stated packages.',
      'Packages differ by course, role and company, so there is no single average. Ask the placement cell for the latest data of your course.',
    ],
  ],
  about: [
    [
      'Yes. JKKN Institutions is accredited by NAAC with an A grade.',
      `Yes. Five JKKN colleges are NAAC accredited, each with its own grade: ${NAAC_BY_COLLEGE}.`,
    ],
  ],
}

/** /hospital questions and answers, used while the CMS still holds the 500-bed text. */
const HOSPITAL_FAQ_MARK = 'The JKKN Teaching Hospital is a 500-bed multi-specialty tertiary care facility'
export const HOSPITAL_FAQS = [
  {
    category: 'facilities',
    question: 'What is the JKKN teaching hospital?',
    answer:
      'It is the dental hospital of JKKN Dental College and Hospital in Komarapalayam. It has 200+ dental chairs, and BDS and MDS learners treat patients there.',
  },
  {
    category: 'academics',
    question: 'Where do nursing, pharmacy and allied health learners train?',
    answer:
      'At partner hospitals. B.Sc Nursing learners train at four hospitals in Erode: Government Headquarters Hospital, Erode Medical Center, Erode Emergency Care Hospital and Senthil Multi Speciality Hospital. Pharm.D learners train at Government Headquarters Hospital, Erode. Allied health partners include Senthil Multispeciality, Lotus and Erode Medical Center.',
  },
  {
    category: 'facilities',
    question: 'How many patients does the dental hospital treat?',
    answer:
      "It treated 2,04,192 outpatients in 2022-23, as reported in the college's NAAC self-study report.",
  },
  {
    category: 'facilities',
    question: 'Which departments does the dental hospital have?',
    answer:
      'Oral Medicine and Radiology, Oral and Maxillofacial Surgery, Prosthodontics, Periodontics, Endodontics, Orthodontics, Pedodontics, Oral Pathology and Public Health Dentistry.',
  },
]

/** Pages whose only wrong text is in EVERYWHERE or in a quote. */
const OTHER_SLUGS = ['our-colleges', 'testimonials']

export function isCorrectedSlug(slug: string): boolean {
  return slug in BY_SLUG || OTHER_SLUGS.includes(slug)
}

/** Whole blocks that held only unsupported numbers or sample people. */
const DROPPED_BLOCKS: Readonly<Record<string, readonly string[]>> = {
  hospital: ['EducationStories'],
  placements: ['StatsCounter'],
}

/** Quotes are never reworded: one that states a 500-bed / JKKN hospital or a pay figure is left out. */
const UNSUPPORTED_QUOTE = /500\+?[- ]bed|JKKN Hospital|\bLPA\b|GBP \d|AED \d|salary \d/

const NAAC_STAT = { label: 'NAAC-Accredited Colleges', value: '5', suffix: '' }
const PLACEMENT_STAT = /^(Placement Rate|Highest Package|Average Package|Recruiting Companies)\b/

function isRecord(value: unknown): value is Props {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function correctText(slug: string, text: string): string {
  // split/join, not replace(): a "$" in the new text must stay a plain character.
  return [...(BY_SLUG[slug] ?? []), ...EVERYWHERE].reduce((out, [old, next]) => out.split(old).join(next), text)
}

function correctValue(slug: string, value: unknown): unknown {
  if (typeof value === 'string') return correctText(slug, value)
  if (Array.isArray(value)) return value.map((item) => correctValue(slug, item))
  if (isRecord(value)) return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, correctValue(slug, item)]))
  return value
}

function correctStats(slug: string, stats: unknown[]): unknown[] {
  if (slug === 'placements') return stats.filter((stat) => !(isRecord(stat) && PLACEMENT_STAT.test(String(stat.label))))
  return stats.map((stat) => (isRecord(stat) && stat.label === 'Placement Rate' ? { ...stat, ...NAAC_STAT } : stat))
}

export function correctProps(slug: string, props: Props): Props {
  const out = correctValue(slug, props) as Props
  if (Array.isArray(out.stats)) out.stats = correctStats(slug, out.stats)
  if (Array.isArray(out.accreditationCards)) {
    out.accreditationCards = out.accreditationCards.map((card) => (isRecord(card) && card.name === 'NAAC A' ? { ...card, name: 'NAAC' } : card))
  }
  if (slug === 'hospital' && JSON.stringify(props).includes(HOSPITAL_FAQ_MARK)) out.faqs = HOSPITAL_FAQS
  if (slug === 'testimonials' && Array.isArray(out.testimonials)) {
    out.testimonials = out.testimonials.filter((item) => !(isRecord(item) && UNSUPPORTED_QUOTE.test(String(item.content))))
  }
  return out
}

export function isDroppedBlock(slug: string, componentName: string): boolean {
  return (DROPPED_BLOCKS[slug] ?? []).includes(componentName)
}
