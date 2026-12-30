import unittest
from datetime import datetime, timezone
from sync import ORIGIN, allowed, parse_sitemap, route_candidates, select_changes

def sitemap(entries):
    return parse_sitemap(('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        ''.join(f'<url><loc>{ORIGIN}{p}</loc><lastmod>{d}</lastmod></url>' for p,d in entries) +
        '</urlset>').encode())

class SelectionTests(unittest.TestCase):
    def test_new_updated_removed_and_unchanged(self):
        old = sitemap([('/a','2026-12-29'),('/b','2026-12-29'),('/gone','2026-12-29')])
        new = sitemap([('/a','2026-12-30'),('/b','2026-12-29'),('/new','2026-12-30')])
        self.assertEqual(select_changes(old,new,[],datetime.now(timezone.utc)),
                         [ORIGIN+'/a',ORIGIN+'/gone',ORIGIN+'/new'])
        self.assertEqual(select_changes(new,new,[],datetime.now(timezone.utc)),[])
    def test_direct_route_and_shared_product_catalog(self):
        urls = {ORIGIN+'/store',ORIGIN+'/ko/store/a',ORIGIN+'/ko/insights/a',ORIGIN+'/ko/insights/b'}
        self.assertEqual(route_candidates(['app/ko/insights/[slug]/page.tsx'],urls),
                         {ORIGIN+'/ko/insights/a',ORIGIN+'/ko/insights/b'})
        self.assertEqual(route_candidates(['lib/store.ts'],urls),{ORIGIN+'/store',ORIGIN+'/ko/store/a'})
    def test_no_private_or_offsite(self):
        for u in ['https://example.com/a',ORIGIN+'/ko/admin/x',ORIGIN+'/api/orders',ORIGIN+'/checkout',ORIGIN+'/a?q=1']:
            self.assertFalse(allowed(u))
        self.assertTrue(allowed(ORIGIN+'/ko/store'))
    def test_bootstrap_only_recent_metadata(self):
        new = sitemap([('/recent','2026-12-30'),('/older','2026-11-01')])
        self.assertEqual(select_changes(None,new,[],datetime(2026,12,30,tzinfo=timezone.utc)),[ORIGIN+'/recent'])

if __name__ == '__main__':
    unittest.main()
