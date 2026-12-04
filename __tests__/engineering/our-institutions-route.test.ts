// engg.jkkn.ac.in/our-institutions has its own route file, so the engineering corrections must be applied there too.
import { expect, it, vi } from 'vitest'
import { ERODE_DISTANCE_NEW, ERODE_DISTANCE_OLD } from '@/lib/institutions/engineering/cms-page-overrides'

vi.mock('@/lib/config/multi-tenant', async (original) => ({ ...(await original<object>()), getInstitutionId: () => 'engineering' }))
vi.mock('@/app/actions/cms/get-custom-components', () => ({ getActiveCustomComponents: async () => [] }))
vi.mock('@/components/cms-blocks/page-renderer', () => ({ PageRenderer: () => null }))
vi.mock('@/components/cms-blocks/custom-component-registrar', () => ({ CustomComponentRegistrar: () => null }))
vi.mock('@/components/public/password-protected-page', () => ({ PasswordProtectedPage: () => null, PrivatePageGate: () => null }))
vi.mock('@/app/(public)/our-institutions/_main-page', () => ({ default: () => null }))
vi.mock('@/app/actions/cms/pages', () => ({
  getPageBySlug: async () => null,
  getPageWithVisibility: async () => ({
    status: 'ok',
    page: {
      metadata: null,
      cms_page_blocks: [
        { id: '1', component_name: 'OurInstitutions', props: { paragraphs: [`Situated at Komarapalayam, ${ERODE_DISTANCE_OLD} we`] }, sort_order: 1, parent_block_id: null, is_visible: true },
      ],
    },
  }),
}))

it('passes the corrected Erode distance to the page', async () => {
  const { default: Page } = await import('@/app/(public)/our-institutions/page')
  const tree = JSON.stringify(await Page())
  expect(tree).toContain(ERODE_DISTANCE_NEW)
  expect(tree).not.toContain(ERODE_DISTANCE_OLD)
})
