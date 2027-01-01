// Prints every line to be spoken: pack \t voice \t text   (run with jsc from the project folder)
// Order matters: the app finds clip n of a pack by its position. Chapters: word, example, word, example ...
var window = globalThis;
load('data/a1.js'); load("data/a2.js"); load("data/extra.js"); load("data/steps.js"); load('data/exam.js'); load('data/more.js'); load('data/sentences.js');
const out = [];
CHAPTERS.forEach(c => c.words.forEach((w, i) => { out.push([c.id, 'm', w.de]); out.push([c.id, i % 2 ? 'f' : 'm', w.ex]); }));
EXAM.hoeren.forEach(h => h.audio.forEach(([v, t]) => out.push([h.id, v, t])));
EXAM.s1.forEach(([k, q, a]) => { out.push(['s1', 'f', q]); out.push(['s1', 'm', a]); });
EXAM.s2.forEach((s, i) => out.push(['s2', i % 2 ? 'f' : 'm', s.model]));
STEPS.say.forEach(s => s.c.forEach(([, de], i) => out.push([s.id, i % 2 ? "f" : "m", de])));
Object.entries(SENT).forEach(([c, l]) => l.forEach((s, i) => out.push(['z-' + c, i % 2 ? 'f' : 'm', s.a[0]])));
print(out.map(x => x.join('\t')).join('\n'));
