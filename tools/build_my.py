#!/usr/bin/env python3
"""Build data/my.json: Myanmar meanings + example translations for vocab.json entries.

Sources (paths given as arguments, all optional):
  --daily  DIR   wortschatz-daily/lessons      (mm, example, translation)
  --mit    FILE  miteinander-a1/words.json      (my, ex, exmy, en)
  --dia    DIR   deutsch-im-alltag-und-beruf/data/vocab (meaning_my, example_*, meaning_en)
  --draft  FILE  data/my-draft.tsv (id <TAB> Myanmar meaning [<TAB> Myanmar translation of example 1])
                 written for this app, AI-drafted; empty columns are allowed
  --draftx FILE  data/my-draft-x.tsv (id <TAB> example index <TAB> Myanmar translation), for the
                 second and later examples (index 1, 2 …); index 0 is allowed when the draft has none
  --fixes  FILE  data/my-fixes.tsv (id <TAB> field <TAB> value [<TAB> status <TAB> note]), field m or
                 x0, x1 …; corrections from review. They win over every source (source code r).
                 Default: data/my-fixes.tsv if it exists. Rows with an empty value are ignored.

Matching is by article-stripped lemma. For sources with an English meaning the
English must share a content word with the entry's English gloss, so a nursing
sense ("Schicht = shift") is not pasted onto a different sense ("Schicht = layer").
Output per id: {"m": meaning, "s": source code, "x": {exampleIndex: translation}, "xa": [de, my] extra example}
Source codes: d daily, m miteinander, n deutsch-im-alltag, c draft, r review fix.
Example translations from the sibling apps win over drafts; review fixes win over everything.
"""
import argparse, glob, json, os, re, sys

STOP = set('to the a an of be in on at for with and or sb sth something someone one oneself up out off by from as is are it its'.split())

def key(w):
    w = (w or '').strip().lower()
    w = re.sub(r'^(der|die|das)\s+', '', w)
    w = re.sub(r'\s*\(.*?\)', '', w)
    w = w.replace('…', '').replace('...', '').strip(' .!?,;:')
    return re.sub(r'\s+', ' ', w)

def art(w):
    m = re.match(r'\s*(der|die|das)\s', (w or '').lower())
    return m.group(1) if m else None

def toks(en):
    return {t for t in re.findall(r"[a-z]+", (en or '').lower()) if t not in STOP and len(t) > 2}

