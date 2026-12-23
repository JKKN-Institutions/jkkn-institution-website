import type { Metadata } from 'next'
import { CourseAdmissionPage } from '@/components/public/admissions/course-admission-page'
import { ME_CSE_ADMISSION } from '@/lib/institutions/engineering/course-admissions-data'

export const revalidate = 86400

export const metadata: Metadata = {
  title: 'M.E CSE Admission 2027-28 | Eligibility, Fees, CEETA-PG — JKKN Engineering',
  description:
    'Apply for M.E Computer Science & Engineering at JKKN College of Engineering & Technology for 2027-28. AICTE approved, NAAC accredited. 12 seats, Management Quota fee ₹30,000 (2026-27), CEETA-PG + Direct Merit admission. Advanced Algorithms, Data Science, Network Security specializations.',
  keywords: [
    'ME CSE admission 2027',
    'JKKN M.E CSE admission',
    'M.E Computer Science admission Tamil Nadu',
    'CEETA-PG CSE counselling 2027',
    'ME CSE direct admission',
    'ME CSE eligibility',
    'ME CSE fee structure 2026',
    'PG engineering admission Namakkal',
  ],
  openGraph: {
    title: 'M.E CSE Admission 2027-28 — Apply Online | JKKN Engineering',
    description:
      '12 seats · Management Quota ₹30,000/yr (most affordable PG engineering) · CEETA-PG or Direct Merit. Advanced Algorithms, Data Science, Network Security.',
    type: 'website',
    images: [{ url: '/images/engineering/campus-hero.jpg', width: 750, height: 414, alt: 'JKKN M.E CSE Admissions 2027-28' }],
  },
  alternates: { canonical: '/admissions/me-cse' },
}

export default function Page() {
  return <CourseAdmissionPage {...ME_CSE_ADMISSION} />
}
