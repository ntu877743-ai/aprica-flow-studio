import unittest
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
import lead_radar as lr  # noqa: E402

SAMPLE_ATOM = """<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <entry>
    <id>t3_abc123</id>
    <title>[Hiring] Need someone to build a Google Sheets CRM + Telegram bot ($100)</title>
    <link href="https://reddit.com/r/forhire/abc123" />
    <content type="html">&lt;p&gt;Looking for automation and Apps Script expert&lt;/p&gt;</content>
    <updated>2026-12-30T10:00:00Z</updated>
  </entry>
  <entry>
    <id>t3_def456</id>
    <title>[For Hire] Frontend developer available for landing page</title>
    <link href="https://reddit.com/r/forhire/def456" />
    <content type="html">&lt;p&gt;Hire me for UI/UX&lt;/p&gt;</content>
  </entry>
  <entry>
    <id>t3_ghi789</id>
    <title>[Task] Redesign my SaaS landing page UI/UX ($85)</title>
    <link href="https://reddit.com/r/slavelabour/ghi789" />
    <content type="html">&lt;p&gt;Need fast turnaround HTML/CSS&lt;/p&gt;</content>
  </entry>
</feed>
"""


class TestLeadRadar(unittest.TestCase):
    def test_parse_atom_feed(self):
        posts = lr.parse_feed_xml(SAMPLE_ATOM, "reddit/forhire")
        self.assertEqual(len(posts), 3)
        self.assertEqual(posts[0]["id"], "t3_abc123")
        self.assertIn("Apps Script", posts[0]["summary"])

    def test_reject_for_hire_posts(self):
        self.assertEqual(
            lr.score_post("[For Hire] Frontend dev for landing page", "UI/UX expert", "reddit/forhire"),
            -1,
        )
        self.assertEqual(
            lr.score_post("[Offer] I will automate Google Sheets", "Apps Script", "reddit/slavelabour"),
            -1,
        )

    def test_score_and_rank_filters_duplicates(self):
        posts = lr.parse_feed_xml(SAMPLE_ATOM, "reddit/forhire")
        ranked = lr.filter_and_rank(posts, seen={"t3_ghi789"}, min_score=45)
        self.assertEqual(len(ranked), 1)
        self.assertEqual(ranked[0]["id"], "t3_abc123")
        self.assertGreaterEqual(ranked[0]["score"], 80)

    def test_build_deterministic_pitch_includes_storefront(self):
        post = {
            "title": "[Hiring] Build Google Sheets dashboard & Apps Script",
            "summary": "Need CRM automation",
            "link": "https://example.com",
            "source": "reddit/forhire",
        }
        pitch = lr.build_deterministic_pitch(post, "https://aprica.example/")
        self.assertIn("https://aprica.example/", pitch)
        self.assertIn("Google Sheets", pitch)


if __name__ == "__main__":
    unittest.main()
