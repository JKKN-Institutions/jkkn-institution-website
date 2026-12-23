import type { EligibilityCriteriaItem, AdmissionDateItem } from '@/lib/cms/registry-types'

// ─── Trust Stats (kept for backward-compat) ──────────────────────────────────

export interface TrustStat {
  label: string
  value: string
  verifiedOn: string
}

export const TRUST_STATS: TrustStat[] = [
  { label: 'Approved Intake', value: '372', verifiedOn: '2026' },
  { label: 'Accreditation', value: 'NAAC Accredited (B+)', verifiedOn: '2024' },
  { label: 'Affiliation', value: 'Anna University', verifiedOn: '2026' },
]

// ─── Overview ────────────────────────────────────────────────────────────────

export const OVERVIEW =
  'JKKN College of Engineering and Technology (JKKNCET) offers admissions to undergraduate (B.E / B.Tech) and postgraduate (M.E & MBA) programmes. Admissions are governed by TNEA counselling conducted by the Directorate of Technical Education, Tamil Nadu, and direct admission under Management Quota as per AICTE and Tamil Nadu Government norms.The college is AICTE approved, NAAC Accredited, and Autonomous — affiliated to Anna University. Learners benefit from a placement-oriented learning framework, experienced senior learners, state-of-the-art learning labs, and fully-residential hostel facilities for boys and girls.'

// ─── Programmes Table ────────────────────────────────────────────────────────

export interface ProgramTableRow {
  programme: string
  duration: string
  intake: number
  annualFee: number
  level: 'UG' | 'PG'
}

export const PROGRAMS_TABLE: ProgramTableRow[] = [
  {
    programme: 'B.E Computer Science & Engineering',
    duration: '4 Years',
    intake: 60,
    annualFee: 80000,
    level: 'UG',
  },
  {
    programme: 'B.E Electrical & Electronics Engineering',
    duration: '4 Years',
    intake: 60,
    annualFee: 45000,
    level: 'UG',
  },
  {
    programme: 'B.E Electronics & Communication Engineering',
    duration: '4 Years',
    intake: 60,
    annualFee: 70000,
    level: 'UG',
  },
  {
    programme: 'B.E Mechanical Engineering',
    duration: '4 Years',
    intake: 60,
    annualFee: 45000,
    level: 'UG',
  },
  {
    programme: 'B.Tech Information Technology',
    duration: '4 Years',
    intake: 60,
    annualFee: 80000,
    level: 'UG',
  },
  {
    programme: 'M.E Computer Science & Engineering',
    duration: '2 Years',
    intake: 12,
    annualFee: 30000,
    level: 'PG',
  },
  {
    programme: 'M.B.A — Master of Business Administration',
    duration: '2 Years',
    intake: 60,
    annualFee: 65000,
    level: 'PG',
  },
]

// ─── Eligibility Criteria (CMS block — kept for backward-compat) ──────────────

export const ELIGIBILITY_CRITERIA: EligibilityCriteriaItem[] = [
  {
    program: 'B.E / B.Tech (All Branches)',
    qualification:
      '10+2 with Physics, Chemistry & Mathematics — 45% aggregate (40% for reserved categories)',
    ageLimit: '17–25 years (as of July 1)',
    otherRequirements:
      'TNEA Counselling rank or Direct Admission (Management Quota)',
    category: 'engineering',
  },
  {
    program: 'M.E Computer Science & Engineering',
    qualification:
      "Bachelor's degree in Engineering / Technology — minimum 50% marks",
    ageLimit: 'No upper limit',
    otherRequirements:
      'CEETA-PG score preferred. Merit-based direct admission available',
    category: 'engineering',
  },
  {
    program: 'M.B.A (Master of Business Administration)',
    qualification:
      "Bachelor's degree (3 years) in any discipline — minimum 50% marks (45% for reserved communities of Tamil Nadu)",
    ageLimit: 'No upper limit',
    // Official sources only: lib/institutions/engineering/mba-admission-facts.ts (2026-11-03).
    otherRequirements:
      'Government Quota: TANCET (MBA) marks, college code 2647. Management Quota: ask the admission office',
    category: 'engineering',
  },
]

