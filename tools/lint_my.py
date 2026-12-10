#!/usr/bin/env python3
"""Lint the Myanmar layer: python3 tools/lint_my.py [--all] [--summary]

Checks data/my-draft.tsv (meaning + example-1 translation), data/my-draft-x.tsv
(later examples), data/my-fixes.tsv (review corrections) and, with --all, every text in the built data/my.json (also the
lines that come from the sibling apps).
Output: id <TAB> field (m, x0, x1 …) <TAB> rule <TAB> current value.  Exit 1 if anything is reported.

Rules
  empty-x0     entry has an example but no Myanmar translation of example 1 in my.json
  grammar      grammar metadata inside a Myanmar meaning (article, Dativ, →, der-noun …);
               it belongs in the English note field n (data/fixes.tsv)
  latin        Latin-script word not in ALLOW and not a name in the German example
  mixed-1p     ကျွန်တော် and ကျွန်မ in the same translation
  slash        slash forms such as ကျွန်တော်/ကျွန်မ in a translation
  mixed-2p     ခင်ဗျား and မင်း in the same sentence
  spelling     known non-standard spellings (SPELL)
  long         meaning longer than LONG code points for a word (not a phrase, kind p)
  space        double spaces, space before ။ or ၊, leading/trailing spaces
  dup          duplicate id in a draft file
"""
import json, re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent

# German terms Myanmar people in Germany use untranslated, abbreviations, units, brands
ALLOW = set('''Termin Anmeldung Ausbildung Bürgeramt Kita Krankenkasse Hausarzt Praxis Amt Jobcenter ICE IC
E-Mail App WLAN PIN TAN IBAN BIC CD DVD Euro Cent EU USA UK OK SMS PDF FSP Approbation Kenntnisprüfung
Fachsprachprüfung Schufa Deutschlandticket ELSTER Girocard EC km kg cm mm ml mg Uhr Dr Herr Frau
Dativ Akkusativ Nominativ Genitiv Perfekt Präteritum Konjunktiv Partizip DB S-Bahn U-Bahn
Bahn Pfand Minijob BAföG GmbH AG KFZ TÜV ADAC DHL WhatsApp Google YouTube Facebook Instagram Wi-Fi
WG eAU AU HIV CT MRT EKG OP ICU COVID pH GPS'''.split())
# usage markers that tell senses apart: "(sich) …", "(auf + Akk) …"
USAGE = set('sich Akk Dat sep insep jdn jdm etw auf um für an mit von zu über nach in aus bei gegen vor'.split())
SPELL = {
    'မိန်းလိုင်': 'ဣတ္ထိလိင်', 'နပုံလိုင်': 'နပုလ္လိင်', 'ယောက်ျားလိုင်': 'ပုလ္လိင်',
    'အဲ့လို': 'အဲဒီလို', 'အဲ့ဒါ': 'အဲဒါ', 'အဲ့ဒီ': 'အဲဒီ', 'ဆောရီး': 'တောင်းပန်ပါတယ်',
    'ပြဋ္ဌာန်း article': '(grammar term, move to n)',
}
GRAMMAR = re.compile(r'reflexive|pronoun|article|Dativ|Akkusativ|Nominativ|Genitiv|→|-noun|\((der|die|das|es)\b|\b(der|die|das)\s*=', re.I)
# entries that ARE grammar terms (der Dativ, der Umlaut …) may name them
TERM = re.compile(r'\b(case|tense|pronoun|preposition|article|umlaut|participle|negation|superlative|comparative|conjugation|declension|mood)\b', re.I)
LONG = 90   # code points; Myanmar syllables take 2–4 code points each
LATIN = re.compile(r"[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß\-']*")

def load_draft(p, cols):
    out, dups = {}, []
    if not p.exists(): return out, dups
    for n, line in enumerate(open(p, encoding='utf8'), 1):
        if line.startswith('#') or '\t' not in line: continue
        c = line.rstrip('\n').split('\t')
        k = tuple(c[:cols])
        if k in out: dups.append(k)
        out[k] = c[cols:]
    return out, dups

