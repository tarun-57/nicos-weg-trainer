// The coach: explains wrong answers, makes similar questions, and finds the pattern behind mistakes.
const NOUN = {}, WORD = {}, SUBJ = ['ich', 'du', 'er/sie', 'wir', 'ihr', 'sie/Sie'], CONJ = {};
const low = s => s.toLowerCase().normalize('NFC').trim(), nodots = s => low(s).replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss').replace(/([aou])e/g, '$1');
CHAPTERS.forEach(c => c.words.forEach(w => { const m = w.de.match(/^(der|die|das) (.+)$/); WORD[low(w.de)] ||= w; if (m) { NOUN[m[2]] ||= { g: m[1], w }; WORD[low(m[2])] ||= w; if (w.pl && w.pl !== m[2]) NOUN[w.pl] ||= { g: 'pl', w }; } else if (isVerb(w)) CONJ[conj(w.de).inf.replace(/^sich /, '')] ||= w; }));
const VFORM = {}; const addForms = (inf, list, tense) => list.forEach((f, i) => { const l = VFORM[low(f)] ||= []; const e = l.find(x => x.inf === inf && x.tense === tense); e ? e.p.push(i) : l.push({ inf, tense, p: [i] }); });
['sein', 'haben', 'machen', ...Object.keys(CONJ)].forEach(inf => { if (!/ /.test(inf)) addForms(inf, conj(inf).bare, 'present'); });
Object.entries(PAST).forEach(([k, l]) => addForms(k, l, 'past')); Object.entries(KONJ).forEach(([k, l]) => addForms(k, l, 'polite')); addForms('sollen', PAST.sollen, 'polite'); addForms('geben', ['gab', 'gabst', 'gab', 'gaben', 'gabt', 'gaben'], 'past');
const who = p => p.map(i => SUBJ[i]).join(' and ');

// ---- when is each little word used?
const WHEN = { der: 'der: a masculine subject (Der Kaffee ist heiß), or a feminine noun after mit, zu, in ... (mit der Bahn).', die: 'die: a feminine or plural noun, as subject or object (Ich nehme die Suppe).', das: 'das: a neuter noun, as subject or object (Ich nehme das Wasser).', den: 'den: a masculine object (Ich nehme den Salat), or the dative plural (mit den Kindern).', dem: 'dem: a masculine or neuter noun in the dative (mit dem Bus).',
  ein: 'ein: a masculine subject (Ein Kaffee kostet 3 €), or any das word (Ich trinke ein Wasser).', eine: 'eine: a feminine noun, as subject or object (Ich trinke eine Cola).', einen: 'einen: only a masculine object (Ich trinke einen Kaffee).', einem: 'einem: masculine or neuter after mit, bei, von ... (mit einem Bus).', einer: 'einer: feminine after mit, bei, von ... (mit einer Freundin).',
  mich: 'mich: ich as the object (Rufst du mich an?).', mir: 'mir: ich in the dative, "to me" (Das gehört mir).', dich: 'dich: du as the object.', dir: 'dir: du in the dative (Wie geht es dir?).', ihn: 'ihn: a masculine object, him or it (Ich mag ihn).', ihm: 'ihm: er in the dative (Ich helfe ihm).', ihnen: 'ihnen / Ihnen: they, or formal you, in the dative.', uns: 'uns: us, for both object and dative.', euch: 'euch: you (several friends), for both object and dative.', sich: 'sich: er, sie, plural sie and formal Sie, pointing back to themselves.', es: 'es: a neuter noun, it.',
  am: 'am: days, dates, parts of the day, and an + dem.', um: 'um: clock times.', im: 'im: months, seasons, and in + dem.', aus: 'aus: where someone comes from.', nach: 'nach: to a city or country, and nach Hause.', in: 'in: where something is, or going inside.', zum: 'zum: zu + dem, masculine or neuter.', zur: 'zur: zu + der, feminine.', zu: 'zu: to a person or place, always with the dative.', seit: 'seit: it still goes on.', vor: 'vor: ago, it is finished.',
  weil: 'weil: because, with the verb at the end.', denn: 'denn: because, with normal word order.', wenn: 'wenn: if, or every time.', als: 'als: one time in the past, or "than" after -er.', wie: 'wie: how, or "as" after so.', ob: 'ob: whether, for yes/no questions.', dass: 'dass: that, with the verb at the end.', obwohl: 'obwohl: although, with the verb at the end.', trotzdem: 'trotzdem: nevertheless, and the verb follows directly.', deshalb: "deshalb: that's why, and the verb follows directly.", aber: 'aber: but.', sondern: 'sondern: but rather, after a negative.', nicht: 'nicht: negates verbs, adjectives, and nouns with der or mein.', viel: 'viel: things you cannot count.', viele: 'viele: things you can count, in the plural.', wer: 'wer: asks for a person, who.', wo: 'wo: asks for a place, where.', woher: 'woher: asks where from.', was: 'was: asks for a thing, what.', wohin: 'wohin: asks where to.' };
