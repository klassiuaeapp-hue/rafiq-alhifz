"""Put the English translation of the Rowwad Translation Center (QuranEnc.com, english_rwwad) into quran.json.

QuranEnc terms: no modification, addition or deletion; name the publisher and the source (QuranEnc.com);
mention the version; update to the latest version. So the text and its footnotes are kept exactly as given:
v[1] = translation, v[3] = footnotes. v[2] (Tanzil transliteration) is kept.
Download first (curl, quranenc rejects Python's default User-Agent):
  for s in $(seq 1 114); do curl -s -o /tmp/rwwad/$s.json https://quranenc.com/api/v1/translation/sura/english_rwwad/$s; done
Usage: python3 tools/build_rwwad.py /tmp/rwwad
"""
import json, sys
src = sys.argv[1]
q = json.load(open('quran.json', encoding='utf-8'))
for s in range(1, 115):
    r = json.load(open(f'{src}/{s}.json', encoding='utf-8'))['result']
    v = q[s - 1]['v']
    assert len(r) == len(v), s
    for x in r:
        a = int(x['aya']); row = v[a - 1]
        row[1] = x['translation']  # v[2] stays: Tanzil transliteration (free, non-commercial use)
        fn = x.get('footnotes') or ''
        if len(row) > 3: del row[3:]
        if fn: row.append(fn)
json.dump(q, open('quran.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('ok')
