// Joins the clips of one pack into one MP3 and prints where each clip starts. Args: clip list, output file, lamejs path
var window = globalThis; const [listFile, outFile, lame] = arguments; load(lame);
const R = 22050, files = readFile(listFile).trim().split('\n'), parts = [], idx = []; let n = 0;
for (const f of files) {
  const b = readFile(f, 'binary'), dv = new DataView(b.buffer, b.byteOffset, b.byteLength); let p = 12, rate = R, s;
  while (p < b.length - 8) { const id = String.fromCharCode(b[p], b[p+1], b[p+2], b[p+3]), len = dv.getUint32(p + 4, true);
    if (id === 'fmt ') rate = dv.getUint32(p + 12, true);
    if (id === 'data') { const c = Math.min(len, b.length - p - 8) >> 1; s = new Float32Array(c); for (let i = 0; i < c; i++) s[i] = dv.getInt16(p + 8 + 2 * i, true); break; }
    p += 8 + len + (len & 1); }
  const m = Math.floor(s.length * R / rate), o = new Int16Array(m); let pk = 1; for (const x of s) pk = Math.max(pk, Math.abs(x)); const g = 29000 / pk;
  for (let i = 0; i < m; i++) { const x = i * rate / R, k = x | 0, a = s[k], c = s[Math.min(k + 1, s.length - 1)]; o[i] = (a + (c - a) * (x - k)) * g; }
  idx.push([+(n / R).toFixed(3), +(m / R).toFixed(3)]); parts.push(o); parts.push(new Int16Array(R * 0.35 | 0)); n += m + (R * 0.35 | 0);
}
const all = new Int16Array(n); let q = 0; for (const x of parts) { all.set(x, q); q += x.length; }
const enc = new lamejs.Mp3Encoder(1, R, 48), bufs = []; for (let i = 0; i < n; i += 1152) { const x = enc.encodeBuffer(all.subarray(i, i + 1152)); if (x.length) bufs.push(new Uint8Array(x)); }
const e = enc.flush(); if (e.length) bufs.push(new Uint8Array(e));
const t = bufs.reduce((a, x) => a + x.length, 0), out = new Uint8Array(t); q = 0; for (const x of bufs) { out.set(x, q); q += x.length; }
writeFile(outFile, out); print(JSON.stringify(idx));