const STEM = /^(k?ein|mein|dein|sein|ihr|unser|eu(?:er|r)|welch|dies)(e|en|em|er|es|)$/i, ENDS = { '': 'masculine subject, or neuter', e: 'feminine, or plural', en: 'masculine object, or dative plural', em: 'masculine or neuter dative', er: 'feminine dative', es: 'neuter' };
const GOF = { der: 'masculine', die: 'feminine', das: 'neuter', pl: 'plural' };
function when(x, sib) { const l = low(x), m = l.match(STEM); if (WHEN[l] && !(m && sib && low(sib) !== l && /^(sein|ihr)/.test(l))) return WHEN[l]; if (m && !(/^(welch|dies)/.test(m[1]) && !m[2])) return `${l}: ${/^(welch|dies)er$/.test(l) ? 'masculine subject, or feminine dative' : ENDS[m[2]]}.`; return ''; }
const fits = { ein: 'mn', eine: 'fp', einen: 'mp', einem: 'mn', einer: 'f', der: 'mf', die: 'fp', das: 'n', den: 'mp', dem: 'mn', '': 'mn', e: 'fp', en: 'mp', em: 'mn', er: 'f', es: 'n' };
const isArt = x => /^(der|die|das|den|dem|ein|eine|einen|einem|einer)$/.test(low(x)) || STEM.test(low(x));
function nounAfter(q) { const m = q.replace(/\([^)]*\)/g, '').match(/___ ?((?:[\p{L}-]+ ?){1,3})/u); return m ? m[1].trim().split(' ').find(t => NOUN[t]) : ''; }

// ---- der, die, das: is there a rule behind it?
function genderWhy(w) {
  const m = w.de.match(/^(der|die|das) (.+)$/); if (!m) return ''; const [, g, n] = m, end = (re, a, t) => g === a && re.test(n) && t;
  if (w.en.includes('plural') || (g === 'die' && !w.pl && /^(Eltern|Möbel|Großeltern|Geschwister|Schulden|Kopfschmerzen)$/.test(n))) return `${n} is always plural, so it takes die.`;
  const r = end(/ung$/, 'die', 'Nouns ending in -ung are always die.') || end(/(heit|keit|schaft|tät|ion|ei)$/, 'die', `Nouns ending in -${n.match(/(heit|keit|schaft|tät|ion|ei)$/)?.[1]} are die.`) || (/in$/.test(n) && g === 'die' && /female/.test(w.en) && 'Female people are die, usually with -in.') || end(/chen$/, 'das', 'Nouns ending in -chen are always das.') || end(/(ment|um)$/, 'das', `Nouns ending in -${n.match(/(ment|um)$/)?.[1]} are das.`) || (g === 'der' && /(tag|woch|abend|morgen|mittag|nacht)$/i.test(n) && /tag$|morgen|mittag|abend/i.test(n) && 'Days and parts of the day are der (only die Nacht is different).') || (g === 'der' && /^(Frühling|Sommer|Herbst|Winter|Monat|Regen|Schnee|Wind|Norden|Süden|Osten|Westen)$/.test(n) && 'Seasons, weather and compass directions are der.');
  if (r) return r;
  const parts = Object.keys(NOUN).filter(k => k.length > 2 && NOUN[k].g !== 'pl' && n !== k && n.toLowerCase().endsWith(k.toLowerCase()) && n.length - k.length > 2).sort((a, b) => b.length - a.length)[0];
  if (parts && NOUN[parts].g === g) return `Compound nouns take the gender of the last part: ${g} ${parts}, so ${g} ${n}.`;
  if (g === 'die' && /e$/.test(n)) return 'Most nouns ending in -e are die.';
  if (g !== 'die' && /e$/.test(n)) return `Careful: most nouns in -e are die, but ${n} is an exception.`;
  if (g === 'der' && /\bmale\b|\(male\)/.test(w.en)) return 'Male people are der.';
  if (g === 'der' && /er$/.test(n)) return 'Many nouns ending in -er are der.';
  return `There is no rule for this one, so learn it as one unit: ${g} ${n}.`;
}
function pluralWhy(w) {
  const n = w.de.replace(/^(der|die|das) /, ''), p = w.pl; if (!p) return ''; const um = /[äöü]/i.test(p) && !/[äöü]/i.test(n) ? ' and an umlaut' : '';
  if (p === n) return 'No ending: typical for nouns in -er, -el, -en and -chen.'; if (nodots(p) === nodots(n)) return 'Only the vowel changes: it gets an umlaut.'; if (/innen$/.test(p)) return 'Nouns in -in add -nen.'; if (/s$/.test(p) && !/s$/.test(n)) return 'It adds -s, like many short words and words from English.';
  if (/en$/.test(p) || /n$/.test(p) && /e$/.test(n)) return 'It adds -n or -en, the usual plural of die words.'; if (/er$/.test(p)) return `It adds -er${um}, typical for short das words.`; if (/e$/.test(p)) return `It adds -e${um}, ${artOf(w) === 'die' ? 'like some short die words: Hand, Hände; Stadt, Städte' : 'common for der and das words'}.`; return '';
}

