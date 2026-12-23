import type { Metadata } from 'next'
import { CourseAdmissionPage } from '@/components/public/admissions/course-admission-page'
import { BE_CSE_ADMISSION } from '@/lib/institutions/engineering/course-admissions-data'

export const revalidate = 86400

export const metadata: Metadata = {
  title: 'B.E CSE Admission 2027-28 | Eligibility, Fees, Apply Online — JKKN Engineering',
  description:
    'Apply for B.E Computer Science & Engineering at JKKN College of Engineering & Technology for 2027-28. AICTE approved, NAAC accredited, Anna University affiliated. 60 seats, AI/ML/Cloud specializations, TNEA + Management Quota admission. Check eligibility, fees, scholarships and important dates.',
  keywords: [
    'BE CSE admission 2027',
    'JKKN CSE admission',
    'B.E Computer Science admission Tamil Nadu',
    'TNEA CSE counselling 2027',
    'CSE management quota admission',
    'BE CSE eligibility',
    'BE CSE fee structure 2026',
    'apply BE CSE online',
    'best CSE college Namakkal',
  ],
  openGraph: {
    title: 'B.E CSE Admission 2027-28 — Apply Online | JKKN Engineering',
    description:
      '60 seats · AICTE · NAAC · AI/ML/Cloud specializations. Eligibility, application steps, documents, scholarships and dates for B.E Computer Science Engineering admission.',
    type: 'website',
    images: [{ url: '/images/engineering/campus-hero.jpg', width: 750, height: 414, alt: 'JKKN B.E CSE Admissions 2027-28' }],
  },
  alternates: { canonical: '/admissions/be-cse' },
}

export default function Page() {
  return <CourseAdmissionPage {...BE_CSE_ADMISSION} />
}
