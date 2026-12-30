// Small speaking and writing tasks that match the chapters already finished, and the automatic text checks.
const STEP_BY = Object.fromEntries([...STEPS.say.map(s => ({ ...s, t: 'say' })), ...STEPS.form.map(s => ({ ...s, t: 'form' })), ...STEPS.text.map(s => ({ ...s, t: 'text' }))].map(s => [s.id, s]));
const needOf = id => STEP_BY[id]?.need ?? NEED[id] ?? 0;
const ready = id => id.startsWith('boss-') && id !== 'boss-a1' ? EXAM.days[+id.slice(5)].ch.every(c => lessonsDone(c) === 4) : reach() >= needOf(id);
const needText = id => { const c = CHAPTERS[needOf(id) - 1]; return 'After ' + chName(c.id).replace('Chapter ', ''); };
const lastDone = id => S.main.res[id]?.at(-1)?.[0] || 0;
const builds = () => CHAPTERS.slice(0, reach()).filter(c => c.words.filter(BUILD).length >= 4).map(c => 'b-' + c.id);
const STAGES = [[0, 'Single sentences', 'Build a sentence, say a sentence, fill in a form.'], [5, 'Two or three sentences', 'Short texts with sentence starters.'], [11, 'Short guided messages', 'Messages of 10 to 20 words, and Speaking part 1.'], [21, 'Full messages and emails', 'The SMS and email tasks from the exam, and Speaking part 2.'], [29, 'Full exam tasks', 'Everything in exam format, then the mock exam.']];
const stage = (n = reach()) => STAGES.findLastIndex(s => n >= s[0]);
// The pool for today's speaking or writing task: only things the finished chapters have prepared.
function pool() {
  const n = reach(), g = stage(), from = [0, 5, 11, 21, 21][g], ids = [...Object.keys(STEP_BY), ...Object.keys(NEED).filter(k => /^(w|s\d)/.test(k))].filter(id => ready(id) && needOf(id) >= from);
  if (g < 2) ids.push(...builds().slice(-3)); return ids;
}
function pickTask() {                                      // newest unlocked first, then the one not done for longest; fixed for the day
  const d = day(); if (d.task && (STEP_BY[d.task] || NEED[d.task] !== undefined || d.task.startsWith('b-')) && (doneToday(d.task) || ready(d.task))) return d.task;
  const l = pool(); if (!l.length) return ''; const val = id => id.startsWith('b-') ? CHAPTERS.findIndex(c => c.id === id.slice(2)) + 1 : needOf(id);
  d.task = l.sort((a, b) => lastDone(a) - lastDone(b) || val(b) - val(a))[0]; save(); return d.task;
}
function pickSetTask() { const l = Object.keys(NEED).filter(k => SETS[k] && ready(k)); if (!l.length) return ''; const d = day(); if (d.set && ready(d.set)) return d.set; d.set = l.sort((a, b) => lastDone(a) - lastDone(b) || needOf(b) - needOf(a))[0]; save(); return d.set; }
const doneToday = id => (S.main.res[id] || []).some(r => new Date(r[0]).toDateString() === new Date().toDateString()) || S.main.boss[id] === today();

