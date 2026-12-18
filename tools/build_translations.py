"""Build data/tr/<code>.json: the meaning of the Quran in the interface languages other than Arabic and English.

Source: QuranEnc.com (King Fahd Complex / Rowwad and others). QuranEnc terms: no modification, addition or
deletion; name the publisher, QuranEnc.com and the version; update to the latest version. So each text and its
footnotes are kept exactly as given. The publisher, key and version shown to the user are in i18n.js (LANGS).
File format: [[ [translation, footnotes?], ... one per ayah ], ... 114 surahs ].

Download first (curl; quranenc rejects Python's default User-Agent):
  for k in urdu_junagarhi indonesian_affairs turkish_rwwad french_rashid bengali_rwwad malay_basumayyah persian_ih russian_rwwad; do
    mkdir -p /tmp/qe/$k; for s in $(seq 1 114); do curl -s -o /tmp/qe/$k/$s.json https://quranenc.com/api/v1/translation/sura/$k/$s; done; done
Usage: python3 tools/build_translations.py /tmp/qe
"""
import json, os, sys

KEYS = {
    'ur': 'urdu_junagarhi', 'id': 'indonesian_affairs', 'tr': 'turkish_rwwad', 'fr': 'french_rashid',
    'bn': 'bengali_rwwad', 'ms': 'malay_basumayyah', 'fa': 'persian_ih', 'ru': 'russian_rwwad',
}
src = sys.argv[1]
q = json.load(open('quran.json', encoding='utf-8'))
os.makedirs('data/tr', exist_ok=True)
for code, key in KEYS.items():
    out = []
    for s in range(1, 115):
        r = json.load(open(f'{src}/{key}/{s}.json', encoding='utf-8'))['result']
        assert len(r) == len(q[s - 1]['v']), (key, s)
        rows = [None] * len(r)
        for x in r:
            t, fn = x['translation'], (x.get('footnotes') or '').strip()
            rows[int(x['aya']) - 1] = [t, fn] if fn else [t]
        assert all(rows), (key, s)
        out.append(rows)
    json.dump(out, open(f'data/tr/{code}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(code, key, os.path.getsize(f'data/tr/{code}.json') // 1024, 'KB')
