# Build data/timing/ from the open word timings of voltarostudio/quran-word-timings-mp3quran (CC BY 4.0).
# Input: a folder of timings/<reciter>/<sss>.json, reciters.csv, ayah-timings.csv, hafs-words.json, and a map file "<our key> <their reciter>".
# Output: data/timing/index.json {key: audio_folder} and data/timing/<key>/<sss>.json {"a": {ayah: [start_ms, end_ms, [word, ms, word, ms, ...]]}}
# Words are numbered like the King Fahd mushaf; ayahs where our text splits words differently get no word times (ayah highlight only).
import csv, json, os, sys
src, out = sys.argv[1], sys.argv[2]
quran = json.load(open(sys.argv[3]))
H = json.load(open(os.path.join(src, 'hafs-words.json')))
mp = [l.split() for l in open(os.path.join(src, 'map.txt')) if l.strip()]
folders = {r['reciter']: r['audio_folder'] for r in csv.DictReader(open(os.path.join(src, 'reciters.csv')))}
want = {v for _, v in mp}
ayt = {}
for r in csv.DictReader(open(os.path.join(src, 'ayah-timings.csv'))):
    if r['reciter'] in want: ayt[(r['reciter'], int(r['surah']), int(r['ayah']))] = (int(r['start_ms']), int(r['end_ms']))
skip = {(s, a) for s, q in enumerate(quran, 1) for a, v in enumerate(q['v'], 1) if len(v[0].split()) != len(H[f'{s}:{a}'])}
index, miss = {}, 0
for key, rec in mp:
    index[key] = folders[rec]
    os.makedirs(os.path.join(out, key), exist_ok=True)
    for s in range(1, 115):
        t = json.load(open(os.path.join(src, 't', rec, f'{s:03d}.json')))
        res = {}
        for a in range(1, len(quran[s - 1]['v']) + 1):
            st = ayt.get((rec, s, a))
            ws = t.get(str(a), [])
            if not st:
                if not ws: miss += 1; continue
                st = (ws[0][1], ws[-1][2])
            flat = [] if (s, a) in skip else [x for w in ws for x in (w[0], w[1])]
            res[a] = [st[0], st[1], flat]
        json.dump({'a': res}, open(os.path.join(out, key, f'{s:03d}.json'), 'w'), separators=(',', ':'))
json.dump(index, open(os.path.join(out, 'index.json'), 'w'), indent=0, ensure_ascii=False)
print('reciters', len(index), 'ayahs without timing', miss, 'ayahs with ayah-only highlight', len(skip))
