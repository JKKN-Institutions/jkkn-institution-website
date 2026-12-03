// lib/content/careers-story.ts
//
// Every word, fact and photo of the careers "why join" story lives here, so HR
// and the Director can read and correct it in one place. Components only lay
// it out (components/public/careers/careers-story.tsx, job-why-here.tsx).
//
// TRUST RULES (Director, 3 Dec 2026). Keep them when editing:
//   - A number appears only with a source noted beside it in this file.
//   - Photos are real JKKN photos already published by JKKN. No stock, no AI.
//   - No testimonial, quote, name or face that is not already published.
//   - No promise about pay, promotion or reply time.
//   - "learner", never "student"; "Senior Learner" for faculty in running text.
//     Posting titles such as "Assistant Professor" stay as HR wrote them.

// ── Switched-off slots ──────────────────────────────────────────────────────

/**
 * REPLY-TIME SLOT. OFF.
 * HR has not agreed a reply time, so nothing is shown. When HR agrees one, put
 * the sentence here (for example "HR replies within N working days.") and it
 * appears under the apply steps on /careers and above the form on job pages.
 */
export const REPLY_TIME_NOTE: string | null = null

/**
 * STAFF-VOICES SLOT. OFF and empty.
 * Add an entry only for a person who has agreed and is already shown on the
 * site. Never write a quote on someone's behalf.
 */
export interface StaffVoice { quote: string; name: string; role: string; photo: string | null }
export const STAFF_VOICES_ENABLED = false
export const STAFF_VOICES: StaffVoice[] = []

/**
 * "Photo needed" boxes mark where a real photo is still missing. They show on
 * a local or preview run and are hidden on the live site (the layout closes
 * up), unless NEXT_PUBLIC_CAREERS_PHOTO_SLOTS=1.
 */
export const showPhotoSlots = (): boolean =>
  process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_CAREERS_PHOTO_SLOTS === '1'

// ── Photos (all real, all already published by JKKN) ────────────────────────

const CMS = 'https://pmqodbfhsejbvfbmsfeq.supabase.co/storage/v1/object/public/cms-media/general'

export interface StoryPhoto { src: string; alt: string; width: number; height: number; source: string }

export const PHOTOS = {
  /**
   * NEEDS THE DIRECTOR'S OKAY: it shows patients and staff. It is the hero of
   * dental.jkkn.ac.in today; this is a resized copy (1600 px) of
   * https://dental.jkkn.ac.in/images/JKKN-Dental-Clinical-Training.webp
   */
  clinicFloor: {
    src: '/images/careers/dental-hospital-clinic-floor.webp',
    alt: 'Senior Learners and learners treating patients at the dental chairs of JKKN Dental College and Hospital',
    width: 1600, height: 1067,
    source: 'dental.jkkn.ac.in homepage (JKKN-Dental-Clinical-Training.webp)',
  },
  campusGate: {
    src: `${CMS}/06032de1-cbb1-498b-bdc1-52e1ffd4c8e9.webp`,
    alt: 'The main gate of the JKKN campus in Komarapalayam',
    width: 1536, height: 864,
    source: 'www.jkkn.ac.in homepage, CMS image "JKKN Campus"',
  },
  dental: {
    src: `${CMS}/3848aa24-155a-4759-afc2-17987d647e8b.png`,
    alt: 'JKKN Dental College and Hospital building',
    width: 1080, height: 606,
    source: 'www.jkkn.ac.in homepage, CMS image "JKKN Dental College and Hospital"',
  },
  nursing: {
    src: `${CMS}/f229bf34-b6d0-4435-af52-3479b4ff22e2.webp`,
    alt: 'Sresakthimayeil Institute of Nursing and Research building',
    width: 1360, height: 762,
    source: 'www.jkkn.ac.in homepage, CMS image "Sresakthimayeil Institute of Nursing and Research"',
  },
  pharmacy: {
    src: `${CMS}/babdddef-4ba7-4caa-acf2-eda9b4be0199.jpg`,
    alt: 'JKKN College of Pharmacy building',
    width: 640, height: 426,
    source: 'www.jkkn.ac.in homepage, CMS image "JKKN College of Pharmacy"',
  },
  alliedHealth: {
    src: `${CMS}/0a7ec366-6d23-4745-a201-dcd771b9f47d.jpg`,
    alt: 'JKKN College of Allied Health Sciences seen from above',
    width: 640, height: 360,
    source: 'www.jkkn.ac.in homepage, CMS image "JKKN College of Allied Health Sciences"',
  },
} satisfies Record<string, StoryPhoto>