// ─── Detailed Eligibility (pharmacy-style, per programme) ────────────────────

export interface DetailedEligibilityItem {
  programme: string
  criteria: string[]
}

export const DETAILED_ELIGIBILITY: DetailedEligibilityItem[] = [
  {
    programme: 'For B.E / B.Tech — All Branches',
    criteria: [
      'Passed 10+2 (HSC) with Physics, Chemistry, and Mathematics from a recognized Board',
      'Minimum 45% aggregate marks (40% for SC / ST / OBC / MBC reserved categories)',
      'Admission through TNEA counselling or direct Management Quota',
      'Age: 17–25 years as of July 1 of the admission year',
    ],
  },
  {
    programme: 'For M.E Computer Science & Engineering',
    criteria: [
      'B.E / B.Tech in a relevant Engineering discipline from a recognized university',
      'Minimum 50% aggregate marks in the qualifying degree',
      'CEETA-PG score preferred; direct merit-based admission also available',
      'Must satisfy subject equivalency norms as per Anna University regulations',
    ],
  },
  {
    programme: 'For M.B.A — Master of Business Administration',
    criteria: [
      "Bachelor's degree of at least 3 years in any discipline from a recognised university",
      'Minimum 50% marks in the qualifying degree (45% for Tamil Nadu BC, BCM, MBC & DNC, SC, SCA and ST candidates)',
      'Government Quota: a TANCET (MBA) mark sheet is compulsory; seats are allotted in Tamil Nadu MBA / MCA Admissions, college code 2647',
      'Management Quota: ask the admission office which entrance scores it accepts',
    ],
  },
]

// ─── Admission Steps ─────────────────────────────────────────────────────────

export interface AdmissionStep {
  number: number
  title: string
  description: string
}

export const ADMISSION_STEPS: AdmissionStep[] = [
  {
    number: 1,
    title: 'Check Eligibility',
    description:
      'Review the eligibility criteria for your chosen programme. Confirm you meet the minimum educational qualification, marks percentage, and age requirements before applying.',
  },
  {
    number: 2,
    title: 'Fill Application Form',
    description:
      'Apply online via the JKKN Admissions Portal or collect and submit the printed application form at the campus admissions counter. No application fee is charged.',
  },
  {
    number: 3,
    title: 'Submit Required Documents',
    description:
      'Upload clear scanned copies of all required academic and personal documents with your online application. Physical originals must be produced during in-person verification.',
  },
  {
    number: 4,
    title: 'Application Screening',
    description:
      'The admissions team verifies eligibility and document completeness. You will receive notification of your screening result within 3 working days of submission.',
  },
  {
    number: 5,
    title: 'Counselling & Selection',
    description:
      'UG Government Quota seats are allotted in TNEA counselling, and MBA Government Quota seats in Tamil Nadu MBA / MCA Admissions on TANCET marks. Management Quota seats are filled at the college: ask the admission office about the current process.',
  },
  {
    number: 6,
    title: 'Fee Payment & Enrolment',
    description:
      'Complete fee payment via DD, NEFT, or online transfer. Submit original documents for university verification, collect your enrolment confirmation and learner ID card.',
  },
]

// ─── Process Guidelines ──────────────────────────────────────────────────────

export const PROCESS_GUIDELINES: string[] = [
  'The college follows Tamil Nadu Government and AICTE reservation norms and fee regulations strictly. No donation or capitation fee is charged.',
  'Admission is provisional until Anna University verifies original documents and confirms eligibility for the programme.',
  'Admissions will be cancelled without notice if submitted documents are found to be forged or incorrect.',
  'Fees paid are non-refundable after enrolment except as per AICTE / Government guidelines for seat cancellation.',
  'Under Management Quota, seats are allotted on a merit-cum-preference basis — no assurance of a specific preferred branch.',
  'Direct admission (Management Quota) windows open concurrently with TNEA counselling. Contact the admissions office for current seat availability.',
]

// ─── Required Documents ──────────────────────────────────────────────────────

