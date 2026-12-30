// engg.jkkn.ac.in/contact (2026-12-30). The text still comes from the CMS "ContactPage" block; only the layout is
// Engineering's own. Measured live that day: 97 views in seven weeks, no lead, and at 375 px the enquiry form sat
// 3.6 screens down, below the contact cards, an "Online Admission Form" card and a "Have Questions?" band that
// only led back to the same form. Order now: phone / email / address in one box, the form, then office hours and
// the map. On a laptop the form is the right column. Leads keep the tag engg-contact.
// www.jkkn.ac.in/contact keeps components/cms-blocks/content/contact-page.tsx.

import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { EnquiryForm } from '@/components/lead/enquiry-form'
import { currentEnquirySite } from '@/lib/enquiry/site'

export const CONTACT_SLUG = 'contact'

type Card = { id: string; type?: string; title?: string; value?: string; link?: string }
type Hours = { day: string; hours: string }

export type EngineeringContactProps = {
  headerTitle?: string
  headerSubtitle?: string
  contactCards?: Card[]
  showOfficeHours?: boolean
  officeHoursTitle?: string
  officeHours?: Hours[]
  showMap?: boolean
  mapEmbedUrl?: string
}

const DEFAULT_CARDS: Card[] = [
  { id: 'phone', type: 'phone', title: 'Phone', value: '+91 93458 55001', link: 'tel:+919345855001' },
  { id: 'email', type: 'email', title: 'Email', value: 'engg@jkkn.ac.in', link: 'mailto:engg@jkkn.ac.in' },
]

const ICONS = { phone: Phone, email: Mail, address: MapPin, hours: Clock } as const

/** Keeps the road number in one piece: it broke as "NH-" / "544" on a 375 px phone. */
function withWholeRoadNumber(value = '') {
  return value.split(/(NH-\d+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    )
  )
}

const panel = 'rounded-[20px] border border-[#d4f1e4] bg-white shadow-[0_8px_24px_rgba(3,40,22,0.08)]'

export function EngineeringContactPage({
  headerTitle = 'Contact Us',
  headerSubtitle,
  contactCards,
  showOfficeHours = true,
  officeHoursTitle = 'Office Hours',
  officeHours = [],
  showMap = true,
  mapEmbedUrl,
}: EngineeringContactProps) {
  const site = currentEnquirySite()
  const cards = contactCards?.length ? contactCards : DEFAULT_CARDS

  return (
    <div className="bg-[#fbfbee]">
      <header className="bg-[#0b6d41] px-4 py-6 text-center text-white lg:py-9">
        <h1 className="text-[28px] font-bold leading-tight lg:text-4xl">{headerTitle}</h1>
        {headerSubtitle && <p className="mx-auto mt-1.5 max-w-2xl text-base text-white">{headerSubtitle}</p>}
      </header>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-8 px-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:grid-rows-[auto_1fr] lg:py-10">
        <section aria-labelledby="contact-details-title" className="py-5 lg:py-0">
          <h2 id="contact-details-title" className="sr-only">
            Get In Touch
          </h2>
          <ul className={`${panel} divide-y divide-[#d4f1e4]`}>
            {cards.map((card) => {
              const Icon = ICONS[card.type as keyof typeof ICONS] ?? Phone
              const external = card.type === 'address'
              const text = (
                <>
                  <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#0b6d41]" />
                  <span className="min-w-0">
                    <span className="block text-sm text-[#4b5563]">{card.title}</span>
                    <span
                      className={
                        external
                          ? 'block text-base leading-snug text-[#032816]'
                          : 'block break-words text-lg font-bold leading-snug text-[#0b6d41]'
                      }
                    >
                      {external ? withWholeRoadNumber(card.value) : card.value}
                    </span>
                    {external && card.link && (
                      <span className="mt-1 block text-sm font-semibold text-[#0b6d41] underline underline-offset-2">
                        Open in Google Maps
                      </span>
                    )}
                  </span>
                </>
              )
              const row = 'flex gap-3 px-4 py-3 lg:px-5 lg:py-4'
              return (
                <li key={card.id}>
                  {card.link ? (
                    <a
                      href={card.link}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className={`${row} hover:bg-[#f1f7f3]`}
                    >
                      {text}
                    </a>
                  ) : (
                    <div className={row}>{text}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </section>

        {site && (
          // The id is the one the layout's own section carries (components/lead/enquiry-section.tsx), which is
          // switched off on this page: one form, one id.
          <section
            aria-labelledby="enquiry-section-title"
            className="-mx-4 bg-gradient-to-br from-[#0b6d41] to-[#095a36] px-4 pb-8 pt-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:rounded-[24px] lg:px-7 lg:pb-7"
          >
            <div className="mx-auto max-w-xl">
              <h2 id="enquiry-section-title" className="mb-1.5 text-center text-xl font-bold leading-snug text-white lg:text-2xl">
                {site.sectionHeading}
              </h2>
              <p className="mb-5 text-center text-sm text-white">
                Fill your details, then call or WhatsApp our admission team right away.
              </p>
              <EnquiryForm sourcePage={CONTACT_SLUG} />
            </div>
          </section>
        )}

        <div className="flex flex-col gap-5 py-6 lg:col-start-1 lg:row-start-2 lg:pb-0 lg:pt-5">
          {showOfficeHours && officeHours.length > 0 && (
            <section aria-labelledby="office-hours-title" className={`${panel} px-4 py-4 lg:px-5`}>
              <h2 id="office-hours-title" className="flex items-center gap-2 text-lg font-bold text-[#0b6d41]">
                <Clock aria-hidden="true" className="h-5 w-5 shrink-0" />
                {officeHoursTitle}
              </h2>
              <dl className="mt-2 space-y-1 text-[15px] text-[#374151] lg:text-base">
                {officeHours.map((item) => (
                  <div key={item.day} className="flex flex-wrap justify-between gap-x-2">
                    <dt>{item.day}</dt>
                    <dd className="font-semibold text-[#032816]">{item.hours}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          {showMap && mapEmbedUrl && (
            <section aria-labelledby="contact-map-title" className={`${panel} flex flex-1 flex-col overflow-hidden`}>
              <h2 id="contact-map-title" className="flex items-center gap-2 px-4 py-3 text-lg font-bold text-[#0b6d41] lg:px-5">
                <MapPin aria-hidden="true" className="h-5 w-5 shrink-0" />
                Our Location
              </h2>
              <iframe
                src={mapEmbedUrl}
                title="JKKN College of Engineering and Technology on Google Maps"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-64 w-full flex-1 border-0 lg:min-h-64"
              />
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
