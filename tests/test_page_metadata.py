"""Checks the link-preview tags, icons, and preview image of the published pages."""
import re
import struct
import unittest
from html import unescape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
BASE_URL = "https://erturkeryavuz.github.io/fantasy-basketball-demo/"
PAGES = {"index.html": BASE_URL, "notices.html": BASE_URL + "notices.html"}


def png_size(path):
    data = path.read_bytes()[:24]
    assert data.startswith(b"\x89PNG\r\n\x1a\n"), path
    return struct.unpack(">II", data[16:24])


def meta(page, name):
    head = (DOCS / page).read_text(encoding="utf-8").split("</head>")[0]
    values = re.findall(r'<meta (?:name|property)="%s" content="([^"]*)"' % re.escape(name), head)
    assert len(values) == 1, (page, name, values)
    return unescape(values[0])


class PageMetadataTests(unittest.TestCase):
    def test_title_description_and_canonical(self):
        for page, url in PAGES.items():
            head = (DOCS / page).read_text(encoding="utf-8").split("</head>")[0]
            title = unescape(re.search(r"<title>(.*?)</title>", head).group(1))
            self.assertEqual(re.findall(r'<link rel="canonical" href="([^"]+)"', head), [url])
            self.assertEqual(meta(page, "og:url"), url)
            self.assertLessEqual(len(meta(page, "description")), 170)
            for prefix in ("og:", "twitter:"):
                self.assertEqual(meta(page, prefix + "title"), title)
                self.assertEqual(meta(page, prefix + "description"), meta(page, "description"))

    def test_preview_image_is_published_and_matches_the_cover(self):
        image = DOCS / "social-preview.png"
        self.assertEqual(png_size(image), (1280, 640))
        self.assertEqual(image.read_bytes(), (ROOT / "media" / "fantasy-basketball-social-preview.png").read_bytes())
        for page in PAGES:
            self.assertEqual(meta(page, "og:image"), BASE_URL + "social-preview.png")
            self.assertEqual(meta(page, "twitter:image"), BASE_URL + "social-preview.png")
            self.assertEqual(meta(page, "twitter:card"), "summary_large_image")
            self.assertTrue(meta(page, "og:image:alt"))

    def test_icons_exist_and_are_local(self):
        reserved, kind, count = struct.unpack("<HHH", (DOCS / "favicon.ico").read_bytes()[:6])
        self.assertEqual((reserved, kind, count), (0, 1, 3))
        self.assertNotIn("href=", (DOCS / "favicon.svg").read_text(encoding="utf-8"))
        for page in PAGES:
            text = (DOCS / page).read_text(encoding="utf-8")
            for name in ("favicon.svg", "favicon.ico"):
                self.assertIn('href="%s"' % name, text)


if __name__ == "__main__":
    unittest.main()
