// Sign-in and saving. Progress is always kept in this browser first, then synced to one private row in Supabase.
const AUTH = 'nwt-auth', store = { get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } }, set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } } };
let auth = store.get(AUTH), dirty = false, syncing = false, saveT = 0, remoteAt = null;
const slot = () => auth ? 'nwt-' + auth.id : 'nwt';
const pack2 = () => ({ main: S.main, srs: S.srs });

function save() { if (!S.main) return; S.main.t = Date.now(); dirty = true; clearTimeout(saveT); saveT = setTimeout(flush, 1500); }
function flush() {
  clearTimeout(saveT); if (!dirty || !S.main) return;
  if (!store.set(slot(), { ...pack2(), dirty: !!auth })) notice('Your browser is blocking storage, so progress will be lost when you close this page.');
  if (auth) sync(); else dirty = false;
}
addEventListener('visibilitychange', () => document.hidden ? flush() : auth && S.main && sync());
addEventListener('online', () => auth && S.main && sync());

async function api(path, o = {}, retry = true) {
  if (auth && !o.open && Date.now() > auth.exp - 6e4) await refresh();
  const r = await fetch(CLOUD.url + path, { ...o, headers: { apikey: CLOUD.key, 'Content-Type': 'application/json', ...(auth && !o.open ? { Authorization: 'Bearer ' + auth.token } : {}), ...o.headers } });
  if (r.status === 401 && retry && auth && !o.open) { await refresh(); return api(path, o, false); }
  const body = r.status === 204 ? null : await r.json().catch(() => null);
  if (!r.ok) throw Object.assign(Error(body?.msg || body?.message || body?.error_description || 'HTTP ' + r.status), { code: body?.code || body?.error_code, status: r.status });
  return body;
}
const keep = s => { auth = { id: s.user.id, email: s.user.email, token: s.access_token, refresh: s.refresh_token, exp: Date.now() + s.expires_in * 1000 }; store.set(AUTH, auth); };
let refreshing = null;
const refresh = () => refreshing ||= (async () => { try { keep(await api('/auth/v1/token?grant_type=refresh_token', { method: 'POST', open: 1, body: JSON.stringify({ refresh_token: auth.refresh }) })); } catch (e) { if (e.status === 400 || e.status === 401 || e.status === 403) e.expired = true; throw e; } finally { refreshing = null; } })();

