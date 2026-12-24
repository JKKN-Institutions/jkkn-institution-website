import { cache } from 'react'
import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { ApplyForm } from '@/components/public/careers/apply-form'
import { StickyApply } from '@/components/public/careers/apply-cta'
import { JobViewTracker } from '@/components/public/careers/careers-trackers'
import { JobDetail, RelatedJobs } from '@/components/public/careers/job-detail'
import { AutofillInvite } from '@/components/public/careers/job-why-here'
import { JobPostingSchema } from '@/components/seo/job-posting-schema'
import { isMainInstitution } from '@/lib/config/multi-tenant'
import type { PublicJob } from '@/lib/schemas/public-careers'
import { getMyJkknBaseUrl, getPublicJob, isUuid } from '@/lib/services/public-careers-api'
import { resumeAutofillMode } from '@/lib/services/resume-autofill'
import {
  findJobInSite, getSiteCareers, relatedJobCards, type JobCardData,
} from '@/lib/services/public-careers-search'
import { APPLY_SECTION_ID } from '@/lib/utils/careers-format'
import { listPageFor } from '@/lib/utils/careers-landing'
import { buildJobSeo } from '@/lib/utils/careers-seo'
import { jobSlug } from '@/lib/utils/careers-slug'
import { formatJobTitle } from '@/lib/utils/careers-text'
import { getMainSiteUrl } from '@/lib/utils/site-url'

export const dynamic = 'force-dynamic'

// The folder keeps its original name, but the segment now carries a readable
// slug (or, for links from before v3, a bare job UUID).
interface JobPageProps { params: Promise<{ id: string }> }

interface ResolvedJob {
  job: PublicJob
  /** The job's current slug. Differs from the requested one after a retitle or for old UUID links. */
  slug: string
  related: JobCardData[]
}

/**
 * URL segment → job. Two kinds of segment arrive here (spec §5.1):
 *   - a readable slug, resolved through the cached feed by its trailing key;
 *   - a bare UUID from before v3, looked up directly.
 * A MyJKKN outage throws (→ error boundary / 500), it never returns null:
 * a job that exists must not be told "no longer accepting applications".
 * cache() shares one resolution between generateMetadata and the page.
 */
const resolveJob = cache(async (segment: string): Promise<ResolvedJob | null> => {
  if (isUuid(segment)) {
    const job = await getPublicJob(segment)
    if (!job) return null
    const site = await getSiteCareers()
    // A job outside this site's feed (another college on a pinned site) keeps
    // its UUID address — there is no slug here to send it to.
    const known = site.index.jobs.some(i => i.job.id === job.id)
    return { job, slug: known ? jobSlug(job) : segment, related: known ? relatedJobCards(site, job.id) : [] }
  }

  const site = await getSiteCareers()
  const item = findJobInSite(site, segment)
  if (!item) return null
  // The feed is up to five minutes old; the detail endpoint is the authority
  // on whether the job is still open.
  const job = await getPublicJob(item.job.id)
  if (!job) return null
  return { job, slug: jobSlug(job), related: relatedJobCards(site, job.id) }
})

export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
  const { id: segment } = await params
  const resolved = await resolveJob(segment).catch(() => null)
  if (!resolved) return { title: 'Job not found', robots: { index: false } }
  const { job, slug } = resolved

  // <head> only: HR's "Website SEO" from MyJKKN where set, otherwise built from
  // the job. The page body below never sees these values.
  const seo = buildJobSeo(job)
  const url = `${getMainSiteUrl()}/careers/${slug}`
  const images = seo.ogImage ? [{ url: seo.ogImage, width: 1200, height: 630, alt: seo.title }] : undefined

  return {
    title: { absolute: seo.title },
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: url },
    robots: seo.noindex ? { index: false, follow: true } : undefined,
    openGraph: { title: seo.title, description: seo.description, url, type: 'website', locale: 'en_IN', images },
    twitter: { card: 'summary_large_image', title: seo.title, description: seo.description, images: seo.ogImage ?? undefined },
  }
}

export default async function JobPage({ params }: JobPageProps) {
  const { id: segment } = await params
  const resolved = await resolveJob(segment)
  if (!resolved) notFound()
  const { job, slug, related } = resolved
  // Old UUID links and outdated slugs land on the one canonical address.
  if (slug !== segment) permanentRedirect(`/careers/${slug}`)

  const pageUrl = `${getMainSiteUrl()}/careers/${slug}`
  const autofillVia = resumeAutofillMode()
  // The list pages exist on the parent site only; a college site links to none.
  const listPage = isMainInstitution()
    ? listPageFor({ title: formatJobTitle(job.title), roleCategory: job.role_category })
    : null

  return (
    // data-sticky-root: lets the form column stick (see app/(public)/layout.tsx).
    <div data-sticky-root className="min-h-screen bg-background">
      <JobPostingSchema job={job} pageUrl={pageUrl} listPage={listPage} />
      <JobViewTracker jobId={job.id} title={formatJobTitle(job.title)} institution={job.institution?.name ?? ''} />

      {/* Mobile order: job → form → similar jobs. From lg the form is a sticky second column. */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[minmax(0,1fr)_420px]">
        <JobDetail job={job} slug={slug} pageUrl={pageUrl} listPage={listPage} cvAutofill={autofillVia !== null} />
        <aside
          id={APPLY_SECTION_ID}
          aria-label="Apply for this job"
          className="min-w-0 scroll-mt-32 lg:sticky lg:top-32 lg:row-span-2 lg:max-h-[calc(100dvh-9rem)] lg:self-start lg:overflow-y-auto lg:rounded-2xl"
        >
          {autofillVia && <AutofillInvite />}
          <ApplyForm
            jobId={job.id}
            jobTitle={formatJobTitle(job.title)}
            apiBaseUrl={getMyJkknBaseUrl()}
            autofillVia={autofillVia}
          />
        </aside>
        <RelatedJobs jobs={related} />
      </div>

      <StickyApply jobId={job.id} />
    </div>
  )
}
