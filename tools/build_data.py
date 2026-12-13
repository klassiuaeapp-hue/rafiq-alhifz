# Build the app's static data from the raw downloads.
#   data/pages/NNN.json  : words of one mushaf page (Madani 15-line layout) with tajweed markup, English meaning, transliteration
#   data/meta.json       : first page of each surah, juz of each page, first surah on each page
#   data/tafsir/NNN.json : per surah: m = Tafsir al-Muyassar, x = as-Sa'di, g = as-Siraj (Arabic word meanings)
import json, re, os, glob, html
R = "/home/user/data/raw"; O = "/home/user/rafiq-alhifz/data"
os.makedirs(f"{O}/pages", exist_ok=True); os.makedirs(f"{O}/tafsir", exist_ok=True)

def tj(s):
    s = s or ""
    s = re.sub(r"<rule class=custom[\w-]*>(.*?)</rule>", r"\1", s)
    for _ in range(3): s = re.sub(r"<rule class=custom[\w-]*>(.*?)</rule>", r"\1", s)
    s = re.sub(r"<rule class=([\w-]+)>", r'<b class="t-\1">', s).replace("</rule>", "</b>")
    return s

sp = [0] * 115; pj = [0] * 605; ps = [0] * 605; pf = [0] * 605
for p in range(1, 605):
    d = json.load(open(f"{R}/pages/{p:03}.json"))
    words = []
    for v in d["verses"]:
        s, a = map(int, v["verse_key"].split(":"))
        if a == 1 and not sp[s]: sp[s] = p
        if not ps[p]: ps[p] = s; pj[p] = v["juz_number"]; pf[p] = s * 1000 + a
        for w in v["words"]:
            if w["char_type_name"] == "end":
                words.append([w["line_number"], s, a, 0, "", "", ""])
            else:
                words.append([w["line_number"], s, a, w["position"], tj(w.get("text_uthmani_tajweed") or w["text_uthmani"]),
                              (w.get("translation") or {}).get("text") or "", (w.get("transliteration") or {}).get("text") or ""])
    json.dump({"p": p, "w": words}, open(f"{O}/pages/{p:03}.json", "w"), ensure_ascii=False, separators=(",", ":"))

def clean(t):
    t = re.sub(r"<[^>]+>", "", t or ""); t = html.unescape(t).replace('\\"', '"')
    return re.sub(r"[ \t]+", " ", t).strip()

mu = json.load(open(f"{R}/muyassar.json"))["data"]["surahs"]
for s in range(1, 115):
    m = [x["text"] for x in mu[s - 1]["ayahs"]]
    n = len(m)
    x = [""] * n
    for r in json.load(open(f"{R}/saadi/{s:03}.json")):
        a = int(r["verse_key"].split(":")[1]); x[a - 1] = clean(r["text"])
    # as-Sa'di explains some verses together: point empty ones to the verse that holds the text
    last = 0
    for i in range(n):
        if x[i]: last = i + 1
        elif last: x[i] = f"@{last}"
    g = [""] * n
    for r in json.load(open(f"{R}/seraj/{s:03}.json"))["result"]:
        g[int(r["aya"]) - 1] = clean(r["translation"]).replace("\r", "")
    json.dump({"m": m, "x": x, "g": g}, open(f"{O}/tafsir/{s:03}.json", "w"), ensure_ascii=False, separators=(",", ":"))
json.dump({"sp": sp, "pj": pj, "ps": ps, "pf": pf}, open(f"{O}/meta.json", "w"), separators=(",", ":"))
print("ok", sum(1 for x in sp if x))