def sent(s):
    return re.sub(r'\s+', ' ', (s or '').strip())

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--vocab', default='data/vocab.json')
    ap.add_argument('--out', default='data/my.json')
    ap.add_argument('--daily'); ap.add_argument('--mit'); ap.add_argument('--dia'); ap.add_argument('--draft')
    ap.add_argument('--draftx', default='data/my-draft-x.tsv'); ap.add_argument('--fixes', default='data/my-fixes.tsv')
    a = ap.parse_args()
    V = json.load(open(a.vocab, encoding='utf8'))
    entries = [e for lv, arr in V.items() for e in arr if 'w' in e]

    src = []  # list of (code, key, meaning_my, en or None, [(de, my)])
    if a.daily:
        for p in sorted(glob.glob(os.path.join(a.daily, 'day*.json'))):
            for w in json.load(open(p, encoding='utf8'))['words']:
                ex = [(w.get('example'), w.get('translation'))]
                for k in ('patientGerman', 'clinicalGerman'):
                    pass  # no Myanmar translation for these lines in the source
                src.append(('d', key(w['de']), w.get('mm'), None, ex, art(w['de'])))
    if a.mit:
        for w in json.load(open(a.mit, encoding='utf8'))['words']:
            src.append(('m', key(w['de']), w.get('my'), w.get('en'), [(w.get('ex'), w.get('exmy'))], art(w['de'])))
    if a.dia:
        for p in sorted(glob.glob(os.path.join(a.dia, '*.json'))):
            for w in json.load(open(p, encoding='utf8')):
                src.append(('n', key(w['de']), w.get('meaning_my'), w.get('meaning_en'), [(w.get('example_de'), w.get('example_my'))], art(w['de'])))
    by = {}
    for s in src:
        if s[2]:
            by.setdefault(s[1], []).append(s)
    draft, draftx = {}, {}
    if a.draft and os.path.exists(a.draft):
        for line in open(a.draft, encoding='utf8'):
            if '\t' in line and not line.startswith('#'):
                cols = line.rstrip('\n').split('\t')
                i = cols[0].strip()
                if len(cols) > 1 and cols[1].strip(): draft[i] = cols[1].strip()
                if len(cols) > 2 and cols[2].strip(): draftx[i] = cols[2].strip()

    draftxx = {}
    if a.draftx and os.path.exists(a.draftx):
        for line in open(a.draftx, encoding='utf8'):
            if '\t' in line and not line.startswith('#'):
                cols = line.rstrip('\n').split('\t')
                if len(cols) > 2 and cols[2].strip(): draftxx[(cols[0].strip(), cols[1].strip())] = cols[2].strip()
    fixes = {}
    if a.fixes and os.path.exists(a.fixes):
        for line in open(a.fixes, encoding='utf8'):
            if '\t' in line and not line.startswith('#'):
                cols = line.rstrip('\n').split('\t')
                if len(cols) > 2 and cols[2].strip() and re.fullmatch(r'm|x\d+', cols[1].strip()):
                    fixes.setdefault(cols[0].strip(), {})[cols[1].strip()] = cols[2].strip()

    # every German example sentence with a Myanmar translation, from any source
    exmap = {}
    for s in src:
        for de, my in s[4]:
            if de and my: exmap.setdefault(sent(de), my)

    out, stats = {}, {'d': 0, 'm': 0, 'n': 0, 'draft': 0, 'skip_sense': 0, 'ex': 0}
    for e in entries:
        k = key(e['w']); best = None
        for s in by.get(k, []):
            if s[3] is not None and not (toks(s[3]) & toks(e.get('e'))):
                continue
            ea = e.get('a') or art(e['w'])
            if s[5] and ea and s[5] != ea and not e.get('kind'):
                continue
            if best is None or 'dmn'.index(s[0]) < 'dmn'.index(best[0]):
                best = s
        if best is None and by.get(k): stats['skip_sense'] += 1
        rec = {}
        if best:
            rec = {'m': best[2].strip(), 's': best[0]}; stats[best[0]] += 1
        elif e['id'] in draft:
            rec = {'m': draft[e['id']], 's': 'c'}; stats['draft'] += 1
        xm = {}
        for i, x in enumerate(e.get('x') or []):
            t = exmap.get(sent(x[0]))
            if t: xm[str(i)] = t
        if '0' not in xm and e['id'] in draftx and e.get('x'):
            xm['0'] = draftx[e['id']]; stats['draftx'] = stats.get('draftx', 0) + 1
        for i in range(len(e.get('x') or [])):
            if str(i) not in xm and (e['id'], str(i)) in draftxx:
                xm[str(i)] = draftxx[(e['id'], str(i))]; stats['draftx2'] = stats.get('draftx2', 0) + 1
        for f, v in fixes.get(e['id'], {}).items():
            if f == 'm': rec['m'] = v; rec['s'] = 'r'
            elif int(f[1:]) < len(e.get('x') or []): xm[f[1:]] = v
            else: continue
            stats['fix'] = stats.get('fix', 0) + 1
        if xm: rec['x'] = xm; stats['ex'] += len(xm)
        if best and not (e.get('x')):
            de, my = best[4][0]
            if de and my: rec['xa'] = [de, my]
        if rec: out[e['id']] = rec
    json.dump(out, open(a.out, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'), sort_keys=True)
    print(len(entries), 'entries,', len(out), 'with Myanmar data', stats, file=sys.stderr)

if __name__ == '__main__':
    main()
