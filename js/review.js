// Review sessions: choosing items, turning them into questions, marking answers.
const NO_QUIZ = /^das (Weihnachten|Ostern|Silvester|Neujahr)$/;
const artOf = w => (w.de.match(/^(der|die|das) /) || [])[1];
const core = w => w.de.replace(/^(der|die|das|sich) /, '');
const others = (w, f, n = 3) => { const v = f(w), seen = new Set([v]), out = []; for (const o of shuffle([...CH_BY[w.ch].words, ...shuffle(CHAPTERS).slice(0, 2).flatMap(c => c.words)])) { const x = f(o); if (!seen.has(x)) { seen.add(x); out.push(x); if (out.length === n) break; } } return out; };

function question(it, lvl, want) {
  if (it.sent) return sentQ(it);
  if (it.q) return { it, kind: 'type', ask: it.follow ? 'Check it stuck' : TOPIC[it.skill].title, big: it.q.replace('___', '_____'), hint: it.hint, ans: it.a.split('/'), full: it.q.replace('___', it.a.split('/')[0]).replace(/ \([^)]*\)/g, ''), strict: true };
  const w = it, noun = artOf(w), kinds = [];
  if (lvl <= 0) kinds.push('mean');
  else if (lvl === 1) { kinds.push('hear'); if (noun && !NO_QUIZ.test(w.de) && !/plural/.test(w.en)) kinds.push('art', 'art'); if (gap(w)) kinds.push('gap'); }
  else if (lvl === 2) kinds.push('word');
  else { kinds.push('word', 'dict'); const n = w.ex.split(' ').length; if (n >= 4 && n <= 9 && !/[.!?] ./.test(w.ex)) kinds.push('order'); if (noun && w.pl && w.pl !== core(w)) kinds.push('plural'); }
  const k = want && (want !== 'gap' || gap(w)) ? want : kinds[Math.random() * kinds.length | 0], pick = (a, wrong) => ({ ans: [a], opts: shuffle([a, ...wrong]) });
  switch (k) {
    case 'mean': return { it, kind: 'pick', ask: 'What does this mean?', big: w.de, voice: 'w', ...pick(w.en, others(w, x => x.en)) };
    case 'hear': return { it, kind: 'pick', ask: 'Listen. What did you hear?', big: '', voice: 'w', auto: 1, ...pick(w.en, others(w, x => x.en)) };
    case 'art': return { it, kind: 'pick', ask: 'der, die or das?', big: '___ ' + core(w), hint: w.en, ans: [noun], opts: ['der', 'die', 'das'], cls: 'three' };
    case 'gap': return { it, kind: 'pick', ask: 'Which word fits?', big: gap(w), hint: w.exEn, ...pick(core(w), others(w, core)) };
    case 'plural': return { it, kind: 'type', ask: 'Write the plural', big: w.de, hint: w.en, ans: ['die ' + w.pl, w.pl], strict: true };
    case 'order': return { it, kind: 'order', ask: 'Put the sentence in order', big: '', hint: w.exEn, ans: [w.ex], tiles: shuffle(w.ex.replace(/[.!?]$/, '').split(' ')) };
    case 'dict': return { it, kind: 'type', ask: 'Listen and write the sentence', big: '', voice: 'x', auto: 1, ans: [w.ex], loose: 2 };
    default: return { it, kind: 'type', ask: noun ? 'Write it in German, with the article' : 'Write it in German', big: w.en, ans: /^sich /.test(w.de) ? [w.de, core(w)] : [w.de], noun };
  }
}
function gap(w) { const c = core(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), r = new RegExp('(^|[^\\p{L}])' + c + '(?![\\p{L}])', 'u'); return r.test(w.ex) ? w.ex.replace(r, '$1_____') : ''; }

