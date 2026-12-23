import type { Metadata } from 'next'
import { CourseAdmissionPage } from '@/components/public/admissions/course-admission-page'
import { MBA_ADMISSION } from '@/lib/institutions/engineering/course-admissions-data'

export const revalidate = 86400

export const metadata: Metadata = {
  title: 'MBA Admission 2027-28 | Eligibility, Fees, TANCET — JKKN Engineering',
  description:
    'MBA at JKKN College of Engineering and Technology: 60 AICTE seats, Management Quota ₹65,000 a year. Government Quota through TANCET counselling, college code 2647.',
  keywords: [
    'MBA admission 2027',
    'JKKN MBA admission',
    'MBA admission Tamil Nadu',
    'TANCET MBA counselling 2027',
    'MBA management quota admission',
    'MBA eligibility JKKN',
    'MBA fee structure 2026',
    'MBA Namakkal',
    'best MBA college Tamil Nadu',
  ],
  openGraph: {
    title: 'MBA Admission 2027-28 — Apply Online | JKKN Engineering',
    description:
      '60 seats · Management Quota ₹65,000/yr · Government Quota through TANCET counselling, college code 2647 · Finance · Marketing · HRM.',
    type: 'website',
    images: [{ url: '/images/engineering/campus-hero.jpg', width: 750, height: 414, alt: 'JKKN MBA Admissions 2027-28' }],
  },
  alternates: { canonical: '/admissions/mba' },
}

export default function Page() {
  return <CourseAdmissionPage {...MBA_ADMISSION} />
}
