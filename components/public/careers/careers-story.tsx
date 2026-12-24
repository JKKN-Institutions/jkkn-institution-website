import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, Camera } from 'lucide-react'
import {
  APPLY, BELONG, CLINICAL_COLLEGES, FIRST_YEAR, FIRST_YEAR_APPROVED, GROW, HERO, LEARNERS, PHOTOS, PHOTO_NEEDED, RECORD, REPLY_TIME_NOTE,
  STAFF_VOICES, STAFF_VOICES_ENABLED, WHERE, showPhotoSlots, type ClinicalKey, type Reason,
} from '@/lib/content/careers-story'

/**
 * The "why join" story on /careers: people and the work first, the list of
 * jobs after. Copy, facts and photos come from lib/content/careers-story.ts;
 * this file only lays them out. Server components, no client JavaScript.
 *
 * Colours are the design-system tokens only, so the sections follow the theme.
 * Yellow (secondary) is kept to the main button and the record figures.
 */

export const OPENINGS_ID = 'openings'
export const FIRST_YEAR_ID = 'first-year'

const wrap = 'mx-auto max-w-7xl px-4 sm:px-6'
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

/** A marked gap where a real photo is still missing. Hidden on the live site. */
export function PhotoNeeded({ what, className = '' }: { what: string; className?: string }) {
  if (!showPhotoSlots()) return null
  return (
    <div
      role="note"
      className={`flex flex-col items-start justify-end gap-1 rounded-2xl border-2 border-dashed border-primary/40 bg-primary/5 p-4 text-sm ${className}`}
    >
      <Camera className="h-5 w-5 text-primary" aria-hidden="true" />
      <p className="font-semibold text-foreground">Photo needed: {what}</p>
      <p className="text-xs text-muted-foreground">Preview only. This box is hidden on the live site.</p>
    </div>
  )
}

// ── Hero ────────────────────────────────────────────────────────────────────