// ---- what went wrong? Returns { type, lead, points, topic }
const TYPE = { gender: ['Gender', 'the gender of the noun'], case: ['Subject or object', 'the right form for the job in the sentence'], ending: ['Verb ending', 'the ending for the person'], tense: ['Tense', 'present, past or polite form'], verb: ['Wrong verb', 'choosing the verb'], order: ['Word order', 'the position of the words'], spelling: ['Spelling', 'small spelling slips'], umlaut: ['Umlauts', 'the dots on ä, ö, ü, and ß'], meaning: ['Meaning', 'what the word means'], plural: ['Plural', 'the plural form'], article: ['Missing article', 'forgetting der, die or das'], word: ['Wrong word', 'choosing the word'], blank: ['Did not know', 'not knowing the answer yet'] };
function diagnose(q, given) {
  if (q.sent) return diagnoseSent(q, given || '');
  const it = q.it, right = q.ans[0], g = (given || '').trim(), out = (type, lead, points = [], topic) => ({ type, lead, points: points.filter(Boolean), topic: topic || (it.q ? it.skill : /gender|article/.test(type) ? 'genus' : type === 'plural' ? 'plural' : '') });
  if (it.q) {
    const done = (type, lead, ...pts) => out(type, lead, [it.why, ...pts]);
    if (!g) return done('blank', `The answer is ${right}.`);
    const a = low(g), b = low(right), say = `You wrote ${g}. It should be ${right}.`;
    if (isArt(a) && isArt(b) && a !== b) {
      const n = nounAfter(it.q), N = NOUN[n], ma = a.match(STEM), mb = b.match(STEM), key = x => WHEN[x] && fits[x] ? fits[x] : fits[(x.match(STEM) || [])[2] ?? ''] || '', gl = N && { der: 'm', die: 'f', das: 'n', pl: 'p' }[N.g];
      const the = x => /^(der|die|das|den|dem)$/.test(x), aeh = x => /^ein/.test(x);
      if ((the(a) && aeh(b)) || (aeh(a) && the(b))) return done('word', say, `${g} means ${the(a) ? 'the' : 'a'}. The question asks for ${the(b) ? 'the' : 'a'}.`);
      if (ma && mb && ma[1] !== mb[1] && !(/^eu/.test(ma[1]) && /^eu/.test(mb[1]))) return done('word', say, `${ma[1]} and ${mb[1]} are different words. First pick the right one, then add the ending.`);
      const wrongGender = gl && !key(a).includes(gl);
      return done(wrongGender ? 'gender' : 'case', say, wrongGender && N ? `${n} is ${GOF[N.g]}${N.g === 'pl' ? '' : ` (${N.g} ${n})`}, so ${g} cannot go with it here.` : '', when(a, b), when(b, a));
    }
    const fa = VFORM[a], fb = VFORM[b];
    if (fa && fb && !WHEN[b]) {
      for (const y of fb) for (const x of fa) if (x.inf === y.inf && x.tense === y.tense && a !== b) return done('ending', say, `${g} goes with ${who(x.p)}. ${right} goes with ${who(y.p)}.`);
      for (const y of fb) for (const x of fa) if (x.inf === y.inf) return done('tense', say, `${g} is the ${x.tense} form of ${x.inf}. Here you need the ${y.tense} form.`);
      return done('verb', say, `${low(g) === fa[0].inf ? 'You used the verb ' + g : g + ' is a form of ' + fa[0].inf}. Here you need ${low(right) === fb[0].inf ? 'the verb' : 'a form of'} ${fb[0].inf}.`);
    }
    if (nodots(g) === nodots(right)) return done('umlaut', `Almost: check the dots. You wrote ${g}, it is ${right}.`);
    if (fb && !WHEN[b]) { const y = fb[0]; if (a === y.inf) return done('ending', say, `${g} is the dictionary form. It has to change to match the subject.`); if (a.slice(0, 3) === b.slice(0, 3)) return done('ending', say, `${right} is the form for ${who(y.p)}.`); }
    if (it.skill === 'partizip' || it.skill === 'perfekt') return done(/^ge/.test(a) !== /^ge/.test(b) ? 'ending' : 'tense', say);
    if (when(a) || when(b)) return done(/^(mich|mir|dich|dir|ihn|ihm|es|sie|ihr|ihnen|uns|euch|sich)$/.test(b) && /^(mich|mir|dich|dir|ihn|ihm|es|er|sie|ihr|ihnen|uns|euch|sich|ich|du)$/.test(a) ? 'case' : 'word', say, when(a), when(b));
    if (b.length > 3 && dist(plain(g), plain(right)) <= 2) return done(a.slice(0, 3) === b.slice(0, 3) && /(e|en|er|es|em|t|st)$/.test(b) && /^(adj|vergl|mail|datum|welcher)/.test(it.skill) ? 'case' : 'spelling', say);
    return done('word', say);
  }
  const w = it, n = artOf(w), look = x => WORD[low(x)] || Object.values(ITEM).find(i => i.en === x);
  if (q.kind === 'pick' && q.cls) return out('gender', `It is ${w.de}, not ${g} ${core(w)}.`, [genderWhy(w)]);
  if (q.kind === 'pick') { const o = look(g); return out('meaning', q.opts.includes(w.en) ? `${w.de} means ${w.en}.` : `The right word is ${w.de}: ${w.en}.`, [o && o !== w && `You chose ${o.de}, which means ${o.en}.`]); }
  if (q.kind === 'order') { const r = right.replace(/[.!?]$/, '').split(' '), h = g.split(' '), i = r.findIndex((x, k) => x !== h[k]), v = VFORM[low(r[1])]; return out('order', `Your order: ${g}`, [v && low(h[1] || '') !== low(r[1]) ? `The verb ${r[1]} has to be the second element.` : i > 0 ? `It is right up to "${r.slice(0, i).join(' ')}". Then comes ${r[i]}.` : `Start with ${r[0]}: it has the capital letter.`, i === r.length - 1 || h.at(-1) !== r.at(-1) ? `${r.at(-1)} goes to the end.` : ''], 'v2'); }
  if (!g) return out('blank', `The answer is ${right}.`, [n && q.ask.includes('plural') ? pluralWhy(w) : n ? genderWhy(w) : '']);
  if (/plural/.test(q.ask)) return out(nodots(g).replace(/^die /, '') === nodots(w.pl) ? 'umlaut' : 'plural', `The plural of ${w.de} is die ${w.pl}.`, [pluralWhy(w)]);
  if (q.loose === 2) { const h = plain(g).split(' '), miss = right.replace(/[.,!?]/g, '').split(' ').filter(x => !h.includes(plain(x))); return out('spelling', miss.length ? `Listen again for: ${miss.join(', ')}.` : 'All words are there, but the order is different.'); }
  const gc = g.replace(/^(der|die|das) /i, ''), ga = (g.match(/^(der|die|das) /i) || [])[1];
  if (n && plain(gc) === plain(core(w))) return ga ? out('gender', `The word is right, but it is ${n}, not ${low(ga)}.`, [genderWhy(w)]) : out('article', `The word is right, but the article is missing: ${w.de}.`, [genderWhy(w)]);
  if (nodots(gc) === nodots(core(w))) return out('umlaut', `Almost: check the dots. You wrote ${g}, it is ${w.de}.`);
  const o = look(g) || look(gc); if (o && o !== w) return out('word', `${o.de} means ${o.en}. ${w.en} is ${w.de}.`);
  return out(dist(plain(gc), plain(core(w))) <= 2 ? 'spelling' : 'word', `You wrote ${g}. It is ${w.de}.`);
}
// ---- remembering results
function noteSkill(k, ok, soft) { if (!k || soft) return; const s = S.main.sk[k] ||= [0, 0, '']; s[0]++; if (!ok) s[1]++; s[2] = (s[2] + (ok ? 1 : 0)).slice(-12); }
function noteMistake(q, d, given) { S.main.log.push([Date.now(), q.it.gen ? 'gen' : q.it.id, d.type, q.it.skill || '', String(given || '').slice(0, 110), String(d.right || q.ans[0]).slice(0, 110)]); S.main.log = S.main.log.slice(-LOGMAX); }