function startStep(id) {
  if (id.startsWith('b-')) return startBuild(id.slice(2)); const s = STEP_BY[id];
  if (s.t === 'say') { X = { t: 'say', s, i: 0, ok: 0 }; return drawSay(); }
  if (s.t === 'form') { X = { t: 'form', s }; return tell('Form', `<div class="stack"><h2>${esc(s.title)}</h2><p>Read the text, then fill in the form with the exact information.</p><div class="text" lang="de">${esc(s.text)}</div><form data-form="form" class="stack">${s.f.map(([l], i) => `<label lang="de">${esc(l)}<input id="f-${i}" autocomplete="off" spellcheck="false" autocapitalize="off"></label>`).join('')}<div class="row"><button>Check</button></div></form></div>`); }
  X = { t: 'step', s }; drawStep(draft.get(id));
}
function drawSay(show) {
  const [cue, de] = X.s.c[X.i], n = X.s.c.length, p = X.s.id;
  tell(X.s.title, `<div class="stack"><p class="ask">Sentence ${X.i + 1} of ${n}. Say it aloud in German.</p><p class="big">${esc(cue)}</p>${show ? `<div class="text" lang="de">${esc(de)} ${sayBtn('sayp', `${p}|${X.i}`, 'Play the example')}</div><p>How was yours? A different correct sentence counts too.</p><div class="row"><button data-act="sayrate" data-arg="1">I said it</button><button class="sec" data-act="sayrate" data-arg="0.5">With mistakes</button><button class="sec" data-act="sayrate" data-arg="0">I got stuck</button></div>` : '<div class="row"><button data-act="sayshow">Show the sentence</button></div>'}</div>`);
  if (show) play(p, X.i);
}
function rateSay(v) { X.ok += +v; if (++X.i < X.s.c.length) return drawSay(); const s = X.ok / X.s.c.length, p = reward(X.s.id, s, 50); day().write++; endStep(`<h1>${Math.round(s * 100)}%</h1><p>You said ${X.s.c.length} sentences aloud. +${p} points</p>`); }
function endStep(html) { save(); hush(); $('#app .stage').innerHTML = `<div class="finish">${html}</div>${X.more || ''}<div class="row"><button data-act="quit">Finish</button></div>`; scrollTo(0, 0); }
function checkForm() {
  const rows = X.s.f.map(([l, a], i) => { const v = $('#f-' + i).value.trim(), ok = a.split('/').some(x => plain(x) === plain(v)); return { l, v, ok, a: a.split('/')[0] }; }), n = rows.filter(r => r.ok).length, p = reward(X.s.id, n / rows.length, 50); day().write++;
  X.more = `<div class="sheet">${rows.map(r => `<p lang="de"><b>${esc(r.l)}:</b> ${r.ok ? esc(r.v) + ' ✓' : `<s>${esc(r.v || 'leer')}</s> → ${esc(r.a)}`}</p>`).join('')}</div>${n < rows.length ? '<p>Copy names and streets letter by letter: in the exam the exact spelling counts.</p>' : ''}<div class="text" lang="de">${esc(X.s.text)}</div>`;
  ding(n === rows.length); endStep(`<h1>${n} of ${rows.length}</h1><p>+${p} points</p>`);
}
function drawStep(v = '') {
  const s = X.s; tell(s.title, `<div class="stack"><h2>${esc(s.title)}</h2><p>${esc(s.sit)}</p><div class="sheet"><ul>${s.pts.map((p, i) => `<li>${esc(p)}: <span class="small" lang="de">${esc(s.st[i])}</span></li>`).join('')}</ul></div><p class="small">${s.min} to ${s.max} words. Use the starters if they help. You can also say it aloud first.</p>
  <textarea id="text" lang="de" spellcheck="false" autocorrect="off" style="min-height:130px" aria-label="Your text">${esc(v)}</textarea>${keysRow}<div class="row">${micBtn()}<button data-act="stepdone">Check</button></div></div>`);
}
function stepDone() {
  const t = $('#text').value.trim(), s = X.s; rec?.stop(); if (wc(t) < 3) return toast('Write at least one sentence first.'); draft.set(s.id, t); X.text = t;
  tell(s.title, `<h1>Check it yourself</h1><div class="text" lang="de"><b>Your text</b>\n${esc(t)}</div>${checkBox(t, { min: s.min, max: s.max + 10, reg: /^g/.test(s.id) ? 'du' : '' })}<div class="text" lang="de"><b>Example</b>\n${esc(s.model)}</div>${copyBtn(`I am learning German and have finished ${chName(CHAPTERS[Math.max(0, reach() - 1)].id)} of Nicos Weg. Task: ${s.sit} (${s.pts.join('; ')}). My text: "${t}" Correct my mistakes and explain each one in simple English.`)}<div class="row"><button data-act="stepself" data-arg="1">All points, looks right</button><button class="sec" data-act="stepself" data-arg="0.6">Some mistakes</button><button class="text" data-act="stepback">Improve it</button></div>`);
}
function stepSelf(v) { const p = reward(X.s.id, +v, 60); draft.set(X.s.id, ''); day().write++; X.more = ''; ding(true); endStep(`<h1>Geschafft!</h1><p>+${p} points</p>`); }

