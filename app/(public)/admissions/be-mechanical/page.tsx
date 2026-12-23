import type { Metadata } from 'next'
import { CourseAdmissionPage } from '@/components/public/admissions/course-admission-page'
import { BE_MECHANICAL_ADMISSION } from '@/lib/institutions/engineering/course-admissions-data'

export const revalidate = 86400

export const metadata: Metadata = {
  title: 'B.E Mechanical Admission 2027-28 | Eligibility, Fees, Apply — JKKN Engineering',
  description:
    'Apply for B.E Mechanical Engineering at JKKN College of Engineering & Technology for 2027-28. AICTE approved. 60 seats, ₹45,000 fee (2026-27), CAD/CAM/Thermal/Manufacturing specializations, TNEA + Management Quota admission.',
  keywords: [
    'BE Mechanical admission 2027',
    'JKKN Mechanical admission',
    'B.E Mechanical Engineering admission Tamil Nadu',
    'TNEA Mechanical counselling 2027',
    'Mechanical management quota admission',
    'BE Mechanical eligibility',
    'BE Mechanical fee structure 2026',
    'apply BE Mechanical online',
  ],
  openGraph: {
    title: 'B.E Mechanical Admission 2027-28 — Apply Online | JKKN Engineering',
    description:
      '60 seats · ₹45,000/yr · CAD/CAM · Thermal · Manufacturing. Most affordable engineering branch. Eligibility, application steps, and scholarships.',
    type: 'website',
    images: [{ url: '/images/engineering/campus-hero.jpg', width: 750, height: 414, alt: 'JKKN B.E Mechanical Admissions 2027-28' }],
  },
  alternates: { canonical: '/admissions/be-mechanical' },
}

export default function Page() {
  return <CourseAdmissionPage {...BE_MECHANICAL_ADMISSION} />
}
