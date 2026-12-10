/* Wortschatz plus (v7): Myanmar layer settings, frequency bands, Reader (tap-to-gloss),
   Listening (numbers & times, sentence dictation, shadowing with recording, sound pairs),
   import from Wortschatz Daily, Review Myanmar (v7.2). Uses the internals that js/app.js exposes as window.WS. */
(() => {
'use strict';
const W = window.WS; if(!W) return;
const { DATA, BYID, LEVELS, LV_NAME, Store, TTS, UI, $, esc, PLAY } = W;
const meta = () => Store.get('meta');
const settings = () => meta().settings;

/* ---------- styles for the new screens ---------- */
document.head.insertAdjacentHTML('beforeend', `<style id="plus-css">
.rd-text{font-size:1.15rem;line-height:2;word-wrap:break-word}
.rd-text .tk{border-radius:4px;padding:1px 1px;cursor:pointer}
.rd-text .tk.k{}
.rd-text .tk.l{background:color-mix(in srgb,var(--warn) 28%,transparent)}
.rd-text .tk.n{background:color-mix(in srgb,var(--der) 22%,transparent)}
.rd-text .tk.u{text-decoration:underline dotted var(--muted);text-underline-offset:4px}
.rd-text .tk.sel{outline:2px solid var(--accent)}
.rd-sent{display:inline}
.rd-play{border:0;background:none;color:var(--muted);cursor:pointer;font-size:.8rem;padding:0 4px;vertical-align:middle}
.rd-pop{position:fixed;left:8px;right:8px;bottom:8px;z-index:40;max-width:640px;margin:0 auto;box-shadow:0 8px 30px rgba(0,0,0,.25);border-radius:var(--r,14px)}
.rd-pop:empty{display:none}
.rd-pop .x{float:right;border:0;background:none;font-size:1.2rem;cursor:pointer;color:var(--muted)}
.cov{display:flex;height:12px;border-radius:6px;overflow:hidden;background:var(--line);margin:6px 0}
.cov i{display:block;height:100%}
.diff .ok{color:var(--good)} .diff .bad{color:var(--bad);text-decoration:line-through} .diff .miss{color:var(--bad);font-weight:700} .diff .case{color:var(--warn);font-weight:700}
.band-row{display:grid;grid-template-columns:7.5rem 1fr auto;gap:8px;align-items:center;margin:6px 0;font-size:.92rem}
.lst-tools{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
.mysrc{font-size:.75rem;color:var(--muted)}
</style>`);

/* ---------- small helpers ---------- */
const lc = s => String(s||'').toLocaleLowerCase('de');
const fold = s => lc(s).replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
const stripArt = w => String(w||'').replace(/^(der|die|das)\s+/i,'').replace(/^sich\s+/i,'');
const learned = r => { const s=W.getS(r); return !!s && (s[1]>=7 || (s[3]||0)>=3); };   // stability ≥ 7 days or 3+ good reviews
const started = r => !!W.getS(r);
const sayAt = (text, mult) => TTS.say(text, mult ? (settings().rate||0.9)*mult : undefined);
const uniq = a => [...new Set(a)];
const entries = () => uniq(W.ALL()).filter(r=>r && r.w);

/* ---------- frequency bands (from the wordfreq Zipf value `fq` already in the data) ----------
   Words: ranked by fq inside this app's own word list → band 1 = the 1,000 most frequent, 2 = 1,001–2,000,
   3 = 2,001–3,000, 4 = 3,001–5,000, 5 = the rest. Phrases: the band of their rarest content word. */
const BANDS = [[1,1000,'Top 1,000'],[2,2000,'1,001–2,000'],[3,3000,'2,001–3,000'],[4,5000,'3,001–5,000'],[5,1e9,'5,000+']];
const STOPW = new Set('der die das den dem des ein eine einen einem einer eines und oder aber nicht kein keine ich du er sie es wir ihr mich dich sich uns euch mir dir ihm ihn in im an am auf zu zum zur mit von vom für bei aus nach ist sind bin bist war hat habe haben sein so wie was wer wo da dann auch noch schon nur sehr ja nein mal doch denn bitte'.split(' '));
const WORDKEY = {};   // folded headword → entry (single words only)
{
  const words = entries().filter(r=>!W.isPhrase(r) && typeof r.fq==='number').sort((a,b)=>b.fq-a.fq);
  const seen = new Set(); let rank = 0; const cut = [];
  for(const r of words){ const k=fold(stripArt(r.w)); if(seen.has(k)) { r.band = WORDKEY[k] && WORDKEY[k].band; continue; } seen.add(k); rank++; WORDKEY[k]=r;
    r.band = BANDS.find(b=>rank<=b[1])[0]; if([1000,2000,3000,5000].includes(rank)) cut.push(r.fq); }
  for(const r of entries().filter(W.isPhrase)){
    const toks = lc(r.w).replace(/[.,!?;:„“"()…/]/g,' ').split(/\s+/).filter(t=>t && !STOPW.has(t));
    let b = 0; for(const t of toks){ const e=WORDKEY[fold(t)]; if(e && e.band>b) b=e.band; }
    r.band = b || null;
  }
}
const bandOf = r => r.band || null;

/* ---------- inflected-form index for the Reader ---------- */
const FORM = new Map();   // folded form → [entries]
function addForm(f, r){ f=fold(f).replace(/[^a-z\-]/g,''); if(f.length<1) return; const a=FORM.get(f); if(!a) FORM.set(f,[r]); else if(!a.includes(r)) a.push(r); }
function buildForms(){
  FORM.clear();
  for(const r of entries()){
    if(W.isPhrase(r)) continue;
    const hw = stripArt(String(r.w).split(/\s*[\/,;]\s*/)[0]).replace(/[-–]$/,'').trim(); if(!hw || /\s/.test(hw)) continue; const head = hw;
    addForm(head, r);
    for(const alt of String(r.w).split(/\s*[\/,;]\s*/).slice(1)) { const a2=stripArt(alt).trim(); if(a2 && !/\s/.test(a2)) addForm(a2, r); }
    const k = W.kindOf(r);
    if(k==='noun'){
      if(r.p && !/nur|kein/i.test(r.p)) for(const p of String(r.p).split(/\s*[,\/;]\s*/)) addForm(stripArt(p).split(' ')[0], r);
      for(const suf of ['n','en','s','es','e']) addForm(head+suf, r);
    } else if(k==='verb'){
      const inf = head; const stem = inf.replace(/(e?n)$/,'');
      for(const suf of ['e','st','t','en','et','est','te','test','ten','tet','end']) addForm(stem+suf, r);
      if(r.vf) for(const v of [r.vf.pr, r.vf.pt, r.vf.pf]) if(v) for(const t of String(v).split(/[\s,\/]+/)) if(t && !['hat','ist','sein','haben','er','sie','es'].includes(t)) addForm(t, r);
      if(/^(ge|be|er|ver|zer|ent|emp|miss)/.test(inf)===false) addForm('ge'+stem+'t', r);
    } else if(/adj|adv/.test(r.t||'')){
      for(const suf of ['e','en','er','es','em','ere','eren','erer','ste','sten','ster']) addForm(head+suf, r);
    }
  }
}
function lookup(tok){
  const f=fold(tok); const a=FORM.get(f); if(a && a.length) return a;
  // compound: try the longest known tail (Kinder|arzt), at least 4 letters
  for(let i=1;i<f.length-3;i++){ const b=FORM.get(f.slice(i)); if(b && b.length && f.length-i>=4) return b.map(r=>Object.assign(Object.create(r),{_part:true})); }
  return null;
}
const best = list => list.slice().sort((a,b)=> (started(b)-started(a)) || ((b.fq||0)-(a.fq||0)))[0];

/* ================= Settings additions ================= */
const sG = $('#sGloss');
if(sG){
  $('#openSettings').addEventListener('click', ()=>{ sG.value=settings().gloss||'both';
    const n=entries().filter(r=>r.my).length; $('#glossHint').textContent = `${n} of ${entries().length} entries have a Myanmar meaning so far; the rest show English.`;
    $('#verStamp').textContent = `App ${window.APP_V||'?'} · ${entries().length} entries`; });
  sG.onchange = e => { W.setS('gloss', e.target.value); W.applySettings(); W.renderAll(); };
}

/* ================= Import from Wortschatz Daily ================= */
function importDaily(obj){
  if(!obj || !obj.words || !obj.progress){ W.toast('This is not a Wortschatz Daily backup.'); return; }
  const byKey = {};
  for(const r of entries()){ const k=fold(stripArt(r.w).replace(/[.!?]$/,'')); (byKey[k]=byKey[k]||[]).push(r); }
  const t=W.today(); let moved=0, notes=0, nomatch=0;
  const seed = {known:[7,1], studied:[3,0], weak:[1,1]};   // [stability days, lapses]
  for(const id in obj.words){
    const w=obj.words[id]; const p=obj.progress[id]; const note=obj.notes && obj.notes[id];
    const k=fold(stripArt(w.de||'').replace(/[.!?]$/,'')); const list=byKey[k];
    if(!list){ if((p && p.status && p.status!=='new') || note) nomatch++; continue; }
    const r=best(list); const L=r.L;
    if(p && seed[p.status] && !W.getS(r)){
      const [S,lapses]=seed[p.status]; const doc=Store.get('srs-'+L);
      doc.c[r.id]=[t+(p.status==='weak'?0:Math.round(S)), S, p.status==='weak'?7:5, Math.max(1,p.reps||1), lapses, t];
      Store.touch('srs-'+L); moved++;
      if(p.status==='weak'){ const q=meta().q[r.id]||[0,0,0,0]; q[1]++; q[2]=t; q[3]=0; meta().q[r.id]=q; Store.touch('meta'); }
    }
    if(note){ const nd=Store.get('notes-'+L); if(!nd.w[r.id]){ nd.w[r.id]=String(note); Store.touch('notes-'+L); notes++; } }
  }
  W.toast(`Daily backup: ${moved} study marks and ${notes} notes copied${nomatch?` · ${nomatch} words not found`:''}`);
  W.renderAll();
}
const bD=$('#bDaily');
if(bD) bD.onchange = e => { const f=e.target.files[0]; if(!f) return; const rd=new FileReader();
  rd.onload=()=>{ try{ importDaily(JSON.parse(rd.result)); }catch(err){ W.toast('Could not read this file.'); } }; rd.readAsText(f); e.target.value=''; };

/* ================= Today additions ================= */
function nextFrequent(n){
  return entries().filter(r=>!W.isPhrase(r) && r.band && !started(r) && r.L!=='MY').sort((a,b)=>(b.fq||0)-(a.fq||0)).slice(0,n);
}
function todayExtra(){
  const v=$('#v-today'); if(!v || $('#plusToday')) return;
  const st=settings(); const left=Math.max(0,(st.newPerDay||15));
  const nx=nextFrequent(1)[0];
  const b1=entries().filter(r=>r.band===1 && !W.isPhrase(r)); const b1k=b1.filter(learned).length;
  v.insertAdjacentHTML('afterbegin', `<div class="panel" id="plusToday" style="margin-bottom:16px">
    <h3>Daily-life German · နေ့စဉ်သုံး</h3>
    <p class="hint" style="margin-top:0">Most frequent words first (all levels), then read and listen. Top-1,000 words learned: <b>${b1k}</b> / ${b1.length}.</p>
    <div class="bigbtns">
      <button class="btn" data-px="freq">Next most frequent words<small>${nx?esc(nx.w)+' …':'all started'} · ${left} new</small></button>
      <button class="btn ghost" data-px="reader">Reader<small>paste any German text → tap words · see how much you understand</small></button>
      <button class="btn ghost" data-px="numbers">Numbers, prices, times<small>listen and type the digits</small></button>
      <button class="btn ghost" data-px="dict">Sentence dictation<small>listen → write → see every difference</small></button>
      <button class="btn ghost" data-px="shadow">Shadowing<small>listen → repeat → record → compare</small></button>
    </div></div>`);
  v.querySelectorAll('[data-px]').forEach(b=>b.onclick=()=>{
    const k=b.dataset.px;
    if(k==='freq'){ const q=nextFrequent(left); if(!q.length){ W.toast('Nothing new left.'); return; } UI.tab='cards'; W.saveUI(); W.renderTabs(); W.startSession({queue:q, label:'Most frequent words'}); return; }
    if(k==='reader'){ UI.tab='reader'; W.saveUI(); W.renderTabs(); return; }
    LS.mode = k; UI.tab='listen'; W.saveUI(); W.renderTabs();
  });
}

/* ================= Progress additions: bands + four skills ================= */
function progressExtra(){
  const host=$('#v-progress'); if(!host) return; let box=$('#plusProg');
  if(!box){ host.insertAdjacentHTML('beforeend','<div class="two" id="plusProg" style="margin-top:16px"></div>'); box=$('#plusProg'); }
  const words=entries().filter(r=>!W.isPhrase(r) && r.band);
  const rows=BANDS.map(([b,,label])=>{ const a=words.filter(r=>r.band===b); const k=a.filter(learned).length, s=a.filter(r=>started(r)&&!learned(r)).length; const n=Math.max(1,a.length);
    return `<div class="band-row"><span>Band ${b} · ${label}</span><span class="cov"><i style="width:${(k/n*100).toFixed(1)}%;background:var(--good)"></i><i style="width:${(s/n*100).toFixed(1)}%;background:var(--warn)"></i></span><span>${k}/${a.length}</span></div>`; }).join('');
  const sk=meta().skills||{}; const pct=k=>{ const x=sk[k]; return x&&x[0]+x[1]? Math.round(x[0]/(x[0]+x[1])*100)+'%' : '–'; }; const cnt=k=>{ const x=sk[k]; return x? x[0]+x[1] : 0; };
  box.innerHTML = `<div class="panel"><h3>Frequency bands</h3>${rows}
    <p class="hint">Bands come from each word's frequency value (wordfreq Zipf) ranked inside this app's word list. They show what to learn first; they are not a measurement of how much German you understand. Green = learned (stable ≥ 7 days), yellow = started.</p></div>
    <div class="panel"><h3>Skills · last results</h3><div class="kpis">
      <div class="kpi"><b>${pct('listen')}</b><span>listening · ${cnt('listen')} items</span></div>
      <div class="kpi"><b>${pct('write')}</b><span>dictation · ${cnt('write')} sentences</span></div>
      <div class="kpi"><b>${pct('speak')}</b><span>shadowing (self-rated) · ${cnt('speak')}</span></div>
      <div class="kpi"><b>${(meta().reader||{}).texts||0}</b><span>texts read · Reader</span></div></div>
    <p class="hint">Each skill is counted separately, so you can see which one lags. Speaking is your own rating after comparing your recording with the model.</p></div>`;
}
function skill(k, ok){ const m=meta(); m.skills=m.skills||{}; const x=m.skills[k]||[0,0]; x[ok?0:1]++; m.skills[k]=x; Store.touch('meta'); }

/* ================= Reader ================= */
const RD = { text:'', sel:null, t0:0 };
const LIB_KEY='wsAB:reader';
const lib = () => { try{ return JSON.parse(localStorage.getItem(LIB_KEY)||'[]'); }catch(e){ return []; } };
const saveLib = a => { try{ localStorage.setItem(LIB_KEY, JSON.stringify(a.slice(0,60))); }catch(e){ W.toast('Storage full – text not saved'); } };

function graded(n){
  // sentences from the app's own examples where every word but one is already learned (i+1)
  const out=[]; const pool=W.shuffle(entries().filter(r=>r.x && r.x[0] && r.x[0][0] && started(r)));
  for(const r of pool){ const s=r.x[0][0]; const toks=s.match(/[A-Za-zÄÖÜäöüß]+/g)||[]; if(toks.length<4||toks.length>16) continue;
    let unk=0; for(const t of toks){ const l=lookup(t); if(!(l && l.some(learned)) && !STOPW.has(lc(t))) unk++; if(unk>1) break; }
    if(unk<=1){ out.push(s); if(out.length>=n) break; } }
  return out;
}
function renderReader(){
  const A=$('#readerArea'); if(!A) return; if(!FORM.size) buildForms();
  if(RD.text) return showText();
  const items=lib();
  A.innerHTML = `<div class="two"><div class="panel"><h3>Reader · စာဖတ်</h3>
    <p class="hint" style="margin-top:0">Paste any German text – a letter, a message from work, a news item, a leaflet. Every word is coloured by your own progress; tap a word for its meaning and forms. Texts stay on this phone.</p>
    <textarea class="notebook" id="rdIn" style="min-height:180px" placeholder="Text hier einfügen …"></textarea>
    <div class="field"><label for="rdTitle">Title (optional)</label><input id="rdTitle" class="answer" style="text-align:left;max-width:none"></div>
    <div class="actions"><button class="btn" id="rdGo">Read</button><button class="btn ghost" id="rdGraded">Sentences you almost know</button></div>
    <p class="hint">“Sentences you almost know” picks example sentences in which every word but one is already learned.</p></div>
    <div class="panel"><h3>Your texts</h3>${items.length? items.map((t,i)=>`<div class="lst-tools" style="justify-content:space-between;align-items:center"><span><b>${esc(t.title||'Text')}</b><br><span class="hint">${esc(t.date)} · ${t.words} words${t.cov!=null?` · ${t.cov}% known then`:''}</span></span><span><button class="btn ghost sm" data-open="${i}">Open</button> <button class="btn ghost sm" data-del="${i}">✕</button></span></div>`).join('') : '<p class="hint">No saved texts yet.</p>'}</div></div>`;
  $('#rdGo').onclick=()=>{ const t=$('#rdIn').value.trim(); if(!t){ W.toast('Paste a text first.'); return; } RD.text=t; RD.title=$('#rdTitle').value.trim()||t.split(/\s+/).slice(0,5).join(' ')+' …'; RD.saved=false; RD.t0=0; showText(); };
  $('#rdGraded').onclick=()=>{ const s=graded(10); if(s.length<3){ W.toast('Learn a few more words first – then this fills up.'); return; } RD.text=s.join(' '); RD.title='Sentences you almost know · '+W.dayKey(W.today()); RD.saved=true; RD.t0=0; showText(); };
  A.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{ const t=lib()[+b.dataset.open]; RD.text=t.text; RD.title=t.title; RD.saved=true; RD.t0=0; showText(); });
  A.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{ const a=lib(); a.splice(+b.dataset.del,1); saveLib(a); renderReader(); });
}
function tokenClass(list){ if(!list) return 'u'; if(list.some(learned)) return 'k'; if(list.some(started)) return 'l'; return 'n'; }
function showText(){
  const A=$('#readerArea'); const sents = RD.text.replace(/\s+/g,' ').match(/[^.!?…]+[.!?…]*["“”»«)]*\s*/g)||[RD.text];
  let total=0, k=0, l=0, n=0, u=0; 
  const html = sents.map((s,si)=>{
    const parts=s.split(/([A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*)/);
    const inner=parts.map((p,i)=>{ if(i%2===0) return esc(p);
      const list=lookup(p); const c=tokenClass(list); total++;
      if(c==='k') k++; else if(c==='l') l++; else if(c==='n'){ n++; } else u++;
      return `<span class="tk ${c}" data-t="${esc(p)}">${esc(p)}</span>`; }).join('');
    return `<span class="rd-sent">${inner}<button class="rd-play" data-s="${si}" aria-label="Listen to sentence">▶</button></span>`; }).join('');
  const pct=x=>total? Math.round(x/total*100):0; const cov=pct(k);
  if(!RD.saved){ const a=lib(); a.unshift({title:RD.title, text:RD.text, date:W.dayKey(W.today()), words:total, cov}); saveLib(a); RD.saved=true; const m=meta(); m.reader=m.reader||{}; m.reader.texts=(m.reader.texts||0)+1; Store.touch('meta'); }
  const mins=Math.max(1,Math.round(total/90));
  A.innerHTML = `<div class="panel"><div class="lst-tools" style="justify-content:space-between;align-items:center"><h3 style="margin:0">${esc(RD.title||'Text')}</h3>
      <span><button class="btn ghost sm" id="rdBack">← Texts</button> <button class="btn ghost sm" id="rdAll">▶ Read aloud</button> <button class="btn ghost sm" id="rdStop">■</button> <button class="btn ghost sm" id="rdTime">${RD.t0?'Stop timer':'⏱ Time my reading'}</button></span></div>
    <div class="cov" title="known / learning / in the app, not started / not in the app"><i style="width:${pct(k)}%;background:var(--good)"></i><i style="width:${pct(l)}%;background:var(--warn)"></i><i style="width:${pct(n)}%;background:var(--der)"></i></div>
    <p class="hint" style="margin:0">${total} words · <b>${cov}%</b> learned · ${pct(l)}% learning · ${pct(n)}% in the app but not started · ${pct(u)}% not in the app · about ${mins} min</p>
    <div class="rd-text" id="rdText" style="margin-top:12px">${html}</div>
    <div id="rdPop" class="rd-pop"></div>
    <div class="lst-tools"><button class="btn ghost sm" id="rdAddNew">Learn the ${Math.min(20,n)} new app words in this text</button></div>
    <div style="height:180px"></div><p class="hint">Plain = learned · yellow = learning · blue = in the app, not started · dotted = not in the app (names, rare words or forms the app cannot match yet – tap to add it to “My words”).</p></div>`;
  $('#rdBack').onclick=()=>{ RD.text=''; speechSynthesis.cancel(); renderReader(); };
  $('#rdAll').onclick=()=>{ speechSynthesis.cancel(); sents.forEach(s=>sayQueue(s)); };
  $('#rdStop').onclick=()=>speechSynthesis.cancel();
  $('#rdTime').onclick=()=>{ if(!RD.t0){ RD.t0=Date.now(); $('#rdTime').textContent='Stop timer'; return; }
    const min=(Date.now()-RD.t0)/60000; RD.t0=0; const wpm=Math.round(total/Math.max(min,0.05)); const m=meta(); m.reader=m.reader||{}; (m.reader.wpm=m.reader.wpm||[]).push([W.today(),wpm]); Store.touch('meta');
    $('#rdTime').textContent='⏱ Time my reading'; W.toast(`${wpm} words per minute`); };
  A.querySelectorAll('.rd-play').forEach(b=>b.onclick=e=>{ e.stopPropagation(); speechSynthesis.cancel(); sayQueue(sents[+b.dataset.s]); });
  $('#rdText').onclick=e=>{ const t=e.target.closest('.tk'); if(!t) return; A.querySelectorAll('.tk.sel').forEach(x=>x.classList.remove('sel')); t.classList.add('sel'); popWord(t.dataset.t); };
  $('#rdAddNew').onclick=()=>{ const seen=new Set(); const q=[];
    for(const el of A.querySelectorAll('.tk.n')){ const l=lookup(el.dataset.t); if(!l) continue; const r=best(l); if(r && !r._part && !seen.has(r.id) && !started(r)){ seen.add(r.id); q.push(r); } if(q.length>=20) break; }
    if(!q.length){ W.toast('No new app words here.'); return; } UI.tab='cards'; W.saveUI(); W.renderTabs(); W.startSession({queue:q, label:'Words from your text'}); };
}
function sayQueue(text){ const u=new SpeechSynthesisUtterance(text); u.lang='de-DE'; u.rate=settings().rate||0.9; if(TTS.v) u.voice=TTS.v; speechSynthesis.speak(u); }
function popWord(tok){
  const P=$('#rdPop'); const list=lookup(tok);
  P.onclick=e=>{ if(e.target.closest('[data-x]')){ P.innerHTML=''; document.querySelectorAll('.tk.sel').forEach(x=>x.classList.remove('sel')); } };
  if(!list){ P.innerHTML=`<div class="panel"><button class="x" data-x aria-label="Close">✕</button><b>${esc(tok)}</b> – not in the app yet. <div class="lst-tools"><button class="btn ghost sm" id="pSay">▶</button><button class="btn sm" id="pAdd">+ Add to My words</button></div></div>`;
    $('#pSay').onclick=()=>TTS.say(tok); $('#pAdd').onclick=()=>{ W.openWordModal(); $('#wmDe').value=tok; }; return; }
  const r=best(list); const base=Object.getPrototypeOf(r)===Object.prototype? r : Object.getPrototypeOf(r);
  const st=W.getS(base);
  P.innerHTML=`<div class="panel"><button class="x" data-x aria-label="Close">✕</button><div class="lst-tools" style="justify-content:space-between;align-items:center;margin:0"><div><span class="hint">${esc(tok)} → </span><b style="font-size:1.2rem">${W.wordHTML(base)}</b>${r._part?' <span class="hint">(last part of a compound)</span>':''}</div><button class="play" id="pPlay" aria-label="Listen">${PLAY}</button></div>
    <p class="en" style="margin:6px 0">${esc(base.e||'')}</p>${base.p?`<p class="hint" style="margin:0">Plural: ${esc(base.p)}</p>`:''}${base.vf?`<p class="hint" style="margin:0">${esc([base.vf.pr,base.vf.pt,base.vf.pf].filter(Boolean).join(' · '))}</p>`:''}
    <p class="hint" style="margin:4px 0">${esc(LV_NAME[base.L]||'')}${base.band?' · band '+base.band:''} · ${st? (learned(base)?'learned':'learning') : 'not started'}${list.length>1?` · also: ${list.filter(x=>x!==r).slice(0,3).map(x=>esc(x.w)).join(', ')}`:''}</p>
    <div class="lst-tools">${st?'':'<button class="btn sm" id="pLearn">Learn now</button>'}<button class="btn ghost sm" id="pOpen">Open word</button></div></div>`;
  $('#pPlay').onclick=()=>W.sayWord(base);
  const pl=$('#pLearn'); if(pl) pl.onclick=()=>{ UI.tab='cards'; W.saveUI(); W.renderTabs(); W.startSession({queue:[base], label:'One word'}); };
  $('#pOpen').onclick=()=>{ UI.lv=base.L; UI.sel=base.id; UI.tab='words'; W.saveUI(); W.renderAll(); W.renderDetail(true); };
}

/* ================= Listening ================= */
const LS = { mode:'numbers', run:null };
const ONES=['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn'];
const TENS=['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig'];
function num(n){ // German number words, 0 … 999 999
  if(n<20) return ONES[n];
  if(n<100){ const t=Math.floor(n/10), o=n%10; return o? (o===1?'ein':ONES[o])+'und'+TENS[t] : TENS[t]; }
  if(n<1000){ const h=Math.floor(n/100), r=n%100; return (h===1?'ein':ONES[h])+'hundert'+(r? num(r):''); }
  const th=Math.floor(n/1000), r=n%1000; return (th===1?'ein':num(th))+'tausend'+(r? num(r):'');
}
const ORD = n => n===1?'ersten':n===3?'dritten':n===7?'siebten':n===8?'achten':n<20? num(n)+'ten' : num(n)+'sten';
const MONTHS=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pad=n=>String(n).padStart(2,'0');
const HOURW = h => { h=h%12||12; return h===1?'eins':num(h); };
function numItem(kind){
  if(kind==='mix') kind=W.shuffle(['two','big','price','clock','time','date','phone'])[0];
  if(kind==='two'){ const n=rnd(21,99); return {say:num(n), ans:String(n), hint:'Number 21–99 (the ones come first: einundzwanzig = 21)'}; }
  if(kind==='big'){ const n=Math.random()<.5? rnd(100,999) : rnd(1000,9999); return {say:num(n), ans:String(n), hint:'Number'}; }
  if(kind==='price'){ const e=rnd(1,99), c=W.shuffle([0,10,20,49,50,90,95,99])[0]; return {say:num(e)+' Euro'+(c? ' '+num(c):''), ans:e+','+pad(c), hint:'Price – type e.g. 4,50'}; }
  if(kind==='time'){ const h=rnd(0,23), m=W.shuffle([0,5,10,15,20,25,30,35,40,45,50,55])[0]; return {say:(h===1?'ein':num(h))+' Uhr'+(m? ' '+num(m):''), ans:pad(h)+':'+pad(m), hint:'Official time (24 h) – type e.g. 07:45'}; }
  if(kind==='clock'){ const h=rnd(1,12), m=W.shuffle([0,15,30,45,5,10,20,25,35,40,50,55])[0]; let s;
    if(m===0) s=HOURW(h)+' Uhr'; else if(m===15) s='Viertel nach '+HOURW(h); else if(m===30) s='halb '+HOURW(h+1); else if(m===45) s='Viertel vor '+HOURW(h+1);
    else if(m<30 && m!==25) s=num(m)+' nach '+HOURW(h); else if(m===25) s='fünf vor halb '+HOURW(h+1); else if(m===35) s='fünf nach halb '+HOURW(h+1); else s=num(60-m)+' vor '+HOURW(h+1);
    return {say:s, ans:pad(h)+':'+pad(m), alt:[pad(h+12>23?h:h+12)+':'+pad(m)], hint:'Everyday time (halb vier = 3:30!) – type e.g. 03:30'}; }
  if(kind==='date'){ const d=rnd(1,28), mo=rnd(1,12); return {say:'am '+ORD(d)+' '+MONTHS[mo-1], ans:d+'.'+mo+'.', hint:'Date – type day.month., e.g. 17.3.'}; }
  if(kind==='phone'){ const ds=[0,rnd(1,9),rnd(0,9),rnd(0,9),rnd(0,9),rnd(0,9),rnd(0,9),rnd(0,9)]; const say=ds.map(d=>d===2?'zwo':ONES[d]).join(', '); return {say, ans:ds.join(''), hint:'Phone number, digit by digit (zwo = 2 on the phone)'}; }
}
const normNum = s => String(s||'').replace(/\s+/g,'').replace(/€|euro/ig,'').replace(/^0(\d:)/,'$1').replace(/\.$/,'.').replace(/,00$/,',00');
function numOK(it, v){ const a=[it.ans].concat(it.alt||[]); const n=normNum(v).replace(/^0(?=\d\.)/,'').replace(/\.0(?=\d)/,'.');
  return a.some(x=>{ const y=normNum(x); return y===n || y.replace(/^0/,'')===n.replace(/^0/,'') || (y.endsWith('.') && y===n+'.'); }); }

/* word-level diff with fair matching: ae/oe/ue/ss accepted, punctuation ignored, noun capitals flagged separately */
function diffWords(want, got){
  const tok = s => (s.match(/[A-Za-zÄÖÜäöüß0-9]+(?:-[A-Za-zÄÖÜäöüß]+)*/g)||[]);
  const A=tok(want), B=tok(got); const eq=(a,b)=>fold(a)===fold(b);
  const m=A.length, n=B.length; const L=[...Array(m+1)].map(()=>Array(n+1).fill(0));
  for(let i=m-1;i>=0;i--) for(let j=n-1;j>=0;j--) L[i][j]= eq(A[i],B[j]) ? L[i+1][j+1]+1 : Math.max(L[i+1][j],L[i][j+1]);
  const out=[]; let i=0,j=0, errs=0, caps=0;
  while(i<m && j<n){ if(eq(A[i],B[j])){ const umlaut=/[äöüß]/i.test(A[i]) && A[i].toLowerCase()!==B[j].toLowerCase();
      if(A[i]!==B[j] && A[i].toLowerCase()===B[j].toLowerCase()){ caps++; out.push(`<span class="case" title="capital letter">${esc(A[i])}</span>`); }
      else out.push(`<span class="ok">${esc(A[i])}</span>${umlaut?'<sup class="hint">ä/ö/ü</sup>':''}`); i++; j++; }
    else if(L[i+1][j]>=L[i][j+1]){ out.push(`<span class="miss">${esc(A[i])}</span>`); errs++; i++; }
    else { out.push(`<span class="bad">${esc(B[j])}</span>`); errs++; j++; } }
  while(i<m){ out.push(`<span class="miss">${esc(A[i++])}</span>`); errs++; } while(j<n){ out.push(`<span class="bad">${esc(B[j++])}</span>`); errs++; }
  return {html:out.join(' '), errs, caps};
}

function sentencePool(){
  const lv=UI.lv; const range = (lv==='A1')? [4,8] : (lv==='A2')? [6,12] : [8,20];
  const base=(lv==='MY'? W.ALL() : DATA[lv]).filter(r=>r.x && r.x[0] && r.x[0][0]);
  const pool=[]; for(const r of base){ const s=r.x[0][0]; const n=(s.match(/\S+/g)||[]).length; if(n>=range[0] && n<=range[1] && !/[\/…]|\d\)/.test(s)) pool.push(r); }
  const studied=pool.filter(started); return (studied.length>=10? studied : pool);
}

const PAIRS = [
  ['ü – u','Mutter','Mütter'],['ü – u','Bruder','Brüder'],['ü – u','Kuchen','Küchen'],['ü – u','drucken','drücken'],['ü – u','fuhren','führen'],
  ['ü – i','Tür','Tier'],['ü – i','Küste','Kiste'],['ü – i','spülen','spielen'],['ü – i','für','vier'],
  ['ö – o','schön','schon'],['ö – o','Töchter','Tochter'],['ö – o','Öfen','Ofen'],['ö – o','Böden','Boden'],
  ['ö – e','können','kennen'],['ö – e','lösen','lesen'],
  ['long – short','Staat','Stadt'],['long – short','Miete','Mitte'],['long – short','Ofen','offen'],['long – short','bieten','bitten'],['long – short','Hüte','Hütte'],['long – short','fühlen','füllen'],['long – short','Beet','Bett'],['long – short','ihn','in'],['long – short','wen','wenn'],
  ['ch – sch','Kirche','Kirsche'],['ch – sch','mich','misch'],
  ['z – s','Zeit','seit'],['z – s','Zeile','Seile'],
  ['r – l','Rippe','Lippe'],['r – l','Rand','Land'],['r – l','Reise','leise'],
  ['b – p','Bass','Pass'],['b – p','backen','packen'],['d – t','Dank','Tank'],['d – t','Deich','Teich'],['g – k','Garten','Karten'],['g – k','Gasse','Kasse']
];

function renderListen(){
  const A=$('#listenArea'); if(!A) return;
  const tabs=[['numbers','Numbers & times'],['dict','Sentence dictation'],['shadow','Shadowing'],['pairs','Sound pairs']];
  A.innerHTML = `<div class="fc-layout"><div class="panel"><h3>Listening · နားထောင်</h3>
    <div class="optlist">${tabs.map(([k,l])=>`<button data-lm="${k}" ${LS.mode===k?'class="right"':''}>${l}</button>`).join('')}</div>
    <div id="lsOpts" style="margin-top:12px"></div></div><div id="lsArea"></div></div>`;
  A.querySelectorAll('[data-lm]').forEach(b=>b.onclick=()=>{ LS.mode=b.dataset.lm; LS.run=null; renderListen(); });
  const O=$('#lsOpts');
  if(LS.mode==='numbers'){
    O.innerHTML=`<div class="field"><label for="nKind">Type</label><select id="nKind"><option value="mix">Mixed</option><option value="two">21–99 (einundzwanzig)</option><option value="big">100–9,999</option><option value="price">Prices</option><option value="clock">Everyday times (Viertel vor, halb)</option><option value="time">Official times (24 h)</option><option value="date">Dates</option><option value="phone">Phone numbers</option></select></div>
      <div class="actions"><button class="btn" id="nGo">Start (20)</button></div><p class="hint">The most common real-life listening problem. Type digits, not words.</p>`;
    $('#nGo').onclick=()=>{ const k=$('#nKind').value; LS.run={type:'num', q:[...Array(20)].map(()=>numItem(k)), i:0, right:0}; showNum(); };
  } else if(LS.mode==='dict'){
    O.innerHTML=`<p class="hint" style="margin-top:0">Sentences from level <b>${esc(LV_NAME[UI.lv])}</b> (change level at the top), words you studied first. A1: 4–8 words · A2: 6–12 · B1+: 8–20.</p>
      <div class="actions"><button class="btn" id="dGo2">Start (10)</button></div><p class="hint">Umlauts may be typed ae/oe/ue, ß as ss. Wrong capital letters are shown in orange, not counted as wrong words.</p>`;
    $('#dGo2').onclick=()=>{ const p=sentencePool(); if(!p.length){ W.toast('No sentences on this level.'); return; } LS.run={type:'dict', q:W.shuffle(p.slice()).slice(0,10), i:0, right:0}; showDict(); };
  } else if(LS.mode==='shadow'){
    O.innerHTML=`<p class="hint" style="margin-top:0">Listen, repeat at once, record yourself, then hear model and you back to back. Three speeds: 0.7 → 0.85 → 1.0.</p>
      <div class="actions"><button class="btn" id="shGo">Start (8)</button></div><p class="hint">Recordings stay in this page only and are deleted when you leave it. The microphone is asked for the first time you press record.</p>`;
    $('#shGo').onclick=()=>{ const p=sentencePool(); if(!p.length){ W.toast('No sentences on this level.'); return; } LS.run={type:'shadow', q:W.shuffle(p.slice()).slice(0,8), i:0, sp:0}; showShadow(); };
  } else {
    O.innerHTML=`<p class="hint" style="margin-top:0">Pairs that differ in one sound – the ones that are hard when your first language is Myanmar (ü/u/i, ö/o/e, long/short vowels, ch/sch, z/s, r/l, b/p, d/t, g/k).</p>
      <div class="actions"><button class="btn" id="mpGo">Start (20)</button></div><p class="hint">Uses the phone's German voice, so quality depends on the voice installed (Settings → Voice).</p>`;
    $('#mpGo').onclick=()=>{ LS.run={type:'pairs', q:W.shuffle(PAIRS.slice()).slice(0,20).map(p=>({p, pick:Math.random()<.5?1:2})), i:0, right:0}; showPair(); };
  }
  if(LS.run){ ({num:showNum, dict:showDict, shadow:showShadow, pairs:showPair})[LS.run.type](); }
  else $('#lsArea').innerHTML='<div class="panel empty">Choose an exercise on the left.</div>';
}
const head = (label) => `<div class="progressline"><i style="width:${(LS.run.i/LS.run.q.length*100).toFixed(1)}%"></i></div><div class="card"><div class="corner"><span>${label}</span><span>${LS.run.i+1} / ${LS.run.q.length}</span></div>`;
function done(msg){ $('#lsArea').innerHTML=`<div class="panel"><h3>${msg}</h3><div class="actions"><button class="btn" id="lsAgain">Again</button></div></div>`; $('#lsAgain').onclick=()=>{ LS.run=null; renderListen(); }; }

function showNum(){
  const R=LS.run; if(R.i>=R.q.length) return done(`Result: ${R.right} / ${R.q.length}`);
  const it=R.q[R.i]; const play=(m)=>sayAt(it.say,m);
  $('#lsArea').innerHTML = head('Numbers & times')+`<div class="face"><div class="mid">${esc(it.hint)}</div>
    <div class="lst-tools" style="justify-content:center"><button class="play" id="nP" style="width:64px;height:64px" aria-label="Listen">${PLAY}</button><button class="btn ghost sm" id="nS">slow</button></div>
    <input class="answer" id="nA" inputmode="decimal" autocomplete="off" placeholder="digits"><div class="actions" style="justify-content:center"><button class="btn" id="nC">Check</button></div><div id="nF"></div></div></div>`;
  $('#nP').onclick=()=>play(); $('#nS').onclick=()=>play(0.65); setTimeout(play,200);
  const check=()=>{ const ok=numOK(it,$('#nA').value); skill('listen',ok); if(ok) R.right++;
    $('#nF').innerHTML=`<p class="verdict ${ok?'ok':'no'}">${ok?'Correct':'It was'}: <b>${esc(it.ans)}</b></p><p class="hint">„${esc(it.say)}“</p><div class="actions" style="justify-content:center"><button class="btn" id="nN">Next</button></div>`;
    $('#nC').remove(); $('#nN').onclick=()=>{ R.i++; showNum(); }; $('#nN').focus(); };
  $('#nC').onclick=check; $('#nA').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); if($('#nC')) check(); else $('#nN').click(); } }); $('#nA').focus();
}
function showDict(){
  const R=LS.run; if(R.i>=R.q.length) return done(`Result: ${R.right} / ${R.q.length} sentences without mistakes`);
  const r=R.q[R.i]; const s=r.x[0][0];
  $('#lsArea').innerHTML = head('Dictation · '+esc(LV_NAME[r.L]))+`<div class="face"><div class="mid">Listen and write the whole sentence</div>
    <div class="lst-tools" style="justify-content:center"><button class="play" id="dP" style="width:64px;height:64px" aria-label="Listen">${PLAY}</button><button class="btn ghost sm" id="dS">0.7×</button></div>
    <textarea class="note-box" id="dA" style="max-width:560px" autocapitalize="sentences" spellcheck="false" placeholder="Schreiben Sie den Satz …"></textarea>
    <div class="actions" style="justify-content:center"><button class="btn" id="dC">Check</button></div><div id="dF" style="width:100%"></div></div></div>`;
  $('#dP').onclick=()=>sayAt(s); $('#dS').onclick=()=>sayAt(s,0.7); setTimeout(()=>sayAt(s),200);
  $('#dC').onclick=()=>{ const d=diffWords(s, $('#dA').value); const ok=d.errs===0; skill('write',ok); W.mark(r, ok); if(ok) R.right++;
    $('#dF').innerHTML=`<p class="verdict ${ok?'ok':'no'}">${ok? (d.caps?'Right words – check the capital letters':'Perfect') : d.errs+' word'+(d.errs>1?'s':'')+' to check'}</p>
      <p class="diff" style="font-size:1.1rem">${d.html}</p><p class="hint">Green = right · red bold = missing · red crossed = not in the sentence · orange = capital letter</p>
      <p class="hint">${esc(r.x[0][1]||'')}</p><div class="actions" style="justify-content:center"><button class="btn ghost sm" id="dR">▶ again</button><button class="btn" id="dN">Next</button></div>`;
    $('#dC').remove(); $('#dR').onclick=()=>sayAt(s); $('#dN').onclick=()=>{ R.i++; showDict(); }; };
}
let REC=null;
async function record(ms){
  if(!navigator.mediaDevices || !window.MediaRecorder) throw new Error('Recording is not supported in this browser.');
  if(!REC) REC={stream: await navigator.mediaDevices.getUserMedia({audio:true})};
  return new Promise(res=>{ const ch=[]; const mr=new MediaRecorder(REC.stream); mr.ondataavailable=e=>{ if(e.data.size) ch.push(e.data); }; mr.onstop=()=>res(new Blob(ch,{type:mr.mimeType||'audio/mp4'})); mr.start(); setTimeout(()=>{ if(mr.state!=='inactive') mr.stop(); }, ms); REC.mr=mr; });
}
function releaseMic(){ if(REC && REC.stream){ REC.stream.getTracks().forEach(t=>t.stop()); } REC=null; }
function showShadow(){
  const R=LS.run; if(R.i>=R.q.length){ releaseMic(); return done('Shadowing done'); }
  const r=R.q[R.i]; const s=r.x[0][0]; const speeds=[0.7,0.85,1]; const sp=speeds[R.sp||0];
  const ms=Math.min(15000, 1800+s.length*110/sp);
  $('#lsArea').innerHTML = head('Shadowing · speed '+sp+'×')+`<div class="face"><div class="mid" style="font-size:1.2rem">${esc(s)}</div><div class="hint">${esc(r.x[0][1]||'')}</div>
    <div class="lst-tools" style="justify-content:center"><button class="play" id="shP" style="width:60px;height:60px" aria-label="Listen">${PLAY}</button><button class="btn" id="shR">⏺ Record (${Math.round(ms/1000)} s)</button><button class="btn ghost sm" id="shAB" disabled>▶ Model + me</button></div>
    <audio id="shAu" hidden></audio><div id="shF"></div>
    <div class="grades" style="grid-template-columns:repeat(3,minmax(0,1fr));width:100%;max-width:520px"><button class="g1" data-r="0">😕 Not yet</button><button class="g2" data-r="1">🙂 Close</button><button class="g3" data-r="2">😄 Same</button></div></div></div>`;
  let url=null;
  $('#shP').onclick=()=>sayAt(s,sp); setTimeout(()=>sayAt(s,sp),200);
  $('#shR').onclick=async()=>{ const b=$('#shR'); b.disabled=true; b.textContent='● Recording …';
    try{ const blob=await record(ms); if(url) URL.revokeObjectURL(url); url=URL.createObjectURL(blob); $('#shAu').src=url; $('#shAB').disabled=false; b.textContent='⏺ Again'; $('#shF').innerHTML='<p class="hint">Now press “Model + me”.</p>'; }
    catch(e){ $('#shF').innerHTML=`<p class="hint">${esc(e.message||'Microphone not available')} – repeat aloud and rate yourself.</p>`; b.textContent='⏺ Record'; }
    b.disabled=false; };
  $('#shAB').onclick=()=>{ const u=new SpeechSynthesisUtterance(s); u.lang='de-DE'; u.rate=(settings().rate||0.9)*sp; if(TTS.v) u.voice=TTS.v; u.onend=()=>{ setTimeout(()=>$('#shAu').play().catch(()=>{}),300); }; speechSynthesis.cancel(); speechSynthesis.speak(u); };
  $('#lsArea').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{ const v=+b.dataset.r; skill('speak', v>=1);
    if(v>=1 && (R.sp||0)<2){ R.sp=(R.sp||0)+1; } else { R.i++; R.sp=0; } if(url) URL.revokeObjectURL(url); showShadow(); });
}
function showPair(){
  const R=LS.run; if(R.i>=R.q.length) return done(`Result: ${R.right} / ${R.q.length}`);
  const it=R.q[R.i]; const word=it.p[it.pick];
  $('#lsArea').innerHTML = head('Sound pairs · '+esc(it.p[0]))+`<div class="face"><div class="mid">Which word do you hear?</div>
    <button class="play" id="mpP" style="width:64px;height:64px" aria-label="Listen">${PLAY}</button>
    <div class="optlist" style="grid-template-columns:1fr 1fr">${[1,2].map(i=>`<button data-c="${i}" style="font-size:1.3rem">${esc(it.p[i])}</button>`).join('')}</div><div id="mpF"></div></div></div>`;
  $('#mpP').onclick=()=>sayAt(word,0.85); setTimeout(()=>sayAt(word,0.85),200);
  $('#lsArea').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{ const ok=+b.dataset.c===it.pick; skill('listen',ok); if(ok) R.right++;
    $('#lsArea').querySelectorAll('[data-c]').forEach(x=>{ x.disabled=true; if(+x.dataset.c===it.pick) x.classList.add('right'); else if(x===b) x.classList.add('wrongc'); });
    $('#mpF').innerHTML=`<div class="lst-tools" style="justify-content:center"><button class="btn ghost sm" id="mp1">▶ ${esc(it.p[1])}</button><button class="btn ghost sm" id="mp2">▶ ${esc(it.p[2])}</button><button class="btn" id="mpN">Next</button></div><p class="hint">Now say both words aloud yourself.</p>`;
    $('#mp1').onclick=()=>sayAt(it.p[1],0.85); $('#mp2').onclick=()=>sayAt(it.p[2],0.85); $('#mpN').onclick=()=>{ R.i++; showPair(); }; });
}


