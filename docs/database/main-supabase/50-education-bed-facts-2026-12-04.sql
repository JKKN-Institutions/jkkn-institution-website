-- FORWARD: B.Ed facts on www.jkkn.ac.in (OpenAEO Education run, 2026-12-04).
-- MAIN Supabase project (www.jkkn.ac.in, ref pmqodbfhsejbvfbmsfeq) - NOT the engineering project. Run in the SQL editor.
--
-- Why: Claude told a student "Its site says NAAC Accredited" about JKKN College of Education (2026-12-04). JKKN College of
-- Education is NOT on NAAC's list (checked 2026-10-29 and 2026-11-20), and its B.Ed seats are applied for directly at the
-- college - Tamil Nadu's state counselling covers Government and Government-aided colleges only (G.O.(D) No.144, 18-06-2026).
-- edu.jkkn.ac.in already says both; these www pages contradicted it.
--
--   1. /fee-structure/education + /scholarships/education: the AdmissionHero block has NO trustBadges prop, so the
--      component default shows "NAAC Accredited, AICTE Approved, UGC Recognized, NAAC Accredited". Set the two real ones.
--      (The default itself is not changed here: it shows on every college's hero that has no badges - tell the web team.)
--   2. Every block: 'B.Ed — TNTEU counselling; MQ ₹35,000/yr'                    -> 'B.Ed — direct admission; MQ ₹35,000/yr'
--   3. Every block: 'Admissions are through Tamil Nadu Teachers Education University (TNTEU) counselling; Government Quota follows state regulation.'
--                -> 'You apply to the college directly; the degree is awarded by Tamil Nadu Teachers Education University (TNTEU). Government Quota fees are As Per Government Norm.'
--   4. Every block: 'B.Ed admissions through Tamil Nadu Teachers Education University (TNTEU) counselling. Government Quota fees follow state regulation.'
--                -> 'B.Ed admission is direct at the college (no state counselling); the degree is awarded by Tamil Nadu Teachers Education University (TNTEU). Government Quota fees are As Per Government Norm.'
--   5. Every block: 'B.Ed is admitted through the TNTEU counselling process;'      -> 'B.Ed admission is direct at the college (no state counselling);'
--   6. SEO row of fee-structure/education: 'TNTEU counselling admissions.'        -> 'Direct admission at the college.'
--
-- Read-only check first (expected: at least 3 block rows and 1 SEO row):
--   SELECT b.id, p.slug, b.component_name FROM cms_page_blocks b JOIN cms_pages p ON p.id = b.page_id
--    WHERE b.props::text LIKE '%TNTEU counselling%' OR b.props::text LIKE '%TNTEU) counselling%';
--   SELECT s.page_id, s.meta_description FROM cms_seo_metadata s JOIN cms_pages p ON p.id = s.page_id
--    WHERE p.slug = 'fee-structure/education';
--
-- Backup: old props of every block touched -> backup_bed_facts_2026_12_04; old SEO text -> backup_bed_facts_seo_2026_12_04.
-- Undo:   50-education-bed-facts-2026-12-04-rollback.sql
-- If an expected row is missing, or an old string is still there after the update, the whole transaction rolls back.
BEGIN;

CREATE TABLE IF NOT EXISTS backup_bed_facts_2026_12_04 AS
  SELECT b.id, b.props, now() AS saved_at
    FROM cms_page_blocks b JOIN cms_pages p ON p.id = b.page_id
   WHERE b.props::text LIKE '%TNTEU counselling%'
      OR b.props::text LIKE '%TNTEU) counselling%'
      OR (b.component_name = 'AdmissionHero' AND p.slug IN ('fee-structure/education', 'scholarships/education'));

CREATE TABLE IF NOT EXISTS backup_bed_facts_seo_2026_12_04 AS
  SELECT s.page_id, s.meta_description, s.og_description, now() AS saved_at
    FROM cms_seo_metadata s JOIN cms_pages p ON p.id = s.page_id
   WHERE p.slug = 'fee-structure/education';

DO $do$
DECLARE n_heroes int; n_text int; n_seo int; left_over int;
BEGIN
  SELECT count(*) INTO n_heroes FROM cms_page_blocks b JOIN cms_pages p ON p.id = b.page_id
   WHERE b.component_name = 'AdmissionHero' AND p.slug IN ('fee-structure/education', 'scholarships/education');
  IF n_heroes <> 2 THEN RAISE EXCEPTION 'expected 2 AdmissionHero blocks, found % - nothing changed', n_heroes; END IF;

  SELECT count(*) INTO n_text FROM cms_page_blocks
   WHERE props::text LIKE '%TNTEU counselling%' OR props::text LIKE '%TNTEU) counselling%';
  IF n_text < 3 THEN RAISE EXCEPTION 'expected at least 3 blocks with the old B.Ed text, found % - nothing changed', n_text; END IF;

  SELECT count(*) INTO n_seo FROM cms_seo_metadata s JOIN cms_pages p ON p.id = s.page_id
   WHERE p.slug = 'fee-structure/education' AND (s.meta_description LIKE '%TNTEU counselling admissions.%' OR s.og_description LIKE '%TNTEU counselling admissions.%');
  IF n_seo <> 1 THEN RAISE EXCEPTION 'expected 1 SEO row with the old text, found % - nothing changed', n_seo; END IF;

  -- 1. badges (only the two Education heroes)
  UPDATE cms_page_blocks b
     SET props = b.props || jsonb_build_object('trustBadges', jsonb_build_array(
                   jsonb_build_object('icon', 'check', 'label', 'NCTE Recognised'),
                   jsonb_build_object('icon', 'check', 'label', 'TNTEU Affiliated')))
    FROM cms_pages p
   WHERE p.id = b.page_id AND b.component_name = 'AdmissionHero'
     AND p.slug IN ('fee-structure/education', 'scholarships/education');

  -- 2-5. text, wherever it sits
  UPDATE cms_page_blocks
     SET props = replace(replace(replace(replace(props::text,
                   'B.Ed — TNTEU counselling; MQ ₹35,000/yr',
                   'B.Ed — direct admission; MQ ₹35,000/yr'),
                   'Admissions are through Tamil Nadu Teachers Education University (TNTEU) counselling; Government Quota follows state regulation.',
                   'You apply to the college directly; the degree is awarded by Tamil Nadu Teachers Education University (TNTEU). Government Quota fees are As Per Government Norm.'),
                   'B.Ed admissions through Tamil Nadu Teachers Education University (TNTEU) counselling. Government Quota fees follow state regulation.',
                   'B.Ed admission is direct at the college (no state counselling); the degree is awarded by Tamil Nadu Teachers Education University (TNTEU). Government Quota fees are As Per Government Norm.'),
                   'B.Ed is admitted through the TNTEU counselling process;',
                   'B.Ed admission is direct at the college (no state counselling);')::jsonb
   WHERE props::text LIKE '%TNTEU counselling%' OR props::text LIKE '%TNTEU) counselling%';

  -- 6. SEO row
  UPDATE cms_seo_metadata s
     SET meta_description = replace(s.meta_description, 'TNTEU counselling admissions.', 'Direct admission at the college.'),
         og_description   = replace(s.og_description,   'TNTEU counselling admissions.', 'Direct admission at the college.')
    FROM cms_pages p
   WHERE p.id = s.page_id AND p.slug = 'fee-structure/education';

  SELECT count(*) INTO left_over FROM cms_page_blocks
   WHERE props::text LIKE '%TNTEU counselling%' OR props::text LIKE '%TNTEU) counselling%';
  IF left_over > 0 THEN RAISE EXCEPTION '% block(s) still carry a TNTEU-counselling text this script did not expect - rolled back', left_over; END IF;
END
$do$;

COMMIT;

-- Verification (run separately; expected: 0 rows, then 2 rows each showing NCTE Recognised / TNTEU Affiliated):
--   SELECT id FROM cms_page_blocks WHERE props::text LIKE '%TNTEU counselling%' OR props::text LIKE '%TNTEU) counselling%';
--   SELECT p.slug, b.props->'trustBadges' FROM cms_page_blocks b JOIN cms_pages p ON p.id = b.page_id
--    WHERE b.component_name = 'AdmissionHero' AND p.slug IN ('fee-structure/education', 'scholarships/education');
-- The pages are cached: open https://www.jkkn.ac.in/fee-structure/education and /scholarships/education after a few minutes.