/** Real photos still missing. Each is drawn as a "Photo needed" box (see showPhotoSlots). */
export const PHOTO_NEEDED = {
  together: 'Senior Learners and staff together on campus, not posed',
  nursingClinical: 'a nursing Senior Learner guiding learners in a ward or skills lab',
  pharmacyLab: 'a pharmacy Senior Learner with learners at the bench',
  alliedHealthLab: 'an Allied Health Senior Learner with learners at the equipment',
  learnerSolution: 'one real learner solution, with the learners who built it',
} as const

// ── Hero ────────────────────────────────────────────────────────────────────

export const HERO = {
  /** The Director's three beats, one per line. */
  lines: ['Care and teach in one place.', 'Grow fast.', 'Belong here.'],
  intro:
    'At JKKN Dental College and Hospital, and in the Nursing, Pharmacy and Allied Health Sciences colleges beside it, you look after patients and teach learners in the same working day. You get new tools early, real responsibility early, and a campus where people know you.',
  photoCaption: 'The clinic floor at JKKN Dental College and Hospital, Komarapalayam.',
  primaryCta: 'See open roles',
  secondaryCta: 'Your first year here',
  /** Shown on a college site (not jkkn.ac.in), where the clinical story may not fit. */
  fallbackLines: ['Teach, grow and belong.'],
  fallbackIntro:
    'You get new tools early, real responsibility early, and a campus where people know you.',
}

/** Sourced facts under the hero. Source of each: the Director's brief of 3 Dec 2026. */
export const RECORD: { figure: string; text: string }[] = [
  { figure: '74+ years', text: 'The trust behind JKKN was founded in 1952.' },
  { figure: 'Dental: NAAC A', text: 'JKKN Dental College and Hospital. CGPA 3.01, valid to February 2030. Each college is graded on its own.' },
  { figure: 'Nursing: NAAC B++', text: 'JKKN College of Nursing and Research, first cycle, 2024.' },
  { figure: 'One campus', text: 'Komarapalayam, Namakkal district, Tamil Nadu.' },
]

// ── Why people stay (his order: growth and freedom, then the people) ────────

export interface Reason { title: string; text: string }

export const GROW = {
  heading: 'You grow faster when you are trusted sooner.',
  lead: 'The best people stay where they keep learning. So the work here is set up for that.',
  reasons: [
    {
      title: 'AI is part of the working day',
      text: 'Senior Learners use AI tools such as Claude, ChatGPT, Gemini and NotebookLM to prepare sessions and read research, and MyJKKN, the campus’s own platform, for timetables, attendance and records.',
    },
    {
      title: 'Responsibility comes early',
      text: 'You lead your own classes and clinical sessions from your first month, and you are asked how the department could work better.',
    },
    {
      title: 'Freedom to try',
      text: 'If you see a better way to teach a procedure or run a session, you can try it with your learners.',
    },
  ] as Reason[],
}

export const BELONG = {
  heading: 'A campus that feels like home.',
  lead: 'People stay for people. Here is what that means on an ordinary day.',
  reasons: [
    {
      title: 'Everyone is a walk away',
      text: 'The hospital, the colleges and the schools share one campus, so a colleague from another discipline is next door.',
    },
    {
      title: 'Leadership that listens',
      text: 'You can raise an idea or a problem with the people who run the place, and expect to be heard.',
    },
    {
      title: 'Here for the long run',
      text: 'JKKN is run by the J.K.K. Rangammal Charitable Trust, founded in 1952.',
    },
  ] as Reason[],
}

