import type { Metadata } from 'next'
import { CourseAdmissionPage } from '@/components/public/admissions/course-admission-page'
import { BTECH_IT_ADMISSION } from '@/lib/institutions/engineering/course-admissions-data'

export const revalidate = 86400

export const metadata: Metadata = {
  title: 'B.Tech IT Admission 2027-28 | Eligibility, Fees, Apply Online — JKKN Engineering',
  description:
    'Apply for B.Tech Information Technology at JKKN College of Engineering & Technology for 2027-28. AICTE approved, NAAC accredited. 60 seats, Networking/Cybersecurity/Web Tech specializations, TNEA + Management Quota admission.',
  keywords: [
    'BTech IT admission 2027',
    'JKKN B.Tech IT admission',
    'B.Tech Information Technology admission Tamil Nadu',
    'TNEA IT counselling 2027',
    'IT management quota admission',
    'BTech IT eligibility',
    'BTech IT fee structure 2026',
    'apply BTech IT online',
  ],
  openGraph: {
    title: 'B.Tech IT Admission 2027-28 — Apply Online | JKKN Engineering',
    description:
      '60 seats · Networking · Cybersecurity · Web Tech specializations. Eligibility, application steps, documents, scholarships and dates for B.Tech IT admission.',
    type: 'website',
    images: [{ url: '/images/engineering/campus-hero.jpg', width: 750, height: 414, alt: 'JKKN B.Tech IT Admissions 2027-28' }],
  },
  alternates: { canonical: '/admissions/btech-it' },
}

export default function Page() {
  return <CourseAdmissionPage {...BTECH_IT_ADMISSION} />
}
