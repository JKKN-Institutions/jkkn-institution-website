/**
 * Course Catalog Configuration
 *
 * Update these values annually for new academic year.
 * All date-dependent fields in the Course Catalog Schema
 * reference this configuration file.
 *
 * @see components/seo/course-catalog-schema.tsx
 */

export const courseCatalogConfig = {
  /** Academic year displayed in schema (e.g., '2027-28') */
  academicYear: '2027-28',

  // No deadline, start date, end date or offer window here since 2026-12-26: the 2026-27 ones had passed and
  // none had a source. Add them back only from an official 2027-28 notice.

  /** Site configuration */
  site: {
    url: 'https://jkkn.ac.in',
    admissionFormUrl: 'https://www.jkkn.ai/apply/jkkn-admission-2026',
  },

  /** Geo coordinates for all institutions */
  geo: {
    latitude: '11.445400813968119',
    longitude: '77.73060452273064',
  },

  /** Common address for all institutions */
  address: {
    streetAddress: 'Natarajapuram, NH-544',
    addressLocality: 'Komarapalayam',
    addressRegion: 'Tamil Nadu',
    postalCode: '638183',
    addressCountry: 'IN',
  },
} as const

export type CourseCatalogConfig = typeof courseCatalogConfig
