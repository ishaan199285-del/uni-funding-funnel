const lib = require('./_lib');
function today(){ return new Date().toISOString().slice(0, 10); }
module.exports = async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    if (req.method === 'GET') {
      const u = lib.auth(req);
      if (!lib.can(u, 1)) return lib.json(res, 401, { error: 'auth_required' });
      const days = {};
      try {
        const { blobs } = await require('@vercel/blob').list({ prefix: 'sh/analytics/' });
        const picks = blobs.slice(-40);
        for (const b of picks) {
          const raw = await (await fetch(b.url, { cache: 'no-store' })).text();
          const d = lib.unseal ? null : null;
          const parts = raw.split('.');
          let obj = null;
          try {
            const crypto = require('crypto');
            const encKey = crypto.createHash('sha256').update(lib.SECRET + '|sh-data-v1').digest();
            const d2 = crypto.createDecipheriv('aes-256-gcm', encKey, Buffer.from(parts[1], 'base64url'));
            d2.setAuthTag(Buffer.from(parts[2], 'base64url'));
            obj = JSON.parse(Buffer.concat([d2.update(Buffer.from(parts[3], 'base64url')), d2.final()]).toString('utf8'));
          } catch (e) { obj = null; }
          if (obj) days[b.pathname.split('/').pop().replace('.json', '')] = obj;
        }
      } catch (e) {}
      return lib.json(res, 200, { days });
    }
    if (req.method !== 'POST') return lib.json(res, 405, { error: 'method' });
    if (!lib.HAS_BLOB) return lib.json(res, 503, { error: 'not_configured' });
    const b = await lib.body(req);
    const evs = (b && b.events) || [];
    if (!evs.length || evs.length > 50) return lib.json(res, 200, { ok: true, saved: 0 });
    const path = 'sh/analytics/' + today() + '.json';
    const cur = (await lib.readPriv(path, null)) || { pages: {}, sources: {}, campaigns: {}, lps: {}, count: 0 };
    for (const e of evs.slice(0, 50)) {
      const p = String(e.p || '/').slice(0, 120);
      cur.pages[p] = (cur.pages[p] || 0) + 1;
      const s = String(e.src || 'direct').slice(0, 60);
      cur.sources[s] = (cur.sources[s] || 0) + 1;
      if (e.campaign) { const c = String(e.campaign).slice(0, 60); cur.campaigns[c] = (cur.campaigns[c] || 0) + 1; }
      if (e.lp) { const l = String(e.lp).slice(0, 60); cur.lps[l] = (cur.lps[l] || 0) + 1; }
      cur.count++;
    }
    await lib.writePriv(path, cur);
    return lib.json(res, 200, { ok: true, saved: evs.length });
  } catch (e) { return lib.json(res, 500, { error: 'server', message: String((e && e.message) || e) }); }
};
