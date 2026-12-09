# Wortschatz A1–B2

German vocabulary app (offline PWA): 7,254 words and phrases A1–B2 + clinic/FSP, FSRS spaced repetition,
drills, speaking, FSP trainer — and from v7 a Myanmar meaning layer, a Reader, a Listening section and
frequency bands. Wortschatz is the main daily-life app; Miteinander A1 stays the course app.

## What v7 adds

| Area | What it does |
|---|---|
| **Myanmar meanings** | `data/my.json` gives 4,760 of 7,254 entries a Myanmar meaning (Settings → *Meaning language*: မြန်မာ / English, မြန်မာ only, English only). Entries without one show English. |
| **Frequency bands** | Every word gets band 1–5 (top 1,000 / 2,000 / 3,000 / 5,000 / rest) by its wordfreq Zipf value (`fq`), ranked inside this app's word list. Phrases get the band of their rarest content word. Today → *Next most frequent words* teaches across levels in that order. Progress shows learned words per band. |
| **Reader** | Paste any German text (letter, work message, news). Words are coloured: learned / learning / in the app but not started / not in the app; coverage %, reading time, sentence audio, reading-speed timer, tap a word for meaning and forms, one tap to learn the new words of the text. Texts are saved on the device only. *Sentences you almost know* picks example sentences with exactly one unlearned word. |
| **Listening** | Numbers & times (21–99, prices, everyday and official times, dates, phone numbers → type digits) · sentence dictation with word-level diff (ae/oe/ue/ss accepted, capital letters flagged separately) · shadowing with recording (model + own voice back to back, 0.7 → 0.85 → 1.0×) · sound pairs for Myanmar speakers (ü/u/i, ö/o/e, long/short, ch/sch, z/s, r/l, b/p, d/t, g/k). |
| **Skills** | Progress shows listening, dictation and shadowing results separately. |
| **Import from Wortschatz Daily** | Settings → *Import Daily backup*: Known/Studied/Weak marks become FSRS states on the same words (never overwrites existing progress), notes are copied. |

Already in the app before v7 (and still there): FSRS scheduler with target retention and daily goal,
listen → meaning cards, typing answers, article/plural/verb/case/adjective/word-order drills, speaking with
speech recognition (Chrome/Android), word dictation, phrase cloze practice, FSP trainer, grammar compass, notes,
own word lists, backup.

## Files

```
index.html          app shell + boot loader (APP_V)
css/app.css
js/app.js           original app (exposes window.WS)
js/plus.js          v7 features (window.WSP)
data/vocab.json     vocabulary (was inline in index.html)
data/remap.json     id remaps for old progress
data/my.json        Myanmar layer, built by tools/build_my.py
data/my-draft.tsv   Myanmar meanings drafted for this app (not yet native-checked)
sw.js               service worker
tools/build_my.py   rebuild data/my.json from the sibling repos
tools/build_single.py   one-file HTML for the Android/iOS wrappers
tests/smoke.mjs     browser smoke test (Playwright)
tests/data_check.py data consistency
```

## Release checklist

1. Change content → `python3 tools/build_my.py --daily ../wortschatz-daily/lessons --mit ../miteinander-a1/words.json --dia ../deutsch-im-alltag-und-beruf/data/vocab --draft data/my-draft.tsv`
2. Bump `APP_V` in `index.html` **and** `VERSION` in `sw.js` (same value) — new URLs, so phones get the update.
3. `python3 tests/data_check.py` and `python3 -m http.server 8765` + `node tests/smoke.mjs http://127.0.0.1:8765/`

Progress is stored under the same `wsAB:*` keys as before, so existing progress survives the update.

## Myanmar meanings: where they come from

| Source | Entries |
|---|---|
| Wortschatz Daily lessons | 1,014 |
| Miteinander A1 app | 779 |
| Deutsch im Alltag und Beruf app | 2,004 |
| Drafted for this app (A1, A2, Clinic gaps) | 963 |

Matching is by headword; sources with English must share an English word with the entry, and articles must
match (so *der/die Jugendliche* and *Schicht = shift / layer* are not mixed up). 189 matches were skipped for
that reason. Still English-only: about 2,500 B1/B2 entries; most example sentences have no Myanmar translation yet.
None of the Myanmar text has been checked by a native speaker.
