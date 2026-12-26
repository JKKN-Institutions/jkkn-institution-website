/**
 * llms.txt Configuration — Institution-Aware
 *
 * Generates the llms.txt file for each institution deployment.
 * llms.txt (llmstxt.org) is a machine-readable brief that tells AI language
 * models (ChatGPT, Perplexity, Google AI Mode, Claude) what this site
 * contains — enabling accurate citations in AI-generated answers.
 *
 * Format reference: https://llmstxt.org/
 *
 * GEO signal: AI crawlers prioritize structured, concise factual content.
 * Keep entries factual and aggregator-verifiable. Do NOT overstate metrics.
 */

// Bump this whenever a brief below changes. It is emitted into every llms.txt so
// content drift is visible to an AI crawler instead of being silent.
const LAST_REVIEWED = '2026-11-17'

// The engineering brief changed on its own (autonomous status lines; 2026-10-29 official codes and
// NAAC grade from the regulators' own lists). It carries its own date so the parent brief is not
// stamped as reviewed when it was not.
const ENGINEERING_LAST_REVIEWED = '2026-12-23'

// =============================================================================
// ENGINEERING INSTITUTION
// =============================================================================

function getEngineeringLlmsTxt(siteUrl: string): string {
  return `# JKKN College of Engineering and Technology

> AICTE-approved autonomous engineering college in Komarapalayam, Tamil Nadu, affiliated to Anna University, Chennai, with autonomous status conferred by UGC, New Delhi and Anna University, Chennai. Established 2008. Offers B.E., B.Tech, M.E., and MBA programs across 5 departments. NAAC accredited with Grade B+. 70-acre residential campus.

JKKN College of Engineering and Technology (JKKN CET) is part of the J.K.K. Rangammal Charitable Trust, a group operating since 1952. The college is located in Komarapalayam, Namakkal District, Tamil Nadu, on NH-544 (Salem–Coimbatore National Highway), approximately 18 km by road from Erode city.

Also written as: JKKN College of Engineering and Technology (Autonomous), JKKNCET. Anna University's Namakkal district list names the college J.K.K. Nataraja College of Engineering and Technology, TNEA counselling code 2647. Official lists also print: J.K.K. Natraja College of Engineering & Technology (AICTE), J.K.K. Nataraja College of Engineering and Technology (UGC, DoTE), J.K.K. Nattraja College of Engineering & Technology (AISHE), JKK Nattraja College of Engineering and Technology (NAAC).

Contact: +91 93458 55001 | engg@jkkn.ac.in | ${siteUrl}

## Programs Offered

Total sanctioned intake 372 — 300 undergraduate across 5 B.E./B.Tech branches, 72 postgraduate.

- [B.E. Computer Science and Engineering](${siteUrl}/courses-offered/ug/be-cse): 4-year undergraduate program. Intake 60. AICTE approved. Anna University affiliated.
- [B.E. Electronics and Communication Engineering](${siteUrl}/courses-offered/ug/be-ece): 4-year undergraduate program. Intake 60. Strong industry tie-ups.
- [B.E. Electrical and Electronics Engineering](${siteUrl}/courses-offered/ug/be-eee): 4-year undergraduate program. Intake 60.
- [B.E. Mechanical Engineering](${siteUrl}/courses-offered/ug/be-mechanical): 4-year undergraduate program. Intake 60.
- [B.Tech Information Technology](${siteUrl}/courses-offered/ug/btech-it): 4-year undergraduate program. Intake 60.
- [M.E. Computer Science and Engineering](${siteUrl}/courses-offered/pg/me-cse): 2-year postgraduate program. Intake 12. AICTE approved.
- [Master of Business Administration (MBA)](${siteUrl}/courses-offered/pg/mba): 2-year management program. Intake 60. AICTE approved.
- [All programs](${siteUrl}/courses-offered): Complete UG and PG course list with eligibility.

## Admissions

- [Admission 2027-28](${siteUrl}/admissions): Enquiries for 2027-28 are open; the TNEA 2027, TANCET 2027 (MBA) and CEETA-PG 2027 (M.E.) dates were not announced as of 23 December 2026. B.E./B.Tech via TNEA counselling (tneaonline.org) or direct admission. Eligibility: a pass in 10+2 with Mathematics, Physics and Chemistry, minimum average 45% for General Category and 40% for BC / MBC / DNC / SC / SCA / ST, as per the TNEA 2026 information brochure. Lateral entry for Diploma holders into 2nd year.
- [Fee structure](${siteUrl}/admissions/fee-structure): Annual tuition for the 2026-27 academic year; 2027-28 fees are not announced yet. Government quota — As Per Government Norm. Management quota — B.E. CSE and B.Tech IT ₹80,000, B.E. ECE ₹70,000, B.E. EEE and B.E. Mechanical ₹45,000, MBA ₹65,000, M.E. CSE ₹30,000. Lateral entry — government quota As Per Government Norm, management quota ₹60,000. Examination fees, caution deposit and other university-mandated fees are charged additionally.
- [Hostel](${siteUrl}/hostel): Separate hostels for boys and girls. Hostel and mess charges are quoted by the admissions office.
- Scholarships: Government schemes, merit-based, management concessions available.

## Placements

- [Placement Cell](${siteUrl}/placements): Campus recruitment drives and placement training.
- Top recruiters: TCS, Infosys, Wipro, Cognizant, HCL, Tech Mahindra, Amazon, Zoho, Accenture, Capgemini, L&T, Ashok Leyland.
- Placement training: Aptitude, reasoning, coding and mock interviews.

## Accreditations & Affiliations

- Affiliated: Anna University, Chennai (annauniv.edu)
- Autonomous: autonomous status conferred by UGC, New Delhi and Anna University, Chennai; the college remains affiliated to Anna University
- Approved: All India Council for Technical Education (AICTE)
- Accredited: National Assessment and Accreditation Council (NAAC)
- Scheme: Unnat Bharat Abhiyan, Ministry of Education

## Official data (as the regulators print it)

- [Approvals, affiliation and official data](${siteUrl}/approvals-and-affiliation): documents, key facts and sources.
- AICTE: Extension of Approval for 2026-27, F.No. Southern/1-46224546036/2026/EOA, dated 16 March 2026; 372 seats. AICTE Permanent ID 1-8323181.
- UGC: listed in the UGC List of Approved Autonomous Colleges (as on 30 June 2026), S.No. 1239, under Anna University, Chennai, period of validity 2025-26 to 2029-30. Listed by UGC under Section 2(f).
- NAAC: Grade B+ (CGPA 2.67), first cycle, result declared 26 December 2024 (NAAC list of institutions with valid accreditation, as on 14 August 2025).
- Counselling codes: TNEA 2647; Tamil Nadu MBA / MCA 2647 (Directorate of Technical Education, Tamil Nadu).
- AISHE code: C-37096. NIRF institute ID: IR-E-C-37096.
- Not offered in 2026-27: B.Tech Artificial Intelligence and Machine Learning, B.E. Civil Engineering, MCA (not in the AICTE Extension of Approval 2026-27).

## Facilities

- [Campus & Infrastructure](${siteUrl}/about): 70-acre residential campus. Smart classrooms, advanced computing lab, robotics lab, innovation centre, library (50,000+ books), Wi-Fi, auditorium, sports complex.
- Separate hostels for boys and girls with 24/7 security.
- Bus transport covering Erode, Salem, Namakkal, Tiruchengode routes.

## About

- [About JKKN CET](${siteUrl}/about): History, vision, mission, leadership team.
- [Senior Learners](${siteUrl}/senior-learners): Faculty directory with qualifications, specialisations and publications.
- [Blog](${siteUrl}/blog): Articles on engineering education, campus updates, placement news.
- [Contact](${siteUrl}/contact): Admissions office, campus location map, enquiry form.

## Parent Organization

JKKN Institutions (jkkn.ac.in) — J.K.K. Rangammal Charitable Trust, established 1952. Operates 7 colleges and 2 schools on one integrated residential campus in Komarapalayam.

Last reviewed: ${ENGINEERING_LAST_REVIEWED}
`
}

