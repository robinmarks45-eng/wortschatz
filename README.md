# Wortschatz A1–B2

German vocabulary app (offline PWA): 7,550 words and phrases A1–B2 + clinic/FSP, FSRS spaced repetition,
drills, speaking, FSP trainer — and from v7 a Myanmar meaning layer, a Reader, a Listening section and
frequency bands. Wortschatz is the main daily-life app; Miteinander A1 stays the course app.

## What v7 adds

| Area | What it does |
|---|---|
| **Myanmar meanings** | `data/my.json` gives all 7,550 entries a Myanmar meaning and a Myanmar translation of every example sentence (8,862) (Settings → *Meaning language*: မြန်မာ / English, မြန်မာ only, English only). |
| **Frequency bands** | Every word gets band 1–5 (top 1,000 / 2,000 / 3,000 / 5,000 / rest) by its wordfreq Zipf value (`fq`), ranked inside this app's word list. Phrases get the Zipf value of their rarest content word (`tools/fix_phrase_fq.py`; the old first-word value is kept as `fq1`). Today → *Next most frequent words* teaches across levels in that order. Progress shows learned words per band. |
| **Reader** | Paste any German text (letter, work message, news). Words are coloured: learned / learning / in the app but not started / not in the app; coverage %, reading time, sentence audio, reading-speed timer, tap a word for meaning and forms, one tap to learn the new words of the text. Texts are saved on the device only. *Sentences you almost know* picks example sentences with exactly one unlearned word. |
| **Listening** | Numbers & times (21–99, prices, everyday and official times, dates, phone numbers → type digits) · sentence dictation with word-level diff (ae/oe/ue/ss accepted, capital letters flagged separately) · shadowing with recording (model + own voice back to back, 0.7 → 0.85 → 1.0×) · sound pairs for Myanmar speakers (ü/u/i, ö/o/e, long/short, ch/sch, z/s, r/l, b/p, d/t, g/k). |
| **Skills** | Progress shows listening, dictation and shadowing results separately. |
| **Import from Wortschatz Daily** | Settings → *Import Daily backup*: Known/Studied/Weak marks become FSRS states on the same words (never overwrites existing progress), notes are copied. |

## What v7.3.1 fixes (search)

| Area | What it does |
|---|---|
| **Search ranks headwords first** | Exact German word → word starting with the query → word inside a compound → English/Myanmar meaning → plural, forms, topic. Example sentences are searched only when nothing else matches (the count line then says *found only in example sentences*). Before, every word whose example contained the query matched, in study order, so `arm` listed *um, vier, bekommen …* before *der Arm*. |
| **All levels while searching** | Typing a query searches A1–MED and your own words; the level tag shows where a hit lives. Before, only the open level was searched unless *all levels* was ticked, so *Haus* could not be found from B2. |
| **English and Myanmar both** | Meanings are searched in both languages whatever the gloss setting. |
| **Spelling** | `ss` finds `ß` (strasse → Straße, gross → groß) but `essen` no longer finds *schließen*; `ae/oe/ue` find ä/ö/ü; leading *to / a / the* is ignored (`to eat`). |
| **Missing verbs** | essen, leben, kosten, fernsehen, nutzen (`v731-*`) were missing because the noun with the same spelling (das Essen …) had swallowed them; *der Nutzen* had the verb's Myanmar meaning. |

## What v7.3 adds

| Area | What it does |
|---|---|
| **205 new entries** (ids `v73-*`) | Gaps from a coverage review, checked against the data first (about 260 suggested words were already in the app and were not added again): B2 connectors and verbs, work and nursing, authorities, bank and insurance, idioms, digital life, organs and symptoms, flat, emergency, children/school, traffic, consumer rights, winter, letter phrases, conversation reactions and 20 abbreviations (z. B., bzw., ggf., MwSt., AU, m/w/d, ÖPNV, OP, ZNA, PDL, RR, i. v. …). `fq` from wordfreq 3.1 (rarest word for multi-word terms); none where wordfreq has no value or the abbreviation is ambiguous (AU, m/w/d, EG / OG, RR). Myanmar: from the sibling apps where they have the word, otherwise drafted (`data/my-draft.tsv`). |
| **Confusing pairs** | Usage notes (`n`) on kennen/wissen, können/dürfen, müssen, legen/liegen, stellen/stehen, sich setzen/sitzen, hängen, machen/tun, bringen/nehmen/holen, leihen/ausleihen, mieten/vermieten, an-/ausziehen, sich erinnern, fragen/bitten (`data/fixes.tsv`). |
| **Missing senses** | der Widerspruch = formal objection, die Tafel = food bank, die Entschuldigung = school absence note, sich an-/abmelden = log in/out, denn as a particle, Genau!, der Mutterschutz, mieten/vermieten (Myanmar now shows the direction), a clearer example for taub. |

## What v7.2 adds