export function CareersHero({ clinical }: { clinical: boolean }) {
  const lines = clinical ? HERO.lines : HERO.fallbackLines
  return (
    <section aria-labelledby="careers-hero-title" className="bg-brand-primary-dark text-primary-foreground">
      {/* From lg the photo runs to the right edge of the screen; the text keeps the page gutter. */}
      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-stretch">
        {clinical && (
          <figure className="relative lg:order-2">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[34rem]">
              <Image
                src={PHOTOS.dental.src}
                alt={PHOTOS.dental.alt}
                fill
                priority
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-xs text-white sm:px-6 sm:text-sm">
              {HERO.photoCaption}
            </figcaption>
          </figure>
        )}

        <div className={`px-4 pb-10 pt-7 sm:px-6 lg:py-16 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-12 ${clinical ? '' : 'lg:col-span-2 lg:max-w-4xl'}`}>
          <p className="text-sm font-semibold text-primary-foreground/80">Careers at JKKN</p>
          <h1
            id="careers-hero-title"
            className="mt-3 text-[2.125rem] font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]"
          >
            {lines.map(line => <span key={line} className="block">{line}</span>)}
          </h1>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`#${OPENINGS_ID}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-secondary px-6 text-base font-semibold text-secondary-foreground hover:bg-secondary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              {HERO.primaryCta} <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            {FIRST_YEAR_APPROVED && <a
              href={`#${FIRST_YEAR_ID}`}
              className="inline-flex min-h-12 items-center rounded-full border border-primary-foreground/50 px-6 text-base font-semibold hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              {HERO.secondaryCta}
            </a>}
          </div>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
            {clinical ? HERO.intro : HERO.fallbackIntro}
          </p>
        </div>
      </div>

      {clinical && (
        <div className="border-t border-primary-foreground/15">
          <dl className={`${wrap} grid grid-cols-2 gap-x-6 gap-y-5 py-6 lg:grid-cols-4`}>
            {RECORD.map(item => (
              <div key={item.figure}>
                <dt className="text-xl font-bold text-secondary sm:text-2xl">{item.figure}</dt>
                <dd className="mt-1 text-sm leading-snug text-primary-foreground/85">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </section>
  )
}

// ── Why people stay ─────────────────────────────────────────────────────────

function ReasonList({ reasons }: { reasons: Reason[] }) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {reasons.map(reason => (
        <li key={reason.title} className="py-5">
          <h3 className="text-lg font-semibold text-foreground sm:text-xl">{reason.title}</h3>
          <p className="mt-1.5 max-w-prose leading-relaxed text-foreground/80">{reason.text}</p>
        </li>
      ))}
    </ul>
  )
}

export function WhyStay() {
  return (
    <div className={`${wrap} space-y-14 py-12 sm:py-16 lg:space-y-20 lg:py-20`}>
      <section aria-labelledby="grow-title" className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
        <div>
          <h2 id="grow-title" className="text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            {GROW.heading}
          </h2>
          <p className="mt-4 max-w-md text-lg text-foreground/80">{GROW.lead}</p>
        </div>
        <ReasonList reasons={GROW.reasons} />
      </section>

      <section aria-labelledby="belong-title" className="grid gap-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
        <div className="lg:order-2">
          <h2 id="belong-title" className="text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            {BELONG.heading}
          </h2>
          <p className="mt-4 max-w-md text-lg text-foreground/80">{BELONG.lead}</p>
          <div className="mt-6">
            <ReasonList reasons={BELONG.reasons} />
          </div>
        </div>
        <div className="space-y-4 lg:order-1">
          <figure>
            <Image
              src={PHOTOS.campusGate.src}
              alt={PHOTOS.campusGate.alt}
              width={PHOTOS.campusGate.width}
              height={PHOTOS.campusGate.height}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[16/10] w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-sm text-muted-foreground">The campus gate, Komarapalayam.</figcaption>
          </figure>
          <PhotoNeeded what={PHOTO_NEEDED.together} className="min-h-28" />
          <StaffVoices />
        </div>
      </section>
    </div>
  )
}

/**
 * STAFF-VOICES SLOT. Renders nothing while STAFF_VOICES_ENABLED is false or
 * the list is empty. See lib/content/careers-story.ts before switching it on.
 */
function StaffVoices() {
  if (!STAFF_VOICES_ENABLED || STAFF_VOICES.length === 0) return null
  return (
    <ul className="space-y-4">
      {STAFF_VOICES.map(voice => (
        <li key={voice.name} className="rounded-2xl bg-card p-5">
          <blockquote className="text-foreground">{voice.quote}</blockquote>
          <p className="mt-3 text-sm font-semibold text-foreground">{voice.name}</p>
          <p className="text-sm text-muted-foreground">{voice.role}</p>
        </li>
      ))}
    </ul>
  )
}

// ── Week 1, month 1, year 1 ─────────────────────────────────────────────────

// The rule above each stage thickens as the stage gets longer: growth, drawn.
const STAGE_RULE = ['h-1', 'h-2', 'h-3.5']

export function FirstYear() {
  if (!FIRST_YEAR_APPROVED) return null
  return (
    <section id={FIRST_YEAR_ID} aria-labelledby="first-year-title" className="scroll-mt-28 bg-card">
      <div className={`${wrap} py-12 sm:py-16 lg:py-20`}>
        <h2 id="first-year-title" className="max-w-3xl text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
          {FIRST_YEAR.heading}
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-foreground/80">{FIRST_YEAR.lead}</p>

        <ol className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.15fr_1.35fr] lg:gap-8">
          {FIRST_YEAR.stages.map((stage, i) => (
            <li key={stage.when}>
              <div className={`${STAGE_RULE[i] ?? 'h-1'} w-full rounded-full bg-primary`} aria-hidden="true" />
              <p className="mt-4 text-4xl font-bold tracking-tight text-primary sm:text-5xl">{stage.when}</p>
              <h3 className="mt-1 text-xl font-semibold text-foreground">{stage.title}</h3>
              <ul className="mt-4 space-y-2.5 text-foreground/85">
                {stage.doing.map(item => (
                  <li key={item} className="flex gap-3 leading-snug">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// ── Where you would work ────────────────────────────────────────────────────

export interface CollegeOpenings { count: number; href: string }

const COLLEGE_PHOTO_NEEDED: Partial<Record<ClinicalKey, string>> = {
  nursing: PHOTO_NEEDED.nursingClinical,
  pharmacy: PHOTO_NEEDED.pharmacyLab,
  'allied-health': PHOTO_NEEDED.alliedHealthLab,
}

/** `openings` is null while the live list is loading or MyJKKN is unreachable. */
export function WhereYouWork({ openings }: { openings: Partial<Record<ClinicalKey, CollegeOpenings>> | null }) {
  return (
    <section aria-labelledby="where-title" className={`${wrap} py-12 sm:py-16 lg:py-20`}>
      <h2 id="where-title" className="max-w-3xl text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
        {WHERE.heading}
      </h2>
      <p className="mt-4 max-w-2xl text-lg text-foreground/80">{WHERE.lead}</p>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CLINICAL_COLLEGES.map(college => {
          const open = openings?.[college.key]
          const needed = COLLEGE_PHOTO_NEEDED[college.key]
          return (
            <li key={college.key} className="group relative flex flex-col overflow-hidden rounded-2xl bg-card focus-within:ring-2 focus-within:ring-primary">
              <Image
                src={college.photo.src}
                alt={college.photo.alt}
                width={college.photo.width}
                height={college.photo.height}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold leading-snug text-foreground">{college.name}</h3>
                {college.fact && <p className="mt-1 text-sm font-semibold text-primary">{college.fact}</p>}
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">{college.line}</p>
                {open && open.count > 0 && (
                  <Link
                    href={open.href}
                    className="mt-4 inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-primary after:absolute after:inset-0 focus:outline-none group-hover:underline"
                  >
                    {open.count} open {open.count === 1 ? 'role' : 'roles'}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
                {needed && <PhotoNeeded what={needed} className="relative z-10 mt-4" />}
              </div>
            </li>
          )
        })}
      </ul>

      <p className="mt-6 text-foreground/80">
        {WHERE.othersLead}{' '}
        <a href={`#${OPENINGS_ID}`} className={`font-semibold text-primary underline underline-offset-4 ${focus}`}>
          See every open role
        </a>
        .
      </p>
    </section>
  )
}

// ── Learners (lower on the page by design) ──────────────────────────────────

export function LearnersBand() {
  return (
    <section aria-labelledby="learners-title" className="bg-accent">
      <div className={`${wrap} grid gap-6 py-12 sm:py-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-14`}>
        <div>
          <h2 id="learners-title" className="text-2xl font-bold leading-tight text-foreground sm:text-3xl">{LEARNERS.heading}</h2>
          <p className="mt-3 max-w-prose text-lg leading-relaxed text-foreground/85">{LEARNERS.text}</p>
        </div>
        <PhotoNeeded what={PHOTO_NEEDED.learnerSolution} className="min-h-32 bg-card" />
      </div>
    </section>
  )
}

// ── Applying ────────────────────────────────────────────────────────────────

export function HowToApply({ cvAutofill }: { cvAutofill: boolean }) {
  const steps = cvAutofill ? APPLY.stepsWithCv : APPLY.stepsManual
  return (
    <section aria-labelledby="apply-how-title" className={`${wrap} py-12 sm:py-16`}>
      <h2 id="apply-how-title" className="text-3xl font-bold leading-tight text-foreground sm:text-4xl">
        {cvAutofill ? APPLY.heading : 'Apply in minutes.'}
      </h2>
      <ol className="mt-8 grid gap-6 sm:grid-cols-3 sm:gap-8">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-4 sm:block">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-base font-bold text-primary-foreground"
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <div className="sm:mt-4">
              <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-1 text-foreground/80">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      {/* REPLY-TIME SLOT: off until HR agrees a time (REPLY_TIME_NOTE in lib/content/careers-story.ts). */}
      {REPLY_TIME_NOTE && <p className="mt-6 font-medium text-foreground">{REPLY_TIME_NOTE}</p>}
    </section>
  )
}