function mark(q, given) {                                  // 2 right, 1 right with a small slip, 0 wrong
  if (q.kind === 'pick') return given === q.ans[0] ? 2 : 0;
  if (q.sent) return markSent(q, given);
  const g = plain(given); let best = 0;
  for (const a of q.ans) {
    const p = plain(a); if (g === p) return 2;
    if (q.strict || q.kind === 'order') continue;
    if (q.noun && g.split(' ')[0] !== p.split(' ')[0]) continue;     // the article must be right
    if (p.length > 4 && dist(g, p) <= (q.loose || 1)) best = 1;
  }
  return best;
}

// ---- running a session
let R = null;
const ROUND = { due: 20, fresh: 20 };
function startReview() {
  const old = due().slice(0, ROUND.due), nu = fresh().slice(0, ROUND.fresh);
  if (!old.length && !nu.length) return toast('Nothing to review. Tick off a lesson first.');
  runSession({ title: 'Daily review', queue: [...weave(old, nu)], onEnd: () => { day().rev++; save(); } });
}
function weave(a, b) { const out = [], n = a.length + b.length; let i = 0, j = 0; for (let k = 0; k < n; k++) (j * a.length <= i * b.length && j < b.length) || i >= a.length ? out.push(b[j++]) : out.push(a[i++]); return out; }
function startSkill(k, onEnd) {                              // one topic: the learner's own questions first, then fresh ones
  const pool = shuffle(items(i => i.q && i.skill === k && open(i))).sort((a, b) => (cardOf(b)?.[3] || 0) - (cardOf(a)?.[3] || 0)).slice(0, 5), seen = new Set(pool.map(i => i.q));
  while (pool.length < 10) { const g = GEN[k] && similar(k, seen); if (!g || !g.gen) break; seen.add(g.q); pool.push(g); }
  if (!pool.length) return toast('Finish the chapter for this topic first.');
  runSession({ title: TOPIC[k].title, queue: pool, onEnd });
}
function startMixed(onEnd) { const l = shuffle(items(i => i.q && open(i))).slice(0, 10); if (!l.length) return toast('Finish a chapter first.'); runSession({ title: 'Mixed grammar', queue: l, onEnd }); }
function startChapter(ch) { const c = CH_BY[ch], l = shuffle([...shuffle(c.drills).slice(0, 5), ...shuffle(c.words).slice(0, 9)].filter(open)); if (!l.length) return toast('Tick off a lesson of this chapter first.'); runSession({ title: c.de, queue: l }); }
const BUILD = w => { const n = w.ex.split(' ').length; return n >= 3 && n <= 7 && !/[.!?,] ./.test(w.ex); };
function startBuild(ch) { const l = shuffle(CH_BY[ch].words.filter(BUILD)).slice(0, 5); runSession({ title: 'Build and say', queue: l, kind: 'order', say: 1, light: 1, onEnd: r => { reward('b-' + ch, r.right / Math.max(1, r.asked), 40); day().write++; } }); }
function startHard() { runSession({ title: 'Your hardest words', queue: hardWords().slice(0, 12).map(h => h.w), kindOf: Object.fromEntries(hardWords().map(h => [h.w.id, { gender: 'art', article: 'word', plural: h.w.pl ? 'plural' : 'word', meaning: 'mean', spelling: 'word', umlaut: 'word' }[h.why[0]?.[0]]])) }); }
function startBoss(id) {
  const chs = id === 'boss-a1' ? CHAPTERS.filter(c => c.id < 'a2').map(c => c.id) : EXAM.days[+id.slice(5)].ch, n = id === 'boss-a1' ? 20 : 12;
  const g = shuffle(chs.flatMap(c => CH_BY[c].drills)).slice(0, n / 2), w = shuffle(chs.flatMap(c => CH_BY[c].words)).slice(0, n - g.length);
  runSession({ title: id === 'boss-a1' ? 'A1 checkpoint' : 'Boss round', queue: shuffle([...g, ...w]), lives: id === 'boss-a1' ? 5 : 3, boss: id });
}
function runSession(o) { R = { ...o, total: o.queue.length, done: 0, combo: 0, best: 0, pts: 0, right: 0, asked: 0, shown: new Set(), t0: Date.now() }; scrollTo(0, 0); next(); }
function next() {
  hush();
  if (!R.queue.length || (R.lives !== undefined && R.lives <= 0)) return endSession();
  const it = R.queue.shift(), c = cardOf(it), seen = c && c[2];
  if (!it.q && !it.sent && !seen && !R.boss && !R.kind && !R.shown.has(it.id)) { R.shown.add(it.id); R.queue.splice(Math.min(4, R.queue.length), 0, it); R.q = { it, kind: 'learn' }; }
  else R.q = question(it, R.boss ? 2 : (c?.[0] ?? 0), R.kind || R.kindOf?.[it.id]);
  R.given = ''; R.state = 'ask'; R.order = []; drawSession();
  if (R.q.auto) sayQ(); else if (R.q.kind === 'learn') sayWord(it);
}
const sayQ = () => R.q.sent ? saySent(R.q.it) : R.q.voice === 'x' ? sayEx(R.q.it) : sayWord(R.q.it);
const keysRow = '<div class="row keys">' + ['ä', 'ö', 'ü', 'ß'].map(k => `<button type="button" data-act="key" data-arg="${k}">${k}</button>`).join('') + '</div>';
function drawSession() {
  const q = R.q, w = q.it; let body;
  const head = `<div class="row"><button class="text" data-act="quit">Stop</button><div class="bar" role="progressbar" aria-label="Session progress" aria-valuenow="${pct(R.done, R.total)}"><i style="width:${pct(R.done, R.total)}%"></i></div><span class="combo">${R.lives !== undefined ? R.lives + (R.lives === 1 ? ' life' : ' lives') : R.combo > 1 ? R.combo + ' in a row' : R.pts + ' pts'}</span></div>`;
  if (q.kind === 'learn') body = `<p class="ask">New ${artOf(w) ? 'noun' : 'word'} from ${esc(CH_BY[w.ch].de)}</p><div class="row"><span class="big">${esc(w.de)}</span>${sayBtn('sayw', w.id, 'Play the word')}</div><p>${esc(w.en)}${w.pl ? ` · <span class="small">plural: die ${esc(w.pl)}</span>` : ''}</p><div class="text">${esc(w.ex)} ${sayBtn('sayx', w.id, 'Play the sentence')}\n<span class="small">${esc(w.exEn)}</span></div><div><button data-act="next" id="go">Got it</button></div>`;
  else {
    const locked = R.state !== 'ask';
    body = `<p class="ask">${esc(q.ask)}</p>${q.big ? `<div class="row"><span class="big">${esc(q.big)}</span>${q.voice ? sayBtn('sayq', '', 'Play') : ''}</div>` : ''}${q.hint ? `<p>${esc(q.hint)}</p>` : ''}${q.voice && !q.big ? `<div class="row"><button class="sec" data-act="sayq">${SPK.replace('<svg', '<svg width="22" height="22"')} Play again</button></div>` : ''}`;
    if (q.kind === 'pick') body += `<div class="opts ${q.cls || ''}">${q.opts.map((o, i) => `<button class="opt ${locked ? o === q.ans[0] ? 'right' : o === R.given ? 'wrong' : '' : ''}" data-act="pick" data-arg="${i}" ${locked ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`;
    if (q.kind === 'type') body += `<form data-form="answer" class="stack">${q.sent ? `<textarea id="answer" class="one" rows="2" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Your sentence" ${locked ? 'readonly' : ''}>${esc(R.given)}</textarea>` : `<input id="answer" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Your answer" value="${esc(R.given)}" ${locked ? 'readonly' : ''}>`}${locked ? '' : keysRow + '<div class="row"><button>Check</button><button type="button" class="text" data-act="giveup">I don\'t know</button></div>'}</form>`;
    if (q.kind === 'order') body += `<div class="row tiles">${R.order.map((t, i) => `<button class="opt slim" data-act="untile" data-arg="${i}" ${locked ? 'disabled' : ''}>${esc(q.tiles[t])}</button>`).join('')}</div><div class="row">${q.tiles.map((t, i) => R.order.includes(i) ? '' : `<button class="opt slim" data-act="tile" data-arg="${i}">${esc(t)}</button>`).join('')}</div>${locked ? '' : `<div><button data-act="checkorder" ${R.order.length < q.tiles.length ? 'disabled' : ''}>Check</button></div>`}`;
    if (locked) body += feedback();
  }
  $('#app').innerHTML = `<section class="stage" aria-label="${esc(R.title)}">${head}<div class="stack">${body}</div></section>`;
  document.body.classList.add('busy');
  (R.state === 'ask' ? $('#answer') || $('#go') : $('#cont'))?.focus({ preventScroll: true });
}
function answer(given) {
  if (!R || R.state !== 'ask') return;
  const q = R.q, m = mark(q, given); R.given = given; R.mark = m; R.state = 'told'; R.asked++;
  R.d = m === 2 ? null : diagnose(q, given); if (m < 2 && R.d.type === 'blank' && given) R.d.type = 'word';
  R.undo = { srs: JSON.stringify(S.srs[q.it.ch]?.[q.it.k] ?? null), sk: JSON.stringify(S.main.sk[q.it.skill] ?? null), log: S.main.log.length, combo: R.combo, queue: [...R.queue], total: R.total };
  noteSkill(q.it.skill, m > 0, m === 0 && /spelling|umlaut/.test(R.d.type)); if (R.d) noteMistake(q, R.d, given);
  settle(m > 0); ding(m > 0, R.combo); drawSession();
  if (q.sent) saySent(q.it).catch?.(() => {}); else if (q.it.ex && q.kind !== 'pick' || q.cls || q.kind === 'pick' && q.big.includes('_')) sayEx(q.it).catch?.(() => {});
}
function settle(ok) {
  const q = R.q; let p = q.it.gen || R.light ? (day().n++, q.it.sent ? 10 : 5) : grade(q.it, ok);
  if (q.it.sent && !q.it.w) (S.main.sent ||= {})[q.it.id] = [Date.now(), ok ? 0 : 1];
  if (ok) { R.combo++; R.best = Math.max(R.best, R.combo); p += Math.min(5, R.combo >> 1); R.right++; R.done++; R.pts += p; R.last = p; addXP(p); }
  else { R.combo = 0; if (R.lives !== undefined) { R.lives--; R.done++; } else { R.done += q.it.gen && !q.it.sent ? 1 : 0; if (!q.it.gen || q.it.sent) R.queue.splice(Math.min(5, R.queue.length), 0, q.it);
      const f = q.it.q && !q.it.follow && similar(q.it.skill, new Set([q.it.q, ...R.queue.map(i => i.q)])); if (f) { R.queue.unshift({ ...f, follow: 1, gen: 1, id: 'gen' }); R.total++; } } }
}
function override() {                                      // "my answer was right": put everything back and count it as correct
  const q = R.q, u = R.undo, it = q.it; if (R.lives !== undefined) R.lives++; if (R.lives !== undefined || it.gen && !it.sent) R.done--; R.queue = u.queue; R.total = u.total;
  if (!it.gen && !R.light) { const old = JSON.parse(u.srs); if (old) S.srs[it.ch][it.k] = old; else delete S.srs[it.ch][it.k]; } const sk = JSON.parse(u.sk); if (it.skill) { if (sk) S.main.sk[it.skill] = sk; else delete S.main.sk[it.skill]; noteSkill(it.skill, true); } S.main.log.pop();
  day().n--; R.combo = u.combo; settle(true); next();
}
const chName = id => (([l, n]) => +n ? `${l.toUpperCase()} Chapter ${n}` : `${l.toUpperCase()} Welcome`)(id.split('-'));
function feedback() {
  const q = R.q, w = q.it, ok = R.mark > 0, right = q.full || q.ans[0], d = R.d, t = d?.topic && TOPIC[d.topic];
  const head = `<strong class="${ok ? 'pop' : ''}">${R.mark === 2 ? `Richtig! +${R.last}` : ok ? `Almost! +${R.last}` : 'Not quite'}</strong>`;
  const say = R.say || R.kind ? '<p>Now say it aloud.</p>' : '';
  const info = w.q || w.sent ? w.w && ok ? `<p class="small">${esc(w.w.exEn)}</p>` : '' : `<p><b lang="de">${esc(w.de)}</b> = ${esc(w.en)}<br><span lang="de">${esc(w.ex)}</span> <span class="small">${esc(w.exEn)}</span></p>`;
  const read = d ? `<div class="row">${t ? `<button class="sec" data-act="topic" data-arg="${t.id}">Read more: ${chName(t.ch)}, ${esc(t.title)}</button>` : ''}${!w.q && !w.sent ? `<button class="sec" data-act="wordcard" data-arg="${w.id}">Study this word</button>` : ''}</div>` : '';
  return `<div class="fb ${ok ? '' : 'no'}" role="status">${head}${d ? `${d.diff || ''}${d.diff ? '<p class="small">Correct</p>' : ''}<p class="big2" lang="de">${d.rightHtml || esc(right)}</p><p><b>${esc(d.lead)}</b></p>${d.points.length ? `<ul class="why">${d.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}` : w.why ? `<p class="small">${esc(w.why)}</p>` : ''}${w.sent && d && w.w ? `<p class="small">${esc(w.w.exEn)}</p>` : ''}${info}${say}${read}
  <div class="row"><button data-act="next" id="cont">Continue</button>${!ok && q.kind !== 'pick' && R.given ? '<button class="text" data-act="override">My ' + (q.sent ? 'sentence' : 'answer') + ' was also right</button>' : ''}</div></div>`;
}
function endSession() {
  const r = R; R = null; let extra = '';
  if (r.boss) {
    const won = r.lives > 0;
    if (won) { const firstWin = !S.main.boss[r.boss]; S.main.boss[r.boss] = today(); addXP(firstWin ? 100 : 30); r.pts += firstWin ? 100 : 30; day().exam++; extra = `<p>You beat it with ${r.lives} ${r.lives === 1 ? 'life' : 'lives'} left.</p>`; }
    else extra = '<p>Out of lives. The questions you missed are back in your review, so try again after your next round.</p>';
  }
  r.onEnd?.(r); save(); flush(); document.body.classList.remove('busy');
  const left = due().length;
  $('#app').innerHTML = `<section class="stage"><h1>${r.boss && r.lives <= 0 ? 'So close' : 'Geschafft!'}</h1>${extra}<div class="stack"><p class="big">+${r.pts} points</p><p>${r.right} correct out of ${r.asked}. Best run: ${r.best} in a row.</p>${recap(r)}<p class="small">${left ? `${left} item${left === 1 ? ' is' : 's are'} still due.` : 'Nothing else is due. That is enough review for now.'}</p><div class="row"><a class="btn" href="#today" data-act="home">Back to today</a>${r.sent ? `<button class="sec" data-act="sent" data-arg="${r.sent}">More sentences</button>` : left || fresh().length ? '<button class="sec" data-act="review">Another round</button>' : ''}</div></div></section>`;
  stats();
}
function recap(r) {                                        // the end of a session names the pattern, not just the score
  const l = S.main.log.filter(x => x[0] >= r.t0); if (!l.length) return r.asked ? '<p>No mistakes this time.</p>' : '';
  const ty = {}, sk = {}; l.forEach(x => { ty[x[2]] = (ty[x[2]] || 0) + 1; if (x[3]) sk[x[3]] = (sk[x[3]] || 0) + 1; });
  const [t, n] = Object.entries(ty).sort((a, b) => b[1] - a[1])[0], k = Object.entries(sk).sort((a, b) => b[1] - a[1])[0]?.[0];
  return `<div class="sheet"><h3>What went wrong</h3><p>${n} of ${l.length} mistake${l.length === 1 ? '' : 's'}: <b>${TYPE[t][0]}</b>. ${esc(CAUSE[t])}</p>${k ? `<div class="row"><button class="sec" data-act="topic" data-arg="${k}">Read: ${esc(TOPIC[k].title)}</button></div>` : ''}</div>`;
}
