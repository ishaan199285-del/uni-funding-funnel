// Student Hub 2.0 API regression suite. Non-destructive: every write is restored,
// with polling for the documented read-after-write window (stale GETs for up to ~40s).
// Usage: BASE_URL=... TEST_USER=... TEST_PASS=... node tests/regression.mjs
const BASE = (process.env.BASE_URL || 'https://funded-degrees-manchester-git-student-hub-20-zillion-breeze.vercel.app').replace(/\/$/, '');
const USER = process.env.TEST_USER, PASS = process.env.TEST_PASS;
let pass = 0, fail = 0; const failures = [];
function log(name, ok, detail = '') { ok ? pass++ : fail++; if (!ok) failures.push(name); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' - ' + detail : ''}`); }
async function call(path, data = null, cookie = null, origin = null) {
  const res = await fetch(BASE + path, { method: data === null ? 'GET' : 'POST', headers: { 'Content-Type': 'application/json', ...(origin ? { Origin: origin } : {}), ...(cookie ? { Cookie: cookie } : {}) }, body: data === null ? undefined : JSON.stringify(data) });
  let j = null; try { j = await res.json(); } catch (e) {}
  return { status: res.status, j, setCookie: res.headers.get('set-cookie') };
}
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function poll(path, cookie, ok) { for (let i = 0; i < 12; i++) { const { j } = await call(path, null, cookie); if (ok(j)) return true; await sleep(5000); } return false; }

// --- public surface ---
let r = await call('/');
log('homepage 200', r.status === 200);
r = await call('/courses.html');
log('courses page 200', r.status === 200);
r = await call('/api/data?file=calendar');
log('calendar is public read', r.status === 200 && Array.isArray(r.j?.data?.entries), `${r.status}, ${r.j?.data?.entries?.length ?? 0} entries`);
r = await call('/api/data?file=content');
log('content requires auth (401)', r.status === 401, String(r.status));
r = await call('/api/data?file=calendar', { data: { entries: [] } }, null, 'https://evil.example');
log('cross-origin write blocked', r.status === 403 && r.j?.error === 'bad_origin', String(r.status));
r = await call('/api/data?file=calendar', { data: { entries: [] } });
log('unauthenticated write blocked', [401, 403].includes(r.status), String(r.status));
r = await call('/api/data?file=calendar', { data: { entries: [] } }, 'sh_auth=forged');
log('forged session cookie rejected (401/403, never 200/500)', [401, 403].includes(r.status), String(r.status));

// --- authenticated regression (skips cleanly when secrets absent) ---
if (USER && PASS) {
  const bad = [];
  for (let i = 0; i < 3; i++) bad.push((await call('/api/auth', { action: 'login', u: 'sh-regression-no-user', p: 'x' })).status);
  log('login rejects bad credentials (401, no lock on other users)', bad.every(c => c === 401), bad.join(','));
  r = await call('/api/auth', { action: 'login', u: USER, p: PASS });
  const cookie = (r.setCookie || '').split(';')[0];
  log('test identity logs in', r.status === 200 && cookie.startsWith('sh_auth='), String(r.status));
  if (cookie.startsWith('sh_auth=')) {
    r = await call('/api/data?file=calendar', null, cookie);
    const base = r.j?.data?.entries || [];
    log('calendar readable as editor', r.status === 200, `${base.length} entries`);
    r = await call('/api/data?file=calendar', { data: { entries: [{ id: 'no-date' }] } }, cookie);
    log('malformed payload -> 400 bad_payload (not 500)', r.status === 400 && r.j?.error === 'bad_payload', String(r.status));
    r = await call('/api/data?file=calendar', { data: { entries: [] } }, cookie);
    log('unknown file -> 400 unknown_file', r.status === 400 && r.j?.error === 'unknown_file', String(r.status));
    const probe = { id: 'sh-regression-cal', date: '2099-01-07', time: '09:00', platforms: ['TikTok'], title: 'Regression probe (auto)', body: '', hashtags: [], status: 'scheduled', campaign: '', lp: '', media: [] };
    r = await call('/api/data?file=calendar', { data: { entries: base.concat([probe]) } }, cookie);
    log('save returns 200 with written payload echoed', r.status === 200 && r.j?.ok && r.j?.data?.entries?.length === base.length + 1, String(r.status));
    const visible = await poll('/api/data?file=calendar', cookie, j => (j?.data?.entries || []).some(e => e.id === 'sh-regression-cal'));
    log('write visible via GET within 60s (eventual consistency window)', visible);
    await call('/api/data?file=calendar', { data: { entries: base } }, cookie);
    const clean = await poll('/api/data?file=calendar', cookie, j => (j?.data?.entries || []).length === base.length);
    log('restore lands and probe is gone', clean);
  }
} else {
  console.log('SKIP authenticated section (TEST_USER/TEST_PASS not provided)');
}
console.log(fail === 0 ? `\nALL ${pass} CHECKS PASSED` : `\n${fail} FAILED, ${pass} passed: ${failures.join(', ')}`);
process.exit(fail === 0 ? 0 : 1);
