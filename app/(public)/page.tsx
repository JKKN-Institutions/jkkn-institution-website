import { CmsRedirect } from '@/components/public/cms-redirect'
import { Suspense } from 'react'
import { Metadata } from 'next'
import { getPageBySlug, getPageWithVisibility } from '@/app/actions/cms/pages'
import { getActiveCustomComponents } from '@/app/actions/cms/get-custom-components'
import { PageRenderer } from '@/components/cms-blocks/page-renderer'
import { CustomComponentRegistrar } from '@/components/cms-blocks/custom-component-registrar'
import { Skeleton } from '@/components/ui/skeleton'
import { LandingPage } from '@/components/public/landing-page'
import { PasswordProtectedPage, PrivatePageGate } from '@/components/public/password-protected-page'
import { WebsiteSchema } from '@/components/seo/website-schema'
import { CourseCatalogSchema } from '@/components/seo/course-catalog-schema'
import { EventsCalendarSchema } from '@/components/seo/events-calendar-schema'
import { FAQSchema } from '@/components/seo/faq-schema'
import { FAQSchemaAdmissions, FAQSchemaPlacements, FAQSchemaAbout, HowToSchemaAdmissions } from '@/components/seo/faq-schema-admissions'
import { MainInstitutionPageSchema } from '@/components/seo/main-institution/main-institution-page-schema'
import { HomepageInstitutionsItemListSchema } from '@/components/seo/main-institution/homepage-institutions-itemlist-schema'
import { HOME_SPEAKABLE_SELECTORS } from '@/lib/seo/main-institution/page-content'
import type { PageTypographySettings } from '@/lib/cms/page-typography-types'
import { resolvePageSchemas } from '@/lib/seo/schema-resolver'
import { isInstitution } from '@/lib/config/multi-tenant'
import { HeroEnquiryCard } from '@/components/lead/hero-enquiry-card'
import { HomeCoursePicker } from '@/components/lead/home-course-picker'
import {
  applyEngineeringHomepageOverrides,
  applyEngineeringHomepageSeoOverrides,
} from '@/lib/institutions/engineering/homepage-overrides'
import { HOME_SLUG } from '@/lib/institutions/main/claim-corrections'
import { applyMainCmsPageOverrides, applyMainCmsSeoOverrides } from '@/lib/institutions/main/cms-page-overrides'

// Generate metadata for SEO
export async function generateMetadata(): Promise<Metadata> {
  // The homepage emitted a one-item BreadcrumbList through metadata.other, which Next.js
  // renders as a <meta> tag, never as JSON-LD (measured live 2026-09-25). A breadcrumb
  // with only the homepage in it says nothing, so it is dropped rather than moved.

  const page = await getPageBySlug('')

  if (!page) {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://jkkn.ac.in'
    return {
      title: 'JKKN Institution | Excellence in Education',
      description: 'JKKN Group of Institutions - Shaping the future through quality education in Engineering, Medical Sciences, Arts & Science, Pharmacy, Management, and Allied Health.',
      keywords: ['JKKN', 'JKKN Institution', 'Engineering College Tamil Nadu', 'Dental College Tamil Nadu', 'Pharmacy College', 'Arts Science College', 'Komarapalayam'],
      openGraph: {
        title: 'JKKN Institution | Excellence in Education',
        description: 'Discover world-class education at JKKN Institution. Where tradition meets innovation.',
        type: 'website',
        url: siteUrl,
        images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'JKKN Institution' }],
      },
      twitter: {
        card: 'summary_large_image',
        title: 'JKKN Institution | Excellence in Education',
        description: 'Discover world-class education at JKKN Institution. Where tradition meets innovation.',
        images: ['/og-image.png'],
      },
    }
  }

  const cmsSeo = Array.isArray(page.cms_seo_metadata)
    ? page.cms_seo_metadata[0]
    : page.cms_seo_metadata
  const seo = isInstitution('engineering')
    ? applyEngineeringHomepageSeoOverrides(cmsSeo)
    : isInstitution('main')
      ? applyMainCmsSeoOverrides(HOME_SLUG, cmsSeo)
      : cmsSeo

  return {
    title: {
      absolute: seo?.meta_title || page.title
    },
    description: seo?.meta_description || page.description || undefined,
    keywords: seo?.meta_keywords || undefined,
    openGraph: {
      title: seo?.og_title || seo?.meta_title || page.title,
      description: seo?.og_description || seo?.meta_description || page.description || undefined,
      images: seo?.og_image
        ? [{ url: seo.og_image, width: 1200, height: 630 }]
        : [{ url: '/og-image.png', width: 1200, height: 630, alt: seo?.meta_title || page.title }],
      type: (seo?.og_type as any) || 'website',
    },
    twitter: {
      card: (seo?.twitter_card as any) || 'summary_large_image',
      title: seo?.twitter_title || seo?.og_title || seo?.meta_title || page.title,
      description: seo?.twitter_description || seo?.og_description || seo?.meta_description || page.description || undefined,
      images: seo?.twitter_image ? [seo.twitter_image] : (seo?.og_image ? [seo.og_image] : ['/og-image.png']),
    },
    alternates: {
      // Self-canonical fallback: the root layout no longer supplies one.
      ...(seo?.canonical_url ? { canonical: seo.canonical_url } : { canonical: '/' }),
      languages: {
        'en-IN': '/',
        'x-default': '/',
      },
    },
    robots: seo?.robots_directive || undefined,
  }
}