export interface DocumentItem {
  name: string
  note?: string
}

export const REQUIRED_DOCUMENTS: {
  common: DocumentItem[]
  ugOnly: DocumentItem[]
  pgOnly: DocumentItem[]
} = {
  common: [
    { name: '10th Standard Marksheet & Passing Certificate' },
    { name: 'Transfer Certificate (TC)' },
    { name: 'Community Certificate' },
    { name: 'Passport Size Photographs', note: '6 copies, recent' },
    { name: 'Conduct Certificate', note: 'From last institution attended' },
    { name: 'Aadhaar Card', note: 'Self + parent' },
    { name: 'Income Certificate', note: 'Required for scholarship application' },
  ],
  ugOnly: [
    { name: '12th Standard (HSC) Marksheet & Certificate' },
    { name: 'Eligibility Certificate', note: 'If from a different state Board' },
    { name: 'TNEA Rank Card / Allotment Order', note: 'For TNEA counselling seats' },
    { name: 'Special Category Certificate', note: 'Sports / Ex-serviceman / NCC, if applicable' },
  ],
  pgOnly: [
    { name: 'Degree Certificate & Consolidated Marksheet' },
    { name: 'TANCET (MBA) mark sheet', note: 'For MBA Government Quota seats' },
    { name: 'Character Certificate', note: 'From graduating college' },
    { name: 'Migration Certificate', note: 'If from outside Tamil Nadu' },
  ],
}

// ─── Fee Structure ────────────────────────────────────────────────────────────

export interface FeeEntry {
  program: string
  gqFee: string
  mqFee: number
  category: 'UG' | 'PG' | 'Lateral Entry'
}

export const FEE_STRUCTURE: FeeEntry[] = [
  // Engineering UG
  { program: 'CSE', gqFee: 'As Per Government Norm', mqFee: 80000, category: 'UG' },
  { program: 'B.Tech IT', gqFee: 'As Per Government Norm', mqFee: 80000, category: 'UG' },
  { program: 'ECE', gqFee: 'As Per Government Norm', mqFee: 70000, category: 'UG' },
  { program: 'EEE', gqFee: 'As Per Government Norm', mqFee: 45000, category: 'UG' },
  { program: 'MECH', gqFee: 'As Per Government Norm', mqFee: 45000, category: 'UG' },
  // Engineering PG
  { program: 'MBA', gqFee: 'As Per Government Norm', mqFee: 65000, category: 'PG' },
  { program: 'ME CSE', gqFee: 'As Per Government Norm', mqFee: 30000, category: 'PG' },
  // Engineering Lateral Entry
  { program: 'CSE', gqFee: 'As Per Government Norm', mqFee: 60000, category: 'Lateral Entry' },
  { program: 'B.Tech IT', gqFee: 'As Per Government Norm', mqFee: 60000, category: 'Lateral Entry' },
  { program: 'ECE', gqFee: 'As Per Government Norm', mqFee: 60000, category: 'Lateral Entry' },
  { program: 'EEE', gqFee: 'As Per Government Norm', mqFee: 60000, category: 'Lateral Entry' },
  { program: 'MECH', gqFee: 'As Per Government Norm', mqFee: 60000, category: 'Lateral Entry' },
]

// ─── Admission Dates ─────────────────────────────────────────────────────────

// Official dates only (2026-12-23). The 2027 dates are not announced; the last cycle's dates show parents the usual
// timing. Sources: TNEA 2026 schedule and SCA-to-SC schedule (Directorate of Technical Education, static.tneaonline.org),
// TANCET / CEETA-PG 2026 information brochure (Anna University, tancet.annauniv.edu), TN MBA / MCA supplementary
// counselling notification 2026 (tn-mbamca.com). The rank-list date is left out: the schedule and later reports differ.
export const TNEA_DATES: AdmissionDateItem[] = [
  { event: 'TNEA 2027 online registration', date: 'Not announced yet', status: 'upcoming' },
  { event: 'TNEA 2026 online registration', date: '3 May to 5 June 2026', status: 'closed' },
  { event: 'TNEA 2026 certificate verification (online)', date: '8 to 29 June 2026', status: 'closed' },
  { event: 'TNEA 2026 last counselling (SCA to SC seats)', date: '10 to 12 September 2026', status: 'closed' },
]

