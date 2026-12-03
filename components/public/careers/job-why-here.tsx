import Image from 'next/image'
import Link from 'next/link'
import { FileUp } from 'lucide-react'
import {
  APPLY, FIRST_YEAR_APPROVED, FIRST_YEAR_SHORT, REPLY_TIME_NOTE, WHY_HERE, clinicalCollegeFor, roleKindFor,
} from '@/lib/content/careers-story'
import type { PublicJob } from '@/lib/schemas/public-careers'
import { formatDate } from '@/lib/utils/careers-format'

/**
 * "Why this role, here, now" on a job page: where you would work, who with,
 * how you would grow and the tools you would use. It reads only what the job
 * record carries (institution, department, openings, closing date) plus the
 * sourced copy in lib/content/careers-story.ts. It never states pay: the
 * Salary fact in job-detail.tsx shows it only when the record has it.
 */
export function JobWhyHere({ job }: { job: PublicJob }) {
  const institution = job.institution?.name ?? 'JKKN Institutions'
  const college = clinicalCollegeFor(job.institution?.name)
  const copy = WHY_HERE[roleKindFor(job.role_category, job.institution?.name)]
  // Each clinical college shows its own building. No patient photos (Director, 3 Dec 2026).
  const photo = college ? college.photo : null
  const place = job.department ? `${job.department.name}, ${institution}` : institution
  const closes = job.closes_at ? formatDate(job.closes_at) : null
  const openings = `${job.positions_open} ${job.positions_open === 1 ? 'opening' : 'openings'}`

  const rows: [string, React.ReactNode][] = [
    [
      'Where you would work',
      <>
        {place}.{college?.fact && <> {college.fact}.</>} {copy.work}
      </>,
    ],
    ['Who you would work with', copy.people],
    ...(FIRST_YEAR_APPROVED ? [[
      'How you would grow',
      <ul key="grow" className="space-y-1.5">
        {FIRST_YEAR_SHORT.map(stage => (
          <li key={stage.when}>
            <span className="font-semibold text-foreground">{stage.when}.</span> {stage.text}
          </li>
        ))}
        <li>
          <Link href="/careers#first-year" className="font-semibold text-primary underline underline-offset-4">
            See the first year in full
          </Link>
        </li>
      </ul>,
    ] as [string, React.ReactNode]] : []),
    ['The tools you would use', copy.tools],
    [
      'Why now',
      closes
        ? `${openings}. Applications close on ${closes}.`
        : `${openings}. This post is open now and takes applications through the year.`,
    ],
  ]

  return (
    <section aria-labelledby="job-why-heading" className="overflow-hidden rounded-2xl bg-card">
      {photo && (
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 1024px) 720px, 100vw"
          className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]"
        />
      )}
      <div className="p-5 sm:p-7">
        <h2 id="job-why-heading" className="text-2xl font-bold leading-tight text-foreground sm:text-3xl">
          Why this role, here, now
        </h2>
        <dl className="mt-5 divide-y divide-border border-t border-border">
          {rows.map(([label, value]) => (
            <div key={label} className="grid gap-1 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
              <dt className="font-semibold text-primary">{label}</dt>
              <dd className="leading-relaxed text-foreground/85">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/**
 * Sits above the apply form where CV auto-fill is on, so the fastest way to
 * apply is seen before the first field. The form's own logic is untouched.
 */
export function AutofillInvite() {
  return (
    <div className="mb-4 flex items-start gap-3 rounded-2xl bg-brand-primary-dark p-5 text-primary-foreground">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
        <FileUp className="h-5 w-5" aria-hidden="true" />
      </span>
      <div>
        <p className="text-lg font-semibold leading-snug">{APPLY.inviteTitle}</p>
        <p className="mt-1 text-sm text-primary-foreground/85">{APPLY.inviteText}</p>
        {/* REPLY-TIME SLOT: off until HR agrees a time (REPLY_TIME_NOTE in lib/content/careers-story.ts). */}
        {REPLY_TIME_NOTE && <p className="mt-2 text-sm font-medium">{REPLY_TIME_NOTE}</p>}
      </div>
    </div>
  )
}
