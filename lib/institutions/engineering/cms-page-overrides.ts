/**
 * Render-time overrides for engineering CMS pages other than the homepage (engg.jkkn.ac.in).
 *
 * Same contract as ./homepage-overrides.ts: every rule is an exact-match swap that fires only
 * while the CMS still holds the value read on 2026-10-29, so an edit made in the CMS always wins.
 * The facts come from ./official-data.ts (AICTE EoA 2026-27, NAAC list, UGC lists, DoTE).
 *
 * - /approvals-and-affiliation: the "AICTE EOA 2008-2023" button opened the Anna University
 *   affiliation order, and the EoA letters for 2025-26 and 2026-27 were not linked at all.
 * - Every page with an AdmissionHero that keeps the component's default trust badges: the
 *   defaults read "UGC Recognized" (UGC lists the college under Section 2(f)) and repeat NAAC.
 * - /facilities/transport (F7 of the perception audit, 2026-11-21): "an affordable fee calculated based on
 *   the distance" gave parents no number. The college office (via the user, 2026-11-21): the bus fee is
 *   ₹5,500 a year, the same on every route.
 * - /contact (2026-12-30): a typing mistake in the address, the phone number's format, the address link (it opened a
 *   Google Maps list with JKKN Arts and Science first), and "15 km from Erode" in
 *   the description (the /erode page and /our-institutions say 18 km).
 */

import { NEXT_YEAR_FEE_NOTE } from './admission-year'
import { APPROVALS_DIRECT_ANSWER, NAAC_LABEL, UGC_SECTION_LABEL } from './official-data'

type Props = Record<string, unknown>

interface CmsBlock {
  component_name: string
  props: unknown
}