export const MBA_DATES: AdmissionDateItem[] = [
  { event: 'TANCET 2027 (MBA)', date: 'Not announced yet', status: 'upcoming' },
  { event: 'TANCET 2026 last date to apply', date: '10 April 2026', status: 'closed' },
  { event: 'TANCET 2026 (MBA) exam', date: '9 May 2026', status: 'closed' },
  { event: 'TN MBA supplementary counselling 2026', date: '11 and 12 August 2026', status: 'closed' },
]

export const ME_DATES: AdmissionDateItem[] = [
  { event: 'CEETA-PG 2027 (M.E. / M.Tech.)', date: 'Not announced yet', status: 'upcoming' },
  { event: 'CEETA-PG 2026 last date to apply', date: '10 April 2026', status: 'closed' },
  { event: 'CEETA-PG 2026 (M.E. / M.Tech.) exam', date: '10 May 2026', status: 'closed' },
]

/** Printed under every date table. */
export const ADMISSION_DATES_SOURCE =
  'The 2027 dates were not announced as of 23 December 2026. The 2026 dates are from the official TNEA, TANCET / CEETA-PG and Tamil Nadu MBA counselling notices.'

export const ADMISSION_DATES: AdmissionDateItem[] = [
  { event: 'Enquiries for 2027-28', date: 'Open now', status: 'open' },
  ...TNEA_DATES,
  ...MBA_DATES.slice(0, 3),
  ...ME_DATES.filter((d) => !d.event.includes('last date')),
]

// ─── Scholarships ────────────────────────────────────────────────────────────

export interface ScholarshipScheme {
  id: string
  name: string
  icon: 'Trophy' | 'Building2' | 'Heart' | 'Award'
  benefit: string
  eligibility: string
  ctaUrl?: string
}

export const SCHOLARSHIPS: ScholarshipScheme[] = [
  {
    id: 'merit',
    name: 'Merit Scholarship',
    icon: 'Trophy',
    benefit: 'Up to 100% tuition fee waiver',
    eligibility: '90%+ in 10+2 or state / national rank holders',
    ctaUrl: '/admissions#contact',
  },
  {
    id: 'government',
    name: 'Government Scholarship',
    icon: 'Building2',
    benefit: 'Direct bank transfer — full / partial',
    eligibility: 'SC / ST / OBC / MBC / EWS / Minority categories',
    ctaUrl: 'https://www.scholarship.gov.in/',
  },
  {
    id: 'need-based',
    name: 'Need-Based Financial Aid',
    icon: 'Heart',
    benefit: 'Up to 50% tuition fee reduction',
    eligibility: 'Family annual income below ₹2.5L',
    ctaUrl: '/admissions#contact',
  },
  {
    id: 'sports-cultural',
    name: 'Sports & Cultural Scholarship',
    icon: 'Award',
    benefit: 'Special seat quota + fee benefit',
    eligibility: 'State / National level achievers in sports or arts',
    ctaUrl: '/admissions#contact',
  },
]

// ─── Scholarship Sections (pharmacy-style grouped display) ───────────────────

export interface ScholarshipGroup {
  title: string
  description: string
  schemes: { name: string; benefit: string; eligibility: string; ctaUrl?: string }[]
}