// ── Week 1, month 1, year 1 ─────────────────────────────────────────────────
// DRAFT, HR TO CONFIRM. Written only from what the role itself involves: no
// named programme, mentor, number, pay or promotion. A plan of what a new
// person does, not a promise.

export interface Stage { when: string; title: string; doing: string[] }

export const FIRST_YEAR = {
  heading: 'Your first year, in plain steps.',
  lead: 'What a new clinical Senior Learner does. The details differ by department.',
  stages: [
    {
      when: 'Week 1',
      title: 'Find your feet',
      doing: [
        'Meet your department and the people you will work beside.',
        'Walk the clinics, labs and classrooms you will use.',
        'Get your MyJKKN login, your timetable and your learner groups.',
        'Sit in on clinics and classes before you lead your own.',
      ],
    },
    {
      when: 'Month 1',
      title: 'Lead your own sessions',
      doing: [
        'Take your own classes and clinical sessions.',
        'Guide learners at the chair, the bedside or the bench.',
        'Plan sessions and keep records with MyJKKN and AI tools.',
        'Tell your head of department what is working and what is not.',
      ],
    },
    {
      when: 'Year 1',
      title: 'Own a piece of the place',
      doing: [
        'Carry a course or a clinical posting from start to finish.',
        'Guide a group of learners through their solutions and assessments.',
        'Take one responsibility beyond your timetable, such as a camp, a committee or quality work.',
        'Share what you have learnt with colleagues across the colleges.',
      ],
    },
  ] as Stage[],
}

/** One line per stage, for the job page. */
export const FIRST_YEAR_SHORT: { when: string; text: string }[] = [
  { when: 'Week 1', text: 'Meet your department, walk your workplace and get your MyJKKN login.' },
  { when: 'Month 1', text: 'Lead your own work and tell your head what is working and what is not.' },
  { when: 'Year 1', text: 'Own a piece of the department and take one responsibility beyond your role.' },
]

// ── Where you would work ────────────────────────────────────────────────────

export type ClinicalKey = 'dental' | 'nursing' | 'pharmacy' | 'allied-health'

export interface ClinicalCollege {
  key: ClinicalKey
  /** Matches the institution name on the MyJKKN jobs feed. */
  match: RegExp
  name: string
  /** A sourced accreditation fact, or null. Never invent one. */
  fact: string | null
  line: string
  photo: StoryPhoto
}

export const CLINICAL_COLLEGES: ClinicalCollege[] = [
  {
    key: 'dental',
    match: /dental/i,
    name: 'JKKN Dental College and Hospital',
    fact: 'NAAC A, CGPA 3.01, valid to February 2030',
    line: 'A teaching hospital. You treat patients and train learners at the chair.',
    photo: PHOTOS.dental,
  },
  {
    key: 'nursing',
    match: /nursing/i,
    // OPEN QUESTION: the site publishes this photo and name; the jobs feed says
    // "JKKN College of Nursing and Research". Confirm they are one college.
    name: 'Sresakthimayeil Institute of Nursing and Research',
    fact: 'NAAC B++',
    line: 'You teach nursing and guide learners through their clinical practice.',
    photo: PHOTOS.nursing,
  },
  {
    key: 'pharmacy',
    match: /pharmacy/i,
    name: 'JKKN College of Pharmacy',
    fact: null,
    line: 'You teach at the bench and in the classroom, and guide learners’ research.',
    photo: PHOTOS.pharmacy,
  },
  {
    key: 'allied-health',
    match: /allied/i,
    name: 'JKKN College of Allied Health Sciences',
    fact: null,
    line: 'You train the technologists who work beside doctors and nurses.',
    photo: PHOTOS.alliedHealth,
  },
]