// =============================================================================
// MAIN / UMBRELLA INSTITUTION
// =============================================================================

function getMainLlmsTxt(siteUrl: string): string {
  return `# JKKN Institutions

> Premier educational group in Komarapalayam, Tamil Nadu, comprising 7 colleges and 2 schools. Established 1952 by the J.K.K. Rangammal Charitable Trust. Colleges are individually accredited and approved by NAAC, AICTE, DCI, PCI, INC and NCTE. 74+ years of educational excellence.

JKKN Institutions offers 50+ career-focused programs across Dental, Pharmacy, Engineering, Nursing, Allied Health Sciences, Arts & Science, and Education. All colleges are on one integrated 70-acre residential campus in Komarapalayam, Namakkal District, Tamil Nadu — 18 km by road from Erode city on NH-544.

Contact: +91 93458 55001 | info@jkkn.ac.in | ${siteUrl}

## Colleges Under JKKN

- [JKKN Dental College and Hospital](https://dental.jkkn.ac.in/): Established 1987. BDS, MDS programs. Affiliated to Tamil Nadu Dr. M.G.R. Medical University. Recognized by Dental Council of India. NAAC A accredited.
- [JKKN College of Pharmacy](https://pharmacy.jkkn.ac.in/): Established 1985. B.Pharm, M.Pharm, Pharm.D programs. PCI approved, AICTE approved.
- [JKKN College of Engineering and Technology](https://engg.jkkn.ac.in/): Established 2008. B.E., B.Tech, M.E., MBA programs. Anna University affiliated, AICTE approved, NAAC accredited.
- [JKKN College of Arts and Science](https://cas.jkkn.ac.in/): Established 1974. UG/PG programs. Periyar University affiliated. UGC recognized.
- [JKKN College of Allied Health Sciences](https://ahs.jkkn.ac.in/): Established 2019. B.Sc Allied Health Sciences. Tamil Nadu Dr. M.G.R. Medical University affiliated.
- [Sresakthimayeil Institute of Nursing and Research](https://nursing.sresakthimayeil.jkkn.ac.in/): Established 2006. B.Sc Nursing, P.B.B.Sc Nursing, M.Sc Nursing. Indian Nursing Council recognized.
- [JKKN College of Education](https://edu.jkkn.ac.in/): Established 2016. B.Ed. NCTE recognised, TNTEU affiliated; you apply to the college directly (no state counselling for its self-financing seats).

## Schools Under JKKN

- [JKKN Matriculation Higher Secondary School](https://school.jkkn.ac.in/): Founded 1969. Matriculation school recognized by the Government of Tamil Nadu.
- [Nattraja Vidhyalaya](https://nv.jkkn.ac.in/): Founded 2009. Elementary school offering Pre-KG through Grade 10.
- [Both school campuses](${siteUrl}/our-schools): Curriculum, facilities and school admissions.

## Admissions

- [Admissions 2027-28](${siteUrl}/admissions): Programs across all 7 colleges. NEET required for Dental (BDS/MDS); TNEA counselling for Engineering; direct admission at the college for B.Ed; merit-based for Arts & Science, Pharmacy, Nursing and Allied Health Sciences.
- Online application: jkkn.ai/apply/jkkn-admission-2026.
- Contact admissions: +91 93458 55001.

## Careers

- [Careers at JKKN](${siteUrl}/careers): Teaching, faculty and staff jobs at all JKKN colleges and schools. Every job is on the one campus at Natarajapuram, NH-544, Komarapalayam, Namakkal District, Tamil Nadu 638183. Always open - apply online any time from the job page; no account is needed.
- [Teaching jobs](${siteUrl}/careers/teaching-jobs): School teacher and college faculty posts.
- [Assistant Professor jobs](${siteUrl}/careers/assistant-professor-jobs)
- [Professor and Associate Professor jobs](${siteUrl}/careers/professor-jobs)
- [Lecturer, Senior Lecturer and Reader jobs](${siteUrl}/careers/lecturer-jobs)
- [Tutor jobs](${siteUrl}/careers/tutor-jobs)
- [Lab Assistant, Lab Technician and Librarian jobs](${siteUrl}/careers/lab-library-jobs)
- [Principal and leadership jobs](${siteUrl}/careers/principal-leadership-jobs)
- [Non-teaching jobs](${siteUrl}/careers/non-teaching-jobs): Administration, technical and IT, hospital support and campus roles.
- Road distance to the campus: Erode 18 km, Salem 58 km, Namakkal town 62 km, Karur 84 km, Coimbatore 114 km.
- [Staff transport](${siteUrl}/transport): JKKN college buses run routes across Namakkal, Salem, Erode and Tiruppur districts; teaching and non-teaching staff can use them.

## Accreditations

- NAAC Accreditation (Dental College: Grade A)
- AICTE Approval (Engineering, Pharmacy)
- Dental Council of India Recognition
- Pharmacy Council of India Approval
- Indian Nursing Council Recognition
- NCTE Recognition (Education)
- Unnat Bharat Abhiyan — Ministry of Education

## About

- [About JKKN](${siteUrl}/about): Trust history since 1952, leadership (Smt. N. Sendamaraai, Shri. S. Ommsharravana), vision and mission.
- [Blog](${siteUrl}/blog): Institutional news, program updates, student achievements.
- [Events](${siteUrl}/events): Inter-college events, cultural programs, workshops, seminars.
- [Contact](${siteUrl}/contact): Main campus address, enquiry forms, department contacts.

Last reviewed: ${LAST_REVIEWED}
`
}