// Loading skeleton for blocks
function BlocksSkeleton() {
  return (
    <div className="space-y-8 p-4">
      <Skeleton className="h-[400px] w-full rounded-lg" />
      <div className="space-y-4 max-w-4xl mx-auto">
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </div>
  )
}

// Landing page skeleton
function LandingPageSkeleton() {
  return (
    <div className="min-h-screen">
      <Skeleton className="h-screen w-full" />
    </div>
  )
}

/**
 * Render the appropriate schemas for the homepage.
 */
function HomepageSchemas() {
  const schemas = resolvePageSchemas('', true)

  return (
    <>
      {schemas.website && <WebsiteSchema />}
      {schemas.courseCatalog && <CourseCatalogSchema />}
      {schemas.eventsCalendar && <EventsCalendarSchema />}
      {schemas.faqGeneral && <FAQSchema />}
      {schemas.faqAdmissions && <FAQSchemaAdmissions />}
      {schemas.howToAdmissions && <HowToSchemaAdmissions />}
      {schemas.faqPlacements && <FAQSchemaPlacements />}
      {schemas.faqAbout && <FAQSchemaAbout />}
      {/* GEO/AEO augmentation (main only): homepage WebPage + speakable selectors */}
      <MainInstitutionPageSchema
        webpage={{
          path: '/',
          name: 'JKKN Institutions | 74+ Years of Educational Excellence',
          description:
            'JKKN Institutions — 7 colleges and 2 schools on one 70-acre campus in Komarapalayam, Tamil Nadu. 50+ programmes, 50,000+ alumni. NAAC accredited; established 1952 by the J.K.K. Rangammal Charitable Trust.',
          keywords: [
            'JKKN Institutions',
            'JKKN',
            '9 JKKN institutions',
            'JKKN colleges list',
            'Komarapalayam college',
            'Namakkal college',
            'college near Erode',
            'NAAC accredited college Tamil Nadu',
          ],
          speakableSelectors: HOME_SPEAKABLE_SELECTORS,
          breadcrumbs: [{ name: 'Home', url: '/' }],
        }}
      />
      <HomepageInstitutionsItemListSchema />
    </>
  )
}