export const SCHOLARSHIP_GROUPS: ScholarshipGroup[] = [
  {
    title: 'Government Scholarships (SC/SCA/ST/BC-CC)',
    description:
      'Funded by Tamil Nadu and Central Government schemes for Government Quota (GQ) learners. Our admissions office assists with the complete application process at no charge.',
    schemes: [
      {
        name: 'PMSS (Community Scholarship)',
        benefit: 'BE/BTech, MBA, ME: As Per Government Norm',
        eligibility: 'SC/SCA/ST/BC-CC category learners admitted under Government Quota (GQ)',
      },
      {
        name: 'Maintenance Scholarship',
        benefit: '₹5,000–₹10,000/Yr (all courses)',
        eligibility: 'SC/SCA/ST/BC-CC category GQ learners for sustenance support',
      },
      {
        name: 'Community Scholarship (BC/MBC/DNC/BCM)',
        benefit: '₹5,000–₹10,000/Yr (all courses)',
        eligibility: 'BC, MBC, DNC, and BCM category learners under Government Quota',
      },
      {
        name: 'First Graduate Scholarship',
        benefit: 'BE/BTech: ₹25,000/Yr',
        eligibility: 'First-generation college graduates admitted under Government Quota',
      },
    ],
  },
  {
    title: 'Trust Scholarship (Merit-Based)',
    description:
      'Awarded by JKKN Trust directly to academically outstanding learners. Available for both Management Quota (MQ) and Government Quota (GQ) admissions.',
    schemes: [
      {
        name: 'JKKN Trust Merit Scholarship',
        benefit: 'BE/BTech: ₹5,000 to 100% tuition fee waiver/Yr',
        eligibility: 'High-performing learners based on academic merit (MQ & GQ eligible)',
      },
    ],
  },
  {
    title: 'Naan Mudhalvan & Special Category',
    description:
      'Tamil Nadu Government initiative and dedicated support for learners from Govt/Govt-aided schools (Class 6–12, Tamil medium) and other special categories.',
    schemes: [
      {
        name: 'Naan Mudhalvan Scholarship',
        benefit: 'BE/BTech: ₹1,000/month (₹12,000/Yr)',
        eligibility: 'Boys & Girls from Govt/Govt-aided schools (6th–12th Std), Tamil medium',
      },
      {
        name: 'Sports & Cultural Achievement',
        benefit: 'Special seat quota + fee benefit',
        eligibility: 'State / National level achievers (certificate from competent authority)',
      },
      {
        name: 'Need-Based Financial Aid',
        benefit: 'Up to 50% tuition fee reduction',
        eligibility: 'Family annual income below ₹2.5 lakhs (income certificate required)',
        ctaUrl: '/admissions#contact',
      },
    ],
  },
]

// ─── Scholarship Details Table (flat row-per-course shape) ───────────────────
// Used by app/(public)/scholarships/_engineering-scholarship.tsx to render the
// grouped-header comparison table. Source: JKKN Trust scholarship details PDF
// (2026-27). Values are approximate and may be revised by government norms.

export interface ScholarshipTableRow {
  sNo: number
  course: string
  courseFull: string
  // SC/SCA/ST/BC-CC → PMSS (Community Scholarship)
  pmssGQ: string | null
  maintenanceMQ: string | null
  // BC/MBC/DNC/BCM
  bcFirstGraduate: string | null
  bcCommunity: string | null
  // Merit (MQ/GQ)
  trustMerit: string | null
  // All Community
  ghssGovtAided: string | null
  naanMudhalvan: string | null
}

export const SCHOLARSHIP_TABLE: ScholarshipTableRow[] = [
  {
    sNo: 1,
    course: 'BE / B.Tech',
    courseFull: 'Bachelor of Engineering / Bachelor of Technology',
    pmssGQ: 'As Per Government Norm',
    maintenanceMQ: '₹5K – ₹10K / Yr',
    bcFirstGraduate: '₹25,000 / Yr',
    bcCommunity: '₹5K – ₹10K / Yr',
    trustMerit: '₹5K — up to 100%',
    ghssGovtAided: null,
    naanMudhalvan: '₹1,000 / month',
  },
  {
    sNo: 2,
    course: 'MBA',
    courseFull: 'Master of Business Administration',
    pmssGQ: 'As Per Government Norm',
    maintenanceMQ: '₹5K – ₹10K / Yr',
    bcFirstGraduate: null,
    bcCommunity: '₹5K – ₹10K / Yr',
    trustMerit: null,
    ghssGovtAided: null,
    naanMudhalvan: null,
  },
  {
    sNo: 3,
    course: 'M.E',
    courseFull: 'Master of Engineering',
    pmssGQ: 'As Per Government Norm',
    maintenanceMQ: '₹5K – ₹10K / Yr',
    bcFirstGraduate: null,
    bcCommunity: '₹5K – ₹10K / Yr',
    trustMerit: null,
    ghssGovtAided: null,
    naanMudhalvan: null,
  },
]