export const WHERE = {
  heading: 'Where you would care and teach.',
  lead: 'Four health-science colleges and a working dental hospital, on one campus.',
  othersLead: 'Engineering, Arts and Science, Education and the schools are hiring too.',
}

export function clinicalCollegeFor(institutionName: string | null | undefined): ClinicalCollege | null {
  if (!institutionName) return null
  return CLINICAL_COLLEGES.find(c => c.match.test(institutionName)) ?? null
}

// ── Learners (lower on the page, by the Director's order) ───────────────────

export const LEARNERS = {
  heading: 'And then there are your learners.',
  text: 'At JKKN everyone who studies is a learner and everyone who teaches is a Senior Learner, because both keep learning. Learners here build solutions to real problems, and you are the person who guides that work.',
}

// ── Applying ────────────────────────────────────────────────────────────────

export const APPLY = {
  heading: 'Apply in minutes with your CV.',
  /** Shown where CV auto-fill is on for this site. */
  stepsWithCv: [
    { title: 'Open a role', text: 'Read who you would work with and what you would do.' },
    { title: 'Upload your CV', text: 'The form fills itself from it.' },
    { title: 'Check and send', text: 'Correct anything that is off, then send. No account needed.' },
  ],
  stepsManual: [
    { title: 'Open a role', text: 'Read who you would work with and what you would do.' },
    { title: 'Fill a short form', text: 'Your name, contact, qualification and experience.' },
    { title: 'Attach your CV and send', text: 'No account needed.' },
  ],
  /** Above the form on a job page. */
  inviteTitle: 'Have your CV? The form fills itself.',
  inviteText: 'Upload it, check what we read, and send. No account needed.',
}

// ── Job page: "Why this role, here" ─────────────────────────────────────────

export type RoleKind = 'clinical-teaching' | 'clinical-support' | 'teaching' | 'support'

export function roleKindFor(roleCategory: string, institutionName: string | null | undefined): RoleKind {
  const clinical = clinicalCollegeFor(institutionName) !== null
  // HR's categories: teaching_faculty, senior_leadership, medical, non_teaching.
  const teaches = roleCategory === 'teaching_faculty' || roleCategory === 'senior_leadership' || roleCategory === 'medical'
  if (clinical) return teaches ? 'clinical-teaching' : 'clinical-support'
  return teaches ? 'teaching' : 'support'
}

export const WHY_HERE: Record<RoleKind, { work: string; people: string; tools: string }> = {
  'clinical-teaching': {
    work: 'You care and teach in one place: your learners learn from the work you do in front of them.',
    people: 'Senior Learners who teach and treat, the learners posted to your department, and the technicians and support staff who keep the clinics and labs running.',
    tools: 'MyJKKN, the campus’s own platform, for timetables, attendance and records. AI tools such as Claude, ChatGPT, Gemini and NotebookLM for preparing sessions and reading research.',
  },
  'clinical-support': {
    work: 'You keep the clinics, labs and wards working for the patients, learners and Senior Learners who depend on them.',
    people: 'The Senior Learners and learners of your department, and the technicians and support staff beside you.',
    tools: 'MyJKKN, the campus’s own platform, for everyday records, and AI tools for routine work.',
  },
  teaching: {
    work: 'You teach, and you guide learners as they build solutions to real problems.',
    people: 'The Senior Learners of your department, the learners in your classes, and colleagues from the other colleges on the same campus.',
    tools: 'MyJKKN, the campus’s own platform, for timetables, attendance and records. AI tools such as Claude, ChatGPT, Gemini and NotebookLM for preparing sessions and reading research.',
  },
  support: {
    work: 'You keep the campus working for the learners and Senior Learners who depend on it.',
    people: 'Your own team, and the Senior Learners and learners you support every day.',
    tools: 'MyJKKN, the campus’s own platform, for everyday records, and AI tools for routine work.',
  },
}
