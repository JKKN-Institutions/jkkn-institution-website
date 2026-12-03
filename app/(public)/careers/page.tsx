import { Suspense } from 'react'
import type { Metadata } from 'next'
import { permanentRedirect } from 'next/navigation'
import { Skeleton } from '@/components/ui/skeleton'
import { CareerCategories, PopularSearches } from '@/components/public/careers/careers-discovery'
import { CareersNavProvider, PendingRegion } from '@/components/public/careers/careers-nav'
import { CareersScrollAnchor } from '@/components/public/careers/careers-scroll-anchor'
import { CareersSearchBar } from '@/components/public/careers/careers-search-bar'
import { CareersToolbar } from '@/components/public/careers/careers-toolbar'
import {
  CareersHero, FirstYear, HowToApply, LearnersBand, OPENINGS_ID, WhereYouWork, WhyStay, type CollegeOpenings,
} from '@/components/public/careers/careers-story'
import { CareersSearchTracker } from '@/components/public/careers/careers-trackers'
import { CareersUnavailable } from '@/components/public/careers/careers-unavailable'
import { FiltersSidebar } from '@/components/public/careers/job-filters'
import { JobList } from '@/components/public/careers/job-list'
import { CLINICAL_COLLEGES, type ClinicalKey } from '@/lib/content/careers-story'
import { getCareersListingSeo } from '@/lib/services/careers-listing-seo'
import { resumeAutofillMode } from '@/lib/services/resume-autofill'
import { buildCareersView, getSiteCareers, type SiteCareers } from '@/lib/services/public-careers-search'
import { getCurrentInstitution, isMainInstitution } from '@/lib/config/multi-tenant'
import { hasSelection } from '@/lib/utils/careers-facets'
import { careersHref, parseCareersParams } from '@/lib/utils/careers-params'
import { getSiteUrl } from '@/lib/utils/site-url'

// Jobs come from MyJKKN (HR's system of record), not this site's Supabase.
// All listing state lives in the URL; the feed is cached for 300s and searched
// in memory (lib/services/public-careers-search.ts).
// This coded route shadows the CMS `careers` page (which held the old CVViz iframe).
// Spec: docs/superpowers/specs/2026-10-05-careers-search-and-ux-design.md
export const dynamic = 'force-dynamic'

const institution = getCurrentInstitution()

type RawSearchParams = Record<string, string | string[] | undefined>
interface CareersPageProps { searchParams: Promise<RawSearchParams> }

export async function generateMetadata({ searchParams }: CareersPageProps): Promise<Metadata> {
  const [sp, cms] = await Promise.all([searchParams, getCareersListingSeo()])
  // Admin → Content → Pages → careers → SEO settings; built-in text when unset.
  const title = cms?.meta_title || `Careers | ${institution.name}`
  const description = cms?.meta_description
    || `Open teaching and non-teaching positions at ${institution.name}. Search by role, department or qualification and apply online.`
  return {
    title: { absolute: title },
    description,
    keywords: cms?.meta_keywords?.length ? cms.meta_keywords : undefined,
    alternates: { canonical: `${getSiteUrl()}/careers` },
    // Every search/filter/page combination is the same list re-cut; only the
    // bare listing is indexable. Job pages are reached through the sitemap.
    robots: Object.keys(sp).length > 0 ? { index: false, follow: true } : undefined,
    openGraph: {
      title: cms?.og_title || title,
      description: cms?.og_description || cms?.meta_description || `Open positions at ${institution.name}. Apply online.`,
      type: 'website',
      images: cms?.og_image ? [{ url: cms.og_image, width: 1200, height: 630 }] : undefined,
    },
  }
}

function ResultsSkeleton() {
  return (
    <div className="mt-10 space-y-4" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-[150px] rounded-2xl" />)}
    </div>
  )
}

async function CareersResults({ site, searchParams }: { site: Promise<SiteCareers | null>; searchParams: RawSearchParams }) {
  const data = await site
  if (!data) return <div className="mt-8"><CareersUnavailable /></div>

  const view = buildCareersView(data, parseCareersParams(searchParams))

  const browsing = !view.query.q && view.activeFilters.length === 0
  const filterSummary = view.activeFilters.map(f => `${f.key}:${f.label}`).join('|')

  return (
    <>
      {browsing && (
        <>
          <PopularSearches items={data.popular} />
          <CareerCategories items={data.categories} />
        </>
      )}

      <section aria-label="Job results" className={browsing ? 'mt-10' : 'mt-8'}>
        <CareersToolbar
          total={view.total}
          totalOpen={view.totalOpen}
          query={view.query.q}
          partial={view.mode === 'partial'}
          corrections={view.corrections}
          sort={view.sort}
          sortOptions={view.sortOptions}
          facets={view.facets}
          activeFilters={view.activeFilters}
        />
        {/* Filters left, results right from md up; below that the filters move into a sheet. */}
        <div className={view.facets.length > 0 ? 'grid gap-6 md:grid-cols-[16rem_minmax(0,1fr)] lg:grid-cols-[19rem_minmax(0,1fr)]' : ''}>
          <FiltersSidebar facets={view.facets} />
          <PendingRegion>
            <JobList view={view} popular={data.popular} />
          </PendingRegion>
        </div>
      </section>

      <CareersSearchTracker query={view.query.q} filters={filterSummary} total={view.total} mode={view.mode} />
    </>
  )
}