// ─── Contact Info ────────────────────────────────────────────────────────────

export interface ContactItem {
  type: 'phone' | 'email' | 'whatsapp'
  label: string
  displayValue: string
  href: string
  note: string
}

export const CONTACT_INFO: ContactItem[] = [
  {
    type: 'phone',
    label: 'Call Us',
    displayValue: '+91 93458 55001',
    href: 'tel:+919345855001',
    note: 'Mon – Sat, 9 AM – 6 PM',
  },
  {
    type: 'email',
    label: 'Email Us',
    displayValue: 'engg@jkkn.ac.in',
    href: 'mailto:engg@jkkn.ac.in',
    note: 'Reply within 24 hours',
  },
  {
    type: 'whatsapp',
    label: 'WhatsApp',
    displayValue: '+91 93458 55001',
    href: 'https://wa.me/919345855001',
    note: 'Quick response, 9 AM – 7 PM',
  },
]

// ─── Programs (kept for backward-compat) ─────────────────────────────────────

export interface EngineeringProgram {
  id: string
  name: string
  level: 'UG' | 'PG'
  duration: string
  seats: number
  specializations: string[]
  coursePageUrl: string
}

export const PROGRAMS: EngineeringProgram[] = [
  {
    id: 'be-cse',
    name: 'B.E Computer Science & Engineering',
    level: 'UG',
    duration: '4 Years (8 Semesters)',
    seats: 60,
    specializations: ['Artificial Intelligence', 'Machine Learning', 'Cloud Computing'],
    coursePageUrl: '/courses-offered/ug/be-cse',
  },
  {
    id: 'be-eee',
    name: 'B.E Electrical & Electronics Engineering',
    level: 'UG',
    duration: '4 Years (8 Semesters)',
    seats: 60,
    specializations: ['Power Systems', 'Smart Grid', 'Industrial Automation'],
    coursePageUrl: '/courses-offered/ug/be-eee',
  },
  {
    id: 'be-ece',
    name: 'B.E Electronics & Communication Engineering',
    level: 'UG',
    duration: '4 Years (8 Semesters)',
    seats: 60,
    specializations: ['VLSI Design', 'Embedded Systems', 'Telecommunications'],
    coursePageUrl: '/courses-offered/ug/be-ece',
  },
  {
    id: 'be-mechanical',
    name: 'B.E Mechanical Engineering',
    level: 'UG',
    duration: '4 Years (8 Semesters)',
    seats: 60,
    specializations: ['CAD/CAM', 'Thermal Engineering', 'Manufacturing Technology'],
    coursePageUrl: '/courses-offered/ug/be-mechanical',
  },
  {
    id: 'btech-it',
    name: 'B.Tech Information Technology',
    level: 'UG',
    duration: '4 Years (8 Semesters)',
    seats: 60,
    specializations: ['Networking', 'Cybersecurity', 'Web Technologies'],
    coursePageUrl: '/courses-offered/ug/btech-it',
  },
  {
    id: 'me-cse',
    name: 'M.E Computer Science & Engineering',
    level: 'PG',
    duration: '2 Years (4 Semesters)',
    seats: 12,
    specializations: ['Advanced Algorithms', 'Data Science', 'Network Security'],
    coursePageUrl: '/courses-offered/pg/me-cse',
  },
  {
    id: 'mba',
    name: 'M.B.A — Master of Business Administration',
    level: 'PG',
    duration: '2 Years (4 Semesters)',
    seats: 60,
    specializations: ['Finance', 'Marketing', 'Human Resource Management'],
    coursePageUrl: '/courses-offered/pg/mba',
  },
]

// ─── FAQs ────────────────────────────────────────────────────────────────────

