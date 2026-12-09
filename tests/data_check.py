#!/usr/bin/env python3
"""Data checks: python3 tests/data_check.py"""
import json, sys, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
V = json.load(open(root / 'data/vocab.json', encoding='utf8'))
M = json.load(open(root / 'data/my.json', encoding='utf8'))
ids = {e['id'] for a in V.values() for e in a if 'w' in e}
refs = [e['ref'] for e in V.get('MED', []) if 'ref' in e]
errs = []
if missing := [i for i in M if i not in ids]: errs.append(f'my.json ids not in vocab: {missing[:5]}')
if bad := [r for r in refs if r not in ids]: errs.append(f'MED refs missing: {bad[:5]}')
mm = re.compile('[က-႟]')
if nomm := [i for i, r in M.items() if 'm' in r and not mm.search(r['m'])]: errs.append(f'meanings without Myanmar script: {nomm[:5]}')
sw = (root / 'sw.js').read_text(); ix = (root / 'index.html').read_text()
v1 = re.search(r"VERSION='([^']+)'", sw).group(1); v2 = re.search(r"APP_V='([^']+)'", ix).group(1)
if v1 != v2: errs.append(f'sw.js VERSION {v1} != index.html APP_V {v2}')
print(f'{len(ids)} entries, {sum(1 for r in M.values() if "m" in r)} with Myanmar meaning')
print('\n'.join(errs) or 'data ok'); sys.exit(1 if errs else 0)
