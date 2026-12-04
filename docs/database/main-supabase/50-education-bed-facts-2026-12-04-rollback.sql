-- ROLLBACK for 50-education-bed-facts-2026-12-04.sql - puts back the old props and SEO text from the backup tables.
-- MAIN Supabase project (ref pmqodbfhsejbvfbmsfeq). Run in the SQL editor only if the forward script must be undone.
BEGIN;

UPDATE cms_page_blocks b
   SET props = k.props
  FROM backup_bed_facts_2026_12_04 k
 WHERE b.id = k.id;

UPDATE cms_seo_metadata s
   SET meta_description = k.meta_description,
       og_description   = k.og_description
  FROM backup_bed_facts_seo_2026_12_04 k
 WHERE s.page_id = k.page_id;

COMMIT;
-- After checking the pages, the backup tables can be dropped:
--   DROP TABLE backup_bed_facts_2026_12_04; DROP TABLE backup_bed_facts_seo_2026_12_04;
