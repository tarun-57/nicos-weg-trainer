// Readiness per level, and whether the pace is enough for the A2 exam date. Everything is worked out from saved progress; nothing new is stored.
const SPARE = 10;                                          // days kept free before the exam for review and mocks
const planOf = ch => EXAM.days.findIndex(d => d.ch.includes(ch)) + 1;
const LEVEL = { a1: CHAPTERS.filter(c => c.id.startsWith('a1')), a2: CHAPTERS.filter(c => c.id.startsWith('a2')) };
const SECTIONS = [['l', 'Lesen'], ['h', 'Hören'], ['w', 'Schreiben'], ['s', 'Sprechen']];
const A1TASKS = Object.values(STEP_BY).filter(s => s.need <= LEVEL.a1.length).map(s => s.id);
const EXAMTASKS = Object.keys(NEED).filter(k => k !== 'mock' && !k.startsWith('boss'));
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
function memory(list) {                                    // learned counts half, remembered over several days counts fully
  const lv = list.map(i => cardOf(i)?.[0] || 0), kept = lv.filter(x => x >= 3).length, learning = lv.filter(x => x > 0).length - kept;
  return { kept, learning, total: list.length, v: list.length ? (kept + learning / 2) / list.length : 0 };
}
function levelReady(l) {
  const ch = LEVEL[l], words = memory(ch.flatMap(c => c.words)), grammar = memory(ch.flatMap(c => c.drills)), done = ch.filter(c => lessonsDone(c.id) === 4).length;
  const sec = SECTIONS.map(([k, t]) => [t, sectionScore(k)]), got = A1TASKS.filter(id => S.main.res[id]?.length);
  const tasks = l === 'a1' ? got.reduce((a, id) => a + S.main.res[id].at(-1)[1], 0) / A1TASKS.length : sec.reduce((a, [, r]) => a + (r?.v || 0), 0) / 4;
  const w = l === 'a1' ? [.35, .35, .3] : [.25, .25, .5];
  return { done, of: ch.length, words, grammar, tasks, got: got.length, sec, v: words.v * w[0] + grammar.v * w[1] + tasks * w[2] };
}
// Each check: s 0 fine, 1 slightly behind, 2 off track; t title, d what is pending, act a button or link.
function examCheck() {
  const t = today(), left = S.main.exam - t, n = planDay(), all = CHAPTERS.map(c => c.id), rest = all.filter(c => lessonsDone(c) < 4), done = all.length - rest.length, checks = [];
  const late = rest.filter(c => planOf(c) < n), pace = done / Math.max(1, n), finish = rest.length ? pace ? t + Math.ceil(rest.length / pace) : null : t, last = S.main.exam - SPARE;
  const need = rest.length / Math.max(1, last - t), rate = need <= 1 ? 'about one chapter a day' : `${Math.ceil(need)} chapters a day`, names = l => l.slice(0, 3).map(chName).join(', ') + (l.length > 3 ? ` and ${l.length - 3} more` : '');
  checks.push({ t: 'Chapters', act: rest.length ? ['#route', 'Open route'] : null,
    s: !rest.length ? 0 : finish === null ? (n > 2 ? 2 : 1) : finish > last ? 2 : late.length > 3 ? 1 : 0,
    d: !rest.length ? 'All 38 are finished.' : `${rest.length} of 38 left. ` + (finish === null ? `None finished yet. You need ${rate}.` : finish > last ? `At your pace you finish on ${dayText(finish)}, too late to leave ${SPARE} days for exam practice. You need ${rate}.` : `At your pace you finish on ${dayText(finish)}, ${plural(S.main.exam - finish, 'day')} before the exam.`) + (late.length ? ` Behind your 14-day plan: ${names(late)}.` : '') });
  const du = due().length, nu = fresh().length, wait = du + nu, seen = items(open), kept = memory(seen);
  const weakMem = left <= 14 && seen.length && kept.kept / seen.length < .6;
  checks.push({ t: 'Review', act: wait ? ['review', 'Review'] : null, s: wait > 150 ? 2 : wait > 60 || weakMem ? 1 : 0,
    d: (wait ? `${du} due and ${nu} new waiting.${wait > 60 ? ' More than two rounds have piled up.' : ''}` : 'Nothing is waiting.') + (weakMem ? ` Only ${pct(kept.kept, seen.length)}% of your items are remembered over several days. Aim for 60%.` : '') });
  const low = Object.keys(S.main.sk).filter(k => TOPIC[k]).map(skillStat).filter(s => s.n >= 5 && s.w > 1 && s.acc < .7).sort((a, b) => a.acc - b.acc);
  checks.push({ t: 'Grammar', act: low.length ? ['drillt', 'Drill', low[0].k] : null, s: low.length > 2 ? 1 : 0,
    d: low.length ? `Under 70% right: ${low.slice(0, 3).map(s => TOPIC[s.k].title).join('; ')}${low.length > 3 ? ` and ${low.length - 3} more` : ''}.` : 'No topic with five or more answers is under 70%.' });
  const avail = EXAMTASKS.filter(ready), todo = avail.filter(id => !S.main.res[id]?.length).sort((a, b) => needOf(a) - needOf(b)), weak = SECTIONS.filter(([k]) => { const r = sectionScore(k); return r && r.v < .6; }).map(x => x[1]);
  checks.push({ t: 'Exam tasks', idle: !avail.length, act: todo.length ? ['task', 'Start one', todo[0]] : weak.length ? ['#exam', 'Practise'] : null,
    s: left <= 14 && (weak.length || todo.length > 8) ? 2 : weak.length || todo.length > 4 ? 1 : 0,
    d: !avail.length ? `The first one opens ${needText(EXAMTASKS.reduce((a, b) => needOf(b) < needOf(a) ? b : a)).toLowerCase().replace(/a(\d)/, 'A$1')}.` : `${avail.length - todo.length} of ${avail.length} open tasks done.${weak.length ? ` Under the 60% pass mark: ${weak.join(', ')}.` : ''}` });
  const m = S.main.mocks.filter(x => x.done).at(-1), wr = m && ['lesen', 'hoeren', 'schreiben'].reduce((a, k) => a + (m.s[k] || 0), 0), pass = m && wr >= 45 && m.s.sprechen >= 15;
  checks.push({ t: 'Mock exam', idle: !m, act: ready('mock') && !pass ? ['task', m ? 'Open' : 'Start', 'mock'] : null, s: pass ? 0 : left <= 5 ? 2 : m || left <= SPARE ? 1 : 0,
    d: m ? `Written ${wr.toFixed(0)} of 75 (45 needed), speaking ${m.s.sprechen.toFixed(0)} of 25 (15 needed).` : ready('mock') ? 'Not done yet.' : 'Opens after the last chapter.' });
  const s = Math.max(...checks.map(c => c.s)), every = memory(Object.values(ITEM));
  return { left, s, checks, label: left < 0 ? 'Your exam date has passed' : ['On track for the A2 exam', 'Slightly behind for the A2 exam', 'Not on track for the A2 exam'][s],
    rest: [plural(rest.length, 'chapter'), `${(every.total - every.kept).toLocaleString('en-GB')} words and grammar items to remember`, plural(EXAMTASKS.filter(id => !S.main.res[id]?.length).length, 'exam task'), ...(pass ? [] : ['a passed mock exam'])] };
}
function readyHtml() {
  const e = examCheck(), a1 = levelReady('a1'), a2 = levelReady('a2'), p = v => Math.round(v * 100);
  const btn = a => !a ? '' : a[0][0] === '#' ? `<a class="btn sec" href="${a[0]}">${a[1]}</a>` : `<button class="sec" data-act="${a[0]}" data-arg="${a[2] || ''}">${a[1]}</button>`;
  const bar = (t, v, txt, cls = 'plain') => `<div class="meter"><span>${t}</span><div class="track ${cls}"><i style="width:${p(v)}%"></i></div><b>${txt ?? p(v) + '%'}</b></div>`;
  const mem = r => `<p class="small">Words: ${r.words.kept} remembered and ${r.words.learning} learning, of ${r.words.total}. Grammar questions: ${r.grammar.kept} remembered and ${r.grammar.learning} learning, of ${r.grammar.total}. Remembered counts fully, learning counts half.</p>`;
  const list = [...e.checks].sort((a, b) => b.s - a.s);
  return `<section class="band stack" id="track"><h1>${e.label}</h1>${e.left < 0 ? '<p>Set a new exam date in Settings below to see whether you are on track.</p>' : `<p class="lead">${e.left ? `${plural(e.left, 'day')} to go.` : 'It is today. Viel Erfolg!'} ${e.s ? 'Pending items are at the top.' : 'Nothing is overdue. Keep this pace.'}</p>
    <ul class="quest">${list.map(c => `<li class="${c.s ? 'late' + c.s : c.idle ? '' : 'done'}"><span class="tick" aria-label="${c.idle && !c.s ? 'Not due yet' : ['Fine', 'Slightly behind', 'Off track'][c.s]}">${c.s ? '!' : c.idle ? '' : '✓'}</span><div class="grow"><b>${c.t}</b><br><span class="small">${esc(c.d)}</span></div>${btn(c.act)}</li>`).join('')}</ul>
    <p class="small"><b>Left before the exam:</b> ${e.rest.join(', ')}.</p>`}</section>
  <section class="band soft cols"><div class="stack"><div class="row between"><h2>A1 readiness</h2><b class="big2">${p(a1.v)}%</b></div><p>${a1.done} of ${a1.of} chapters finished.</p><div>${bar('Words', a1.words.v)}${bar('Grammar', a1.grammar.v)}${bar('Tasks', a1.tasks)}</div>${mem(a1)}<p class="small">Tasks: ${a1.got} of ${A1TASKS.length} short speaking and writing tasks done. This measures your A1 basics. The app has no Goethe A1 exam papers.</p></div>
  <div class="stack"><div class="row between"><h2>A2 readiness</h2><b class="big2">${p(a2.v)}%</b></div><p>${a2.done} of ${a2.of} chapters finished.</p><div>${bar('Words', a2.words.v)}${bar('Grammar', a2.grammar.v)}${a2.sec.map(([t, r]) => bar(t, r?.v || 0, r ? (r.v * 25).toFixed(0) + ' / 25' : 'No data', '')).join('')}</div>${mem(a2)}<p class="small">The red line is the 60% pass mark. Section points come from your latest five results and are an estimate, not an official score. The four sections count for half.</p></div></section>`;
}
