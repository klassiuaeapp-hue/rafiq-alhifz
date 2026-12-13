#!/usr/bin/env python3
"""Build data/pages/NNN.json and data/meta.json from open sources only.

Sources (see LICENSES.md):
  - Quran text: uthmani.json in this repo (Tanzil Uthmani via api.alquran.cloud, verbatim).
  - Page and juz boundaries of the Madani mushaf: Tanzil metadata, served by https://api.alquran.cloud/v1/meta
  - Tajweed: cpfair/quran-tajweed output/tajweed.hafs.uthmani-pause-sajdah.json (CC BY 4.0)

Usage: python3 tools/build_open_data.py <meta.json> <tajweed.json>
No line layout: every word gets line 0 and the app lets the text flow.
"""
import json, os, re, sys

meta_path, tj_path = sys.argv[1], sys.argv[2]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
U = json.load(open(os.path.join(ROOT, 'uthmani.json')))
M = json.load(open(meta_path))['data']
T = {(e['surah'], e['ayah']): e['annotations'] for e in json.load(open(tj_path))}

CLS = {'hamzat_wasl': 'ham_wasl', 'lam_shamsiyyah': 'laam_shamsiyah', 'silent': 'slnt', 'madd_2': 'madda_normal',
       'madd_246': 'madda_permissible', 'madd_6': 'madda_necessary', 'madd_munfasil': 'madda_obligatory_monfasel',
       'madd_muttasil': 'madda_obligatory_mottasel', 'ghunnah': 'ghunnah', 'ikhfa': 'ikhafa', 'ikhfa_shafawi': 'ikhafa_shafawi',
       'iqlab': 'iqlab', 'idghaam_ghunnah': 'idgham_ghunnah', 'idghaam_no_ghunnah': 'idgham_wo_ghunnah',
       'idghaam_shafawi': 'idgham_shafawi', 'idghaam_mutajanisayn': 'idgham_mutajanisayn', 'idghaam_mutaqaribayn': 'idgham_mutaqaribayn',
       'qalqalah': 'qalaqah'}

# The cpfair annotations count characters in the 2017 Tanzil file. Today's Tanzil text differs in a few
# small ways, so we rebuild the old text from ours while remembering where each old character sits in ours.
TAN = 'ًٌٍ'
def old_text(t, s, a):
    out, idx = [], []
    n = len(t); i = 0
    while i < n:
        c = t[i]
        if c == ' ' and i + 1 < n and 'ۖ' <= t[i + 1] <= 'ۜ':  # " ۗ" pause marks were not in the old file
            i += 2; continue
        if c == 'ۭ':  # small low meem
            i += 1; continue
        if c == '۞' and (i == 0 or t[i - 1] == ' '):  # rub' el hizb sign and its space
            i += 2 if i + 1 < n and t[i + 1] == ' ' else 1; continue
        if c == 'ۢ' and i > 0 and t[i - 1] in TAN:  # iqlab meem after tanween: re-added below only before ba
            i += 1; continue
        out.append(c); idx.append(i)
        if c in TAN:
            j = i + 1
            while j < n and t[j] in '\u06e2\u06ed': j += 1
            k = j + 1 if j < n and t[j] in 'اى' else j
            # skip a pause mark between the word and the next one
            m = k
            if m + 1 < n and t[m] == ' ' and 'ۖ' <= t[m + 1] <= 'ۜ': m += 2
            if m + 1 < n and t[m] == ' ' and t[m + 1] == 'ب':
                out.append('ۢ'); idx.append(i)
        i += 1
    old = ''.join(out)
    if a == 1 and s not in (1, 9):
        bas = 'بِّسْمِ' if s in (95, 97) else 'بِسْمِ'
        pre = bas + ' ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ '
        return pre + old, [-1] * len(pre) + idx
    return old, idx

def colour(s, a):
    t = U[s - 1][a - 1]
    old, idx = old_text(t, s, a)
    rule = [None] * len(t)
    for an in T.get((s, a), []):
        for k in range(an['start'], min(an['end'], len(idx))):
            if idx[k] >= 0: rule[idx[k]] = CLS[an['rule']]
    return t, rule

def check():
    exp = {'hamzat_wasl': 'ٱ', 'lam_shamsiyyah': 'ل'}
    bad = 0
    for (s, a), ans in T.items():
        old, _ = old_text(U[s - 1][a - 1], s, a)
        for an in ans:
            if an['rule'] in exp and (an['start'] >= len(old) or old[an['start']] != exp[an['rule']]): bad += 1
    return bad

def esc(c): return {'<': '&lt;', '>': '&gt;', '&': '&amp;'}.get(c, c)

def words(s, a):
    t, rule = colour(s, a)
    toks, cur = [], []
    for i, c in enumerate(t):
        if c == ' ':
            if cur: toks.append(cur); cur = []
        else: cur.append(i)
    if cur: toks.append(cur)
    res = []
    for tok in toks:
        html, open_ = '', None
        for i in tok:
            r = rule[i]
            if r != open_:
                if open_: html += '</b>'
                if r: html += f'<b class="t-{r}">'
                open_ = r
            html += esc(t[i])
        if open_: html += '</b>'
        if len(tok) == 1 and 'ۖ' <= t[tok[0]] <= '۞' and res:  # pause mark: keep with the word before it
            res[-1] += f'<span class="wq">{html}</span>'
        else: res.append(html)
    return res

bad = check()
print('tajweed anchors that do not line up:', bad)
assert bad == 0
starts = [r['surah'] * 1000 + r['ayah'] for r in M['pages']['references']]
juz = [r['surah'] * 1000 + r['ayah'] for r in M['juzs']['references']]
ayahs = [(s, a) for s in range(1, 115) for a in range(1, len(U[s - 1]) + 1)]
pages = {}
p = 0
for s, a in ayahs:
    while p < 604 and s * 1000 + a >= starts[p]: p += 1
    pages.setdefault(p, []).append((s, a))
os.makedirs(os.path.join(ROOT, 'data/pages'), exist_ok=True)
sp, pj, ps, pf = [0] * 115, [0] * 605, [0] * 605, [0] * 605
for p in range(1, 605):
    w = []
    for s, a in pages[p]:
        for k, h in enumerate(words(s, a), 1): w.append([0, s, a, k, h, '', ''])
        w.append([0, s, a, 0, '', '', ''])
        if a == 1: sp[s] = p
    key = pages[p][0][0] * 1000 + pages[p][0][1]
    pf[p] = key; ps[p] = pages[p][0][0]; pj[p] = sum(1 for j in juz if j <= key)
    json.dump({'p': p, 'w': w}, open(os.path.join(ROOT, f'data/pages/{p:03d}.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump({'sp': sp, 'pj': pj, 'ps': ps, 'pf': pf}, open(os.path.join(ROOT, 'data/meta.json'), 'w'), separators=(',', ':'))
print('pages written:', len(pages))
