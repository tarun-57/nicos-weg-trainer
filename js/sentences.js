// Whole-sentence writing: building, rewriting, correcting, answering, translating and dictation, marked word by word.
const SENT_KIND = {
  c: ['Build sentences', 'Build the sentence', 'Use all the words, change their forms where needed, and write the whole sentence.'],
  r: ['Rewrite sentences', 'Rewrite the sentence', 'Write the whole new sentence.'],
  f: ['Correct mistakes', 'Find and fix the mistake', 'One thing is wrong. Write the whole sentence correctly.'],
  q: ['Answer questions', 'Answer in a full sentence', 'Use the information in brackets.'],
  t: ['Translate sentences', 'Write it in German', ''],
  d: ['Dictation', 'Listen and write the sentence', 'Capital letters count too.'] };
const oneSent = w => { const n = w.ex.split(' ').length; return n >= 3 && n <= 11 && !/[.!?:] ./.test(w.ex); };
const addressed = de => /[^.!?]\s(Sie|Ihnen|Ihre?[nmrs]?)\b|^Ihre? /.test(de) ? 'Use the formal Sie.' : /\b(du|dir|dich|dein\w*)\b/i.test(de) ? 'Talk to a friend: use du.' : /\b(ihr|euch|euer|eure\w*)\b/.test(de) ? '' : '';
const fromWord = (w, k) => ({ id: k + w.id, sent: k, gen: 1, p: k === 't' ? w.exEn : '', a: [w.ex], skill: '', note: '', ch: w.ch, w });
const sentOpen = () => Object.keys(SENT).filter(c => lessonsDone(c) === 4).flatMap(c => SENT[c]);
const saySent = it => it.w ? sayEx(it.w) : play('z-' + it.ch, it.i);
function sentQueue(mode, n = 10) {                         // missed ones first, then new ones from the latest chapters, then the oldest
  const log = S.main.sent ||= {}, rank = s => { const l = log[s.id]; return !l ? 1 : l[1] ? 0 : 2; }, at = c => CHAPTERS.findIndex(x => x.id === c);
  const own = shuffle(sentOpen().filter(s => mode === 'mix' || s.sent === mode || s.ch === mode)).sort((a, b) => rank(a) - rank(b) || (rank(a) === 2 ? log[a.id][0] - log[b.id][0] : at(b.ch) - at(a.ch)));
  const words = k => shuffle(items(i => !i.q && open(i) && oneSent(i) && (!SENT[mode] || i.ch === mode))).map(w => fromWord(w, k));
  if (mode === 't' || mode === 'd') return words(mode).slice(0, n);
  const l = own.slice(0, mode === 'mix' ? n - 4 : n).map(s => ({ ...s, gen: 1 })), used = new Set(); if (mode !== 'mix' && !SENT[mode]) return l;
  ['t', 'd'].forEach(k => words(k).filter(x => !used.has(x.w.id)).slice(0, k === 't' ? Math.ceil((n - l.length) / 2) : n - l.length).forEach(x => { if (l.length < n) { used.add(x.w.id); l.push(x); } }));
  return shuffle(l);
}
function startSent(mode = 'mix') {
  const l = sentQueue(mode || 'mix'); if (!l.length) return toast('Finish a chapter first.');
  runSession({ title: SENT_KIND[mode]?.[0] || 'Sentence writing', queue: l, light: 1, sent: mode || 'mix', onEnd: r => { reward('x-sent', r.right / Math.max(1, r.asked), 40); if (r.done >= Math.min(5, r.total)) day().sent = 1; } });
}
function sentQ(it) {
  const [, ask, hint] = SENT_KIND[it.sent]; let big = it.p, h = hint, a = ask;
  if (it.sent === 'r') { const m = it.p.match(/^(.*?): (.+)$/); a = m[1]; big = m[2]; }
  if (it.sent === 't') h = addressed(it.a[0]);
  return { it, kind: 'type', sent: 1, ask: a, big, hint: h, ans: it.a, ...(it.sent === 'd' ? { voice: 'x', auto: 1 } : {}) };
}

