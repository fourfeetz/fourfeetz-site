import copy
import contextlib
import io
import json
import unittest
from pathlib import Path
from dns import validate, sync, text_content, ZONE

MANIFEST = json.loads(Path(__file__).with_name("request.json").read_text())

class Fake:
    def __init__(self):
        self.rows = {}
        self.writes = []
    def zone(self):
        return "f" * 32
    def records(self, zone, name):
        return self.rows.get(name, [])
    def add(self, zone, posts):
        self.writes.append(copy.deepcopy(posts))
        for p in posts:
            self.rows[p["name"]] = [dict(p)]

class Tests(unittest.TestCase):
    def setUp(self):
        # Keep simulated Cloudflare results out of production workflow logs.
        self.enterContext(contextlib.redirect_stdout(io.StringIO()))
    def test_read_only(self):
        c = Fake()
        sync(c, dict(MANIFEST, apply=False))
        self.assertFalse(c.writes)
    def test_idempotent_batch(self):
        m = dict(MANIFEST, apply=True)
        c = Fake()
        sync(c,m)
        self.assertEqual(len(c.writes),1)
        self.assertEqual(len(c.writes[0]),3)
        cnames = [r for r in c.writes[0] if r["type"] == "CNAME"]
        self.assertTrue(all(r["proxied"] is False for r in cnames))
        sync(c,m)
        self.assertEqual(len(c.writes),1)
    def test_conflict_refuses_all(self):
        c = Fake()
        c.rows["send.notify.fourfeetz.com"]=[{"type":"A","content":"192.0.2.1"}]
        with self.assertRaisesRegex(RuntimeError,"Existing conflicting"):
            sync(c,dict(MANIFEST,apply=True))
        self.assertFalse(c.writes)
    def test_wrong_zone_root_and_type(self):
        for record in [{"type":"TXT","name":"other.com","content":"test"},
                       {"type":"TXT","name":ZONE,"content":"test"},
                       {"type":"MX","name":"mail."+ZONE,"content":"mail.example.com"}]:
            with self.assertRaises(ValueError):
                validate(dict(MANIFEST, records=[record]))
    def test_txt_chunks(self):
        s="p="+"a"*275
        self.assertEqual(text_content('"' + s[:255] + '" "' + s[255:] + '"'),s)

if __name__ == "__main__":
    unittest.main()
