// The course buttons high on the two homepages ("Which course are you looking for?").
//
// WHY (2026-12-26). GA4 / CRM, 2026-11-13..12-24: www home 1,422 views and 8 leads, Engineering home 933
// views and 1 lead, while the Nursing P.B.B.Sc course page (same form, near the top) made 29 leads from 354
// views. On a 375 px phone the Engineering homepage's first course link sat 4.5 screens down and the www
// homepage had none.
//
// Engineering goes to /admissions/<course>, not /courses-offered/<course>: that page carries the enquiry form
// 1.4 phone screens down with the course already chosen (live, 2026-12-26); on the other it is 24.5 down.
// www sends the visitor to the college's own page for the course. No utm on these links: the college site
// tags its own leads, and a utm here would hide where the visitor really came from.

import type { EnquirySiteId } from '@/lib/enquiry/site'

export type HomeCourseIcon =
  | 'tooth' | 'pill' | 'flask' | 'stethoscope' | 'syringe' | 'heart' | 'cpu' | 'book' | 'cap'
  | 'monitor' | 'circuit' | 'globe' | 'zap' | 'cog' | 'briefcase' | 'grid'

export type HomeCourse = { label: string; hint: string; href: string; icon: HomeCourseIcon }

const NURSING = 'https://nursing.sresakthimayeil.jkkn.ac.in'

export const HOME_COURSES: Record<EnquirySiteId, ReadonlyArray<HomeCourse>> = {
  engineering: [
    { label: 'CSE', hint: 'B.E.', href: '/admissions/be-cse', icon: 'monitor' },
    { label: 'ECE', hint: 'B.E.', href: '/admissions/be-ece', icon: 'circuit' },
    { label: 'IT', hint: 'B.Tech', href: '/admissions/btech-it', icon: 'globe' },
    { label: 'EEE', hint: 'B.E.', href: '/admissions/be-eee', icon: 'zap' },
    { label: 'Mech', hint: 'B.E.', href: '/admissions/be-mechanical', icon: 'cog' },
    { label: 'MBA', hint: 'PG', href: '/admissions/mba', icon: 'briefcase' },
    { label: 'M.E. CSE', hint: 'PG', href: '/admissions/me-cse', icon: 'cap' },
    { label: 'All', hint: 'Courses', href: '/admissions', icon: 'grid' },
  ],
  main: [
    { label: 'BDS', hint: 'Dental', href: 'https://dental.jkkn.ac.in/academics/details-of-academic-programs/bds/', icon: 'tooth' },
    { label: 'Pharm.D', hint: 'Pharmacy', href: 'https://pharmacy.jkkn.ac.in/admissions/pharm.d', icon: 'pill' },
    { label: 'B.Pharm', hint: 'Pharmacy', href: 'https://pharmacy.jkkn.ac.in/admissions/b.pharm', icon: 'flask' },
    { label: 'B.Sc Nursing', hint: 'After 12th', href: `${NURSING}/admissions/bsc-nursing`, icon: 'stethoscope' },
    { label: 'P.B.B.Sc Nursing', hint: 'After GNM', href: `${NURSING}/admissions/pbsc-nursing`, icon: 'syringe' },
    { label: 'Allied Health', hint: 'B.Sc courses', href: 'https://ahs.jkkn.ac.in/admissions', icon: 'heart' },
    { label: 'B.E. / B.Tech', hint: 'Engineering', href: 'https://engg.jkkn.ac.in/admissions', icon: 'cpu' },
    { label: 'Arts & Science', hint: 'UG and PG', href: 'https://cas.jkkn.ac.in/admissions', icon: 'book' },
    { label: 'B.Ed', hint: 'Education', href: 'https://edu.jkkn.ac.in/admissions', icon: 'cap' },
  ],
}