export default async function HomePage() {
  // Fetch custom components server-side
  const customComponents = await getActiveCustomComponents()

  const result = await getPageWithVisibility('')

  // If no CMS homepage exists, show the landing page
  if (result.status === 'not_found') {
    return (
      <>
        <HomepageSchemas />
        <Suspense fallback={<LandingPageSkeleton />}>
          <LandingPage />
        </Suspense>
      </>
    )
  }

  // Handle visibility for homepage
  if (result.status === 'requires_auth') {
    return <PrivatePageGate />
  }

  if (result.status === 'requires_password') {
    return <PasswordProtectedPage slug="" pageTitle="Homepage" />
  }

  if (!result.page) {
    return (
      <>
        <HomepageSchemas />
        <Suspense fallback={<LandingPageSkeleton />}>
          <LandingPage />
        </Suspense>
      </>
    )
  }

  // If CMS homepage exists and is accessible, render it
  const page = result.page

  // Check for redirect URL in metadata
  const homepageMetadata = page.metadata as Record<string, unknown> | null
  const homepageRedirectUrl = homepageMetadata?.redirect_url as string | undefined
  if (homepageRedirectUrl) {
    return <CmsRedirect url={homepageRedirectUrl} />
  }

  const cmsBlocks = page.cms_page_blocks.map((block) => ({
    id: block.id,
    component_name: block.component_name,
    props: block.props,
    sort_order: block.sort_order,
    parent_block_id: block.parent_block_id,
    is_visible: block.is_visible ?? true,
  }))
  const blocks = isInstitution('engineering')
    ? applyEngineeringHomepageOverrides(cmsBlocks)
    : isInstitution('main')
      ? applyMainCmsPageOverrides(HOME_SLUG, cmsBlocks)
      : cmsBlocks

  // Extract typography settings from page metadata
  const pageTypography = (page.metadata as Record<string, unknown> | null)?.typography as PageTypographySettings | undefined

  // Main homepage enquiry card right under the hero (lead options round 2, 2026-11-06). Measured live
  // at 375 px that day: the hero block ends at 0.8 phone screens, and the page's first form sat 16.1
  // screens down. Engineering keeps the card inside its own hero (engineering-hero-section.tsx), so it
  // gets none here. HeroEnquiryCard renders nothing on an institution without an enquiry site.
  //
  // 2026-11-17 (user's choice via /ask): from xl (1280 px) up the same card sits in the hero's right
  // column instead - text left, form right - and this under-hero copy hides there (PageRenderer
  // firstBlockAside). Phones and tablets keep the card under the hero, unchanged. Measured live
  // that morning at 1366x625: the card's top sat at 722 px, below the first screen. The hero-column
  // card drops the 1-2-3 strip so its Call / WhatsApp buttons fit the first screen.
  const heroAside = isInstitution('engineering')
    ? undefined
    : { component: 'HeroSection', node: <HeroEnquiryCard showSteps={false} /> }
  // Course buttons straight under the www hero, above the enquiry card, at every width (2026-12-26).
  // Engineering shows its own inside the hero (engineering-hero-section.tsx).
  const homeCourses = isInstitution('main') ? (
    <section aria-label="Courses" className="px-4 pt-5 sm:pt-8 xl:pb-10">
      <div className="mx-auto max-w-md sm:max-w-2xl lg:max-w-4xl">
        <HomeCoursePicker />
      </div>
    </section>
  ) : undefined
  const homeEnquiry = isInstitution('engineering') ? undefined : (
    <section aria-label="Admission enquiry" className="px-4 py-6 sm:py-8">
      <div className="max-w-md mx-auto">
        <HeroEnquiryCard />
      </div>
    </section>
  )

  return (
    <>
      <HomepageSchemas />
      <article>
        <Suspense fallback={<BlocksSkeleton />}>
          <CustomComponentRegistrar components={customComponents}>
            <PageRenderer
              blocks={blocks}
              pageTypography={pageTypography}
              belowFirstBlock={homeCourses}
              afterFirstBlock={homeEnquiry}
              firstBlockAside={heroAside}
            />
          </CustomComponentRegistrar>
        </Suspense>
      </article>
    </>
  )
}