export interface FAQItem {
  question: string
  answer: string
  audience: 'student' | 'parent'
}

export const FAQS: FAQItem[] = [
  {
    question: 'What is the application fee for pharmacy programmes?',
    answer:
      'There is no application fee. Apply online at the JKKN Admissions Portal or directly at the campus admissions office free of charge.',
    audience: 'student',
  },
  {
    question: 'What is the eligibility for B.E / B.Tech admission?',
    answer:
      'You must have passed 10+2 with Physics, Chemistry and Mathematics with a minimum of 45% aggregate marks (40% for SC/ST/OBC reserved categories). Admission is through TNEA (Tamil Nadu Engineering Admissions) counselling or direct admission under Management Quota.',
    audience: 'student',
  },
  {
    question: 'Can I apply for multiple programmes with one application?',
    answer:
      'Yes. You may indicate your programme preference order during TNEA counselling. For Management Quota, contact the admissions office to check availability across programmes.',
    audience: 'student',
  },
  {
    question: 'How does TNEA counselling work for engineering seats?',
    answer:
      'TNEA is conducted by the Directorate of Technical Education, Tamil Nadu. After registering on the TNEA portal, a merit rank is generated based on your 10+2 marks. You participate in online counselling, choose JKKN College of Engineering as your preferred college, and seats are allotted based on rank and availability.',
    audience: 'student',
  },
  {
    question: 'Is it mandatory to appear for TNEA for UG admission?',
    answer:
      'For government quota seats, TNEA counselling is mandatory. However, Management Quota seats are available for direct admission — contact the admissions office for current availability.',
    audience: 'student',
  },
  {
    question: 'Can I get admission after the last date?',
    answer:
      'Late applications may be considered subject to seat availability, especially under Management Quota. Contact the admissions office directly to check if seats are still open.',
    audience: 'student',
  },
  {
    question: 'How are case seats allocated for different categories?',
    answer:
      'Seats are allocated strictly as per Tamil Nadu Government and AICTE reservation norms: General, BC, MBC/DNC, SC/ST, and other categories. Sports, NCC, and Ex-serviceman quotas are also available as per government guidelines.',
    audience: 'student',
  },
  {
    question: 'What documents are needed for B.E / B.Tech admission?',
    answer:
      '10th and 12th marksheets, Transfer Certificate, Community Certificate, 6 passport photos, Conduct Certificate, Aadhaar Card, TNEA Rank Card (for counselling seats), and Income Certificate (for scholarships). PG candidates additionally need Degree Certificate, consolidated marksheet, and entrance score card.',
    audience: 'student',
  },
  {
    question: 'What is the total cost of education including hostel?',
    answer:
      'For 2026-27, B.E / B.Tech Management Quota annual tuition ranges from ₹45,000 (EEE / MECH) to ₹80,000 (CSE / IT); Government Quota tuition is As Per Government Norm. Hostel accommodation (optional, all-inclusive with meals and utilities) is quoted by the admissions office. Scholarships can significantly reduce tuition costs for eligible learners.',
    audience: 'parent',
  },
  {
    question: 'What percentage of learners get placed after graduation?',
    answer:
      'JKKN College of Engineering runs a Training & Placement Cell that coordinates on-campus recruitment drives and interview preparation. Recruiters who have visited campus are listed on the placements page.',
    audience: 'parent',
  },
  {
    question: 'Is the campus safe? What are the hostel facilities?',
    answer:
      'The campus has 24/7 CCTV surveillance, security personnel, and controlled entry. Separate hostels for boys and girls include Wi-Fi, hygienic mess (3 meals/day), recreation areas, and health check-ups. An on-campus medical clinic is available at all times.',
    audience: 'parent',
  },
  {
    question: 'Are there scholarships for financially weaker families?',
    answer:
      'Yes. Need-Based Financial Aid is available for families with annual income below ₹2.5L — up to 50% tuition reduction. Government scholarships (SC/ST/OBC/MBC/EWS/Minority) are supported with direct bank transfer. Around 75% of learners receive some form of financial aid.',
    audience: 'parent',
  },
]
