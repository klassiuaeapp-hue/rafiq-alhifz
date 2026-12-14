"""Add «المختصر في تفسير القرآن الكريم» (QuranEnc.com, arabic_mokhtasar, by Markaz Tafsir) to data/tafsir/sss.json as field k.
QuranEnc terms: no change, name the publisher and QuranEnc.com, mention the version, keep it updated.
Download first with curl (quranenc rejects Python's default User-Agent):
  for s in $(seq 1 114); do curl -s -o /tmp/mokh/$s.json https://quranenc.com/api/v1/translation/sura/arabic_mokhtasar/$s; done
Usage: python3 tools/build_mukhtasar.py /tmp/mokh
"""
import json, sys
src = sys.argv[1]
for s in range(1, 115):
    p = f'data/tafsir/{s:03d}.json'
    d = json.load(open(p, encoding='utf-8'))
    r = json.load(open(f'{src}/{s}.json', encoding='utf-8'))['result']
    assert len(r) == len(d['m']), s
    d['k'] = [x['translation'] for x in r]
    d['src']['k'] = 'المختصر في تفسير القرآن الكريم - مركز تفسير للدراسات القرآنية، QuranEnc.com (arabic_mokhtasar)، نُزّل 2026-12-14 بدون تعديل'
    json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('ok')
