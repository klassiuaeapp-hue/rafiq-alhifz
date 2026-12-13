import json, os, time, subprocess, sys
def get(u):
    for k in range(4):
        try: return json.loads(subprocess.run(["curl", "-sf", "-m", "90", u], capture_output=True, check=True).stdout)
        except Exception as e: print(u, e, file=sys.stderr); time.sleep(3*(k+1))
    raise SystemExit("fail " + u)
R = "/home/user/data/raw"
if not os.path.exists(f"{R}/muyassar.json"):
    json.dump(get("https://api.alquran.cloud/v1/quran/ar.muyassar"), open(f"{R}/muyassar.json", "w"), ensure_ascii=False)
for s in range(1, 115):
    f = f"{R}/seraj/{s:03}.json"
    if not os.path.exists(f): json.dump(get(f"https://quranenc.com/api/v1/translation/sura/arabic_seraj/{s}"), open(f, "w"), ensure_ascii=False); time.sleep(0.2)
    f = f"{R}/saadi/{s:03}.json"
    if not os.path.exists(f):
        allr = []; page = 1
        while True:
            d = get(f"https://api.quran.com/api/v4/tafsirs/91/by_chapter/{s}?per_page=50&page={page}")
            allr += d["tafsirs"]
            if not d["pagination"].get("next_page"): break
            page += 1; time.sleep(0.15)
        json.dump(allr, open(f, "w"), ensure_ascii=False); time.sleep(0.15)
print("done")
