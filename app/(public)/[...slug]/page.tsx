import { notFound } from 'next/navigation'
import { CmsRedirect } from '@/components/public/cms-redirect'
import { Suspense } from 'react'
import { Metadata } from 'next'
import { getPageBySlug, getPageWithVisibility } from '@/app/actions/cms/pages'
import { getActiveCustomComponents } from '@/app/actions/cms/get-custom-components'
import { PageRenderer } from '@/components/cms-blocks/page-renderer'
import { CustomComponentRegistrar } from '@/components/cms-blocks/custom-component-registrar'
import { Skeleton } from '@/components/ui/skeleton'
import { PasswordProtectedPage, PrivatePageGate } from '@/components/public/password-protected-page'
import { CourseCatalogSchema } from '@/components/seo/course-catalog-schema'
import { EventsCalendarSchema } from '@/components/seo/events-calendar-schema'
import { WebsiteSchema } from '@/components/seo/website-schema'
import { FAQSchema } from '@/components/seo/faq-schema'
import { FAQSchemaAdmissions, FAQSchemaPlacements, FAQSchemaAbout, HowToSchemaAdmissions } from '@/components/seo/faq-schema-admissions'
import type { PageTypographySettings } from '@/lib/cms/page-typography-types'
import { resolvePageSchemas } from '@/lib/seo/schema-resolver'
import { getCityConfig } from '@/lib/config/city-pages'
import { getInstitutionId, isInstitution } from '@/lib/config/multi-tenant'
import { CityLandingPage } from '@/components/city-pages/city-landing-page'
import { BreadcrumbSchema } from '@/components/seo/breadcrumb-schema'
import {
  APPROVALS_SLUG,
  applyEngineeringCmsPageOverrides,
  applyEngineeringCmsSeoOverrides,
} from '@/lib/institutions/engineering/cms-page-overrides'
import { applyMainCmsPageOverrides, applyMainCmsSeoOverrides } from '@/lib/institutions/main/cms-page-overrides'
import { EngineeringOfficialDataSection } from '@/components/public/engineering/official-data-section'
import { CONTACT_SLUG, EngineeringContactPage, type EngineeringContactProps } from '@/components/public/engineering/contact-page'

// Dynamic rendering for 404 handling - automatically handled with cacheComponents
// Cache Components ensures proper 404 status codes without force-dynamic

interface PageProps {
  params: Promise<{ slug: string[] }>
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const slugPath = slug.join('/')
  const path = `/${slugPath}`

  // City landing page metadata — short URLs like /salem/, /coimbatore/
  const cityConfigMeta = slug.length === 1 ? getCityConfig(slug[0]) : undefined
  if (cityConfigMeta) {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engg.jkkn.ac.in'
    return {
      title: cityConfigMeta.seo.title,
      description: cityConfigMeta.seo.description,
      alternates: { canonical: `${siteUrl}${cityConfigMeta.seo.canonicalPath}` },
      openGraph: {
        title: cityConfigMeta.seo.title,
        description: cityConfigMeta.seo.description,
        url: `${siteUrl}${cityConfigMeta.seo.canonicalPath}`,
        siteName: 'JKKN College of Engineering and Technology',
        type: 'website',
        locale: 'en_IN',
        images: [{ url: `${siteUrl}${cityConfigMeta.seo.ogImage}`, width: 1200, height: 630 }],
      },
      twitter: {
        card: 'summary_large_image',
        title: cityConfigMeta.seo.title,
        description: cityConfigMeta.seo.twitterDescription,
      },
    }
  }

  // Fetch page for both homepage and other pages
  const page = await getPageBySlug(slugPath)

  // If no CMS page exists, return default metadata
  if (!page) {
    return { title: 'Page Not Found' }
  }

  const cmsSeo = Array.isArray(page.cms_seo_metadata)
    ? page.cms_seo_metadata[0]
    : page.cms_seo_metadata
  const seo = isInstitution('engineering')
    ? applyEngineeringCmsSeoOverrides(slugPath, cmsSeo)
    : isInstitution('main')
      ? applyMainCmsSeoOverrides(slugPath, cmsSeo)
      : cmsSeo

