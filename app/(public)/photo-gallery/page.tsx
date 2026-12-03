import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { GalleryPage, type GalleryItem } from '@/components/cms-blocks/content/gallery-page'
import { MainInstitutionPageSchema } from '@/components/seo/main-institution/main-institution-page-schema'
import { isMainInstitution } from '@/lib/config/multi-tenant'
import { getSiteUrl } from '@/lib/utils/site-url'

// Photo gallery of the main site. /gallery redirects here (next.config.ts) because the Engineering
// site already has its own CMS page at /gallery. Every photo was already public on www.jkkn.ac.in.
const PATH = '/photo-gallery'
const TITLE = 'JKKN Photo Gallery | Campus, Learning Studios, Events'
const DESCRIPTION =
  'Photos of JKKN Institutions, Komarapalayam: the main gate, college and school buildings, learning studios, college buses and events in the auditorium.'

const CATEGORIES = [
  { name: 'All', icon: '', slug: 'all' },
  { name: 'Campus', icon: '', slug: 'campus' },
  { name: 'Learning Studios', icon: '', slug: 'learning-studios' },
  { name: 'Events', icon: '', slug: 'events' },
]

const PHOTOS: [file: string, category: string, title: string, alt: string][] = [
  ['jkkn-main-gate', 'Campus', 'Main gate', 'Main gate of JKKN Institutions, Komarapalayam'],
  ['jkkn-dental-college', 'Campus', 'JKKN Dental College and Hospital', 'JKKN Dental College and Hospital building'],
  ['jkkn-engineering-college', 'Campus', 'JKKN College of Engineering and Technology', 'JKKN College of Engineering and Technology building'],
  ['nursing-college', 'Campus', 'Sresakthimayeil Institute of Nursing and Research', 'Sresakthimayeil Institute of Nursing and Research building'],
  ['matriculation-school', 'Campus', 'JKKN Matriculation Higher Secondary School', 'JKKN Matriculation Higher Secondary School seen from above'],
  ['nattraja-vidhyalya', 'Campus', 'Nattraja Vidhyalya', 'Front of the Nattraja Vidhyalya school building'],
  ['college-buses', 'Campus', 'College buses', 'Row of yellow JKKN college buses'],
  ['classroom-smart-board', 'Learning Studios', 'Lesson on a smart board', 'Learners watching a lesson on a smart board'],
  ['classroom-projector', 'Learning Studios', 'Lesson with a projector', 'Learners watching a lesson on a projector screen'],
  ['classroom-lesson', 'Learning Studios', 'Lesson in progress', 'Learners listening to a lesson in a learning studio'],
  ['auditorium-dance', 'Events', 'Dance on the auditorium stage', 'Learners in green costumes dancing on the auditorium stage'],
  ['auditorium-hall', 'Events', 'Auditorium ready for an event', 'JKKN auditorium decorated with flowers for an event'],
  ['alumni-meet', 'Events', 'Alumni meet', 'Guests on the stage at a JKKN alumni meet'],
]

const ITEMS: GalleryItem[] = PHOTOS.map(([file, category, title, alt]) => {
  const src = `/images/gallery/${file}.jpg`
  return { id: file, type: 'image', title, thumbnail: src, thumbnailAlt: alt, fullSrc: src, fullSrcAlt: alt, category }
})

export function generateMetadata(): Metadata {
  if (!isMainInstitution()) return { title: 'Page not found', robots: { index: false } }
  const url = `${getSiteUrl()}${PATH}`
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: url },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url,
      type: 'website',
      locale: 'en_IN',
      images: [{ url: '/images/gallery/jkkn-main-gate.jpg', width: 1536, height: 864, alt: 'Main gate of JKKN Institutions' }],
    },
  }
}

export default function PhotoGalleryPage() {
  if (!isMainInstitution()) notFound()

  return (
    <main>
      <MainInstitutionPageSchema
        webpage={{
          path: PATH,
          name: TITLE,
          description: DESCRIPTION,
          breadcrumbs: [
            { name: 'Home', url: '/' },
            { name: 'Photo Gallery', url: PATH },
          ],
        }}
      />
      <section className="section-green-gradient px-4 py-12 text-center md:py-16">
        <h1 className="font-serif-heading text-3xl font-bold text-white sm:text-4xl md:text-5xl">JKKN Photo Gallery</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-white/90 md:text-lg">
          The campus, learning studios and events of JKKN Institutions, Komarapalayam. Select a photo to see it larger.
        </p>
      </section>
      <GalleryPage
        id="photo-gallery"
        showHeader={false}
        headerTitle="JKKN Photo Gallery"
        headerPart1Color="#0b6d41"
        headerPart2Color="#ffde59"
        items={ITEMS}
        categories={CATEGORIES}
        showCategoryFilter
        columns="3"
        gap="md"
        variant="modern-light"
        cardStyle="solid"
        showDecorations={false}
        enableLightbox
        enableVideoPlayback={false}
      />
    </main>
  )
}
