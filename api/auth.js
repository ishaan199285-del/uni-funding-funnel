const lib = require('./_lib');
const THROTTLE_MAX = 5;          // failed attempts per username+IP within the window
const THROTTLE_WINDOW_MS = 15 * 60 * 1000;
const THROTTLE_LOCK_MS = 15 * 60 * 1000;
function keyOf(u, req){ return String(u || '').toLowerCase().slice(0, 40) + '|' + String((req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || req.socket && req.socket.remoteAddress || 'unknown')).split(',')[0].trim().slice(0, 60); }
async function throttleMap(){ return (await lib.readPriv('sh/login-throttle.json', { attempts: {} })) || { attempts: {} }; }
async function saveThrottle(t){ try { await lib.writePriv('sh/login-throttle.json', t); } catch (e) {} }
module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') {
      const users = await lib.getUsers();
      const u = lib.auth(req);
      return lib.json(res, 200, { configured: lib.CONFIGURED, storage: lib.HAS_BLOB, secret: !!lib.SECRET, hasUsers: !!(users && users.users && users.users.length), user: u });
    }
    if (req.method !== 'POST') return lib.json(res, 405, { error: 'method' });
    if (!lib.sameOrigin(req)) return lib.json(res, 403, { error: 'bad_origin' });
    const b = await lib.body(req);
    if (!b) return lib.json(res, 400, { error: 'bad_json' });
    if (b.action === 'logout') { lib.clearCookie(res); return lib.json(res, 200, { ok: true }); }
    if (!lib.CONFIGURED) return lib.json(res, 503, { error: 'not_configured', message: 'Server storage or signing secret is not set yet.' });
    const users = await lib.getUsers();
    if (b.action === 'register') {
      if (users.users && users.users.length) return lib.json(res, 403, { error: 'already_setup' });
      if (!b.u || !b.p || String(b.p).length < 8) return lib.json(res, 400, { error: 'invalid', message: 'Username and a password of at least 8 characters are required.' });
      users.users = [lib.makeUser(b.u, b.p, 'admin')];
      await lib.saveUsers(users);
      lib.setCookie(res, lib.token(b.u, 'admin'));
      return lib.json(res, 200, { ok: true, user: { u: b.u, r: 'admin' } });
    }
    if (b.action === 'login') {
      const t = await throttleMap();
      const key = keyOf(b.u, req);
      const rec = t.attempts[key];
      if (rec && rec.lockedUntil && Date.now() < rec.lockedUntil) return lib.json(res, 429, { error: 'locked', message: 'Too many failed attempts. Try again later.' });
      const u = (users.users || []).find(x => String(x.u).toLowerCase() === String(b.u || '').toLowerCase());
      const iters = u && u.iters ? u.iters : lib.PW_ITERATIONS_LEGACY;
      if (!u || lib.hashPw(b.p || '', u.salt, iters) !== u.hash) {
        const now = Date.now();
        const cur = (rec && rec.first && now - rec.first < THROTTLE_WINDOW_MS) ? rec : { count: 0, first: now };
        cur.count++; cur.first = cur.first || now;
        if (cur.count >= THROTTLE_MAX) cur.lockedUntil = now + THROTTLE_LOCK_MS;
        t.attempts[key] = cur;
        await saveThrottle(t);
        return lib.json(res, 401, { error: 'bad_credentials' });
      }
      if (rec) { delete t.attempts[key]; await saveThrottle(t); }
      // transparent upgrade: legacy 60k hash re-hashed at the current work factor on successful login
      if (iters !== lib.PW_ITERATIONS) {
        u.hash = lib.hashPw(b.p || '', u.salt, lib.PW_ITERATIONS);
        u.iters = lib.PW_ITERATIONS;
        await lib.saveUsers(users);
      }
      lib.setCookie(res, lib.token(u.u, u.role));
      return lib.json(res, 200, { ok: true, user: { u: u.u, r: u.role } });
    }
    if (b.action === 'add_user') {
      const me = lib.auth(req);
      if (!lib.can(me, 5)) return lib.json(res, 403, { error: 'forbidden' });
      if (!lib.sameOrigin(req)) return lib.json(res, 403, { error: 'bad_origin' });
      if (!b.u || !b.p || String(b.p).length < 8) return lib.json(res, 400, { error: 'invalid' });
      users.users = (users.users || []).filter(x => String(x.u).toLowerCase() !== String(b.u).toLowerCase());
      users.users.push(lib.makeUser(b.u, b.p, ['admin','editor','reviewer','viewer'].indexOf(b.role) >= 0 ? b.role : 'viewer'));
      await lib.saveUsers(users);
      return lib.json(res, 200, { ok: true });
    }
    if (b.action === 'list_users') {
      const me = lib.auth(req);
      if (!lib.can(me, 5)) return lib.json(res, 403, { error: 'forbidden' });
      return lib.json(res, 200, { users: (users.users || []).map(x => ({ u: x.u, role: x.role, created: x.created })) });
    }
    return lib.json(res, 400, { error: 'unknown_action' });
  } catch (e) { return lib.json(res, 500, { error: 'server' }); }
};
