"""Keep every word whole when it is drawn with tajweed colors, on every browser.

Safari (and every browser on iPhone, which all use WebKit) shapes the text of each HTML element on its own.
A word like  إ<b>نَّ</b>  is then drawn as a lone إ and a lone نّ, and a colored mark alone in its element
( ة<b>ٌ</b> ) falls off its letter onto a dotted circle. Chrome on a computer shapes across elements, so it
looked fine there.

This rewrites the word HTML in data/pages/*.json (run it after build_open_data.py; running it twice changes
nothing):
  1. no part starts with a mark (harakah, shaddah, tanween, small letters...): a colored mark takes the letter it
     sits on into its color, and plain marks after a colored letter join that letter's part, so a letter and its
     marks are always drawn together;
  2. lam followed by alif stays in one part, so the lam-alif ligature is kept;
  3. where two parts meet inside a word and the letters join, a zero width joiner (U+200D) is put on both sides,
     so each part takes its joined form even when shaped alone;
  4. pause marks (waqf signs) are no longer wrapped in their own element: they stay on the word's last letter.
The Quran text itself is not changed: only U+200D is added, and the tags move.
"""
import json, os, re, sys, unicodedata

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
ZWJ = '\u200d'
# letters that join only to the letter before them (never to the next one)
RIGHT = set('اأإآٱٲٳٵدذرزوؤة')
ALIFS = set('اأإآٱٲٳٵ')


def is_mark(c): return c == ZWJ or unicodedata.category(c).startswith('M')


def dual(c):  # joins on both sides (tatweel too)
    return c == 'ـ' or ('\u0626' <= c <= '\u064a' and c not in RIGHT) or c in 'ٮٯڡ'


def joins_prev(c):  # takes a joined form when the letter before it joins forward
    return dual(c) or c in RIGHT


def parse(h):
    """word HTML -> [[class or None, text], ...]"""
    h = re.sub(r'<span class="wq">(.*?)</span>', r'\1', h)  # 4. pause marks stay plain text on the last letter
    segs, pos = [], 0
    for m in re.finditer(r'<b class="t-(\w+)">(.*?)</b>', h):
        if m.start() > pos: segs.append([None, h[pos:m.start()]])
        segs.append([m.group(1), m.group(2)])
        pos = m.end()
    if pos < len(h): segs.append([None, h[pos:]])
    assert '<' not in ''.join(t for _, t in segs), h
    for s in segs: s[1] = s[1].replace(ZWJ, '')
    return [s for s in segs if s[1]]


def last_cluster_start(t):
    i = len(t)
    while i > 0 and is_mark(t[i - 1]): i -= 1
    return max(0, i - 1)


def fix(h):
    segs = parse(h)
    changed = True
    while changed:
        changed = False
        for i in range(1, len(segs)):
            a, b = segs[i - 1], segs[i]
            if not b[1] or not a[1]: continue
            if is_mark(b[1][0]) and b[0] is None:  # 1a. plain marks after a colored letter stay with it
                j = 0
                while j < len(b[1]) and is_mark(b[1][j]): j += 1
                a[1] += b[1][:j]; b[1] = b[1][j:]; changed = True
            elif is_mark(b[1][0]):  # 1b. a colored mark: pull in the letter (with its earlier marks) it sits on
                k = last_cluster_start(a[1])
                b[1] = a[1][k:] + b[1]; a[1] = a[1][:k]; changed = True
            elif b[1][0] in ALIFS and a[1][last_cluster_start(a[1])] == 'ل':  # 2. lam-alif ligature
                j = 1
                while j < len(b[1]) and is_mark(b[1][j]): j += 1
                a[1] += b[1][:j]; b[1] = b[1][j:]; changed = True
        segs = [s for s in segs if s[1]]
        # merge neighbours that ended up with the same color
        out = []
        for s in segs:
            if out and out[-1][0] == s[0]: out[-1][1] += s[1]
            else: out.append(s)
        segs = out
    html = ''
    for i, (c, t) in enumerate(segs):
        if i + 1 < len(segs):
            L = t[last_cluster_start(t)]
            R = segs[i + 1][1][0]
            if dual(L) and joins_prev(R): t = t + ZWJ  # 3. joiners on both sides of the cut
        if i > 0:
            pt = segs[i - 1][1]
            if dual(pt[last_cluster_start(pt)]) and joins_prev(t[0]): t = ZWJ + t
        html += f'<b class="t-{c}">{t}</b>' if c else t
    return html


def plain(h): return re.sub(r'<[^>]+>', '', h).replace(ZWJ, '')


def check(h):
    """problems left in one word's HTML (should be none)"""
    bad = []
    segs = parse(h)
    for i in range(1, len(segs)):
        if is_mark(segs[i][1][0]): bad.append('mark starts a part')
    if 'class="wq"' in h: bad.append('pause mark alone')
    return bad


if __name__ == '__main__':
    d0 = os.path.join(ROOT, 'data/pages')
    words = cut = bad = 0
    for p in range(1, 605):
        fn = os.path.join(d0, f'{p:03d}.json')
        d = json.load(open(fn, encoding='utf-8'))
        for w in d['w']:
            if not w[3]: continue
            words += 1
            new = fix(w[4])
            assert plain(new) == plain(w[4]), (p, w)  # the Quran text never changes
            if new != w[4]: cut += 1
            w[4] = new
            bad += len(check(new))
        json.dump(d, open(fn, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(f'pages 604, words {words}, words rewritten {cut}, problems left {bad}')
    sys.exit(1 if bad else 0)
