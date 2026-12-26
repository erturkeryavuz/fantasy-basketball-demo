#!/usr/bin/env python3
"""Fails if a removed name, brand or photo returns to this repository.

The removed terms are stored only as SHA-256 hashes, so this repository does
not have to spell them out. A failure reports the file and the matching text.
"""
import hashlib
import json
import re
import struct
import unicodedata
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RULES = json.loads((ROOT / "tests" / "removed_content.json").read_text(encoding="utf-8"))
WORDS = set(RULES["words"])          # whole words and phrases of up to three words
FRAGMENTS = {int(k): set(v) for k, v in RULES["fragments"].items()}  # anywhere inside a word
FILES = set(RULES["files"])          # exact bytes of removed images
IMAGES = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif", ".ico"}
FOLD = str.maketrans({"ı": "i", "ł": "l", "ø": "o", "đ": "d", "ß": "ss", "æ": "ae", "œ": "oe", "ð": "d", "þ": "th"})


def digest(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()[:20]


def fold(text):
    text = unicodedata.normalize("NFKD", text.lower()).translate(FOLD)
    return "".join(c for c in text if not unicodedata.combining(c))


def find_removed(text):
    text = re.sub(r"\\u([0-9a-fA-F]{4})", lambda m: chr(int(m.group(1), 16)), text)
    split_case = re.sub(r"([a-z0-9])([A-Z])", r"\1 \2", text)
    hits = set()
    for variant in (text, split_case):
        tokens = re.findall(r"[a-z0-9]+", fold(variant))
        for size in (1, 2, 3):
            grams = {" ".join(tokens[i:i + size]) for i in range(len(tokens) - size + 1)}
            hits.update(g for g in grams if digest(g) in WORDS)
        for token in set(tokens):
            for size, hashes in FRAGMENTS.items():
                for i in range(len(token) - size + 1):
                    if digest(token[i:i + size]) in hashes:
                        hits.add(token)
    return hits


def image_metadata(data):
    """Text-bearing metadata blocks of a PNG or JPEG file."""
    blocks = []
    if data.startswith(b"\x89PNG"):
        pos = 8
        while pos + 8 <= len(data):
            size, kind = struct.unpack(">I4s", data[pos:pos + 8])
            if kind in (b"tEXt", b"zTXt", b"iTXt", b"eXIf"):
                blocks.append(kind.decode())
            pos += size + 12
    elif data.startswith(b"\xff\xd8"):
        pos = 2
        while pos + 4 <= len(data) and data[pos] == 0xFF and data[pos + 1] != 0xDA:
            size = struct.unpack(">H", data[pos + 2:pos + 4])[0]
            if data[pos + 1] == 0xFE or 0xE1 <= data[pos + 1] <= 0xEF:
                blocks.append("marker %02X" % data[pos + 1])
            pos += 2 + size
    return blocks


def repository_files():
    for path in sorted(ROOT.rglob("*")):
        parts = path.relative_to(ROOT).parts
        if path.is_file() and ".git" not in parts and "__pycache__" not in parts and path.name != ".DS_Store":
            yield path


class RemovedContentTests(unittest.TestCase):
    def test_no_removed_name_in_text_or_filenames(self):
        problems = []
        for path in repository_files():
            relative = path.relative_to(ROOT).as_posix()
            text = relative
            if path.suffix.lower() not in IMAGES | {".woff2"} and path.name != "removed_content.json":
                text += "\n" + path.read_text(encoding="utf-8")
            problems += ["%s: %s" % (relative, hit) for hit in sorted(find_removed(text))]
        self.assertEqual(problems, [])

    def test_no_removed_image_returns(self):
        problems = [p.name for p in repository_files() if hashlib.sha256(p.read_bytes()).hexdigest() in FILES]
        self.assertEqual(problems, [])

    def test_images_carry_no_hidden_metadata(self):
        problems = {}
        for path in repository_files():
            if path.suffix.lower() in IMAGES:
                blocks = image_metadata(path.read_bytes())
                if blocks:
                    problems[path.name] = blocks
        self.assertEqual(problems, {})

    def test_guard_detects_a_removed_term(self):
        self.assertTrue(WORDS and FRAGMENTS and FILES)
        self.assertIn(digest(fold("Façade")), {digest("facade")})
        sample = RULES["selftest"]
        self.assertIn(digest(sample), WORDS)
        self.assertTrue(find_removed("before " + sample.upper() + " after"))


if __name__ == "__main__":
    unittest.main(verbosity=2)
