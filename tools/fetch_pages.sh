#!/bin/bash
# Fetch the 604 mushaf pages (word layout + tajweed) from the Quran.com API with curl.
out=/home/user/data/raw/pages
for p in $(seq 1 604); do
  f=$(printf "%s/%03d.json" $out $p)
  [ -s "$f" ] && continue
  for k in 1 2 3 4; do
    curl -sf -m 60 -o "$f.tmp" "https://api.quran.com/api/v4/verses/by_page/$p?words=true&word_fields=text_uthmani,text_uthmani_tajweed,line_number&per_page=60" && python3 -c "import json,sys;json.load(open(sys.argv[1]))" "$f.tmp" && mv "$f.tmp" "$f" && break
    echo "retry $p" >&2; sleep $((k*3))
  done
  sleep 0.15
done
echo done $(ls $out | wc -l)