| Area | What it does |
|---|---|
| **All examples in Myanmar** | The 1,972 second and later examples that were English-only now have a Myanmar draft (`data/my-draft-x.tsv`). |
| **Myanmar style pass** | `tools/lint_my.py` checks the Myanmar layer: grammar words leaking into meanings, Latin-script leftovers, mixed ကျွန်တော်/ကျွန်မ or ခင်ဗျား/မင်း in one sentence, slash forms, known misspellings, over-long meanings, spaces, duplicates. About 420 draft lines were fixed; grammar remarks moved from the Myanmar meaning to the English note field `n`. `tests/data_check.py` runs the lint. |
| **Review overrides** | `data/my-fixes.tsv` (id, field `m`/`x0`/`x1`…, value, status, note) wins over every source; about 60 rows fix wrong senses that came from the sibling apps (e.g. *die Schicht*, *die Leiter*, *recht*). |
| **Review Myanmar** | Settings → *Review Myanmar*: meaning and every example translation, most frequent words first; OK / Unnatural / Needs context / Fix; *Export TSV* writes rows in the `my-fixes.tsv` format. Stored under `wsAB:myreview`. |
| **63 new entries** | Residence, registration, tax, flat, rubbish, work and bank words for life in Germany (Aufenthaltserlaubnis, Fiktionsbescheinigung, Kaltmiete/Warmmiete, Nebenkostenabrechnung, Zählerstand, Dienstplan, Lohnabrechnung, Zuzahlung, Verwendungszweck …) plus the senses that were missing: *die Schicht* = shift, *das Rezept* = prescription, *einnehmen*/*absetzen* = take/stop medication, *der Blutdruck*, *nüchtern*. Ids `v72-*`; `fq` from wordfreq (the rarest word for multi-word terms; none where wordfreq has no value). |
| **Glossary** | `data/my-glossary.tsv`: standard grammar terms (ပုလ္လိင် / ဣတ္ထိလိင် / နပုလ္လိင် …) and the translation conventions used in the app. |

Already in the app before v7 (and still there): FSRS scheduler with target retention and daily goal,
listen → meaning cards, typing answers, article/plural/verb/case/adjective/word-order drills, speaking with
speech recognition (Chrome/Android), word dictation, phrase cloze practice, FSP trainer, grammar compass, notes,
own word lists, backup.

## Files

```
index.html          app shell + boot loader (APP_V)
css/app.css
js/app.js           original app (exposes window.WS)
js/plus.js          v7 features + Review Myanmar (window.WSP)
data/vocab.json     vocabulary (was inline in index.html)
data/remap.json     id remaps for old progress
data/my.json        Myanmar layer, built by tools/build_my.py
data/my-draft.tsv   Myanmar meanings + example-1 translations drafted for this app (not yet native-checked)
data/my-draft-x.tsv translations of examples 2, 3 … (id, example index, Myanmar)
data/my-fixes.tsv   review corrections to the Myanmar layer; win over every source
data/my-glossary.tsv grammar terms and translation conventions
data/fixes.tsv      corrections to English glosses, lemmas and examples (id, field, value)
sw.js               service worker
tools/build_my.py   rebuild data/my.json from the sibling repos
tools/apply_gloss_fixes.py  apply data/fixes.tsv to data/vocab.json (idempotent)
tools/fix_phrase_fq.py      phrase fq = Zipf of rarest content word
tools/lint_my.py    Myanmar style checks (draft files; --all = whole my.json; --summary)
tools/list_missing_x.py  examples that still lack a Myanmar translation
tools/build_single.py   one-file HTML for the Android/iOS wrappers
tests/smoke.mjs     browser smoke test (Playwright)
tests/data_check.py data consistency
```

## Release checklist

1. Change content → `python3 tools/apply_gloss_fixes.py`, then `python3 tools/build_my.py --daily ../wortschatz-daily/lessons --mit ../miteinander-a1/words.json --dia ../deutsch-im-alltag-und-beruf/data/vocab --draft data/my-draft.tsv` (it also reads `data/my-draft-x.tsv` and `data/my-fixes.tsv`), then `python3 tools/lint_my.py --all`
2. Bump `APP_V` in `index.html` **and** `VERSION` in `sw.js` (same value) — new URLs, so phones get the update.
3. `python3 tests/data_check.py` and `python3 -m http.server 8765` + `node tests/smoke.mjs http://127.0.0.1:8765/`

Progress is stored under the same `wsAB:*` keys as before, so existing progress survives the update.

## Myanmar meanings: where they come from

| Source | Entries |
|---|---|
| Wortschatz Daily lessons | 1,016 |
| Miteinander A1 app | 794 |
| Deutsch im Alltag und Beruf app | 2,031 |
| Drafted for this app (`data/my-draft.tsv`) | 3,452 |
| Review fixes (`data/my-fixes.tsv`) | 52 |

Matching is by headword; sources with English must share an English word with the entry, and articles must
match (so *der/die Jugendliche* and *Schicht = shift / layer* are not mixed up). 157 matches were skipped for
that reason and drafted instead. All 8,862 example sentences (6,868 entries) have a Myanmar translation:
example 1 mostly drafted (6,579), the rest from the sources; later examples drafted in v7.2 (1,972).

v7.1 also corrected 430 fields in `data/fixes.tsv`: wrong or misleading English glosses (e.g. *die Bar*),
typos in examples, dated or unsuitable example sentences, missing region labels, a few wrong lemmas, and
feminine examples for the `-f` entries. 28 daily-life words were added (Bürgeramt, Ausländerbehörde,
Kontoauszug, Krankmeldung, Pfand …; ids `v71-*`, fq from the Deutsch im Alltag Zipf values).
None of the Myanmar text has been checked by a native speaker.
