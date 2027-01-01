// Shared helpers, scheduling, points and audio. Saving is in cloud.js.
// S.main : settings, ticked lessons, daily totals, exam results, skills (sk) and a log of wrong answers.
// S.srs  : per chapter { w3: [level, due day, times seen, times wrong, last day] }
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const dayText = n => new Date(n * 864e5).toLocaleDateString('en-GB', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short' });
const dayISO = n => new Date(n * 864e5).toISOString().slice(0, 10);
const isoDay = s => Math.round(Date.parse(s + 'T00:00:00Z') / 864e5);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;

const CH_BY = Object.fromEntries(CHAPTERS.map(c => [c.id, c])), ITEM = {};
CHAPTERS.forEach(c => {
  c.words.forEach((w, i) => ITEM[w.id] = Object.assign(w, { ch: c.id, i, k: "w" + i, part: i < c.n0 ? Math.floor(i * 4 / c.n0) : 3 }));
  c.drills.forEach((g, i) => ITEM[g.id] = Object.assign(g, { ch: c.id, i, k: 'g' + i, skill: WHY[c.id][i][0], why: WHY[c.id][i][1], part: Math.min(3, 1 + Math.floor(i * 3 / c.drills.length)) }));
});

const S = { main: null, srs: {}, mode: "wait" };
const blank = () => ({ v: 2, start: today(), exam: today() + 42, lessons: {}, days: {}, res: {}, boss: {}, sk: {}, log: [], sound: true, mocks: [] });
function notice(t) { const n = $("#notice"); n.textContent = t; n.hidden = !t; }

// ---- learning state
const STEP = [0, 1, 2, 4, 8, 16, 30];                     // days until the next review at each level
const cardOf = it => S.srs[it.ch]?.[it.k];
const lessonsDone = ch => (S.main.lessons[ch] || []).filter(Boolean).length;
const open = it => !!(S.main.lessons[it.ch] || [])[it.part];
const items = f => Object.values(ITEM).filter(f);
const day = () => (S.main.days[today()] ||= { xp: 0, rev: 0, exam: 0, write: 0, n: 0 });
function grade(it, ok) {
  const t = today(), box = S.srs[it.ch] ||= {}, c = box[it.k] ||= [0, t, 0, 0, 0];
  c[2]++; if (!ok) c[3]++;
  const wasDue = c[1] <= t; let pts = 0;
  if (ok) { pts = 4 + 3 * c[0]; if (wasDue) { c[0] = Math.min(6, c[0] + 1); c[1] = t + STEP[c[0]]; } else pts = 2; }
  else { c[0] = Math.max(0, c[0] - 2); c[1] = t; }
  c[4] = t;
  day().n++; save(); return pts;
}
const addXP = n => { day().xp += n; save(); stats(); };
const totalXP = () => Object.values(S.main.days).reduce((a, d) => a + (d.xp || 0), 0);
function medal(ch) {                                       // gold needs correct recalls on several different days
  const c = CH_BY[ch], all = [...c.words, ...c.drills], lv = all.map(i => cardOf(i)?.[0] ?? -1), part = n => lv.filter(x => x >= n).length / lv.length;
  return part(3) >= .8 ? 'g' : part(2) >= .7 ? 's' : lessonsDone(ch) === 4 && part(1) >= .8 ? 'b' : '';
}
function streak() {                                        // a rest day uses a freeze; five days in a row earns one (two at most)
  const D = S.main.days, act = d => D[d] && (D[d].rev || D[d].exam || D[d].write), keys = Object.keys(D).map(Number).filter(act); let s = 0, f = 1;
  if (keys.length) for (let d = Math.min(...keys), t = today(); d <= t; d++) { if (act(d)) { s++; if (s % 5 === 0) f = Math.min(2, f + 1); } else if (d < t) { if (f > 0 && s) f--; else s = 0; } }
  return { s, f };
}
const planDay = () => today() - S.main.start + 1;
const due = () => { const t = today(); return items(i => { const c = cardOf(i); return c && c[2] && c[1] <= t && open(i); }).sort((a, b) => cardOf(a)[1] - cardOf(b)[1]); };
const fresh = () => items(i => open(i) && !cardOf(i));
function sectionScore(sec) {                               // average of the latest five results, 0 to 1
  const r = Object.entries(S.main.res).filter(([k]) => k.startsWith(sec)).flatMap(([, v]) => v).sort((a, b) => a[0] - b[0]).slice(-5);
  return r.length ? { v: r.reduce((a, x) => a + x[1], 0) / r.length, n: r.length } : null;
}
function result(id, score) { (S.main.res[id] ||= []).push([Date.now(), +score.toFixed(3)]); S.main.res[id] = S.main.res[id].slice(-8); save(); }
function stats() { const k = streak(); $('#stats').innerHTML = `<span title="Days in a row">${k.s} day${k.s === 1 ? '' : 's'}</span><span title="Points">${totalXP().toLocaleString('en-GB')} pts</span>`; }
let tt; function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2600); }

