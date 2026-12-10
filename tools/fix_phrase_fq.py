#!/usr/bin/env python3
"""Recompute `fq` for multi-word entries (phrases, chunks, "an sein", "Kinder haben" …).

The original data gave every multi-word entry the Zipf value of its FIRST word
("Ich komme aus Eritrea." = 7.08 because of "ich"), which pushed long sentences to the
front of the frequency order. New rule: a multi-word entry gets the Zipf value of its
RAREST content word that exists as a single-word entry in the app (function words such as
ich/der/und/in are ignored; a phrase made only of function words uses those). Entries whose content words are all unknown to the app get
the lowest single-word value in the same level. The old value is kept as `fq1` so the
change can be audited; running the script again gives the same result.
"""
import json, re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
p = root / 'data' / 'vocab.json'
V = json.load(open(p, encoding='utf8'))
STOP = set('der die das den dem des ein eine einen einem einer eines und oder aber nicht kein keine keinen ich du er sie es wir ihr mich dich sich uns euch mir dir ihm ihn ihnen in im an am auf zu zum zur mit von vom für bei beim aus nach ist sind bin bist war hat habe hast haben sein so wie was wer wo da dann auch noch schon nur sehr ja nein mal doch denn bitte um als wenn dass ob mein meine dein deine ihr ihre sein seine unser unsere etw jdn jdm jds etwas jemand jemanden jemandem sb sth man'.split())
fold = lambda s: s.lower().replace('ä','ae').replace('ö','oe').replace('ü','ue').replace('ß','ss')
def head(w): return re.sub(r'^(der|die|das|sich)\s+', '', w.strip(), flags=re.I)
single = {}
for a in V.values():
    for e in a:
        if 'w' not in e: continue
        h = head(e['w'].split('/')[0]).strip(' .!?-')
        if ' ' in h or not h: continue
        if e.get('kind') == 'p': continue
        f = e.get('fq1', e.get('fq'))
        if isinstance(f, (int, float)) and f > 0:
            k = fold(h); single[k] = max(single.get(k, 0), f)
def look(t):
    for c in (t, t+'n', t+'en', t[:-1]+'en' if t.endswith('t') else '', t[:-2]+'en' if t.endswith(('st','te')) else '', t[:-1] if t.endswith(('e','s','n')) else '', t[:-2] if t.endswith(('en','er','es','em')) else ''):
        if c and c in single: return single[c]
    return None
changed = unknown = 0
for L, a in V.items():
    lvl_min = min((e.get('fq1', e['fq']) for e in a if 'w' in e and ' ' not in head(e['w']) and isinstance(e.get('fq'), (int, float)) and e.get('fq1', e['fq']) > 0), default=3.0)
    for e in a:
        if 'w' not in e: continue
        h = head(e['w'])
        if ' ' not in h.strip() and e.get('kind') != 'p': continue
        if 'fq' not in e: continue  # no wordfreq value (e.g. abbreviations "EG / OG"): leave unranked
        orig = e.get('fq1', e['fq'])
        toks = [fold(t) for t in re.findall(r"[A-Za-zÄÖÜäöüß]+", h) if fold(t) not in {fold(s) for s in STOP} and len(t) > 1]
        vals = [v for v in (look(t) for t in toks) if v]
        if not toks:  # only function words ("Und dir?", "Wer sind Sie?"): use them
            vals = [v for v in (look(fold(t)) for t in re.findall(r"[A-Za-zÄÖÜäöüß]+", h)) if v]
        new = round(min(vals), 2) if vals else round(min(orig, lvl_min), 2)
        if not vals: unknown += 1
        if new != e['fq'] or 'fq1' not in e:
            e['fq1'] = orig; e['fq'] = new; changed += 1
json.dump(V, open(p, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print(f'{changed} multi-word entries re-scored, {unknown} with no known content word', file=sys.stderr)
