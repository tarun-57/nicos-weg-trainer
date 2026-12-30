// Verb forms. IRR: infinitive | du , er form if irregular | Perfekt if irregular. Everything else follows the rules in conj().
const IRR = {}; `
sein|bin,bist,ist,sind,seid,sind|ist gewesen
haben|habe,hast,hat,haben,habt,haben|hat gehabt
werden|werde,wirst,wird,werden,werdet,werden|ist geworden
wissen|weiß,weißt,weiß,wissen,wisst,wissen|hat gewusst
können|kann,kannst,kann,können,könnt,können|hat gekonnt
müssen|muss,musst,muss,müssen,müsst,müssen|hat gemusst
wollen|will,willst,will,wollen,wollt,wollen|hat gewollt
sollen|soll,sollst,soll,sollen,sollt,sollen|hat gesollt
dürfen|darf,darfst,darf,dürfen,dürft,dürfen|hat gedurft
mögen|mag,magst,mag,mögen,mögt,mögen|hat gemocht
möchten|möchte,möchtest,möchte,möchten,möchtet,möchten|
tun|tue,tust,tut,tun,tut,tun|hat getan
heißen||hat geheißen
verstehen||hat verstanden
kommen||ist gekommen
sprechen|sprichst,spricht|hat gesprochen
finden||hat gefunden
helfen|hilfst,hilft|hat geholfen
schreiben||hat geschrieben
rufen||hat gerufen
trinken||hat getrunken
essen|isst,isst|hat gegessen
nehmen|nimmst,nimmt|hat genommen
liegen||hat gelegen
reisen||ist gereist
gefallen|gefällst,gefällt|hat gefallen
stehen||hat gestanden
schlafen|schläfst,schläft|hat geschlafen
sehen|siehst,sieht|hat gesehen
lesen|liest,liest|hat gelesen
treffen|triffst,trifft|hat getroffen
schieben||hat geschoben
beginnen||hat begonnen
fahren|fährst,fährt|ist gefahren
gehen||ist gegangen
steigen||ist gestiegen
bringen||hat gebracht
waschen|wäschst,wäscht|hat gewaschen
schwimmen||ist geschwommen
wandern||ist gewandert
fliegen||ist geflogen
bleiben||ist geblieben
tragen|trägst,trägt|hat getragen
ziehen||hat gezogen
kennen||hat gekannt
streiten||hat gestritten
laufen|läufst,läuft|ist gelaufen
vergessen|vergisst,vergisst|hat vergessen
heben||hat gehoben
weisen||hat gewiesen
geben|gibst,gibt|hat gegeben
leihen||hat geliehen
schlagen|schlägst,schlägt|hat geschlagen
genießen||hat genossen
gewinnen||hat gewonnen
singen||hat gesungen
denken||hat gedacht
bekommen||hat bekommen
laden|lädst,lädt|hat geladen
empfehlen|empfiehlst,empfiehlt|hat empfohlen
backen|backst,backt|hat gebacken
braten|brätst,brät|hat gebraten
halten|hältst,hält|hat gehalten
fallen|fällst,fällt|ist gefallen
wachsen|wächst,wächst|ist gewachsen
werben|wirbst,wirbt|hat geworben
bestehen||hat bestanden
schaffen||hat geschafft
erfinden||hat erfunden
verlieren||hat verloren
fangen|fängst,fängt|hat gefangen
bieten||hat geboten
bitten||hat gebeten
nennen||hat genannt
schließen||hat geschlossen
scheinen||hat geschienen
sterben|stirbst,stirbt|ist gestorben
reiten||ist geritten
vorbereiten||hat vorbereitet
sitzen||hat gesessen
hängen||hat gehangen
unternehmen|unternimmst,unternimmt|hat unternommen
raten|rätst,rät|hat geraten
vergleichen||hat verglichen
passieren||ist passiert
sehen|siehst,sieht|hat gesehen
joggen||ist gejoggt
surfen||hat gesurft
unterhalten|unterhältst,unterhält|hat unterhalten
aufwachsen|wächst,wächst|ist aufgewachsen
umziehen||ist umgezogen
ausziehen||ist ausgezogen
einziehen||ist eingezogen
abfahren|fährst,fährt|ist abgefahren
aufstehen||ist aufgestanden
spazieren gehen||ist spazieren gegangen
verreisen||ist verreist
`.trim().split('\n').forEach(l => { const [inf, f, p] = l.split('|'); IRR[inf] = { f: f ? f.split(',') : null, p }; });
const SEP = ['vorbei', 'zurück', 'kennen', 'herunter', 'statt', 'teil', 'fern', 'weh', 'auf', 'aus', 'ein', 'an', 'ab', 'um', 'mit', 'vor', 'her', 'zu'];
const NOSEP = /^(übersetzen|unterschreiben|untersuchen|unterhalten|übernachten|überweisen|überraschen|unternehmen|antworten|anderen|umarmen)$/;
const INSEP = /^(be|ver|er|ent|emp|ge(?!ben|hen|nieß)|zer|miss|wieder|unter|über)/;
const PERSON = ['ich', 'du', 'er/sie', 'wir', 'ihr', 'sie/Sie'];
const conjCache = {};
function conj(raw) {
  if (conjCache[raw]) return conjCache[raw];
  const refl = /^sich /.test(raw), inf0 = raw.replace(/^sich (Sorgen )?/, '').replace(/ (an|auf|für|über|um|von|gegen|werden)$/, ''), space = inf0.split(' ');
  let inf = space.at(-1), pre = space.length > 1 ? space[0] : '', apart = !!pre;
  if (!pre && !NOSEP.test(inf)) for (const s of SEP) if (inf.startsWith(s) && inf.length - s.length >= 3 && !(s === 'an' && inf === 'antworten') && !(inf.startsWith('ab') && s !== 'ab') && (IRR[inf.slice(s.length)] || /^(rufen|füllen|kaufen|räumen|sagen|machen|hören|holen|probieren|tauschen|ruhen|zahlen|geben|passen|melden|duschen|bereiten|stellen|regen|schalten|packen|finden|lernen|tun|laden|sehen|gehen|kommen|bringen|nehmen|steigen|stehen|heben|schlagen|sprechen|ziehen|fangen|bieten|schließen|fahren|wachsen)$/.test(inf.slice(s.length)))) { pre = s; inf = inf.slice(s.length); break; }
  const strongKey = (IRR[inf] && inf) || Object.keys(IRR).filter(k => inf.endsWith(k) && INSEP.test(inf) && inf.length > k.length && !/^(be|ge|ver)/.test(k)).sort((a, b) => b.length - a.length).find(k => inf.slice(0, -k.length).match(/^(be|ver|er|ent|emp|zer|miss|wieder|unter|über)$/) && !/^(verkaufen|erklären|bedeuten|wiederholen|verabreden|erreichen|besuchen|beenden|vermieten)$/.test(inf));
  const I = IRR[strongKey] || {}, head = strongKey ? inf.slice(0, -strongKey.length) : '', eln = /(el|er)n$/.test(inf) && !/(ie|h)ren$/.test(inf);
  const st = eln ? inf.slice(0, -1) : inf.replace(/en$/, ''), e = /[td]$|[^aeiouäöülrh][mn]$/.test(st) && !/mm$|nn$|[lr][mn]$/.test(st) ? 'e' : '', s = /[sßxz]$/.test(st);
  let p = [eln ? (/el$/.test(st) ? st.slice(0, -2) + 'le' : st + 'e') : st + 'e', st + (s ? 't' : e + 'st'), st + e + 't', inf, st + e + 't', inf];
  if (I.f?.length === 6) p = [...I.f]; else if (I.f) { p[1] = head + I.f[0]; p[2] = head + I.f[1]; }
  // Perfekt
  let perf = IRR[(pre + inf)]?.p || (space.length > 1 && IRR[inf0]?.p) || '';
  if (!perf && pre) { const base = I.p || ('hat ' + (/ieren$/.test(inf) || INSEP.test(inf) ? '' : 'ge') + st + e + 't'), [aux, pp] = base.split(' '); perf = (/^(ankommen|vorbeikommen|zurückkommen|einsteigen|aussteigen|umsteigen|ausgehen)$/.test(pre + inf) ? 'ist' : /^(anfangen|ansehen|fernsehen|aussehen|teilnehmen|abheben|anziehen|stattfinden)$/.test(pre + inf) ? 'hat' : aux) + ' ' + (head && I.p ? pre + head + pp.replace(/^ge/, '') : pre + pp); }
  if (!perf && I.p) perf = head ? I.p.split(' ')[0].replace('ist', /^(gefallen|besuchen|erfahren)$/.test(inf) ? 'hat' : 'ist') + ' ' + head + I.p.split(' ')[1].replace(/^ge/, '') : I.p;
  if (!perf && inf !== 'möchten') perf = 'hat ' + (/ieren$/.test(inf) || INSEP.test(inf) ? '' : 'ge') + st + e + 't';
  const R = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'];
  if (/Sorgen/.test(raw)) return conjCache[raw] = { inf: "sich Sorgen machen", bare: p, pre: "", forms: p.map((x, i) => x + " " + ["mir", "dir", "sich", "uns", "euch", "sich"][i] + " Sorgen"), perf: "hat sich Sorgen gemacht", irregular: false };
  return conjCache[raw] = { inf: (refl ? 'sich ' : '') + (apart && space.length > 1 ? pre + ' ' + inf : pre + inf), bare: p, pre, forms: p.map((x, i) => x + (refl ? ' ' + R[i] : '') + (pre ? ' ' + pre : '')), perf, irregular: !!(I.f || I.p) };
}
const isVerb = w => /^to |^would like|^should|^may\b|^to be allowed|^can, to|^must, to/.test(w.en) && !/^(der|die|das) /.test(w.de) && !/^(Mitglied|dabei|recht|eine) /.test(w.de) && w.de !== 'gefallen ';
// imperative and past forms the explanations need
const PAST = { sein: ['war', 'warst', 'war', 'waren', 'wart', 'waren'], haben: ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'], können: ['konnte', 'konntest', 'konnte', 'konnten', 'konntet', 'konnten'], müssen: ['musste', 'musstest', 'musste', 'mussten', 'musstet', 'mussten'], dürfen: ['durfte', 'durftest', 'durfte', 'durften', 'durftet', 'durften'], wollen: ['wollte', 'wolltest', 'wollte', 'wollten', 'wolltet', 'wollten'], sollen: ['sollte', 'solltest', 'sollte', 'sollten', 'solltet', 'sollten'] };
const KONJ = { sein: ['wäre', 'wärst', 'wäre', 'wären', 'wärt', 'wären'], haben: ['hätte', 'hättest', 'hätte', 'hätten', 'hättet', 'hätten'], werden: ['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden'], können: ['könnte', 'könntest', 'könnte', 'könnten', 'könntet', 'könnten'] };
