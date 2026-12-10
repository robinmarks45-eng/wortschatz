#!/usr/bin/env python3
"""Apply data/fixes.tsv to data/vocab.json.

Format: id <TAB> field <TAB> value. Fields: e, w, a, t, p (plural), g (grammar note), n (usage note shown on the card), x0.
x0 replaces the first example; its value is "German|English".
An empty value deletes the field (not allowed for x0). Later lines win.
Idempotent; prints a summary and exits 1 if an id is unknown."""
import json, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
FIELDS = {'e', 'w', 'a', 't', 'p', 'g', 'n', 'x0'}
V = json.load(open(root / 'data/vocab.json', encoding='utf8'))
fixes = {}
for n, line in enumerate(open(root / 'data/fixes.tsv', encoding='utf8'), 1):
    line = line.rstrip('\n')
    if not line.strip() or line.startswith('#'): continue
    c = line.split('\t')
    if len(c) < 2 or c[1] not in FIELDS: sys.exit(f'fixes.tsv:{n}: bad line {line!r}')
    val = c[2].strip() if len(c) > 2 else ''
    if c[1] == 'x0' and val.count('|') != 1: sys.exit(f'fixes.tsv:{n}: x0 needs "German|English"')
    fixes.setdefault(c[0].strip(), {})[c[1]] = val
changed = 0; seen = set()
for lst in V.values():
    for e in lst:
        f = fixes.get(e.get('id'))
        if not f: continue
        seen.add(e['id'])
        for k, v in f.items():
            if k == 'x0':
                de, en = (s.strip() for s in v.split('|'))
                x = e.setdefault('x', [])
                if x and x[0] == [de, en]: continue
                if x: x[0] = [de, en]
                else: x.append([de, en])
                changed += 1
            elif v == '':
                if k in e: del e[k]; changed += 1
            elif e.get(k) != v:
                e[k] = v; changed += 1
missing = sorted(set(fixes) - seen)
json.dump(V, open(root / 'data/vocab.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print(f'{changed} fields changed, {sum(len(f) for f in fixes.values())} fixes for {len(fixes)} ids, unknown ids: {missing}', file=sys.stderr)
sys.exit(1 if missing else 0)
