// Pages (sign-in, Today, Learn, Route, Exam, Progress) and all clicks.
{
  const main = $('#app'), VIEWS = { today: viewToday, learn: viewLearn, route: viewRoute, exam: viewExam, progress: viewProgress };
  const parts = () => decodeURIComponent(location.hash.slice(1)).split('/'), view = () => VIEWS[parts()[0]] ? parts()[0] : 'today';
  const chDone = ch => lessonsDone(ch) === 4;
  const DW = 'https://learngerman.dw.com';

  function render(top) {
    if (!S.main || R || X) return; document.body.classList.remove('out'); document.body.classList.remove('busy');
    const v = view(); document.querySelectorAll('#nav a').forEach(a => a.hash === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const openIds = [...main.querySelectorAll('details.ch[open]')].map(d => d.dataset.ch), y = scrollY;
    main.innerHTML = VIEWS[v](); openIds.forEach(id => { const d = main.querySelector(`details[data-ch="${id}"]`); if (d) d.open = true; });
    stats(); if (v === 'today') placeRoad(); scrollTo(0, top ? 0 : y);
  }
  window.quit = () => { clearInterval(tick); hush(); rec?.stop(); R = X = null; save(); flush(); render(true); };

  // ---- Sign-in
  function viewSignin(msg = '', email = '') {
    document.body.classList.add('out');
    main.innerHTML = `<section class="stage signin"><h1>Your German, on every device</h1><p>Sign in with the same email and password as Vocab Mountain.</p><form data-form="signin" class="stack"><label>Email<input id="email" type="email" autocomplete="username" required value="${esc(email)}"></label><label>Password<input id="pw" type="password" autocomplete="current-password" required></label>${msg ? `<p class="warn" role="alert">${esc(msg)}</p>` : ''}<div class="row"><button id="signin">Sign in</button></div></form><button class="text" data-act="local">Continue without an account (saved in this browser only)</button></section>`;
  }

  // ---- Today
  const D = 864e5;
  function viewToday() {
    const n = planDay(), left = S.main.exam - today(), d = day(), all = CHAPTERS.map(c => c.id), nu = fresh().length, du = due().length, r = reach(), nextCh = all.find(c => !chDone(c)), g = stage();
    const target = all.filter(c => planOf(c) <= Math.max(1, n) && !chDone(c)), behind = target.filter(c => planOf(c) < n).length, doneCh = all.filter(chDone).length;
    const weak = weakSkills()[0], task = r ? pickTask() : '', set = pickSetTask(), tdone = task && doneToday(task), sdone = set && doneToday(set), finished = d.rev && d.drill && (!r || d.sent) && (!task || tdone) && (!set || sdone);
    const li = (ok, t, s, btn) => `<li class="${ok ? 'done' : ''}"><span class="tick" aria-label="${ok ? 'Done' : 'To do'}">${ok ? '✓' : ''}</span><div class="grow"><b>${t}</b><br><span class="small">${s}</span></div>${btn}</li>`;
    const go = (act, arg, dn, label = 'Start') => `<button class="${dn ? 'sec' : ''}" data-act="${act}" data-arg="${arg}">${dn ? 'Again' : label}</button>`;
    const what = task && (STEP_BY[task]?.t === 'say' ? 'Say single sentences aloud, about 3 minutes' : STEP_BY[task]?.t === 'form' ? 'Read a short text and copy the facts, about 4 minutes' : STEP_BY[task] ? `${STEP_BY[task].min} to ${STEP_BY[task].max} words, with sentence starters` : task[0] === 'b' ? 'Put five sentences together and say them, about 4 minutes' : 'Exam format, using grammar you have covered');
    return `<section class="hero"><div class="say"><h1>${n < 1 ? 'Your course starts ' + dayText(S.main.start) : n <= 14 ? `Day ${n} of 14` : left >= 0 ? `${left} day${left === 1 ? '' : 's'} to your exam` : 'Keep your German fresh'}</h1><p>${nextCh ? `Next: ${chName(nextCh)}, <span lang="de">${esc(CH_BY[nextCh].de)}</span>` : 'All chapters finished. Now it is review and exam practice.'}</p><p><b>${doneCh} of 38 chapters</b> done${n <= 14 && left >= 0 ? `, exam in ${left} days` : ''}</p>${left >= 0 ? (e => `<p><a class="track-link" href="#progress">${e.label}</a></p>`)(examCheck()) : ''}<div class="row"><button data-act="review" ${nu + du ? '' : 'disabled'}>Start review</button></div></div>${ROAD}</section>
    <section class="band stack">${finished ? '<div class="finish"><h2>Done for today</h2><p>Rest, or go on with the next lesson.</p></div>' : '<h2>Today\'s quest</h2>'}
    <ul class="quest">${li(d.rev, 'Review', du + nu ? `${du} due, ${nu} new. One round takes about 15 minutes.` : 'Tick off a lesson below to unlock its words.', `<button class="${d.rev ? 'sec' : ''}" data-act="review" ${nu + du ? '' : 'disabled'}>${d.rev ? 'Another round' : 'Start'}</button>`)}
    ${r ? li(d.drill, weak ? `Weak spot: ${esc(TOPIC[weak.k].title)}` : 'Mixed grammar', weak ? `${Math.round(weak.acc * 100)}% right lately. Ten questions, with <a href="#learn/t/${weak.k}">the rule</a> to look at first.` : 'Ten questions from your chapters', go('drill', weak?.k || '', d.drill)) : ''}
    ${r ? li(d.sent, 'Write ten sentences', 'Build, rewrite, correct and translate whole sentences. About 6 minutes.', go('sent', 'mix', d.sent)) : ''}
    ${task ? li(tdone, esc(TITLE(task)), what, go('task', task, tdone)) : ''}${set ? li(sdone, esc(TITLE(set)), 'Exam format, using grammar you have covered', go('task', set, sdone)) : ''}
    ${ready('mock') && !S.main.mocks.some(m => m.done) ? li(false, 'Full mock exam', 'All four sections, about 95 minutes', go('task', 'mock')) : ''}</ul>
    ${r ? `<p class="small">Speaking and writing level: <b>${STAGES[g][1]}</b>. ${STAGES[g][2]}${STAGES[g + 1] ? ` Next level after ${chName(all[STAGES[g + 1][0] - 1])}: ${STAGES[g + 1][1].toLowerCase()}.` : ''}</p>` : ''}</section>
    <section class="band soft stack"><div class="row between"><h2>${target.length ? 'Lessons to finish' : 'Lessons are up to date'}</h2>${behind ? `<span class="small">${behind} chapter${behind === 1 ? '' : 's'} from earlier days</span>` : ''}</div><div>${(target.length ? target.slice(0, 4) : nextCh ? [nextCh] : []).map(c => chapter(c, true)).join('') || '<p>You have finished all 38 chapters.</p>'}</div>${target.length > 4 ? `<p class="small">${target.length - 4} more on the <a href="#route">route</a>.</p>` : ''}</section>`;
  }

  // ---- Learn: the one place to look things up
  const gOf = w => artOf(w) || '', noun = w => { const a = artOf(w); return a ? `<b lang="de" class="g-${a}">${a} ${esc(core(w))}</b>` : `<b lang="de">${esc(w.de)}</b>`; };
  const table = (t, cls = '') => `<div class="scroll"><table class="${cls}"><thead><tr>${t[0].map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${t.slice(1).map(r => `<tr>${r.map((x, i) => `<${i ? 'td' : 'th scope="row"'} lang="de">${esc(x)}</${i ? 'td' : 'th'}>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  window.topicHtml = (k, bare) => {
    const t = TOPIC[k], s = S.main.sk[k];
    return `<article class="stack topic" id="t-${k}">${bare ? `<h2>${esc(t.title)}</h2>` : `<h3>${esc(t.title)}</h3>`}<ul>${t.r.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${table(t.t)}
    <div class="ex">${t.x.map(x => { const [a, b] = x.split(' = '); return `<p><b lang="de">${esc(a)}</b><br><span class="small">${esc(b || '')}</span></p>`; }).join('')}</div>
    <div class="trap"><h4>Gotchas</h4><ul>${t.w.map(x => `<li>${esc(x).replace('→', '<b>→</b>')}</li>`).join('')}</ul></div><p class="hook"><b>Memory hook:</b> ${esc(t.h)}</p>${items(i => i.q && i.skill === k && open(i)).length ? `<div class="row"><button class="sec" data-act="drillt" data-arg="${k}">Practise this</button>${s?.[0] ? `<span class="small">${Math.round(skillStat(k).acc * 100)}% right lately</span>` : ''}</div>` : ''}</article>`;
  };
  const wrow = w => `<li id="${w.id}">${sayBtn('sayw', w.id, 'Play ' + w.de)}<div><p>${noun(w)}${w.pl ? ` <span class="small" lang="de">die ${esc(w.pl)}</span>` : ''} <span>${esc(w.en)}</span></p><p class="small"><span lang="de">${esc(w.ex)}</span> ${esc(w.exEn)}</p>${HOOK[w.de] ? `<p class="hook">${esc(HOOK[w.de])}</p>` : ''}${cardOf(w)?.[3] ? `<p class="small"><b>Missed ${cardOf(w)[3]}×.</b> ${esc(wordTip(hardWords().find(h => h.w === w) || { w, why: [], log: [] }))}</p>` : ''}</div></li>`;
  window.wordHtml = w => `<div class="stack"><div class="row"><span class="big">${noun(w)}</span>${sayBtn('sayw', w.id, 'Play the word')}</div><p>${esc(w.en)}</p>${artOf(w) ? `<p><b>Gender:</b> ${esc(genderWhy(w))}</p>${w.pl ? `<p><b>Plural:</b> <span lang="de">die ${esc(w.pl)}</span>. ${esc(pluralWhy(w))}</p>` : ''}` : isVerb(w) ? table([['', ...SUBJ], ['', ...conj(w.de).forms]]) + (conj(w.de).perf ? `<p><b>Perfekt:</b> <span lang="de">${esc(conj(w.de).perf)}</span></p>` : '') : ''}<div class="text"><span lang="de">${esc(w.ex)}</span> ${sayBtn('sayx', w.id, 'Play the sentence')}\n<span class="small">${esc(w.exEn)}</span></div>${HOOK[w.de] ? `<p class="hook"><b>Memory hook:</b> ${esc(HOOK[w.de])}</p>` : ''}<p><a href="#learn/${w.ch}" data-act="closed">All words from ${chName(w.ch)}</a></p></div>`;
  window.openSheet = html => { const d = $('#sheet'); $('#sheet-in').innerHTML = html; d.showModal(); d.scrollTop = 0; };
  function viewLearn() {
    const [, a, b] = parts(); if (a === 't' && TOPIC[b]) return `<section class="band stack narrow"><p><a href="#learn">Learn</a> / <a href="#learn/${TOPIC[b].ch}">${chName(TOPIC[b].ch)}</a></p>${topicHtml(b, 1)}</section>`;
    if (CH_BY[a]) return learnChapter(CH_BY[a]);
    const seen = new Set(), n = reach(), weak = new Set(weakSkills().map(s => s.k));
    return `<section class="band stack"><h1>Learn</h1><p>Words, genders, verb forms, rules and memory hooks for every chapter.</p><label for="find">Search</label><input id="find" type="search" autocomplete="off" placeholder="Kaffee, einen, to order ..."><div id="found"></div></section>
    <section class="band soft"><h2>Chapters</h2><ul class="tiles2">${CHAPTERS.map((c, i) => `<li><a href="#learn/${c.id}"><span class="small">${chName(c.id)}${chDone(c.id) ? ' ✓' : i === n ? ' · next' : ''}</span><b lang="de">${esc(c.de)}</b><span class="small">${esc(c.gt)}</span></a></li>`).join('')}</ul></section>
    <section class="band"><h2>Grammar topics</h2><ul class="links">${CHAPTERS.flatMap(c => Object.values(TOPIC).filter(t => t.ch === c.id && !seen.has(t.id) && seen.add(t.id))).map(t => `<li><a href="#learn/t/${t.id}">${esc(t.title)}</a> <span class="small">${chName(t.ch)}${weak.has(t.id) ? ' · <b>weak spot</b>' : ''}</span></li>`).join('')}</ul></section>`;
  }
  function learnChapter(c) {
    const i = CHAPTERS.indexOf(c), N = NOTES[c.id], by = g => c.words.filter(w => gOf(w) === g), verbs = c.words.filter(isVerb), rest = c.words.filter(w => !artOf(w) && !isVerb(w)), past = i >= 13 || reach() > 13, miss = [...new Set(S.main.log.filter(l => ITEM[l[1]]?.ch === c.id).map(l => l[1]))].slice(-6);
    const group = (t, l, cls) => l.length ? `<h3 class="${cls}">${t} <span class="small">${l.length}</span></h3><ul class="study">${l.map(wrow).join('')}</ul>` : '';
    return `<section class="band stack"><p><a href="#learn">Learn</a> / ${chName(c.id)}</p><div><span class="sign" lang="de">${esc(c.de)}</span></div><h1>${esc(c.en)}</h1>
    <div class="cols"><div class="stack"><h2>One-minute recap</h2><ul>${c.gram.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div><div class="stack"><h2>After this chapter you can</h2><ul>${N.can.map(g => `<li>${esc(g)}</li>`).join('')}</ul>${lessonsDone(c.id) ? `<div class="row"><button data-act="chapter" data-arg="${c.id}">Practise this chapter</button>${lessonsDone(c.id) === 4 ? `<button class="sec" data-act="sent" data-arg="${c.id}">Write sentences</button>` : ''}</div>` : '<p class="small">Tick off a lesson on the Route to practise this chapter.</p>'}</div></div>
    <nav class="jump" aria-label="On this page"><a href="#gr">Grammar</a><a href="#vo">Words</a>${verbs.length ? '<a href="#ve">Verbs</a>' : ''}<a href="#go">Gotchas</a></nav></section>
    ${miss.length ? `<section class="band badsoft stack"><h2>You missed these</h2><ul>${miss.map(id => { const l = S.main.log.findLast(x => x[1] === id), it = ITEM[id]; return `<li><span lang="de">${esc(it.q ? it.q.replace('___', '_____') : it.de)}</span>: ${l[4] ? `your answer was <s>${esc(l[4])}</s>, ` : ''}it is <b lang="de">${esc(l[5])}</b></li>`; }).join('')}</ul></section>` : ''}
    <section class="band soft stack" id="gr"><h2>Grammar</h2>${N.topics.map(k => topicHtml(k)).join('<hr>')}</section>
    <section class="band stack" id="vo"><h2>Words</h2>${group('der: masculine', by('der'), 'g-der')}${group('die: feminine and always-plural', by('die'), 'g-die')}${group('das: neuter', by('das'), 'g-das')}${group('Other words and phrases', rest, '')}</section>
    ${verbs.length ? `<section class="band soft stack" id="ve"><h2>Verbs</h2><p class="small">Yellow forms do not follow the regular pattern.${past ? '' : ' The Perfekt column appears once you reach A1 Chapter 13.'}</p><div class="scroll"><table class="verbs"><thead><tr><th>Verb</th>${SUBJ.map(s => `<th>${s}</th>`).join('')}${past ? '<th>Perfekt</th>' : ''}</tr></thead><tbody>${verbs.map(w => { const v = conj(w.de), reg = regular(w.de); return `<tr><th scope="row"><span lang="de">${esc(w.de)}</span><br><span class="small">${esc(w.en)}</span></th>${v.forms.map((f, k) => `<td lang="de" class="${v.bare[k] !== reg[k] ? 'odd' : ''}">${esc(f)}</td>`).join('')}${past ? `<td lang="de">${esc(v.perf)}</td>` : ''}</tr>`; }).join('')}</tbody></table></div></section>` : ''}
    <section class="band stack" id="go"><h2>Gotchas in this chapter</h2><ul>${N.traps.map(t => `<li>${esc(t)}</li>`).join('')}</ul><div class="row between">${i ? `<a class="btn sec" href="#learn/${CHAPTERS[i - 1].id}">${chName(CHAPTERS[i - 1].id)}</a>` : '<span></span>'}${CHAPTERS[i + 1] ? `<a class="btn sec" href="#learn/${CHAPTERS[i + 1].id}">${chName(CHAPTERS[i + 1].id)}</a>` : ''}</div></section>`;
  }
  const regular = de => { const v = conj(de), b = v.bare[3], st = b.replace(/e?n$/, ''), e = /[td]$|[^aeiouäöülrhmn][mn]$/.test(st) ? 'e' : '', s = /[sßxz]$/.test(st); return /(el|er)n$/.test(b) ? v.bare : [st + 'e', st + (s ? 't' : e + 'st'), st + e + 't', st + 'en', st + e + 't', st + 'en']; };
  function find(v) {
    const q = low(v), box = $('#found'); if (q.length < 2) { box.innerHTML = ''; return; }
    const f = VFORM[q], score = w => { const d = low(w.de), c2 = low(core(w)); return c2 === q || low(w.en) === q ? 3 : c2.startsWith(q) ? 2 : d.includes(q) || low(w.en).includes(q) || low(w.pl || '') === q ? 1 : 0; };
    const ws = Object.values(ITEM).filter(w => !w.q).map(w => [score(w) || (f?.some(x => CONJ[x.inf] === w) ? 3 : 0), w]).filter(x => x[0]).sort((x, y) => y[0] - x[0]).slice(0, 12).map(x => x[1]);
    const ts = Object.values(TOPIC).filter(t => low([t.title, ...t.r, ...t.t.flat()].join(' ')).split(/[^\p{L}]+/u).some(x => x === q) || low(t.title).includes(q)).slice(0, 6);
    box.innerHTML = `${f ? `<p>${f.slice(0, 2).map(x => `<b lang="de">${esc(v)}</b>: ${who(x.p)} form of <b lang="de">${x.inf}</b>${x.tense === 'present' ? '' : ` (${x.tense})`}`).join('<br>')}</p>` : ''}${when(q) ? `<p>${esc(when(q))}</p>` : ''}${ts.length ? `<h3>Grammar</h3><ul class="links">${ts.map(t => `<li><a href="#learn/t/${t.id}">${esc(t.title)}</a></li>`).join('')}</ul>` : ''}${ws.length ? `<h3>Words</h3><ul class="study">${ws.map(wrow).join('')}</ul>` : ''}${!f && !ts.length && !ws.length ? '<p>Nothing found. Try the dictionary form.</p>' : ''}`;
  }
  const ROAD = `<svg viewBox="0 0 620 420" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Your 14-day road with a marker for today"><g fill="var(--dom)"><path d="M432 178V92l12-40 12 40v20h10V92l12-40 12 40v86z"/><path d="M490 178v-44h70v44z"/></g><path d="M0 200Q120 130 260 178T620 160V420H0z" fill="var(--hill1)"/><path d="M0 262Q150 200 330 250T620 226V420H0z" fill="var(--hill2)"/><path d="M0 340Q190 290 360 332T620 306V420H0z" fill="var(--hill3)"/>
  <path id="road" d="M30 400C160 372 330 404 420 368S560 296 430 280 130 296 110 250 260 214 340 212 470 200 460 176" fill="none" stroke="var(--road)" stroke-width="25" stroke-linecap="round"/><path d="M30 400C160 372 330 404 420 368S560 296 430 280 130 296 110 250 260 214 340 212 470 200 460 176" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="11 12"/><g id="marks"></g></svg>`;
  function placeRoad() {
    const road = $('#road'), n = planDay(), L = road.getTotalLength(); let out = '';
    EXAM.days.forEach((d, i) => { const p = road.getPointAtLength(L * (i + .4) / 14), ok = d.ch.length ? d.ch.every(chDone) : S.main.mocks.some(m => m.done); out += `<circle cx="${p.x}" cy="${p.y}" r="9.5" fill="${ok ? '#ffd21f' : '#fff'}" stroke="#15181a" stroke-width="2.5"/>${ok ? `<path d="M${p.x - 4} ${p.y}l3 3.5 5-6.5" fill="none" stroke="#15181a" stroke-width="2.5"/>` : ''}`; });
    const p = road.getPointAtLength(L * (Math.min(14, Math.max(1, n)) - .6) / 14), t = n > 14 ? 'Ziel' : 'Tag ' + Math.max(1, n);
    out += `<g transform="translate(${p.x} ${p.y})"><path d="M0-8V-46" stroke="#15181a" stroke-width="5"/><rect x="-37" y="-76" width="74" height="34" rx="6" fill="#ffd21f" stroke="#15181a" stroke-width="3"/><text y="-52" text-anchor="middle" font-family="Barlow Semi Condensed,Arial" font-weight="700" font-size="21" fill="#15181a">${t}</text></g>`;
    $('#marks').innerHTML = out;
  }

  // ---- Route
  function chapter(id, startOpen) {
    const c = CH_BY[id], m = medal(id), done = S.main.lessons[id] || [], [lv, no] = id.split('-');
    return `<details class="ch" data-ch="${id}" ${startOpen && !chDone(id) ? 'open' : ''}><summary><span class="medal ${m}" title="${{ g: 'Gold', s: 'Silver', b: 'Bronze' }[m] || 'No medal yet'}">${no}</span><span><span class="sign">${esc(c.de)}</span> <span class="small">${lv.toUpperCase()} · ${esc(c.en)}</span></span><span class="small">${lessonsDone(id)}/4</span></summary>
    <div class="inside"><div>${LESSONS[id].map(([t, u], i) => `<div class="lesson"><input type="checkbox" id="l-${id}-${i}" data-lesson="${id}|${i}" ${done[i] ? 'checked' : ''}><label for="l-${id}-${i}" lang="de">${esc(t)}</label><a href="${DW + encodeURI(u)}" target="_blank" rel="noopener">Open on DW</a></div>`).join('')}${chDone(id) ? '' : `<button class="sec" data-act="allch" data-arg="${id}">Tick all four</button>`}</div>
    <div><a class="btn sec" href="#learn/${id}">Study page: words, verbs, grammar</a></div></div></details>`;
  }
  function viewRoute() {
    const boss = (d, i) => { const ready = d.ch.every(chDone), won = S.main.boss['boss-' + i]; return d.ch.length ? `<div class="row between" style="padding:12px 0"><span>${won ? 'Boss beaten' : ready ? 'Boss round ready: 12 questions, 3 lives, 100 points' : 'Finish these chapters to unlock the boss round'}</span><button class="${won ? 'sec' : ''}" data-act="task" data-arg="boss-${i}" ${ready ? '' : 'disabled'}>${won ? 'Play again' : 'Start boss'}</button></div>` : ''; };
    return `<section class="band stack"><h1>Your route</h1><p>Tick a lesson when you have finished it on DW. Its words and grammar then join your review. Bronze means learned, silver remembered, and gold remembered days later.</p></section>${EXAM.days.map((d, i) => d.ch.length ? `<section class="band ${i % 2 ? '' : 'soft'}" style="padding-block:24px"><h2>Day ${i + 1} <span class="small">${dayText(S.main.start + i)}</span></h2>${d.ch.map(c => chapter(c)).join('')}${boss(d, i)}</section>` : '').join('')}`;
  }

  // ---- Exam
  function viewExam() {
    const row = id => { const b = best(id), ok = ready(id); return `<li><button data-act="task" data-arg="${id}" ${ok ? '' : 'disabled'}><span>${esc(TITLE(id).replace(/^\w+ (\d): /, 'Part $1: '))}</span><span>${!ok ? needText(id) : b === null ? 'New' : Math.round(b * 100) + '%'}</span></button></li>`; };
    const practice = l => l.filter(s => !/-2$/.test(s.id)).sort((x, y) => needOf(x.id) - needOf(y.id)).map(s => row(s.id)).join(''), n = reach(), g = stage(), steps = [...Object.values(STEP_BY).map(s => s.id)].sort((x, y) => needOf(x) - needOf(y));
    return `<section class="band stack"><h1>Exam practice</h1><p>${n < 21 ? 'You are building up to the exam. Each task opens when you have covered its grammar.' : 'You need 45 of 75 points in the written part and 15 of 25 in speaking.'}</p><div class="row"><button data-act="task" data-arg="mock" ${ready('mock') ? '' : 'disabled'}>Full mock exam</button>${ready('mock') ? '' : '<span class="small">Opens after the last chapter</span>'}</div></section>
    <section class="band stack"><h2>Write whole sentences</h2><p>Ten sentences a round, from the chapters you have finished. Each one is checked word by word, and missed ones come back.</p><div class="row"><button data-act="sent" data-arg="mix" ${n ? '' : 'disabled'}>Mixed round</button>${Object.entries(SENT_KIND).map(([k, v]) => `<button class="sec" data-act="sent" data-arg="${k}" ${n ? '' : 'disabled'}>${v[0]}</button>`).join('')}</div></section>
    <section class="band soft tasks"><div><h2>Step by step</h2><p class="small">${n ? `Your level: ${STAGES[g][1].toLowerCase()}.` : 'Opens after your first chapter.'}</p><ul>${builds().slice(-2).reverse().map(row).join('')}${steps.filter(id => needOf(id) <= n + 3).map(row).join('')}</ul></div>
    <div><h2>Schreiben</h2><p class="small">An SMS and an email. Three points each, and never under half the word count.</p><ul>${EXAM.schreiben.filter(w => !/-7$/.test(w.id)).sort((x, y) => x.part - y.part || needOf(x.id) - needOf(y.id)).map(w => row(w.id)).join('')}</ul></div>
    <div><h2>Sprechen</h2><p class="small">Ask and answer, talk about yourself, plan together.</p><ul>${row('s1')}${EXAM.s2.filter(s => s.id !== 's2-6').map(s => row(s.id)).join('')}${EXAM.s3.map((s, i) => row(s.id).replace('plan something together', ['time to study', 'a birthday present', 'cooking for friends'][i])).join('')}</ul></div>
    <div><h2>Hören</h2><p class="small">Parts 2 and 3 play only once, as in the exam.</p><ul>${practice(EXAM.hoeren)}</ul></div>
    <div><h2>Lesen</h2><p class="small">Read the questions first, then the text.</p><ul>${practice(EXAM.lesen)}</ul></div></section>
    <section class="band stack"><h2>Phrases worth knowing by heart</h2><div style="columns:2 320px;column-gap:40px">${EXAM.phrases.map(([h, l]) => `<div style="break-inside:avoid;padding-bottom:18px"><h3>${esc(h)}</h3>${l.map(([g, e]) => `<p style="padding-top:8px"><b lang="de">${esc(g)}</b><br><span class="small">${esc(e)}</span></p>`).join('')}</div>`).join('')}</div></section>`;
  }

  // ---- Progress
  function viewProgress() {
    const k = streak(), cards = Object.values(S.srs).flatMap(c => Object.values(c)), hard = hardWords(), weak = weakSkills(), h = headline(), med = CHAPTERS.map(c => medal(c.id));
    const strong = Object.keys(S.main.sk).filter(x => TOPIC[x]).map(skillStat).filter(s => s.n >= 4 && s.acc >= .9);
    const reasons = l => l.map(([t, n]) => `<span class="chip">${TYPE[t][0]}${n > 1 ? ' ' + n + '×' : ''}</span>`).join('');
    const spot = s => { const main1 = s.types.find(([t]) => t !== 'blank') || s.types[0], tr = s.trend === null ? '' : s.trend > .15 ? 'improving' : s.trend < -.15 ? 'getting worse' : 'steady';
      return `<article class="spot"><div class="row between"><h3>${esc(TOPIC[s.k].title)}</h3><b>${Math.round(s.acc * 100)}% right${tr ? ', ' + tr : ''}</b></div>${main1 ? `<p><b>Likely cause: ${TYPE[main1[0]][0].toLowerCase()}.</b> ${esc(CAUSE[main1[0]])}</p>` : `<p>Missed ${s.w} of ${s.n} before answers were recorded. The cause shows up after your next few mistakes.</p>`}${s.pairs.length ? `<p class="small">What you wrote and what was right: ${s.pairs.map(([p, n]) => `<span class="chip" lang="de">${esc(p)}${n > 1 ? ' ' + n + '×' : ''}</span>`).join(' ')}</p>` : ''}<div class="row"><button data-act="drillt" data-arg="${s.k}">Drill</button><button class="sec" data-act="topic" data-arg="${s.k}">Read the rule</button></div></article>`; };
    return `${readyHtml()}<section class="band stack"><h2>What to work on</h2>${h.top.length ? `<p class="lead">Most of your recent mistakes are about <b>${TYPE[h.top[0][0]][1]}</b> (${h.top[0][1]} of ${h.n}). ${esc(CAUSE[h.top[0][0]])}</p><div class="kinds">${h.top.slice(0, 6).map(([t, n]) => `<div><span>${TYPE[t][0]}</span><i style="width:${Math.max(4, 100 * n / h.top[0][1])}%"></i><b>${n}</b></div>`).join('')}</div>` : weak.length ? '<p>These topics had the most misses so far. From now on every wrong answer is analysed, so the causes will appear here.</p>' : '<p>Nothing stands out yet. Your patterns appear here after a few reviews.</p>'}</section>
    <section class="band soft cols"><div class="stack"><h2>Weak spots</h2>${weak.slice(0, 5).map(spot).join('') || '<p>No weak topics right now.</p>'}${strong.length ? `<p class="small"><b>Going well:</b> ${strong.map(s => esc(TOPIC[s.k].title)).join(', ')}.</p>` : ''}</div>
    <div class="stack"><h2>Hardest words</h2>${hard.length ? `<ul class="study">${hard.slice(0, 8).map(x => `<li>${sayBtn('sayw', x.w.id, 'Play')}<div><p>${noun(x.w)} <span>${esc(x.w.en)}</span></p><p>${reasons(x.why) || `<span class="chip">Missed ${x.c[3]} of ${x.c[2]}</span>`}</p><p class="small">${esc(wordTip(x))}</p></div></li>`).join('')}</ul><div><button data-act="hard">Practise these</button></div>` : '<p>Words you miss collect here, with the reason.</p>'}</div></section>
    <section class="band soft cols"><div class="stack"><h2>So far</h2><p>${k.s} day${k.s === 1 ? '' : 's'} in a row, with ${k.f} rest day${k.f === 1 ? '' : 's'} saved up. Five days in a row earns another.</p><p>${cards.filter(c => c[0] >= 3).length} items remembered over several days, ${cards.length} started, ${Object.keys(ITEM).length} in total.</p><p>Medals: ${med.filter(x => x === 'g').length} gold, ${med.filter(x => x === 's').length} silver, ${med.filter(x => x === 'b').length} bronze.</p></div>
    <div class="stack"><h2>Settings</h2><label>Course start<input type="date" id="set-start" value="${dayISO(S.main.start)}"></label><label>Exam date<input type="date" id="set-exam" value="${dayISO(S.main.exam)}"></label><div class="lesson"><input type="checkbox" id="set-sound" ${S.main.sound ? 'checked' : ''}><label for="set-sound">Sound effects</label></div><label>Voice speed<select id="set-rate">${[[.8, 'Slower'], [1, 'Normal: slow and clear'], [1.2, 'Faster: closer to the exam']].map(([v, t]) => `<option value="${v}" ${(S.main.rate || 1) === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label><p class="small">Tap a speaker button twice to hear it slower.</p></div>
    <div class="stack"><h2>Account</h2>${auth ? `<p>${esc(auth.email)}<br><span class="small" id="sync">${esc(S.sync || 'Syncing…')}</span></p><div class="row"><button class="sec" data-act="signout">Sign out</button></div>` : '<p>Progress is saved in this browser only.</p><div class="row"><button class="sec" data-act="tosignin">Sign in</button></div>'}<div class="row"><button class="sec" data-act="backup">Download a backup</button><label class="btn sec" for="imp">Import a backup</label><input type="file" id="imp" accept=".json,application/json" class="vh"></div></div></section>
    <section class="band"><p class="small">Study content is original and follows the topics of DW's Nicos Weg; it is not made by or connected with DW or the Goethe-Institut. The German voices are computer-generated with Supertonic 3 by Supertone.</p></section>`;
  }

  // ---- events
  const ACT = {
    review: startReview, task: a => startTask(a), drill: a => { const f = () => { day().drill = 1; save(); }; a ? startSkill(a, f) : startMixed(f); }, drillt: a => { $('#sheet').close?.(); if (R || X) return toast('Finish this session first.'); startSkill(a); }, chapter: startChapter,
    topic: a => openSheet(topicHtml(a, 1)), wordcard: a => openSheet(wordHtml(ITEM[a])), closed: () => $('#sheet').close(),
    sayshow: () => drawSay(1), sayrate: rateSay, stepdone: stepDone, stepself: stepSelf, stepback: () => drawStep(X.text), copyc: copyClaude,
    local: () => { useLocal(); render(true); }, signout: signOut, tosignin: () => { flush(); location.hash = ''; S.main = null; viewSignin(); },
    backup: () => { const u = URL.createObjectURL(new Blob([JSON.stringify(pack2())], { type: 'application/json' })), l = document.createElement('a'); l.href = u; l.download = 'nicos-weg-progress.json'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); }, hard: startHard, next, quit, home: quit, override,
    pick: a => answer(R.q.opts[+a]), giveup: () => answer(''), sayq: () => { tap('q' + R.asked + R.q.it.id); sayQ(); }, sayw: a => { tap('w' + a); sayWord(ITEM[a]); }, sayx: a => { tap('x' + a); sayEx(ITEM[a]); }, sent: a => startSent(a), join: joinParts, sayp: a => { tap('p' + a); const [p, i] = a.split('|'); play(p, +i); },
    tile: a => { R.order.push(+a); drawSession(); }, untile: a => { R.order.splice(+a, 1); drawSession(); }, checkorder: () => answer(R.order.map(i => R.q.tiles[i]).join(' ')),
    key: a => { const e = $('#answer') || $('#text'); if (e.readOnly) return; e.setRangeText(a, e.selectionStart, e.selectionEnd, 'end'); e.focus(); e.dispatchEvent(new Event('input', { bubbles: true })); },
    ans: (a, b) => { const [k, i] = a.split('|'); pickSet(k, i, b); }, play: (a, b) => playSet(b, ...a.split('|')), replay: a => { const [p, x, y] = a.split('|'); play(p, +x, +y); }, checkset: checkSet,
    handin: (a, b) => handIn(b), rewrite: drawWrite, nextwrite: () => { X.i++; drawWrite(); }, selfw: selfWrite, endwrite: endWrite, 
    mic, s1show: () => drawS1(1), s1rate: rateS1, talkdone: (a, b) => talkDone(b), selft: selfTalk, plandone: (a, b) => planDone(b), mock: startMock, mockhub: () => showMock(), mocknew: () => showMock(true),
    allch: a => { S.main.lessons[a] = [1, 1, 1, 1]; ticked(a); }
  };
  function ticked(ch) { save(); render(); if (chDone(ch)) { toast(`${CH_BY[ch].de} finished: ${CH_BY[ch].words.length} words unlocked`); ding(true, 4); } }
  document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; if (b.dataset.act === 'home') { e.preventDefault(); history.replaceState(null, '', '#today'); } ACT[b.dataset.act](b.dataset.arg, b); });
  document.addEventListener('submit', e => { e.preventDefault(); if (e.target.dataset.form === 'answer') { if (R?.state === 'told') return next(); const v = $('#answer').value; if (v.trim()) answer(v); } if (e.target.dataset.form === 'chat') sendChat(); if (e.target.dataset.form === 'form') checkForm(); if (e.target.dataset.form === 'signin') doSignin(); });
  async function doSignin() { const b = $('#signin'), em = $('#email').value.trim(); b.disabled = true; b.textContent = 'Signing in…'; const err = await signIn(em, $('#pw').value); err ? viewSignin(err, em) : render(true); }
  document.addEventListener('change', e => {
    const t = e.target; if (t.dataset.lesson) { const [c, i] = t.dataset.lesson.split('|'), l = S.main.lessons[c] ||= [0, 0, 0, 0]; l[+i] = t.checked ? 1 : 0; ticked(c); }
    if (t.id === 'set-start' && t.value) { S.main.start = isoDay(t.value); save(); render(); } if (t.id === 'set-exam' && t.value) { S.main.exam = isoDay(t.value); save(); render(); } if (t.id === 'set-rate') { S.main.rate = +t.value; save(); play('a1-0', 1); } if (t.id === 'set-sound') { S.main.sound = t.checked; save(); }
    if (t.id === 'imp' && t.files[0]) t.files[0].text().then(x => { const err = importFile(x); toast(err || 'Backup imported.'); if (!err) render(true); });
  });
  document.addEventListener('input', e => { if (e.target.id === 'text' && X?.t === 'write') countWords(); if (e.target.id === 'find') find(e.target.value); });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.target.matches?.('textarea#answer')) { e.preventDefault(); e.target.form.requestSubmit(); } });
  document.addEventListener('keydown', e => { if (!R || $('#sheet').open || e.ctrlKey || e.metaKey) return; if (R.state === 'ask' && R.q.kind === 'pick' && /^[1-4]$/.test(e.key) && R.q.opts[e.key - 1]) answer(R.q.opts[e.key - 1]); });
  addEventListener('hashchange', () => { if (!S.main) return; const id = location.hash.slice(1); if (/^(gr|vo|ve|go)$/.test(id)) { $('#' + id)?.scrollIntoView(); history.replaceState(null, '', '#' + lastHash); return; } lastHash = id; if (R || X || document.body.classList.contains('busy')) quit(); else render(true); });
  let lastHash = location.hash.slice(1); window.redraw = () => render();
  $('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') e.target.close(); });
  connect(ok => ok ? render(true) : viewSignin());
}