/* ================= Review Myanmar (v7.2) =================
   Walk through Myanmar meanings and example translations, most frequent words first.
   Each field (m = meaning, x0, x1 … = example translations) gets OK / Unnatural / Needs context / Fix.
   Kept in localStorage under wsAB:myreview; export = TSV in the data/my-fixes.tsv format
   (id, field, value, status, note). Rows without a value are review marks only; build_my.py ignores them. */
const MR_KEY='wsAB:myreview';
const MR = { i:0, set:'todo', list:null };
const mrDB = () => { try{ return JSON.parse(localStorage.getItem(MR_KEY)||'{}'); }catch(e){ return {}; } };
const mrSave = d => { try{ localStorage.setItem(MR_KEY, JSON.stringify(d)); }catch(e){ W.toast('Storage full – review not saved'); } };
const MR_ST = [['ok','OK'],['unnatural','Unnatural'],['context','Needs context'],['fix','Fix']];
function mrFields(r){ const f=[['m', r.my, r._e, r.w]]; (r.x||[]).forEach((x,i)=>{ const my=r.xm && r.xm[i]; if(my) f.push(['x'+i, my, r._x ? r._x[i] : '', x[0]]); }); return f; }
function mrList(){
  const db=mrDB(); const set=MR.set;
  return entries().filter(r=>r.my && r.L!=='MY' && r.id && !String(r.id).startsWith('my'))
    .filter(r=>{ const d=db[r.id]; if(set==='all') return true; if(set==='flag') return d && Object.values(d).some(v=>v.s!=='ok');
      if(set==='draft' && r.mys!=='c') return false; return !d || !d.m; })
    .sort((a,b)=>(b.fq||0)-(a.fq||0));
}
function mrOpen(){ MR.list=mrList(); MR.i=0; $('#myReview').hidden=false; $('#mrSet').value=MR.set; mrShow(); }
function mrShow(){
  const A=$('#mrArea'); const L=MR.list||[]; $('#mrCount').textContent = L.length ? `${MR.i+1} / ${L.length}` : '';
  const done=Object.keys(mrDB()).length;
  if(!L.length){ A.innerHTML=`<p class="hint">Nothing in this list. Reviewed so far: ${done} entries.</p>`; return; }
  const r=L[Math.min(MR.i, L.length-1)]; const d=mrDB()[r.id]||{};
  const rows=mrFields(r).map(([f,my,en,de])=>{ const v=d[f]||{};
    return `<div class="panel" style="margin:8px 0" data-f="${f}">
      <div class="mysrc">${f==='m'?'Meaning':'Example '+(+f.slice(1)+1)}${v.s?` · <b>${esc(v.s)}</b>`:''}</div>
      <div style="font-weight:600">${esc(de)}</div><div class="hint" style="margin:2px 0">${esc(en||'')}</div>
      <div style="font-size:1.1rem;margin:4px 0">${esc(v.v||my)}</div>
      <div class="lst-tools">${MR_ST.map(([k,l])=>`<button class="btn ${v.s===k?'':'ghost'} sm" data-s="${k}">${l}</button>`).join('')}</div>
      <div class="mrfix" ${v.s==='fix'||v.s==='unnatural'||v.s==='context'?'':'hidden'}>
        <textarea class="notebook" style="min-height:60px" data-v placeholder="Better Myanmar (optional for Unnatural / Needs context)">${esc(v.v||'')}</textarea>
        <input class="answer" style="text-align:left;max-width:none" data-n placeholder="Note (optional)" value="${esc(v.n||'')}">
        <div class="actions" style="margin-top:4px"><button class="btn sm" data-save>Save</button></div></div></div>`; }).join('');
  A.innerHTML = `<div style="font-size:1.25rem;font-weight:700">${esc(r.w)} <span class="mysrc">${esc(r.L)} · source ${esc(r.mys||'?')}</span></div>${rows}
    <div class="actions"><button class="btn ghost sm" id="mrPrev">← Back</button><button class="btn ghost sm" id="mrAllOk">All OK → next</button><button class="btn sm" id="mrNext">Next →</button></div>`;
  const put=(f,val)=>{ const db=mrDB(); db[r.id]=db[r.id]||{}; if(val) db[r.id][f]=Object.assign({t:W.today()},val); else delete db[r.id][f]; if(!Object.keys(db[r.id]).length) delete db[r.id]; mrSave(db); };
  A.querySelectorAll('[data-f]').forEach(box=>{ const f=box.dataset.f;
    box.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{ const k=b.dataset.s;
      if(k==='ok'){ put(f,{s:'ok'}); mrShow(); return; }
      box.querySelector('.mrfix').hidden=false; box.querySelector('[data-v]').focus();
      box.querySelectorAll('[data-s]').forEach(x=>x.classList.toggle('ghost', x!==b)); box.dataset.pick=k; });
    box.querySelector('[data-save]').onclick=()=>{ const v=box.querySelector('[data-v]').value.trim(), n=box.querySelector('[data-n]').value.trim();
      let k=box.dataset.pick || (d[f]&&d[f].s) || 'fix'; if(k==='ok') k='fix';
      if(k==='fix' && !v){ W.toast('Type the corrected Myanmar first.'); return; }
      put(f,{s:k, v:v||undefined, n:n||undefined}); mrShow(); };
  });
  $('#mrPrev').onclick=()=>{ MR.i=Math.max(0,MR.i-1); mrShow(); };
  $('#mrNext').onclick=()=>{ MR.i=Math.min(L.length-1,MR.i+1); mrShow(); };
  $('#mrAllOk').onclick=()=>{ for(const [f] of mrFields(r)) if(!(d[f]&&d[f].s)) put(f,{s:'ok'}); MR.i=Math.min(L.length-1,MR.i+1); mrShow(); };
}
function mrTSV(){
  const db=mrDB(); const clean=s=>String(s||'').replace(/[\t\r\n]+/g,' ').trim();
  const out=['# Wortschatz Review Myanmar export '+new Date().toISOString().slice(0,10)+' · id<TAB>field<TAB>value<TAB>status<TAB>note · rows without value are review marks only'];
  for(const id of Object.keys(db).sort()) for(const f of Object.keys(db[id]).sort()){ const v=db[id][f]; out.push([id,f,clean(v.v),v.s,clean(v.n)].join('\t')); }
  return out.join('\n')+'\n';
}
async function mrExport(){
  const txt=mrTSV(); const n=txt.split('\n').length-2; if(n<1){ W.toast('Nothing reviewed yet.'); return; }
  const fname='my-review-'+W.dayKey(W.today())+'.tsv';
  try{ const file=new File([txt], fname, {type:'text/tab-separated-values'});
    if(navigator.canShare && navigator.canShare({files:[file]})){ await navigator.share({files:[file], title:'Review Myanmar'}); return; } }catch(e){ if(e && e.name==='AbortError') return; }
  try{ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([txt],{type:'text/tab-separated-values'})); a.download=fname; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();},1500); W.toast(n+' rows saved: '+fname); return; }catch(e){}
  try{ await navigator.clipboard.writeText(txt); W.toast(n+' rows copied to clipboard'); }catch(e){ W.toast('Saving is not possible here'); }
}
{ const b=$('#bMyReview'); if(b) b.onclick=()=>{ $('#settings').hidden=true; mrOpen(); };
  const c=$('#mrClose'); if(c) c.onclick=()=>{ $('#myReview').hidden=true; };
  const x=$('#mrExport'); if(x) x.onclick=mrExport;
  const s=$('#mrSet'); if(s) s.onchange=e=>{ MR.set=e.target.value; MR.list=mrList(); MR.i=0; mrShow(); }; }

/* ================= wire-up ================= */
window.WSP = {
  render(tab){ if(tab==='reader') renderReader(); if(tab==='listen') renderListen(); },
  todayExtra, progressExtra,
  // exposed for tests
  _t:{ num, numItem, numOK, diffWords, mrList, mrTSV, lookup:t=>{ if(!FORM.size) buildForms(); return lookup(t); }, bandOf, importDaily, graded }
};
document.addEventListener('click', e=>{ const b=e.target.closest('[data-subtab]'); if(b && !['reader','listen'].includes(b.dataset.subtab)){ if(REC) releaseMic(); } });
if(UI.tab==='reader'||UI.tab==='listen') W.renderTabs();
if(UI.tab==='today') todayExtra();
if(UI.tab==='progress') progressExtra();
})();
