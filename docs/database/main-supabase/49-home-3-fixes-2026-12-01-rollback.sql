-- ROLLBACK for 49-home-3-fixes-2026-12-01.sql (MAIN Supabase project, www.jkkn.ac.in). Run in the SQL editor.
-- Puts back the exact props saved in backup_home_3_fixes_2026_12_01 before the forward run.
BEGIN;
DO $do$
DECLARE n int;
BEGIN
  UPDATE cms_page_blocks b SET props = k.props, updated_at = now()
    FROM backup_home_3_fixes_2026_12_01 k
   WHERE k.id = b.id;
  GET DIAGNOSTICS n = ROW_COUNT;
  IF n = 0 THEN RAISE EXCEPTION 'backup table is empty - nothing restored'; END IF;
  RAISE NOTICE 'homepage blocks restored: %', n;
END $do$;
COMMIT;