function isRecord(value: unknown): value is Props {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export const APPROVALS_SLUG = 'approvals-and-affiliation'

const APPROVALS_TITLE_OLD = 'APPROVALS AND AFFILIATION'
const APPROVALS_TITLE_NEW = 'Approvals, Affiliation and Official Data'

const EOA_DOCUMENTS_OLD = [
  { id: '1-1', pdfUrl: '/pdfs/approvals/Anna-University-Affiliation-order-2008-2023.pdf', buttonLabel: 'AICTE EOA 2008-2023' },
  { id: '1-2', pdfUrl: '/pdfs/approvals/EOA-Report-2024-2025.pdf', buttonLabel: 'AICTE EOA 2024-2025' },
]
// The 2026-27 and 2025-26 letters are pages 11-14 and 15-18 of the Mandatory Disclosure PDF,
// copied unchanged into their own files. The Anna University order stays in its own section.
const EOA_DOCUMENTS_NEW = [
  { id: '1-2026', pdfUrl: '/pdfs/approvals/EOA-Report-2026-2027.pdf', buttonLabel: 'AICTE EOA 2026-2027' },
  { id: '1-2025', pdfUrl: '/pdfs/approvals/EOA-Report-2025-2026.pdf', buttonLabel: 'AICTE EOA 2025-2026' },
  { id: '1-2', pdfUrl: '/pdfs/approvals/EOA-Report-2024-2025.pdf', buttonLabel: 'AICTE EOA 2024-2025' },
  {
    id: '1-md',
    pdfUrl: '/pdfs/mandatory-disclosure/Mandatory-Disclosure.pdf',
    buttonLabel: 'Older EOA letters',
  },
]
const AFFILIATION_SECTION_TITLE_OLD = 'Anna University Affiliation order 2008-2023'
const AFFILIATION_SECTION_TITLE_NEW = 'Anna University Affiliation Orders'

const APPROVALS_META_TITLE_OLD = 'Approvals & Affiliation — JKKN Engineering | AICTE, Anna University'
const APPROVALS_META_TITLE_NEW = 'Approvals, NAAC and Official Codes | JKKN Engineering'
const APPROVALS_META_DESCRIPTION_OLD =
  'JKKN College of Engineering is AICTE approved, Anna University affiliated, and NAAC accredited. View all regulatory approvals, affiliations, and compliance certificates.'
const APPROVALS_META_DESCRIPTION_NEW =
  'AICTE approval 2026-27 for 372 seats, Anna University affiliation, UGC autonomous listing, NAAC B+, TNEA code 2647 and AISHE C-37096 of JKKN Engineering.'

const ENGG_TRUST_BADGES = [
  { icon: 'check', label: 'AICTE Approved' },
  { icon: 'check', label: 'Anna University Affiliated' },
  { icon: 'check', label: NAAC_LABEL },
  { icon: 'check', label: UGC_SECTION_LABEL },
]

function sameDocuments(list: unknown, expected: typeof EOA_DOCUMENTS_OLD): boolean {
  return (
    Array.isArray(list) &&
    list.length === expected.length &&
    list.every(
      (doc, index) =>
        isRecord(doc) &&
        doc.id === expected[index].id &&
        doc.pdfUrl === expected[index].pdfUrl &&
        doc.buttonLabel === expected[index].buttonLabel
    )
  )
}

function overrideApprovalsSection(props: Props): Props {
  const sections = Array.isArray(props.sections)
    ? props.sections.map((section) => {
        if (!isRecord(section)) return section
        if (section.id === '1' && sameDocuments(section.documents, EOA_DOCUMENTS_OLD)) {
          return { ...section, documents: EOA_DOCUMENTS_NEW }
        }
        if (section.id === '2' && section.title === AFFILIATION_SECTION_TITLE_OLD) {
          return { ...section, title: AFFILIATION_SECTION_TITLE_NEW }
        }
        return section
      })
    : props.sections
  const hasSubtitle = typeof props.pageSubtitle === 'string' && props.pageSubtitle.trim() !== ''
  return {
    ...props,
    pageTitle: props.pageTitle === APPROVALS_TITLE_OLD ? APPROVALS_TITLE_NEW : props.pageTitle,
    // The 47-word direct answer sits right under the H1.
    ...(!hasSubtitle && { pageSubtitle: APPROVALS_DIRECT_ANSWER }),
    sections,
  }
}

const TRANSPORT_FEE_DESCRIPTION_OLD =
  'The transport facility is available to all learners and senior learners at an affordable fee calculated based on the distance from the campus.'
export const TRANSPORT_FEE_FEATURE_NEW = {
  title: 'Bus Fee',
  description: 'The college bus fee is ₹5,500 a year, the same on every route listed on this page.',
}

function overrideTransport(props: Props): Props {
  if (!Array.isArray(props.features)) return props
  let changed = false
  const features = props.features.map((feature) => {
    if (isRecord(feature) && feature.description === TRANSPORT_FEE_DESCRIPTION_OLD) {
      changed = true
      return { ...feature, ...TRANSPORT_FEE_FEATURE_NEW }
    }
    return feature
  })
  return changed ? { ...props, features } : props
}

/** /fee-structure: the fees shown are 2026-27, and the 2027-28 note follows them (2026-12-23). */
export const FEE_SUBTITLE_OLD =
  'Course-wise fees for B.E / B.Tech / M.E / MBA programs for academic year 2026-27. Government Quota follows Tamil Nadu government norms; Management Quota fees are shown below.'

function overrideAdmissionHero(props: Props): Props {
  const withNote = props.subtitle === FEE_SUBTITLE_OLD ? { ...props, subtitle: `${FEE_SUBTITLE_OLD} ${NEXT_YEAR_FEE_NOTE}` } : props
  return withNote.trustBadges === undefined ? { ...withNote, trustBadges: ENGG_TRUST_BADGES } : withNote
}

/** /our-institutions said the campus is 15 km from Erode City; the road distance to Erode bus stand is 18 km (measured 2026-12-03). */
export const ERODE_DISTANCE_OLD = 'just 15 km from Erode City in Tamil Nadu, India,'
export const ERODE_DISTANCE_NEW = '18 km from Erode bus stand in Tamil Nadu, India,'

function overrideInstitutions(props: Props): Props {
  if (!Array.isArray(props.paragraphs)) return props
  const paragraphs = props.paragraphs.map((text) => (typeof text === 'string' ? text.replace(ERODE_DISTANCE_OLD, ERODE_DISTANCE_NEW) : text))
  return { ...props, paragraphs }
}

export const CONTACT_ADDRESS_OLD = 'JKKN College of Engineering and Technologyy,Natarajapuram, '
export const CONTACT_ADDRESS_NEW = 'JKKN College of Engineering and Technology, Natarajapuram, '
export const CONTACT_PHONE_OLD = '+(91) 93458 55001'
export const CONTACT_PHONE_NEW = '+91 93458 55001'

export const CONTACT_MAP_LINK_OLD = 'https://maps.google.com/?q=JKKN+Educational+Institutions'
export const CONTACT_MAP_LINK_NEW =
  'https://www.google.com/maps/search/?api=1&query=JKKN+College+of+Engineering+and+Technology,+Komarapalayam'

function overrideContact(props: Props): Props {
  if (!Array.isArray(props.contactCards)) return props
  const contactCards = props.contactCards.map((card) => {
    if (!isRecord(card) || typeof card.value !== 'string') return card
    if (card.value === CONTACT_PHONE_OLD) return { ...card, value: CONTACT_PHONE_NEW }
    return {
      ...card,
      value: card.value.replace(CONTACT_ADDRESS_OLD, CONTACT_ADDRESS_NEW),
      ...(card.link === CONTACT_MAP_LINK_OLD && { link: CONTACT_MAP_LINK_NEW }),
    }
  })
  return { ...props, contactCards }
}

const CONTACT_META_DISTANCE_OLD = 'Komarapalayam, 15 km from Erode.'
const CONTACT_META_DISTANCE_NEW = 'Komarapalayam, 18 km from Erode.'

function overrideBlock(slug: string, block: CmsBlock): Props | null {
  if (!isRecord(block.props)) return null
  if (block.component_name === 'ApprovalsAffiliationSection' && slug === APPROVALS_SLUG) {
    return overrideApprovalsSection(block.props)
  }
  if (block.component_name === 'AdmissionHero') return overrideAdmissionHero(block.props)
  if (block.component_name === 'ModernTransportSection') return overrideTransport(block.props)
  if (block.component_name === 'OurInstitutions') return overrideInstitutions(block.props)
  if (block.component_name === 'ContactPage' && slug === 'contact') return overrideContact(block.props)
  return null
}

/** Returns new block objects; the blocks passed in are never mutated. */
export function applyEngineeringCmsPageOverrides<T extends CmsBlock>(slug: string, blocks: T[]): T[] {
  return blocks.map((block) => {
    const props = overrideBlock(slug, block)
    return props ? { ...block, props } : block
  })
}

/** Title and description of a CMS page (cms_seo_metadata), with their share-text copies. */
export function applyEngineeringCmsSeoOverrides<T extends object>(
  slug: string,
  seo: T | null | undefined
): T | null | undefined {
  if (!seo || (slug !== APPROVALS_SLUG && slug !== 'contact')) return seo
  const row = seo as Props
  const out: Props = { ...row }
  if (slug === 'contact') {
    for (const key of ['meta_description', 'og_description', 'twitter_description']) {
      const text = row[key]
      if (typeof text === 'string') out[key] = text.replace(CONTACT_META_DISTANCE_OLD, CONTACT_META_DISTANCE_NEW)
    }
    return out as T
  }
  for (const key of ['meta_title', 'og_title', 'twitter_title']) {
    if (row[key] === APPROVALS_META_TITLE_OLD) out[key] = APPROVALS_META_TITLE_NEW
  }
  for (const key of ['meta_description', 'og_description', 'twitter_description']) {
    if (row[key] === APPROVALS_META_DESCRIPTION_OLD) out[key] = APPROVALS_META_DESCRIPTION_NEW
  }
  return out as T
}
