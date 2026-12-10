// Browser smoke test: node tests/smoke.mjs http://127.0.0.1:8765/
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
let chromium;
try { ({ chromium } = await import('playwright')); }
catch { const req = createRequire(execSync('npm root -g').toString().trim() + '/'); ({ chromium } = req('playwright')); }
const base = process.argv[2] || 'http://127.0.0.1:8765/';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
let pass = 0, fail = 0;
const ok = (c, msg) => { if (c) { pass++; } else { fail++; console.log('FAIL', msg); } };
await page.goto(base, { waitUntil: 'load' });
await page.waitForFunction(() => window.WSP && window.WS, null, { timeout: 30000 });
const n = await page.evaluate(() => Object.keys(WS.BYID).length);
ok(n > 7000, 'entries loaded ' + n);
// Myanmar gloss applied in default "both" mode
const g = await page.evaluate(() => { const r = Object.values(WS.BYID).find(r => r.my); return [r.e, r.my, r._e]; });
ok(g[0].startsWith(g[1]) && g[0].includes(g[2]), 'gloss both: ' + g[0]);
await page.evaluate(() => { WS.setS('gloss', 'en'); WS.applySettings(); });
const g2 = await page.evaluate(() => { const r = Object.values(WS.BYID).find(r => r.my); return r.e === r._e; });
ok(g2, 'gloss en restores English');
await page.evaluate(() => { WS.setS('gloss', 'both'); WS.applySettings(); });
// Today extra panel
ok(await page.locator('#plusToday').count() === 1, 'today panel');
// numbers
const t = await page.evaluate(() => { const T = WSP._t; return [T.num(21), T.num(97), T.num(1234), T.num(100), T.num(71)]; });
ok(t.join('|') === 'einundzwanzig|siebenundneunzig|eintausendzweihundertvierunddreißig|einhundert|einundsiebzig', 'num words ' + t);
const nk = await page.evaluate(() => { const T = WSP._t; const r = [];
  r.push(T.numOK({ ans: '4,50' }, '4,50'), T.numOK({ ans: '07:45' }, '7:45'), T.numOK({ ans: '17.3.' }, '17.3'), T.numOK({ ans: '17.3.' }, '17.3.'), !T.numOK({ ans: '43' }, '34'));
  return r; });
ok(nk.every(Boolean), 'numOK ' + nk);
// diff
const d = await page.evaluate(() => WSP._t.diffWords('Ich möchte einen Termin vereinbaren.', 'ich moechte einen termin vereinbaren'));
ok(d.errs === 0 && d.caps === 2, 'diff fair ' + JSON.stringify([d.errs, d.caps]));
const d2 = await page.evaluate(() => WSP._t.diffWords('Ich warte auf den Bus.', 'Ich warte den Bus'));
ok(d2.errs === 1, 'diff missing word');
// lookup forms
const lk = await page.evaluate(() => ['geht', 'Kinder', 'Kinderarzt', 'schönen', 'ging', 'Wohnungen'].map(w => { const l = WSP._t.lookup(w); return l ? Object.getPrototypeOf(l[0]) === Object.prototype ? l[0].w : Object.getPrototypeOf(l[0]).w : null; }));
console.log('lookup', lk);
ok(lk.filter(Boolean).length >= 5, 'lookup forms');
// bands
const b = await page.evaluate(() => { const c = {}; for (const r of Object.values(WS.BYID)) c[r.band || 0] = (c[r.band || 0] || 0) + 1; return c; });
console.log('bands', JSON.stringify(b)); ok(b[1] >= 900, 'band 1 size');
// Reader UI
await page.evaluate(() => { WS.UI.tab = 'reader'; WS.renderTabs(); });
await page.fill('#rdIn', 'Ich möchte einen Termin beim Arzt vereinbaren. Am Montag habe ich leider keine Zeit, aber am Dienstag geht es.');
await page.click('#rdGo');
const tk = await page.locator('.rd-text .tk').count(); ok(tk === 19, 'reader tokens ' + tk);
await page.locator('.rd-text .tk').nth(3).click();
ok(await page.locator('#rdPop .panel').count() === 1, 'reader popup');
// Listening: numbers
await page.evaluate(() => { WS.UI.tab = 'listen'; WS.renderTabs(); });
await page.click('[data-lm="numbers"]'); await page.click('#nGo');
const ans = await page.evaluate(() => 'x'); await page.fill('#nA', '12'); await page.click('#nC');
ok(await page.locator('#nN').count() === 1, 'numbers check flow');
await page.click('[data-lm="dict"]'); await page.click('#dGo2');
await page.fill('#dA', 'test'); await page.click('#dC'); ok(await page.locator('.diff').count() === 1, 'dictation flow');
await page.click('[data-lm="pairs"]'); await page.click('#mpGo'); await page.locator('[data-c]').first().click(); ok(await page.locator('#mpN').count() === 1, 'pairs flow');
await page.click('[data-lm="shadow"]'); await page.click('#shGo'); ok(await page.locator('#shR').count() === 1, 'shadow screen');
// Progress
await page.evaluate(() => { WS.UI.tab = 'progress'; WS.renderTabs(); });
await page.waitForTimeout(100); ok(await page.locator('#plusProg .band-row').count() === 5, 'progress bands');
// Daily import
const imp = await page.evaluate(() => { const before = Object.keys(WS.Store.get('srs-A1').c).length;
  WSP._t.importDaily({ words: { a: { de: 'gehen' }, b: { de: 'der Tisch' }, c: { de: 'xyzunknown' } }, progress: { a: { status: 'known', reps: 2 }, b: { status: 'weak' }, c: { status: 'known' } }, notes: { a: 'meine Notiz' } });
  return [before, Object.keys(WS.Store.get('srs-A1').c).length]; });