def main():
    allm = '--all' in sys.argv
    V = json.load(open(root / 'data/vocab.json', encoding='utf8'))
    M = json.load(open(root / 'data/my.json', encoding='utf8'))
    E = {e['id']: dict(e, lv=lv) for lv, a in V.items() for e in a if 'w' in e}
    rep = []
    def names(e):
        # German words of the entry and its examples, and capitalised names that also
        # stand in the English example (James Bond, Cape Town)
        s = ' '.join([e['w']] + [x[0] for x in (e.get('x') or [])])
        en = ' '.join(x[1] for x in (e.get('x') or []) if len(x) > 1)
        return set(LATIN.findall(s)) | {w for w in LATIN.findall(en) if w[0].isupper()}
    def clinical(e):
        # Myanmar doctors learned medicine in English: English terms in clinic entries are kept
        return e.get('lv') == 'MED' or e.get('role') == 'clinical'
    def check(i, field, text, meaning):
        e = E.get(i, {})
        if not text: return
        if meaning and GRAMMAR.search(text) and not TERM.search(e.get('e') or ''): rep.append((i, field, 'grammar', text))
        if not meaning and re.search(r'ကျွန်တော်/ကျွန်မ|ကျွန်မ/ကျွန်တော်|ခင်ဗျား/ရှင်|ခင်ဗျား/မင်း|မင်း/ခင်ဗျား', text): rep.append((i, field, 'slash', text))
        if not meaning and 'ကျွန်တော်' in text and 'ကျွန်မ' in text: rep.append((i, field, 'mixed-1p', text))
        for s in re.split(r'[။?!]', text):
            if 'ခင်ဗျား' in s and re.search(r'(^|\s)မင်း', s): rep.append((i, field, 'mixed-2p', text)); break
        for bad in SPELL:
            if bad in text: rep.append((i, field, 'spelling', f'{bad} → {SPELL[bad]}: {text}'))
        ok = ALLOW | names(e)
        de = [w.lower() for w in names(e)]
        bare = re.sub(r'[“„"«‚‘][^”“"»‘’]*[”“"»‘’]', ' ', text)  # quoted German is fine
        def fine(w):
            if len(w) == 1 or w in USAGE or w in ok or w.strip('-') in ok: return True
            if len(w) <= 5 and w.upper() == w: return True          # abbreviations: GDP, VAT, ABS
            lw = w.lower()                                           # Sallys, Kiefern, Weihnachtsoratorium
            return len(lw) >= 3 and any(d.startswith(lw) or (len(lw) >= 5 and lw in d) for d in de)
        lat = [w for w in LATIN.findall(bare) if not fine(w)]
        if lat and not clinical(e): rep.append((i, field, 'latin', f'{",".join(lat)}: {text}'))
        if meaning and e.get('kind') != 'p' and len(text) > LONG: rep.append((i, field, 'long', text))
        if re.search(r'  |\s[။၊]|^\s|\s$', text): rep.append((i, field, 'space', text))

    d, dups = load_draft(root / 'data/my-draft.tsv', 1)
    rep += [(k[0], 'm', 'dup', 'my-draft.tsv') for k in dups]
    dx, dupx = load_draft(root / 'data/my-draft-x.tsv', 2)
    rep += [(k[0], 'x' + k[1], 'dup', 'my-draft-x.tsv') for k in dupx]
    if allm:
        for i, r in M.items():
            check(i, 'm', r.get('m'), True)
            for j, t in (r.get('x') or {}).items(): check(i, 'x' + j, t, False)
    else:
        for (i,), c in d.items():
            if len(c) > 0: check(i, 'm', c[0].strip(), True)
            if len(c) > 1: check(i, 'x0', c[1].strip(), False)
        for (i, j), c in dx.items():
            if c: check(i, 'x' + j, c[0].strip(), False)
        fx, dupf = load_draft(root / 'data/my-fixes.tsv', 2)
        for (i, f), c in fx.items():
            if c and c[0].strip(): check(i, f, c[0].strip(), f == 'm')
    for i, e in E.items():
        if e.get('x') and '0' not in (M.get(i, {}).get('x') or {}): rep.append((i, 'x0', 'empty-x0', e['x'][0][0]))
    if '--summary' in sys.argv:
        from collections import Counter
        print(dict(Counter(r[2] for r in rep)))
    else:
        for r in rep: print('\t'.join(r))
    sys.exit(1 if rep else 0)

if __name__ == '__main__':
    main()