// =============================================================================
// DENTAL / PHARMACY / OTHER INSTITUTIONS (fallback)
// =============================================================================

function getGenericLlmsTxt(institutionId: string, siteUrl: string): string {
  return `# JKKN ${institutionId.charAt(0).toUpperCase() + institutionId.slice(1)} Institution

> Part of JKKN Institutions — J.K.K. Rangammal Charitable Trust, Komarapalayam, Tamil Nadu. Established 1952.

- [Home](${siteUrl}): Institution overview, programs, and admissions.
- [Admissions](${siteUrl}/admissions): Program eligibility, fees, and application process.
- [About](${siteUrl}/about): History, leadership, campus, and accreditations.
- [Contact](${siteUrl}/contact): Campus address, phone, and email.

Parent organization: JKKN Institutions (jkkn.ac.in)
`
}

// =============================================================================
// PUBLIC API
// =============================================================================

/**
 * Returns the appropriate llms.txt content for the given institution.
 *
 * @param institutionId - The NEXT_PUBLIC_INSTITUTION_ID value
 * @param siteUrl - The canonical site URL (NEXT_PUBLIC_SITE_URL)
 */
export function getLlmsTxt(institutionId: string, siteUrl: string): string {
  switch (institutionId) {
    case 'engineering':
      return getEngineeringLlmsTxt(siteUrl)
    case 'main':
      return getMainLlmsTxt(siteUrl)
    default:
      return getGenericLlmsTxt(institutionId, siteUrl)
  }
}
