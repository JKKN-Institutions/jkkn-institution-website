/**
 * FAQ Schema for Admissions & Placements Pages
 *
 * Generates FAQPage structured data (schema.org) for pages with frequently asked questions.
 * This enables FAQ rich results in Google Search.
 */

export interface FAQItem {
  question: string
  answer: string
}

/**
 * FAQ Schema Generator Component
 */
export function FAQSchemaGenerator({ faqs }: { faqs: FAQItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

/**
 * Admissions FAQ Schema
 * For /admissions pages
 */
export function FAQSchemaAdmissions() {
  const faqs: FAQItem[] = [
    {
      question: 'How do I apply for JKKN Engineering College admission 2027-28?',
      answer: 'Apply online at jkkn.ac.in/admissions or visit our campus with required documents. You can also call +91 93458 55001 for admission guidance. Applications are accepted throughout the year, but seats are limited.'
    },
    {
      question: 'What are the eligibility criteria for B.E./B.Tech admission?',
      answer: '10+2 with Mathematics, Physics, and Chemistry/Computer Science/Biology with minimum 50% aggregate. Valid TNEA/counseling rank preferred. Direct admission also available based on merit.'
    },
    {
      question: 'What is the fee structure for engineering courses?',
      answer: 'Management Quota tuition is ₹80,000 a year for B.E. CSE and B.Tech IT, ₹70,000 for ECE and ₹45,000 for EEE and Mechanical. Government Quota tuition is as per Government norms. The college bus costs ₹5,500 a year on every route. Scholarships and fee concessions available for eligible students.'
    },
    {
      question: 'Does JKKN Engineering College provide hostel facilities?',
      answer: 'Yes, separate hostels for boys and girls with 24/7 security, Wi-Fi, mess facilities, and recreational rooms. Hostel room is ₹27,500 to ₹72,500 a year and mess ₹42,500 or ₹62,500 a year.'
    },
    {
      question: 'Is JKKN Engineering College AICTE approved and Anna University affiliated?',
      answer: 'Yes, JKKN College of Engineering & Technology is AICTE approved and affiliated to Anna University, Chennai. We are also NAAC accredited with excellent placement records.'
    },
    {
      question: 'What documents are required for admission?',
      answer: '10th & 12th mark sheets, transfer certificate, conduct certificate, community certificate (if applicable), Aadhar card, passport size photos, and TNEA allotment order (if applicable).'
    },
    {
      question: 'Are scholarships available for engineering students?',
      answer: 'Yes, scholarships are available under Government schemes, merit-based scholarships for toppers, and management scholarships for economically weaker sections. Apply during admission process.'
    },
    {
      question: 'What is the admission process for lateral entry (Diploma holders)?',
      answer: 'Diploma holders can join directly in 2nd year B.E./B.Tech through TNEA counseling or direct admission. Minimum 50% aggregate required in diploma. Limited seats available per branch.'
    },
  ]

  return <FAQSchemaGenerator faqs={faqs} />
}

/**
 * Main Institution Admissions FAQ Schema
 * For /admissions page (main jkkn.ac.in site — covers all 7 colleges)
 */
export function FAQSchemaAdmissionsMain() {
  const faqs: FAQItem[] = [
    {
      question: 'How do I apply for admission at JKKN Institutions?',
      answer: 'You can apply online at jkkn.ai/apply/jkkn-admission-2026 or visit our campus at Komarapalayam, Namakkal. You may also call +91 93458 55001 for personalized admission guidance. NEET is required for BDS. B.Sc Nursing admission in Tamil Nadu does not need NEET. TNEA counseling applies for Engineering. Applications are open for the 2026-27 academic year.'
    },
    {
      question: 'Which colleges are part of JKKN Institutions?',
      answer: 'JKKN Institutions comprises 7 colleges: JKKN Dental College and Hospital, JKKN College of Pharmacy, JKKN College of Engineering and Technology, JKKN College of Allied Health Sciences, JKKN College of Arts and Science, Sresakthimayeil Institute of Nursing and Research, and JKKN College of Education. All are located on a single integrated campus in Komarapalayam.'
    },
    {
      question: 'Is JKKN Institutions NAAC accredited?',
      answer: 'Yes. Five JKKN colleges are NAAC accredited (NAAC list as on 14 August 2025): Dental A, Pharmacy A, Nursing B++, Engineering B+ and Arts and Science B. All colleges are approved by their respective regulatory bodies including AICTE, UGC, PCI, DCI, and INC. The colleges are affiliated to Anna University (Engineering), TN Dr. M.G.R. Medical University (Dental, Nursing, Allied Health), and Periyar University (Arts & Science).'
    },
    {
      question: 'What is the fee structure at JKKN colleges?',
      answer: 'Management Quota fees per year: Arts & Science ₹20,000 to ₹34,000, B.Ed ₹35,000, B.E. / B.Tech ₹45,000 to ₹80,000, B.Pharm ₹1,40,000, B.Sc Nursing ₹1,50,000 to ₹1,75,000, and BDS ₹4,50,000 (day scholar) or ₹5,50,000 (with hostel). Government Quota fees are as per Government norms. Hostel room is ₹27,500 to ₹72,500 a year and mess ₹42,500 or ₹62,500 a year. Exact fees are confirmed during the admission process. Scholarships and fee concessions are available for eligible students.'
    },
    {
      question: 'Are scholarships available at JKKN Institutions?',
      answer: 'Yes, JKKN offers multiple scholarship types: merit-based scholarships for academic toppers (90%+ in qualifying exams), government scholarships for SC/ST/OBC/MBC/EWS categories, need-based financial aid for economically disadvantaged students, and special scholarships for state/national level sports and cultural achievers.'
    },
    {
      question: 'What is the placement record at JKKN Institutions?',
      answer: 'Placement data differs by college; each JKKN college publishes it in its NIRF report. Top recruiters include Apollo Hospitals, Infosys, TCS, Wipro, HCL, Cipla, Sun Pharma, L&T, Ashok Leyland, Cognizant, Tech Mahindra, and 500+ more companies. A dedicated Placement Cell provides campus drives, skill development, and mock interviews.'
    },
    {
      question: 'Where is JKKN Institutions located?',
      answer: 'JKKN Institutions is located at Natarajapuram, NH-544 (Salem to Coimbatore National Highway), Komarapalayam (TK), Namakkal (DT), Tamil Nadu 638183. The campus is 18 km from Erode bus stand, well-connected by road and rail, near Salem, Erode, Tiruchengode, and Namakkal.'
    },
    {
      question: 'Does JKKN provide hostel and campus facilities?',
      answer: 'Yes, JKKN offers separate hostels for boys and girls with 24/7 security, Wi-Fi, and mess facilities. The campus features a 200+ chair dental hospital, 50,000+ book library, state-of-the-art laboratories, sports facilities, college bus transport covering Namakkal, Salem, Erode and surrounding areas, cafeteria, and 24/7 CCTV surveillance.'
    },
  ]

  return <FAQSchemaGenerator faqs={faqs} />
}

/**
 * Placements FAQ Schema
 * For /placements pages
 */
export function FAQSchemaPlacements() {
  const faqs: FAQItem[] = [
    {
      question: 'What is the placement record of JKKN Engineering College?',
      answer: 'JKKN College of Engineering runs a Training and Placement Cell that coordinates on-campus recruitment drives and interview preparation. In the college\'s own NIRF 2026 filing, 23 of the 53 UG students who graduated in the minimum stipulated time in 2024-25 were placed. Recruiters who have visited campus include TCS, Infosys, Wipro, Cognizant, HCL and Tech Mahindra.'
    },
    {
      question: 'What is the highest package offered at JKKN?',
      answer: 'The median annual salary of placed UG graduates reported in the college\'s own NIRF 2026 filing is ₹2,40,000 for 2024-25. Placement training begins in the first year through the Training and Placement Cell.'
    },
    {
      question: 'Which companies visit JKKN for campus placements?',
      answer: 'Top recruiters include TCS, Infosys, Wipro, Cognizant, HCL, Tech Mahindra, Amazon, Zoho, Accenture, Capgemini, L&T, Ashok Leyland, and 100+ other companies annually.'
    },
    {
      question: 'Does JKKN provide placement training and preparation?',
      answer: 'Yes, comprehensive placement training including aptitude, reasoning, verbal ability, technical skills, coding practice, mock interviews, group discussions, and resume building from 3rd year onwards.'
    },
    {
      question: 'Are internships available for students at JKKN?',
      answer: 'Yes, mandatory internships in 3rd/4th year with industry partners. Many students secure pre-placement offers (PPOs) through internships. Summer internships also arranged annually.'
    },
  ]

  return <FAQSchemaGenerator faqs={faqs} />
}

/**
 * HowTo Schema — Engineering College Admission Process
 *
 * Targets "how to apply" voice queries and People Also Ask boxes.
 * GEO: HowTo is one of the highest-value AEO schema types for process queries.
 * Covers the TNEA counselling route (Government quota) + direct admission.
 *
 * For /admissions pages
 */
export function HowToSchemaAdmissions() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    'name': 'How to Get Admission in JKKN College of Engineering and Technology',
    'description': 'Step-by-step guide to applying for B.E./B.Tech admission at JKKN College of Engineering & Technology, Komarapalayam through TNEA counselling or direct admission.',
    'totalTime': 'P30D',
    'estimatedCost': {
      '@type': 'MonetaryAmount',
      'currency': 'INR',
      'value': '80000',
      'description': 'Highest Management Quota tuition per year for B.E. / B.Tech',
    },
    'step': [
      {
        '@type': 'HowToStep',
        'position': 1,
        'name': 'Qualify TNEA or Meet Eligibility',
        'text': 'Ensure you have completed 10+2 with Mathematics, Physics, and Chemistry/Computer Science with minimum 50% aggregate. Obtain your TNEA rank through Tamil Nadu Engineering Admissions (tnea.ac.in) for Government quota seats.',
        'url': 'https://engg.jkkn.ac.in/admissions',
      },
      {
        '@type': 'HowToStep',
        'position': 2,
        'name': 'Fill TNEA Online Application',
        'text': 'Register and fill the TNEA online application at tneaonline.org during the registration window (3 May to 5 June in 2026; the 2027 dates are not announced yet). Select JKKN College of Engineering & Technology (Institution Code) as one of your college preferences.',
        'url': 'https://www.tneaonline.org/',
      },
      {
        '@type': 'HowToStep',
        'position': 3,
        'name': 'Attend Web Counselling and Confirm Allotment',
        'text': 'Participate in TNEA web counselling rounds. Once JKKN is allotted, download the allotment order from the TNEA portal and pay the counselling fees online to confirm your seat.',
      },
      {
        '@type': 'HowToStep',
        'position': 4,
        'name': 'Report to JKKN Campus for Document Verification',
        'text': 'Visit JKKN College of Engineering & Technology campus at Komarapalayam, Namakkal with original documents: 10th & 12th mark sheets, transfer certificate, conduct certificate, community certificate (if applicable), Aadhar card, passport-size photos, and TNEA allotment order.',
        'url': 'https://engg.jkkn.ac.in/contact',
      },
      {
        '@type': 'HowToStep',
        'position': 5,
        'name': 'Pay College Fees and Complete Enrollment',
        'text': 'Pay the annual tuition fee (Management Quota: ₹45,000 to ₹80,000 depending on branch; Government Quota: as per Government norms) and hostel/transport fees if required. Collect your student ID and complete the enrollment formalities at the college office.',
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

/**
 * About/General FAQ Schema
 * For /about pages
 */
export function FAQSchemaAbout() {
  const faqs: FAQItem[] = [
    {
      question: 'What courses are offered at JKKN College of Engineering?',
      answer: 'JKKN offers B.E. in CSE, ECE, EEE, Mechanical, and B.Tech in IT. Postgraduate programs include M.E. CSE and MBA. All programs are AICTE approved and affiliated to Anna University.'
    },
    {
      question: 'Where is JKKN College of Engineering located?',
      answer: 'JKKN College of Engineering & Technology is located in Komarapalayam, Namakkal District, Tamil Nadu, on the Salem-Coimbatore National Highway (NH-544). Well connected by road and rail.'
    },
    {
      question: 'Is JKKN Engineering College accredited?',
      answer: 'Yes, JKKN is NAAC accredited, AICTE approved, and affiliated to Anna University, Chennai. We maintain high academic standards and excellent infrastructure for quality education.'
    },
    {
      question: 'What facilities are available at JKKN Engineering College?',
      answer: 'State-of-the-art laboratories, modern library with 50,000+ books, Wi-Fi campus, sports facilities, seminar halls, auditorium, cafeteria, bus transport, separate hostels, and 24/7 medical care.'
    },
    {
      question: 'What is the student strength at JKKN Engineering College?',
      answer: 'JKKN has 2000+ students across all branches and years. Faculty strength of 100+ experienced professors ensures personalized attention with optimal student-teacher ratio of 15:1.'
    },
  ]

  return <FAQSchemaGenerator faqs={faqs} />
}