// ---- automatic checks: only things that can be decided for certain or almost
const CASEOK = { der: { ein: 1, einen: 1, einem: 1 }, die: { eine: 1, einer: 1 }, das: { ein: 1, einem: 1 } };
function checkText(t, o = {}) {
  const out = [], n = wc(t), add = (ok, m) => out.push([ok, m]), sents = t.replace(/\n+/g, '. ').split(/(?<=[.!?])\s+/).filter(x => x.trim()), W = s => s.split(/[^\p{L}\d]+/u).filter(Boolean);
  if (o.min) add(n >= o.min && n <= o.max, n < o.min ? `${n} words. Write at least ${o.min}.` : n > o.max ? `${n} words. That is longer than needed.` : `${n} words: a good length.`);
  if (o.mail) { if (o.reg === 'Sie') { add(/^Sehr geehrte[r]? (Frau|Herr)/.test(t), 'Greeting: Sehr geehrte Frau ... or Sehr geehrter Herr ...'); add(/(Mit freundlichen|Freundliche|Viele) Grüßen?/.test(t), 'Ending: Mit freundlichen Grüßen'); if (/Sehr geehrte Herr|Sehr geehrter Frau/.test(t)) add(false, 'geehrte goes with Frau, geehrter with Herr.'); } else add(/^(Hallo|Hi|Liebe|Lieber|Hey)\b/.test(t), 'Greeting: Hallo ..., Liebe ... or Lieber ...'); }
  if (o.reg === 'du' && /[^.!?]\s(Sie|Ihnen|Ihre?n?)\b/.test(t) && /\b(du|dir|dich|dein\w*)\b/i.test(t)) add(false, 'You mix du and Sie. A message to a friend uses only du.');
  if (o.reg === 'Sie' && /\b(du|dir|dich|dein\w*)\b/i.test(t)) add(false, 'You used du or dein. A formal email uses only Sie, Ihnen and Ihr.');
  if (!o.spoken) { const small = sents.filter((s, i) => /^[a-zäöü]/.test(s.trim()) && i > 0 && !/,\s*$/.test(sents[i - 1])).length; if (small && !/,\s*\n/.test(t)) add(false, 'Start every sentence with a capital letter.');
    const nl = [...new Set(W(t).filter(x => /^[a-zäöü]/.test(x) && NOUN[cap(x)] && !WORDLOW.has(x) && !VFORM[x]))].slice(0, 3); if (nl.length) add(false, `Nouns need a capital letter: ${nl.map(cap).join(', ')}.`); }
  const seen = new Set();
  for (const m of t.matchAll(/\b([kKmMdDsS]?ein|[iI]hr|[uU]nser|[eE]in)(e|en|em|er)?\s+([A-ZÄÖÜ][\p{L}-]+)/gu)) { const N = NOUN[m[3]], e = m[2] || '', base = 'ein' + e; if (!N || N.g === 'pl' || N.w.pl === m[3] || seen.has(m[0])) continue; if (!CASEOK[N.g][base]) { seen.add(m[0]); add(false, `${m[1]}${e} ${m[3]}: ${m[3]} is ${N.g}, so check the ending.`); } }
  for (const s of sents) {
    let m = s.match(/\b(ich|du|er|wir)\s+([a-zäöüß]+)/i); const P = { ich: 0, du: 1, er: 2, wir: 3 };
    if (m) { const f = VFORM[low(m[2])], p = P[low(m[1])], before = s.slice(0, m.index); if (f && !f.some(x => x.p.includes(p)) && (!before.trim() || /(,|\b(und|aber|denn))\s*$/.test(before))) add(false, `"${m[0]}": ${m[2]} goes with ${who(f[0].p)}. Check the verb ending.`); }
    for (const o1 of s.matchAll(/\b(ich|du|er|wir)\b[^.,!?]*?\b(?:m[oö]chte\w*|nehm\w*|nimm\w*|trink\w*|hab\w*|hast|hat|such\w*|brauch\w*|kauf\w*|bestell\w*)\s+(?:[a-zäöü]+\s+)?((?:k|m|d|s)?ein)\s+([A-ZÄÖÜ][\p{L}-]+)/giu)) if (NOUN[o1[3]]?.g === 'der') add(false, `${o1[2]} ${o1[3]}: ${o1[3]} is der and the object here, so use ${o1[2]}en.`);
    m = s.match(/^\s*(Heute|Morgen|Gestern|Dann|Leider|Danach|Zuerst|Deshalb|Trotzdem|Am \p{L}+|Im \p{L}+)\s+(ich|du|er|wir|ihr)\s+(\p{L}+)/u); if (m) add(false, `"${m[0].trim()}": after ${m[1]} the verb comes next: ${m[1]} ${m[3]} ${m[2]} ...`);
    m = s.match(/\b(weil|dass|wenn|obwohl)\s+(ich|du|er|sie|wir|ihr|es)\s+(\p{L}+)\s+\p{L}+/u); const lastW = m && low(W(s.slice(m.index).split(/[,.!?]/)[0]).at(-1) || '');
    if (m && VFORM[low(m[3])] && !/^(sein|ihr|essen|leben)$/.test(low(m[3])) && !VFORM[lastW]?.some(x => x.p.includes({ ich: 0, du: 1, er: 2, es: 2, sie: 2, wir: 3, ihr: 4 }[low(m[2])]) || low(m[2]) === 'sie')) add(false, `After ${m[1]} the verb goes to the end: "${m[3]}" is too early.`);
  }
  return out;
}
const WORDLOW = new Set(CHAPTERS.flatMap(c => c.words).filter(w => !/^(der|die|das) /.test(w.de)).flatMap(w => low(w.de).split(' ')).concat(['morgen', 'abend', 'essen', 'leben', 'treffen', 'recht', 'paar', 'weg', 'arm', 'laut', 'ernst', 'schade', 'spät', 'gern', 'mittag']));
function checkBox(t, o) { const l = checkText(t, o); return `<div class="sheet"><h3>Automatic checks</h3><ul class="checks">${l.map(([ok, m]) => `<li class="${ok ? 'good' : 'bad'}"><b>${ok ? '✓' : '!'}</b> <span>${esc(m)}</span></li>`).join('') || '<li class="good"><b>✓</b> <span>Nothing found.</span></li>'}</ul><p class="small">These find common mistakes, not all of them.</p></div>`; }
let copyText = []; const copyBtn = t => { copyText.push(t); return `<div class="row"><button class="sec" data-act="copyc" data-arg="${copyText.length - 1}">Copy for Claude</button><span class="small">Copies a prompt with your text. Paste it into Claude for full marking.</span></div>`; };
async function copyClaude(i) { try { await navigator.clipboard.writeText(copyText[i]); toast('Copied. Paste it into Claude.'); } catch { const a = document.createElement('textarea'); a.value = copyText[i]; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); toast('Copied. Paste it into Claude.'); } }