/** Live open-role counts for the four health-science colleges, straight from the feed. */
async function WhereYouWorkLive({ site }: { site: Promise<SiteCareers | null> }) {
  const data = await site
  if (!data) return <WhereYouWork openings={null} />

  const openings: Partial<Record<ClinicalKey, CollegeOpenings>> = {}
  for (const college of CLINICAL_COLLEGES) {
    const jobs = data.index.jobs.filter(item => college.match.test(item.job.institution?.name ?? ''))
    // One college can appear under more than one institution value on the feed.
    const values = [...new Set(jobs.flatMap(item => item.facets.institution))]
    if (jobs.length > 0) openings[college.key] = { count: jobs.length, href: careersHref({ filters: { institution: values } }) }
  }
  return <WhereYouWork openings={openings} />
}

export default async function CareersPage({ searchParams }: CareersPageProps) {
  const sp = await searchParams
  // Started here, awaited inside <Suspense>: the story and search box paint
  // without waiting for MyJKKN. null = feed unreachable (never thrown, so the
  // JSX below stays outside try/catch).
  const site: Promise<SiteCareers | null> = getSiteCareers().catch(err => {
    console.error('[careers] listing failed', err)
    return null
  })

  // Pre-v3 links (?institution_id=<uuid>) move to the readable parameter. This
  // has to happen before anything streams — once the shell is sent the status
  // is already 200 — so these rare requests wait for the feed.
  const requested = parseCareersParams(sp)
  if (requested.legacyInstitutionId) {
    const data = await site
    if (data) permanentRedirect(careersHref(buildCareersView(data, requested).query))
  }

  const main = isMainInstitution()
  const scope = main ? 'across JKKN institutions' : `at ${institution.name}`
  // A search, a filter or a later page is someone looking for a job: they get
  // the list at the top. Everyone else gets the story first, the list after.
  const searching = Boolean(requested.q) || hasSelection(requested.filters) || requested.page > 1 || requested.sort !== null

  const openings = (
    <div id={OPENINGS_ID} className="mx-auto max-w-7xl scroll-mt-28 px-4 py-10 sm:px-6 sm:py-14">
      <CareersNavProvider>
        <header className={searching ? '' : 'text-center'}>
          {searching ? (
            <>
              <h1 className="font-sans text-3xl font-bold text-foreground sm:text-4xl">Open roles at JKKN</h1>
              <p className="mb-6 mt-2 text-muted-foreground">
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full load opens the story at its top */}
                <a href="/careers" className="font-semibold text-primary underline underline-offset-4">
                  Why people join and stay at JKKN
                </a>
              </p>
            </>
          ) : (
            <>
              <h2 className="font-sans text-3xl font-bold text-foreground sm:text-4xl">Find your role</h2>
              <p className="mx-auto mb-6 mt-3 max-w-2xl text-muted-foreground">
                Teaching, clinical, non-teaching and leadership roles {scope}. Search by role, department or
                qualification, and apply online without creating an account.
              </p>
            </>
          )}
          <CareersSearchBar suggestions={site.then(s => s?.suggestions ?? [])} />
        </header>

        <Suspense fallback={<ResultsSkeleton />}>
          <CareersResults site={site} searchParams={sp} />
        </Suspense>
      </CareersNavProvider>
    </div>
  )

  return (
    // data-sticky-root: lets the filter sidebar stick (see app/(public)/layout.tsx).
    <div data-sticky-root className="min-h-screen bg-background">
      <CareersScrollAnchor mode={searching ? 'results' : 'story'} targetId={OPENINGS_ID} />
      {/* The story and the list are keyed siblings, so the search box, filters and
          their state stay mounted when a search collapses the story. */}
      {!searching && (
        <div key="story">
          {/* The clinical story is the group site's. A college site keeps a short hero. */}
          <CareersHero clinical={main} />
          <WhyStay />
          <FirstYear />
          {main && (
            <Suspense fallback={<WhereYouWork openings={null} />}>
              <WhereYouWorkLive site={site} />
            </Suspense>
          )}
          <LearnersBand />
          <HowToApply cvAutofill={resumeAutofillMode() !== null} />
        </div>
      )}
      <div key="openings" className={searching ? '' : 'border-t border-border'}>{openings}</div>
    </div>
  )
}