  // Build comprehensive metadata from SEO fields with proper fallback chain
  return {
    // Basic meta tags - use absolute to bypass the template suffix
    title: {
      absolute: seo?.meta_title || page.title
    },
    description: seo?.meta_description || page.description || undefined,
    keywords: seo?.meta_keywords || undefined,

    // Open Graph (with fallback to meta fields)
    openGraph: {
      title: seo?.og_title || seo?.meta_title || page.title,
      description: seo?.og_description || seo?.meta_description || page.description || undefined,
      images: seo?.og_image
        ? [{ url: seo.og_image, width: 1200, height: 630 }]
        : [{ url: '/og-image.png', width: 1200, height: 630, alt: seo?.meta_title || page.title }],
      type: (seo?.og_type as any) || 'website',
    },

    // Twitter Card (with OG fallback)
    twitter: {
      card: (seo?.twitter_card as any) || 'summary_large_image',
      title: seo?.twitter_title || seo?.og_title || seo?.meta_title || page.title,
      description: seo?.twitter_description || seo?.og_description || seo?.meta_description || page.description || undefined,
      images: seo?.twitter_image ? [seo.twitter_image] : (seo?.og_image ? [seo.og_image] : ['/og-image.png']),
    },

    // Canonical URL + hreflang alternates
    alternates: {
      // A page's `alternates` REPLACES the root layout's. The original spread emitted
      // an object with no `canonical` key at all whenever the CMS carried no
      // canonical_url, so 85 of 140 parent sitemap URLs shipped with no
      // <link rel="canonical"> (measured 2026-09-07, both passes).
      //
      // The fallback is deliberately MAIN-ONLY. This file serves every tenant, and on
      // 2026-09-10 the 25 paths that exist on BOTH engg.jkkn.ac.in and www.jkkn.ac.in
      // were measured: 11 of them carry no canonical on Engineering today. Giving those
      // a self-canonical would have them claim originality against parent copies Google
      // has already consolidated onto www (/our-institutions alone holds 14,608
      // impressions there). Engineering needs the same fix AFTER its own audit, not as
      // a side effect of the parent's. For every non-main tenant the object below is
      // byte-identical to what shipped before.
      //
      // `path` is relative, so metadataBase resolves it against this tenant's site URL.
      ...(seo?.canonical_url
        ? { canonical: seo.canonical_url }
        : getInstitutionId() === 'main'
          ? { canonical: path }
          : {}),
      languages: {
        'en-IN': path,
        'x-default': path,
      },
    },

    // Robots directive
    robots: seo?.robots_directive || undefined,

    // Structured data (BreadcrumbList JSON-LD)
    // NOTE: the BreadcrumbList used to be emitted here through metadata.other, which
    // Next.js renders as <meta name="script:ld+json:breadcrumb" content=...>, NOT a
    // <script type="application/ld+json">. That is why 76 of 101 live pages measured as
    // having no BreadcrumbList on 2026-09-18 even though this code existed. It is now
    // rendered as a real script tag by <BreadcrumbSchema /> in PageSchemas below.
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

/**
 * Render the appropriate schemas for a given slug using the schema resolver.
 * Organization schema is already in the root layout — NOT duplicated here.
 */
function PageSchemas({ slug, isHomepage }: { slug: string; isHomepage: boolean }) {
  const schemas = resolvePageSchemas(slug, isHomepage)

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
      {schemas.breadcrumb && <BreadcrumbSchema path={`/${slug}`} />}
    </>
  )
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params
  const slugPath = slug.join('/')

  // Fetch custom components server-side (before any rendering)
  const customComponents = await getActiveCustomComponents()

  // Don't handle admin routes - they should be handled by the (admin) route group
  if (slugPath.startsWith('admin')) {
    notFound()
  }

  // City landing pages (engineering-only): /{city} — e.g. /salem/, /coimbatore/
  const cityConfig = slug.length === 1 ? getCityConfig(slug[0]) : undefined
  if (cityConfig) {
    const institutionId = process.env.NEXT_PUBLIC_INSTITUTION_ID
    if (institutionId && institutionId !== 'engineering') {
      notFound()
    }
    return <CityLandingPage cityConfig={cityConfig} />
  }

  // Fetch the page with visibility check
  const result = await getPageWithVisibility(slugPath)

  // Handle different visibility statuses
  if (result.status === 'not_found' || result.status === 'not_published') {
    notFound()
  }

  if (result.status === 'requires_auth') {
    return <PrivatePageGate />
  }

  if (result.status === 'requires_password') {
    return <PasswordProtectedPage slug={slugPath} />
  }

  // Page is accessible
  const page = result.page

  if (!page) {
    notFound()
  }

  // Check for redirect URL in metadata - redirect to external URL if set.
  // CmsRedirect handles cross-origin URLs via a full-page browser navigation
  // so in-app (soft) navigations don't hit "This page couldn't load".
  const pageMetadata = page.metadata as Record<string, unknown> | null
  const redirectUrl = pageMetadata?.redirect_url as string | undefined
  if (redirectUrl) {
    return <CmsRedirect url={redirectUrl} />
  }

  // Transform blocks to the format expected by PageRenderer
  const cmsBlocks = page.cms_page_blocks.map((block) => ({
    id: block.id,
    component_name: block.component_name,
    props: block.props,
    sort_order: block.sort_order,
    parent_block_id: block.parent_block_id,
    is_visible: block.is_visible ?? true,
  }))
  const isEngineering = isInstitution('engineering')
  const blocks = isEngineering
    ? applyEngineeringCmsPageOverrides(slugPath, cmsBlocks)
    : isInstitution('main')
      ? applyMainCmsPageOverrides(slugPath, cmsBlocks)
      : cmsBlocks

  // Engineering /contact: the CMS text in Engineering's own layout, with the enquiry form near the top. Any other
  // block an editor adds to the page still renders below it.
  const isEnggContact = isEngineering && slugPath === CONTACT_SLUG
  const contactBlock = isEnggContact ? blocks.find((block) => block.component_name === 'ContactPage') : undefined
  const otherBlocks = contactBlock ? blocks.filter((block) => block !== contactBlock) : blocks

  // Extract typography settings from page metadata
  const pageTypography = (page.metadata as Record<string, unknown> | null)?.typography as PageTypographySettings | undefined

  return (
    <>
      <PageSchemas slug={slugPath} isHomepage={false} />
      <article>
        {isEnggContact && <EngineeringContactPage {...(contactBlock?.props as EngineeringContactProps | undefined)} />}
        {(!isEnggContact || otherBlocks.length > 0) && (
          <Suspense fallback={<BlocksSkeleton />}>
            <CustomComponentRegistrar components={customComponents}>
              <PageRenderer blocks={otherBlocks} pageTypography={pageTypography} />
            </CustomComponentRegistrar>
          </Suspense>
        )}
        {isEngineering && slugPath === APPROVALS_SLUG && <EngineeringOfficialDataSection />}
      </article>
    </>
  )
}
