"""Checks that the mushaf pages show the Quran exactly as the Tanzil Uthmani text (uthmani.json):
for every one of the 6236 ayahs, the letters and marks of its words in data/pages (tags and zero width joiners
taken out) must equal the Tanzil text character by character. Pause marks are joined to the word before them in
the pages, so only the space before a pause mark may differ. Run: python3 tools/check_text.py"""
import json, os, re, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
U = json.load(open(os.path.join(ROOT, 'uthmani.json'), encoding='utf-8'))
words = {}
for p in range(1, 605):
    for w in json.load(open(os.path.join(ROOT, f'data/pages/{p:03d}.json'), encoding='utf-8'))['w']:
        if w[3]: words.setdefault((w[1], w[2]), []).append(re.sub(r'<[^>]+>', '', w[4]).replace('\u200d', ''))
bad = n = chars = 0
for s, su in enumerate(U, 1):
    for a, t in enumerate(su, 1):
        n += 1; chars += len(t)
        got = ' '.join(words.get((s, a), []))
        if got != t and got != re.sub(r' (?=[ۖ-ۜ۞])', '', t):
            bad += 1; print('different:', s, a)
print(f'ayahs {n}, characters {chars}, different {bad}')
sys.exit(1 if bad else 0)
