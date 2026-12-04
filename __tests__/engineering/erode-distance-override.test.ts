// engg.jkkn.ac.in/our-institutions: the campus is 18 km from Erode bus stand (text as served on 2026-12-04).
import { expect, it } from 'vitest'
import { applyEngineeringCmsPageOverrides, ERODE_DISTANCE_NEW, ERODE_DISTANCE_OLD } from '@/lib/institutions/engineering/cms-page-overrides'

it('swaps the Erode distance and leaves the other paragraphs alone', () => {
  const props = { paragraphs: ['First paragraph.', `Situated at Komarapalayam, ${ERODE_DISTANCE_OLD} we are easily accessible.`] }
  const [out] = applyEngineeringCmsPageOverrides('our-institutions', [{ component_name: 'OurInstitutions', props }])
  expect(out.props).toEqual({ paragraphs: ['First paragraph.', `Situated at Komarapalayam, ${ERODE_DISTANCE_NEW} we are easily accessible.`] })
  expect(props.paragraphs[1]).toContain('15 km')
})