ok(imp[1] - imp[0] === 2, 'daily import ' + imp);
// Review Myanmar (v7.2)
await page.click('#openSettings'); await page.click('#bMyReview');
ok(await page.locator('#myReview').isVisible(), 'review modal open');
ok(await page.locator('#mrArea [data-f="m"]').count() === 1, 'review meaning row');
await page.locator('#mrArea [data-f="m"] [data-s="ok"]').click();
await page.locator('#mrArea [data-f="x0"] [data-s="fix"]').click();
await page.fill('#mrArea [data-f="x0"] [data-v]', 'စမ်းသပ်ချက်');
await page.locator('#mrArea [data-f="x0"] [data-save]').click();
const tsv = await page.evaluate(() => WSP._t.mrTSV());
ok(/\tm\t\tok\t/.test(tsv) && /\tx0\tစမ်းသပ်ချက်\tfix\t/.test(tsv), 'review TSV rows');
await page.click('#mrNext'); await page.click('#mrClose');
// cards session with Myanmar meaning on the back
await page.evaluate(() => { WS.UI.tab = 'cards'; WS.renderTabs(); });
await page.evaluate(() => WS.startSession({ queue: [Object.values(WS.BYID).find(r => r.my && r.L === 'A1')] }));
await page.click('#cFlip'); const back = await page.locator('#back').innerText(); ok(/[က-႟]/.test(back), 'Myanmar on card back');
// search (v7.3.1 regression): headword first, all levels, examples only as fallback
await page.evaluate(() => { WS.UI.tab = 'words'; WS.UI.lv = 'B2'; WS.renderAll(); });
const srch = async q => { await page.fill('#q', q); await page.waitForTimeout(150);
  return page.evaluate(() => [...document.querySelectorAll('#list .row .w')].map(x => x.textContent.trim())); };
const firstIs = async (q, w) => { const l = await srch(q); ok(l[0] === w, `search "${q}" → ${l[0]} (want ${w})`); return l; };
await firstIs('Haus', 'das Haus');          // A1 word found while B2 is open
await firstIs('arm', 'der Arm');            // not "warm"/"Darm" from examples first
await firstIs('Arzt', 'der Arzt');
await firstIs('essen', 'essen');            // verb exists; not "schließen" (ß ≠ ss)
ok(!(await srch('essen')).includes('schließen'), 'essen does not match schließen');
await firstIs('Strasse', 'die Straße');
await firstIs('Schluessel', 'der Schlüssel');
await firstIs('doctor', 'der Arzt');
await firstIs('to eat', 'essen');
await firstIs('ဆရာဝန်', 'der Arzt');
const sc = await page.evaluate(() => { const r = Object.values(WS.BYID).find(r => r.w === 'bekommen');
  return [WS.searchScore(r, ['bekommen']), WS.searchScore(r, ['haus'])]; });
ok(sc[0] === 0 && (sc[1] === -1 || sc[1] === 9), 'example-only hit scores as fallback ' + sc);
const fb = await srch('Fahrkarte'); ok(fb.length && !fb.includes('die'), 'example matches hidden when headwords match');
const exOnly = await page.evaluate(() => { const w = WS.searchRank(Object.values(WS.BYID), 'zzqx', (a,b)=>0); return w.length; });
ok(exOnly === 0, 'no match → empty');
await page.fill('#q', '');
ok(errors.length === 0, 'no JS errors: ' + errors.join(' | '));
console.log(`smoke: ${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