// ---- similar questions, made on the spot from words the learner already has
const CON = 'Handy Pass Ausweis Tasche Formular Kaffee Tee Saft Salat Pizza Bier Auto Buch Schlüssel Brille Stift Koffer Uhr Computer Schirm Zimmer Wohnung Tisch Stuhl Bett Sofa Schrank Lampe Termin Kalender Fahrrad Fahrkarte Apfel Ei Brot Kuchen Kartoffel Flasche Dose Tomate Rezept Hose Hemd Pullover Kleid Rock Jacke Mantel Mütze Karte Tablette Bleistift Schere Tasse Drucker Zettel Geldbörse'.split(' ');
const one = a => a[Math.random() * a.length | 0], cap = s => s[0].toUpperCase() + s.slice(1);
const known = () => CON.filter(n => NOUN[n] && open(NOUN[n].w));
const SUB = [['Ich', 0], ['Du', 1], ['Emma', 2], ['Er', 2], ['Wir', 3], ['Ihr', 4], ['Nico und Emma', 5], ['Sie (formal)', 5]];
const ART = { acc: { der: ['einen', 'den'], die: ['eine', 'die'], das: ['ein', 'das'] }, nom: { der: ['ein', 'der'], die: ['eine', 'die'], das: ['ein', 'das'] }, dat: { der: ['einem', 'dem'], die: ['einer', 'der'], das: ['einem', 'dem'] } };
const VB = { verb: [['wohnen', 'in Köln', 'a1-1'], ['kommen', 'aus Indien', 'a1-1'], ['lernen', 'Deutsch', 'a1-1'], ['leben', 'in Berlin', 'a1-1'], ['suchen', 'die Tasche', 'a1-1'], ['trinken', 'Wasser', 'a1-3'], ['bestellen', 'eine Pizza', 'a1-3'], ['brauchen', 'Hilfe', 'a1-5'], ['arbeiten', 'heute', 'a1-7'], ['kochen', 'am Abend', 'a1-7']], stem: [['sprechen', 'Englisch', 'a1-1'], ['helfen', 'Emma', 'a1-1'], ['nehmen', 'die Suppe', 'a1-3'], ['essen', 'eine Pizza', 'a1-3'], ['lesen', 'ein Buch', 'a1-7'], ['schlafen', 'lange', 'a1-7'], ['fahren', 'nach Köln', 'a1-10']], sein: [['sein', 'müde', 'a1-0'], ['sein', 'neu hier', 'a1-0'], ['sein', 'in Berlin', 'a1-0']], haben: [['haben', 'Hunger', 'a1-2'], ['haben', 'ein Handy', 'a1-2'], ['haben', 'heute Zeit', 'a1-2']], moechte: [['möchten', 'einen Tee', 'a1-3'], ['möchten', 'bitte zahlen', 'a1-3']], moegen: [['mögen', 'Käse', 'a1-11'], ['mögen', 'die Musik', 'a1-11']], modal: [['können', 'gut kochen', 'a1-8'], ['müssen', 'heute arbeiten', 'a1-8'], ['wollen', 'nach Hause gehen', 'a1-16'], ['dürfen', 'hier parken', 'a1-16'], ['sollen', 'mehr schlafen', 'a1-16']] };
const TENS = ['zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'], ONES = ['ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'];
const nounCase = (n, g, c) => c === 'acc' ? (g === 'der' ? `${n} is masculine (der) and it is the object, so the form ends in -en.` : `${n} is ${GOF[g]} (${g}) and it is the object. Only masculine words change, so it stays the same.`) : `${n} is ${GOF[g]} (${g}) and it is the subject, so nothing changes.`;
const GEN = {
  akk() { const l = known(); if (!l.length) return; const n = one(l), g = NOUN[n].g, d = Math.random() < .5 ? 1 : 0; if (Math.random() < .25) return { q: d ? `___ ${n} ist neu. (the)` : `Das ist ___ ${n}. (a)`, a: ART.nom[g][d], why: `${nounCase(n, g, 'nom')}${d ? '' : ' After sein there is no object.'}` }; return { q: `${one(['Ich suche', 'Ich möchte', 'Emma sucht', 'Wir haben', 'Du brauchst'].slice(0, reach() > 5 ? 5 : 4))} ___ ${n}. (${d ? 'the' : 'a'})`, a: ART.acc[g][d], why: nounCase(n, g, 'acc') }; },
  kein() { const l = known(); if (!l.length) return; const n = one(l), g = NOUN[n].g, obj = Math.random() < .7; return { q: obj ? `Ich habe ___ ${n}. (no)` : `Das ist ___ ${n}. (not a)`, a: 'k' + ART[obj ? 'acc' : 'nom'][g][0], why: nounCase(n, g, obj ? 'acc' : 'nom') + ' kein takes the endings of ein.' }; },
  poss() { const l = known(); if (!l.length) return; const n = one(l), g = NOUN[n].g, [en, de] = one([['my', 'mein'], ['your, du', 'dein'], ['his', 'sein'], ['her', 'ihr'], ['our', 'unser']]), obj = Math.random() < .5; return { q: obj ? `Emma sucht ___ ${n}. (${en})` : `Das ist ___ ${n}. (${en})`, a: de + ART[obj ? 'acc' : 'nom'][g][0].slice(3), why: `${en.split(',')[0]} = ${de}. ` + nounCase(n, g, obj ? 'acc' : 'nom') }; },
  dativ() { const [n, g] = one([['Bus', 'der'], ['Zug', 'der'], ['Bahn', 'die'], ['U-Bahn', 'die'], ['Fahrrad', 'das'], ['Auto', 'das'], ['Taxi', 'das']]); return { q: `Ich fahre mit ___ ${n}. (the)`, a: ART.dat[g][1], why: `mit always takes the dative. ${n} is ${GOF[g]} (${g}), so ${g} becomes ${ART.dat[g][1]}.` }; },
  wechsel() { const [n, g] = one([['Stadt', 'die'], ['Küche', 'die'], ['Schule', 'die'], ['Bank', 'die'], ['Garten', 'der'], ['Supermarkt', 'der'], ['Keller', 'der']]), to = Math.random() < .5; return to ? { q: `Ich gehe in ___ ${n}. (into the)`, a: ART.acc[g][1], why: `You are moving into it (Wohin?), so use the accusative: ${g} → ${ART.acc[g][1]}.` } : { q: `Wir warten in ___ ${n}. (the)`, a: ART.dat[g][1], why: `You are already there (Wo?), so use the dative: ${g} → ${ART.dat[g][1]}.` }; },
  war() { const [s, p] = one(SUB), h = Math.random() < .5; return { q: `Gestern ... ${s === 'Emma' || s === 'Nico und Emma' ? s : s} ___ ${h ? 'keine Zeit' : 'in Köln'}. (past of ${h ? 'haben' : 'sein'})`.replace('Gestern ... ', ''), a: PAST[h ? 'haben' : 'sein'][p], why: `The past of ${h ? 'haben' : 'sein'} for ${SUBJ[p]} is ${PAST[h ? 'haben' : 'sein'][p]}.` }; },
  pron() { const l = known(); if (!l.length) return; const n = one(l), g = NOUN[n].g; return { q: `Wo ist ${g} ${n}? Ich suche ___. (it)`, a: { der: 'ihn', die: 'sie', das: 'es' }[g], why: `${n} is ${GOF[g]} (${g}) and the object of suchen, so "it" is ${{ der: 'ihn', die: 'sie', das: 'es' }[g]}.` }; },
  reflex() { const [s, p] = one(SUB), v = ['freue', 'freust', 'freut', 'freuen', 'freut', 'freuen'][p]; return { q: `${s} ${v} ___ auf den Urlaub.`, a: ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'][p], why: `The pronoun matches the subject: ${SUBJ[p]} → ${['mich', 'dich', 'sich', 'uns', 'euch', 'sich'][p]}.` }; },
  perfekt() { const [t, b] = one([['nach Köln gefahren', 1], ['Pizza gegessen', 0], ['zu Hause geblieben', 1], ['viel gearbeitet', 0], ['früh aufgestanden', 1], ['Freunde besucht', 0], ['nach Berlin geflogen', 1], ['Kaffee getrunken', 0]]), [s, p] = one(SUB), x = conj(b ? 'sein' : 'haben').bare[p]; return { q: `${s} ___ ${t}. (haben or sein?)`, a: x, why: `${b ? (/geblieben/.test(t) ? 'bleiben goes with sein' : 'A movement or a change goes with sein') : 'There is no movement from A to B, so use haben'}. ${SUBJ[p]} → ${x}.` }; },
  partizip() { const l = Object.values(CONJ).filter(w => open(w) && !/ /.test(w.de) && conj(w.de).perf.includes(' ')); if (!l.length) return; const w = one(l), c = conj(w.de), p = c.perf.split(' ')[1]; if (!p) return; return { q: `Participle of ${w.de}: ___`, a: p, why: /ieren$/.test(w.de) && /t$/.test(p) ? "International verbs in -ieren take no ge- and end in -t." : c.pre ? `Separable: ${c.pre} + ${p.slice(c.pre.length)}.` : !/^ge/.test(p) ? 'This verb already has a prefix that never splits, so there is no ge-.' : /t$/.test(p) ? 'Regular: ge + stem + t.' : 'Irregular: ge ... en. Learn it with the verb.' }; },
  zeit() { const [t, a, y] = one([['acht Uhr', 'um', 'Clock times take um'], ['halb vier', 'um', 'Clock times take um'], ['Montag', 'am', 'Days take am'], ['Freitag', 'am', 'Days take am'], ['Abend', 'am', 'Parts of the day take am'], ['Wochenende', 'am', 'The weekend takes am'], ['Sommer', 'im', 'Seasons take im'], ['Mai', 'im', 'Months take im']]); return { q: `Wir treffen uns ___ ${t}.`, a, why: y + '.' }; },
  zahl() { const o = 1 + Math.random() * 9 | 0, t = 2 + Math.random() * 8 | 0; return { q: `${ONES[o - 1]}und${TENS[t - 2]} = ___ (digits)`, a: String(t * 10 + o), why: `The ones come first: ${ONES[o - 1]} = ${o}, ${TENS[t - 2]} = ${t}0. So it is ${t * 10 + o}.` }; },
  uhr() { const h = 1 + Math.random() * 11 | 0, W = ['ein', ...ONES.slice(1), 'zehn', 'elf', 'zwölf']; W[0] = 'eins'; return { q: `${h}.30 Uhr = halb ___`, a: `${W[h]}/${h + 1}`, why: `halb names the next hour: ${h}.30 is halfway to ${h + 1}.` }; },
  land() { const [f, a, y] = one([['Ich komme ___ Indien.', 'aus', 'Origin takes aus'], ['Emma kommt ___ Köln.', 'aus', 'Origin takes aus'], ['Wir wohnen ___ Berlin.', 'in', 'Where someone lives takes in'], ['Er lebt ___ Deutschland.', 'in', 'Where someone lives takes in'], ['Ich fahre morgen ___ Hamburg.', 'nach', 'Travel to a city takes nach'], ['Wir reisen ___ Österreich.', 'nach', 'Travel to a country takes nach']]); return { q: f, a, why: y + '.' }; },
  wohin() { const [f, a, y] = one([['Ich gehe ___ Arzt.', 'zum', 'People and places take zu: zu dem = zum'], ['Sie geht ___ Post.', 'zur', 'die Post is feminine: zu der = zur'], ['Wir fahren ___ Bahnhof.', 'zum', 'der Bahnhof is masculine: zu dem = zum'], ['Er fährt ___ Köln.', 'nach', 'Cities take nach'], ['Ich gehe jetzt ___ Hause.', 'nach', 'Going home is nach Hause'], ['Geh bitte ___ Apotheke!', 'zur', 'die Apotheke is feminine: zu der = zur']]); return { q: f, a, why: y + '.' }; },
  vergl() { const [b, c] = one([['alt', 'älter'], ['groß', 'größer'], ['klein', 'kleiner'], ['schnell', 'schneller'], ['gut', 'besser'], ['billig', 'billiger'], ['jung', 'jünger'], ['kurz', 'kürzer']]); return { q: `Das hier ist ___ als das da. (${b})`, a: c, why: b === 'gut' ? 'gut is irregular: gut, besser, am besten.' : `Add -er${/[äöü]/.test(c) && !/[äöü]/.test(b) ? ' and an umlaut' : ''}: ${b} → ${c}.` }; },
  praet() { const [s, p] = one(SUB), [v, t] = one([['können', 'gut schwimmen'], ['müssen', 'früh aufstehen'], ['dürfen', 'nicht fernsehen'], ['wollen', 'Arzt werden']]); return { q: `Früher: ${s} ___ ${t}. (${v})`, a: PAST[v][p], why: `The past of ${v} has no dots. ${SUBJ[p]} → ${PAST[v][p]}.` }; }
};
Object.entries(VB).forEach(([k, l]) => GEN[k] = () => { const ok = l.filter(v => lessonsDone(v[2])); if (!ok.length) return; const [inf, tail] = one(ok), [s, p] = one(SUB), a = conj(inf).bare[p]; return { q: `${s} ___ ${tail}. (${inf})`, a, why: `The subject is ${s.replace(' (formal)', '')}, so you need the ${SUBJ[p]} form of ${inf}: ${a}.` }; });
function similar(k, not = new Set()) {
  for (let i = 0; i < 6; i++) { const g = GEN[k]?.(); if (g && !not.has(g.q)) return { ...g, id: 'gen', gen: 1, skill: k, hint: '' }; }
  const l = shuffle(items(i => i.q && i.skill === k && open(i) && !not.has(i.q))); return l[0] || null;
}

// ---- weak spots and hardest words
function skillStat(k) {
  const [n, w, h] = S.main.sk[k] || [0, 0, ''], acc = h.length >= 4 ? [...h].filter(x => x === '1').length / h.length : n ? 1 - w / n : 1, a = h.slice(-5), b = h.slice(-10, -5), r = s => [...s].filter(x => x === '1').length / s.length;
  const log = S.main.log.filter(l => l[3] === k), ty = {}, pairs = {}; log.forEach(l => { ty[l[2]] = (ty[l[2]] || 0) + 1; if (l[4]) { const p = l[4] + ' → ' + l[5]; pairs[p] = (pairs[p] || 0) + 1; } });
  return { k, n, w, acc, trend: a.length + b.length >= 8 ? r(a) - r(b) : null, types: Object.entries(ty).sort((x, y) => y[1] - x[1]), pairs: Object.entries(pairs).sort((x, y) => y[1] - x[1]).slice(0, 3), log };
}
const weakSkills = () => Object.keys(S.main.sk).filter(k => TOPIC[k]).map(skillStat).filter(s => s.w > 1 && s.n >= 3 && s.acc < .85).sort((a, b) => a.acc - b.acc || b.w - a.w);
const CAUSE = { gender: 'You know the rule but not the gender of the noun. Learn the noun together with its article.', case: 'You know the noun, but not yet which form its job in the sentence needs. Ask first: is it the subject or the object?', ending: 'The verb is right, but the ending does not match the person. Find the subject before you write.', tense: 'You are mixing up two tenses or forms of the same verb.', verb: 'You are choosing a different verb from the one the sentence needs.', order: 'The words are right, but their position is not. Find the verb first.', spelling: 'You know the answer. The spelling needs a few more tries.', umlaut: 'You know the answer, but the dots are missing or wrong. They change the meaning.', word: 'You are mixing up similar little words. Compare them side by side.', blank: 'You often leave this open, so go back to the study page before you drill.', meaning: 'The meaning has not settled yet.', plural: 'The plural form has not settled yet.', article: 'You leave out the article.' };
const hardWords = () => items(i => !i.q && cardOf(i)?.[3] > 0 && cardOf(i)[0] < 4).map(w => { const c = cardOf(w), log = S.main.log.filter(l => l[1] === w.id), ty = {}; log.forEach(l => ty[l[2]] = (ty[l[2]] || 0) + 1); return { w, c, log, why: Object.entries(ty).sort((a, b) => b[1] - a[1]), s: c[3] / c[2] + c[3] * .3 - c[0] * .15 }; }).sort((a, b) => b.s - a.s);
function wordTip(h) {
  const w = h.w, t = h.why[0]?.[0], last = h.log.at(-1);
  if (/gender|article/.test(t)) return /no rule/.test(genderWhy(w)) && HOOK[w.de] ? HOOK[w.de] : genderWhy(w); if (t === 'plural') return `die ${w.pl}. ${pluralWhy(w)}`;
  if (/meaning|word/.test(t) && last?.[4]) { const o = WORD[low(last[4])] || Object.values(ITEM).find(i => i.en === last[4]); if (o && o !== w) return `You mixed it up with ${o.de} = ${o.en}.${HOOK[w.de] ? ' ' + HOOK[w.de] : ''}`; }
  if (/spelling|umlaut/.test(t) && last?.[4]) return `You wrote ${last[4]}. Write it slowly twice: ${w.de}.`;
  return HOOK[w.de] || (artOf(w) ? genderWhy(w) : `Remember it in a sentence: ${w.ex}`);
}
function headline() {                                      // the one pattern that matters most right now
  const since = Date.now() - 14 * 864e5, l = S.main.log.filter(x => x[0] > since), ty = {}; l.forEach(x => ty[x[2]] = (ty[x[2]] || 0) + 1);
  const top = Object.entries(ty).filter(([t]) => t !== 'blank').sort((a, b) => b[1] - a[1]); return { n: l.length, top, blank: ty.blank || 0 };
}