// ---- marking: compare word by word with the closest correct sentence
const toks = s => s.normalize('NFC').replace(/[„“”"]/g, '').split(/\s+/).map(x => x.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '').replace(/^gerne$/, 'gern')).filter(Boolean);
function align(g, r) {                                     // longest common run of words; returns what is left over on both sides
  const a = g.map(plain), b = r.map(plain), L = [...Array(a.length + 1)].map(() => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const okG = new Set(), okR = new Set(), gaps = [[[], []]]; let i = 0, j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) { okG.add(i++); okR.add(j++); gaps.push([[], []]); }
    else if (j >= b.length || (i < a.length && L[i + 1][j] >= L[i][j + 1])) gaps.at(-1)[0].push(i++); else gaps.at(-1)[1].push(j++);
  }
  return { okG, okR, gaps: gaps.filter(x => x[0].length || x[1].length), miss: Math.max(g.length, r.length) - okG.size };
}
const caps = s => s.replace(/Ä/g, 'Ae').replace(/Ö/g, 'Oe').replace(/Ü/g, 'Ue').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
function closest(q, given) {
  const g = toks(given); return q.ans.map(a => { const r = toks(a), al = align(g, r); return { a, g, r, ...al, d: dist(plain(given), plain(a)), cs: r.filter((x, i) => caps(x) !== caps(g[i] || '')).length }; }).sort((x, y) => x.miss - y.miss || x.d - y.d || x.cs - y.cs)[0];
}
function markSent(q, given) {
  if (!given.trim()) return 0; const c = closest(q, given);
  if (!c.miss) return c.g.every((x, i) => caps(x) === caps(c.r[i])) && (given.match(/,/g) || []).length >= Math.min(...q.ans.filter(a => plain(a) === plain(c.a)).map(a => (a.replace(/,$/, '').match(/,/g) || []).length)) ? 2 : 1;
  if (c.miss > 1 || c.gaps.length !== 1 || c.gaps[0][0].length !== 1 || c.gaps[0][1].length !== 1) return 0;
  const x = low(c.g[c.gaps[0][0][0]]), y = low(c.r[c.gaps[0][1][0]]);       // one typo is fine, a wrong form is not
  return y.length > 4 && dist(x, y) === 1 && !VFORM[x] && !WHEN[x] && !WORD[x] && !isArt(x) && x.slice(0, -2) !== y.slice(0, -2) && x.slice(-2) === y.slice(-2) ? 1 : 0;
}
const SUBORD = /^(weil|dass|wenn|ob|obwohl|als|bevor|nachdem|bis|während)$/;
function orderWhy(c) {
  const r = c.r, k = r.findIndex((x, i) => SUBORD.test(low(x)) && !(low(x) === 'als' && /er$/.test(r[i - 1] || ''))), ends = c.a.split(',')[k > 0 ? 1 : 0], last = k >= 0 && toks(ends || c.a).at(-1);
  if (k >= 0 && last) return k === 0 && c.a.includes(',') ? `${r[0]} sends its verb to the end: ${ends}. Then the main part starts with its verb.` : `${low(r[k])} sends the verb to the end of its part: ... ${last}.`;
  const v = r.findIndex(x => VFORM[low(x)]), w = c.g.findIndex(x => plain(x) === plain(r[v] || ''));
  if (v === 0 && w !== 0) return 'This sentence starts with the verb.'; if (v > 0 && w !== v) return `The verb ${r[v]} has to be the second element. "${r.slice(0, v).join(' ')}" is the first.`;
  const z = r.at(-1); if (r.length > 3 && plain(z) !== plain(c.g.at(-1)) && (VFORM[low(z)] || VFORM[low(r[v] || '')]?.length && /^[a-zäöü]+(en|t)$/.test(z))) return `"${z}" goes to the end.`;
  const i = r.findIndex((x, n) => plain(x) !== plain(c.g[n] || '')); return i > 0 ? `It is right up to "${r.slice(0, i).join(' ')}". Then comes "${r[i]}".` : '';
}
function diagnoseSent(q, given) {
  const it = q.it, c = closest(q, given || ''), TO = { gender: 'genus', article: 'genus', ending: 'verb', order: 'v2', plural: 'plural', case: 'akk' };
  const show = (ok, l, tag) => l.map((x, i) => ok.has(i) ? esc(x) : `<${tag}>${esc(x)}</${tag}>`).join(' ');
  const out = (type, lead, pts = []) => ({ type, lead, points: [it.note, ...pts].filter((x, i, l) => x && l.indexOf(x) === i).slice(0, 5), topic: it.skill || (type === 'order' && toks(c.a).slice(1).some(x => SUBORD.test(x)) ? 'neben' : TO[type]) || '', right: c.a, diff: given ? `<p class="small">You wrote</p><p lang="de">${show(c.okG, c.g, 's')}</p>` : '', rightHtml: show(given ? c.okR : new Set(c.r.keys()), c.r, 'mark') + (c.a.match(/[.!?,]$/)?.[0] || '') });
  if (!given.trim()) return out('blank', 'Read the sentence aloud, then try it again in a moment.');
  if (!c.miss) { const l = c.r.filter((x, i) => caps(x) !== caps(c.g[i])); return l.length ? out('spelling', `The words are right. Check capital letters: ${l.join(', ')}.`, ['Nouns, the first word and the formal Sie, Ihnen, Ihr always start with a capital letter.']) : out('spelling', 'Only the comma is missing.', ['A comma separates the two parts of the sentence.']); }
  const key = l => l.map(plain).sort().join(' '); if (key(c.g) === key(c.r)) return out('order', 'All the words are right, but the order is not.', [orderWhy(c)]);
  const found = [], pts = [];
  for (const [gi, ri] of c.gaps) {
    if (gi.length === ri.length) gi.forEach((x, n) => { const r = ri[n], d = diagnose({ it: { q: c.r.map((t, k) => k === r ? '___' : t).join(' '), skill: it.skill }, ans: [c.r[r]] }, c.g[x]), noun = c.r.slice(r + 1, r + 4).find(t => NOUN[t]); if (d.type === 'case' && !it.note && /^(der|(k|m|d|s)?ein|ihr|unser|dieser)$/.test(low(c.g[x])) && /^(den|(k|m|d|s)?einen|ihren|unseren|diesen)$/.test(low(c.r[r])) && NOUN[noun]?.g === 'der') d.points.unshift(`${noun} is masculine (der ${noun}) and not the subject here, so ${low(c.g[x])} becomes ${low(c.r[r])}.`); found.push(d); });
    else {
      const gone = ri.map(i => c.r[i]).filter(x => !c.g.some(y => plain(y) === plain(x))), extra = gi.map(i => c.g[i]).filter(x => !c.r.some(y => plain(y) === plain(x)));
      if (gone.length && extra.length) pts.push(`Instead of "${extra.join(' ')}" write "${gone.join(' ')}".`); else if (gone.length) pts.push(`Missing: ${gone.join(', ')}.`); else if (extra.length) pts.push(`Not needed: ${extra.join(', ')}.`); else pts.push(orderWhy(c));
    }
  }
  const main = found.find(d => !/^(word|spelling|umlaut)$/.test(d.type)) || found[0];
  if (!main) return out(pts[0] && pts[0] === orderWhy(c) ? 'order' : 'word', pts[0] || 'Compare your sentence with the correct one.', pts.slice(1));
  return out(main.type, main.lead, [...main.points, ...found.filter(d => d !== main).map(d => d.lead), ...pts]);
}

// ---- writing an exam text point by point
const coachBox = w => `<details class="sheet" id="coach"><summary>Build it point by point</summary><div class="stack"><p class="small">Write one or two short sentences for each point. Then put them together and improve the text.</p>
  ${[['Greeting', w.part === 1 ? 'Hallo ... , / Liebe ... ,' : 'Sehr geehrte Frau ... , / Sehr geehrter Herr ... ,'], ...w.pts.map((p, i) => [`Point ${i + 1}`, p]), ['Ending', w.part === 1 ? 'Viele Grüße / Bis bald!' : 'Mit freundlichen Grüßen + your name']].map(([t, p], i) => `<label>${t}: <span class="small" lang="de">${esc(p)}</span><input id="c-${i}" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label>`).join('')}
  <div><button type="button" class="sec" data-act="join">Put it together</button></div></div></details>`;
function joinParts() {
  const w = WRITE[X.ids[X.i]], v = [0, 1, 2, 3, 4].map(i => $('#c-' + i).value.trim()), no = [1, 2, 3].filter(i => !v[i]); if (no.length) return toast(`Point ${no.join(' and ')} is still empty. A missing point costs marks.`);
  const mid = v.slice(1, 4).map(x => /[.!?]$/.test(x) ? x : x + '.').join(' '), hi = v[0] && !/[,!]$/.test(v[0]) ? v[0] + ',' : v[0], sep = w.part === 1 ? ' ' : '\n';
  const t = $('#text'); if (t.value.trim() && !X.joined) { X.joined = 1; return toast('This replaces the text below. Tap again to confirm.'); } X.joined = 0;
  t.value = [hi, hi ? mid[0].toLowerCase() === mid[0] || NOUN[mid.match(/^[\p{L}-]+/u)?.[0]] || /^(Sie|Ihr|Ihre|Ihnen)\b/.test(mid) ? mid : mid[0].toLowerCase() + mid.slice(1) : mid, v[4]].filter(Boolean).join(sep); countWords(); $('#coach').open = false; t.focus(); toast('Now read it once more and check the verbs.');
}
