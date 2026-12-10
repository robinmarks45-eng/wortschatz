#!/usr/bin/env python3
"""List example sentences that have no Myanmar translation in data/my.json.

Output: id <TAB> example index <TAB> German <TAB> English, ordered A1 → A2 → B1 → B2 → MED.
Translate into data/my-draft-x.tsv (id <TAB> index <TAB> Myanmar), then rebuild with
tools/build_my.py … --draftx data/my-draft-x.tsv"""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
V = json.load(open(root / 'data/vocab.json', encoding='utf8'))
M = json.load(open(root / 'data/my.json', encoding='utf8'))
seen = set()
for lv in ('A1', 'A2', 'B1', 'B2', 'MED'):
    for e in V.get(lv, []):
        if 'w' not in e or e['id'] in seen: continue
        seen.add(e['id'])
        have = (M.get(e['id']) or {}).get('x') or {}
        for i, x in enumerate(e.get('x') or []):
            if str(i) not in have:
                print(f"{e['id']}\t{i}\t{x[0]}\t{x[1] if len(x) > 1 else ''}")