async function sync() {
  if (!auth || syncing || !S.main) return; syncing = true; const id = auth.id;
  try {
    const rows = await api('/rest/v1/nicos_progress?select=state,updated_at'), row = rows?.[0]; if (auth?.id !== id) return;
    if (row && row.updated_at !== remoteAt) { const before = JSON.stringify(pack2()), m = merge(pack2(), upgrade(row.state)); if (JSON.stringify(m) !== before) { S.main = m.main; S.srs = m.srs; store.set(slot(), pack2()); if (JSON.stringify(m) !== JSON.stringify(row.state)) dirty = true; window.redraw?.(); } remoteAt = row.updated_at; }
    if (dirty || !row) {
      dirty = false;
      try { const r = await api('/rest/v1/nicos_progress?on_conflict=user_id&select=updated_at', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=representation' }, body: JSON.stringify({ user_id: id, state: pack2(), updated_at: new Date().toISOString() }) }); remoteAt = r?.[0]?.updated_at || null; } catch (e) { dirty = true; throw e; }
      if (!dirty) store.set(slot(), pack2());
    }
    S.sync = 'Saved to your account'; notice(''); if (dirty) { clearTimeout(saveT); saveT = setTimeout(flush, 3000); }
  } catch (e) {
    S.sync = 'Not synced yet'; console.warn('sync', e.message);
    if (e.expired) { notice('Your sign-in has expired. Your progress is safe in this browser. Sign out and in again to sync it.'); }
    else if (e.code === 'PGRST205' || e.code === '42P01') notice('Your account works, but its progress table is not set up yet. Until then, progress is saved in this browser only.');
    else notice(navigator.onLine ? 'Could not reach your account. Progress is saved in this browser and will sync later.' : 'You are offline. Progress is saved in this browser and will sync later.');
  } finally { syncing = false; const e = $('#sync'); if (e) e.textContent = S.sync; }
}
// Two copies of the progress become one. Nothing that was learned on either device is lost.
function merge(a, b) {
  if (!a?.main) return b; if (!b?.main) return a;
  const [n, o] = (a.main.t || 0) >= (b.main.t || 0) ? [a, b] : [b, a], main = { ...o.main, ...n.main }, srs = {};
  main.days = {}; for (const d of new Set([...Object.keys(a.main.days), ...Object.keys(b.main.days)])) { const x = o.main.days[d] || {}, y = n.main.days[d] || {}, z = main.days[d] = { ...x, ...y }; for (const k in z) if (typeof z[k] === 'number') z[k] = Math.max(x[k] || 0, y[k] || 0); }
  main.res = {}; for (const k of new Set([...Object.keys(a.main.res), ...Object.keys(b.main.res)])) main.res[k] = [...new Map([...(a.main.res[k] || []), ...(b.main.res[k] || [])].map(r => [r[0], r])).values()].sort((x, y) => x[0] - y[0]).slice(-8);
  main.boss = { ...o.main.boss, ...n.main.boss };
  main.log = [...new Map([...(a.main.log || []), ...(b.main.log || [])].map(r => [r[0] + r[1], r])).values()].sort((x, y) => x[0] - y[0]).slice(-LOGMAX);
  main.sk = {}; for (const k of new Set([...Object.keys(a.main.sk || {}), ...Object.keys(b.main.sk || {})])) { const x = a.main.sk?.[k], y = b.main.sk?.[k]; main.sk[k] = !x || (y && y[0] > x[0]) ? y : x; }
  main.mocks = (o.main.mocks?.length || 0) > (n.main.mocks?.length || 0) ? o.main.mocks : n.main.mocks;
  for (const c of new Set([...Object.keys(a.srs), ...Object.keys(b.srs)])) { srs[c] = {}; const p = a.srs[c] || {}, q = b.srs[c] || {}; for (const k of new Set([...Object.keys(p), ...Object.keys(q)])) srs[c][k] = !p[k] || (q[k] && q[k][2] > p[k][2]) ? q[k] : p[k]; }
  return { main, srs };
}
const LOGMAX = 400;
// Brings progress from the first version of the app up to date.
function upgrade(d) {
  if (!d?.main) return null; const main = Object.assign(blank(), d.main), srs = d.srs || {};
  if (d.main.v !== 2) {
    main.v = 2; main.sk = {}; main.log = []; delete main.tags; main.early = {};
    const n = reachOf(main); for (const k in main.res) if (n < (NEED[k] || 0)) { main.early[k] = main.res[k]; delete main.res[k]; }   // results from tasks that came too soon do not count
    for (const c of CHAPTERS) for (const g of c.drills) { const x = srs[c.id]?.[g.k]; if (x?.[2]) { const s = main.sk[g.skill] ||= [0, 0, '']; s[0] += x[2]; s[1] += x[3]; } }
  }
  return { main, srs };
}
function reachOf(main) { let n = 0; for (const c of CHAPTERS) { if ((main.lessons[c.id] || []).filter(Boolean).length < 4) break; n++; } return n; }   // chapters finished in a row
const reach = () => reachOf(S.main);

async function signIn(email, password) {
  let s; try { s = await api('/auth/v1/token?grant_type=password', { method: 'POST', open: 1, body: JSON.stringify({ email, password }) }); }
  catch (e) { return e.status === 400 ? 'Email or password not recognised.' : e.status === 429 ? 'Too many tries. Wait a minute and try again.' : 'Could not reach the sign-in server. Check your connection.'; }
  keep(s); S.main = null; remoteAt = null;
  const local = upgrade(store.get(slot())), guest = upgrade(store.get('nwt')); let row;
  try { row = (await api('/rest/v1/nicos_progress?select=state,updated_at'))?.[0]; } catch { /* sync() below explains the problem */ }
  const d = merge(local, upgrade(row?.state)) || guest || { main: blank(), srs: {} }; S.main = d.main; S.srs = d.srs; S.mode = 'cloud'; dirty = true; store.set(slot(), pack2()); store.set('nwt-guest', null); await sync(); return '';
}
function signOut() { flush(); const a = auth; if (a) fetch(CLOUD.url + '/auth/v1/logout?scope=local', { method: 'POST', headers: { apikey: CLOUD.key, Authorization: 'Bearer ' + a.token } }).catch(() => {}); auth = null; store.set(AUTH, null); store.set('nwt-guest', null); location.hash = ''; location.reload(); }
function useLocal() { store.set('nwt-guest', 1); openLocal(); }
function openLocal() { const d = upgrade(store.get(slot())) || { main: blank(), srs: {} }; S.main = d.main; S.srs = d.srs; S.mode = auth ? 'cloud' : 'local'; }
// Calls ready(true) when there is progress to show, ready(false) when the sign-in page is needed.
function connect(ready) {
  if (auth) { const had = store.get(slot()); openLocal(); dirty = !had || !!had.dirty; if (had) { ready(true); sync(); } else { S.main.t = 0; sync().then(() => ready(true)); } }
  else if (store.get('nwt-guest')) { openLocal(); ready(true); } else ready(false);
}
function importFile(text) {
  let d; try { d = JSON.parse(text); } catch { return 'This file is not a progress backup.'; }
  if (!d?.main?.lessons || !d.srs) return 'This file is not a progress backup.';
  const m = merge(pack2(), upgrade(d)); if (!Object.keys(S.srs).length) { m.main.start = d.main.start; m.main.exam = d.main.exam; m.main.lessons = d.main.lessons; }
  else for (const c in d.main.lessons) m.main.lessons[c] = [0, 1, 2, 3].map(i => +!!((m.main.lessons[c] || [])[i] || d.main.lessons[c][i]));
  S.main = m.main; S.srs = m.srs; save(); flush(); return '';
}