// ---- audio: Supertonic voices recorded in advance, one MP3 per chapter
let AC, IDX, cur; const bufs = new Map();
const ctx = () => { AC ||= new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running') AC.resume(); return AC; };
async function pack(p) {
  IDX ||= fetch('audio/index.json?v=2').then(r => { if (!r.ok) throw Error('index'); return r.json(); }).catch(e => { IDX = null; throw e; });
  if (!bufs.has(p)) { bufs.set(p, fetch(`audio/${p}.mp3?v=2`).then(r => { if (!r.ok) throw Error(p); return r.arrayBuffer(); }).then(b => ctx().decodeAudioData(b)).catch(e => { bufs.delete(p); throw e; })); if (bufs.size > 5) bufs.delete(bufs.keys().next().value); }
  return [await bufs.get(p), (await IDX)[p]];
}
function hush() { const c = cur; cur = null; try { c?.src.stop(); } catch {} c?.end(false); }
// Slower or faster at the same pitch: short overlapping pieces, each shifted to where the wave fits best (WSOLA).
function stretch(x, sr, rate) {
  const W = Math.round(sr * .04) & ~1, H = W >> 1, D = Math.round(sr * .01), n = Math.ceil(x.length / rate / H), out = new Float32Array((n + 1) * H + W), win = Float32Array.from({ length: W }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * i / W));
  let p = 0; for (let i = 0; i < W; i++) out[i] += (x[i] || 0) * (i < H ? 1 : win[i]);
  for (let k = 1; k < n; k++) {
    const t = Math.round(k * H * rate); let best = -Infinity, at = t;
    for (let d = -D; d <= D; d += 3) { const q = t + d; if (q < 0) continue; let c = 0; for (let i = 0; i < H; i += 5) c += (x[p + H + i] || 0) * (x[q + i] || 0); if (c > best) { best = c; at = q; } }
    for (let i = 0; i < W; i++) out[k * H + i] += (x[at + i] || 0) * win[i]; p = at;
  }
  return out.subarray(0, Math.ceil(x.length / rate));
}
function cut(buf, from, len, rate) {
  const sr = buf.sampleRate, x = buf.getChannelData(0).subarray(Math.round(from * sr), Math.round((from + len) * sr)), y = rate === 1 ? x : stretch(x, sr, rate), b = AC.createBuffer(1, Math.max(1, y.length), sr); b.getChannelData(0).set(y); return b;
}
let slowNext = false, tapped = ['', 0];                    // tapping the same speaker button twice plays it slower
function tap(k) { slowNext = tapped[0] === k && Date.now() - tapped[1] < 8000; tapped = slowNext ? ['', 0] : [k, Date.now()]; }
async function play(p, a, b = a) {                         // plays clips a..b of a pack; resolves true when finished
  const rate = (S.main?.rate || 1) * (slowNext ? .75 : 1); slowNext = false;
  hush(); ctx(); const me = cur = { end() {}, src: { stop() {} } };
  try {
    const [buf, ix] = await pack(p); if (cur !== me) return false;
    const from = Math.max(0, ix[a][0] - .02), len = ix[b][0] + ix[b][1] - from + .12;
    const piece = cut(buf, from, len, rate);
    return await new Promise(res => { me.end = res; me.src = AC.createBufferSource(); me.src.buffer = piece; me.src.connect(AC.destination); me.src.onended = () => { if (cur === me) cur = null; res(true); }; me.src.start(); });
  } catch (e) { console.warn('audio', e); toast('The audio could not be played.'); return false; }
}
const sayWord = w => play(w.ch, 2 * w.i), sayEx = w => play(w.ch, 2 * w.i + 1);
function ding(ok, combo = 0) {
  if (!S.main.sound) return; const c = ctx(), t = c.currentTime;
  (ok ? [523 + 24 * Math.min(combo, 12), 784 + 36 * Math.min(combo, 12)] : [196]).forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = ok ? 'sine' : 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.09, t + i * .08); g.gain.exponentialRampToValueAtTime(.001, t + i * .08 + .22); o.connect(g).connect(c.destination); o.start(t + i * .08); o.stop(t + i * .08 + .25); });
}
const SPK = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const sayBtn = (act, arg, label) => `<button class="say" data-act="${act}" data-arg="${esc(arg)}" aria-label="${esc(label)}">${SPK}</button>`;

// ---- comparing typed answers
const plain = s => s.toLowerCase().normalize('NFC').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[.,!?;:…"„“”'’()-]/g, ' ').replace(/\s+/g, ' ').trim();
function dist(a, b) { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const r = [i]; for (let j = 1; j <= b.length; j++) r[j] = Math.min(p[j] + 1, r[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = r; } return p[b.length]; }
