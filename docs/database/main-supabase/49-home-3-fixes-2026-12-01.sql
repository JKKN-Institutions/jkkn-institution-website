-- FORWARD: www.jkkn.ac.in homepage CMS text - Director's mail "Three website fixes", 2026-12-01.
-- MAIN Supabase project (www.jkkn.ac.in, ref pmqodbfhsejbvfbmsfeq) - NOT the engineering project. Run in the SQL editor.
--
--   1. FAQ "What makes JKKN different ..."   '73+ years of educational legacy' -> '74+ years of educational legacy'
--   2. "Why choose" block sectionSubtitle      '73+ Years of Transforming Lives' -> '74+ Years of Transforming Lives'
--   3. FAQ "how to apply" answer               'https://jkkn.in/admission-form'  -> 'https://www.jkkn.ai/apply/jkkn-admission-2026'
--      (jkkn.in/admission-form wraps a deleted Google Form: 404 "Page not found", checked 2026-12-01)
--   4. same answer                             'Admissions for 2025-26 are now open! ' -> removed (stale year)
--
-- Read-only check first (expected: 2 rows - the FAQ block and the "Why choose" block):
--   SELECT b.id, b.component_name, b.sort_order FROM cms_page_blocks b JOIN cms_pages p ON p.id = b.page_id
--    WHERE p.is_homepage AND (b.props::text LIKE '%73+ years of educational legacy%'
--       OR b.props::text LIKE '%73+ Years of Transforming Lives%'
--       OR b.props::text LIKE '%https://jkkn.in/admission-form%'
--       OR b.props::text LIKE '%Admissions for 2025-26 are now open! %');
--
-- Backup: the old props of every block touched are copied to backup_home_3_fixes_2026_12_01 first.
-- Undo:   49-home-3-fixes-2026-12-01-rollback.sql
-- If none of the four strings is found, or any is still there after the update, the whole transaction rolls back.
BEGIN;

CREATE TABLE IF NOT EXISTS backup_home_3_fixes_2026_12_01 AS
  SELECT b.id, b.props, now() AS saved_at
    FROM cms_page_blocks b JOIN cms_pages p ON p.id = b.page_id
   WHERE p.is_homepage
     AND (b.props::text LIKE '%73+ years of educational legacy%'
       OR b.props::text LIKE '%73+ Years of Transforming Lives%'
       OR b.props::text LIKE '%https://jkkn.in/admission-form%'
       OR b.props::text LIKE '%Admissions for 2025-26 are now open! %');

DO $do$
DECLARE n int; left_over int;
BEGIN
  SELECT count(*) INTO n FROM backup_home_3_fixes_2026_12_01;
  IF n = 0 THEN RAISE EXCEPTION 'none of the four old strings found on the homepage - nothing changed'; END IF;

  UPDATE cms_page_blocks b
     SET props = replace(replace(replace(replace(b.props::text,
                   '73+ years of educational legacy', '74+ years of educational legacy'),
                   '73+ Years of Transforming Lives', '74+ Years of Transforming Lives'),
                   'https://jkkn.in/admission-form', 'https://www.jkkn.ai/apply/jkkn-admission-2026'),
                   'Admissions for 2025-26 are now open! ', '')::jsonb,
         updated_at = now()
   WHERE b.id IN (SELECT id FROM backup_home_3_fixes_2026_12_01);
  GET DIAGNOSTICS n = ROW_COUNT;

  SELECT count(*) INTO left_over
    FROM cms_page_blocks b JOIN cms_pages p ON p.id = b.page_id
   WHERE p.is_homepage
     AND (b.props::text LIKE '%73+ years of educational legacy%'
       OR b.props::text LIKE '%73+ Years of Transforming Lives%'
       OR b.props::text LIKE '%https://jkkn.in/admission-form%'
       OR b.props::text LIKE '%Admissions for 2025-26 are now open! %');
  IF left_over > 0 THEN RAISE EXCEPTION 'still % homepage block(s) carry the old text - rolled back', left_over; END IF;

  RAISE NOTICE 'homepage blocks changed: %', n;
END $do$;

COMMIT;
