const lib = require('./_lib');
// Web3Forms access key: environment variable first; the founding key remains as fallback so live forms never break.
const WEB3FORMS_KEY = process.env.WEB3FORMS_KEY || 'f89e032a-2799-4616-a9dd-41bf5c662c25';
// Public endpoint: coarse per-instance throttle against form spam (per-IP, sliding 10-minute window).
const hits = new Map();
function throttled(ip){ const now = Date.now(); const win = 10 * 60 * 1000; const arr = (hits.get(ip) || []).filter(t => now - t < win); arr.push(now); hits.set(ip, arr); return arr.length > 20; }
module.exports = async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    if (req.method === 'GET') {
      const u = lib.auth(req);
      if (!lib.can(u, 4)) return lib.json(res, 403, { error: 'forbidden', message: 'Editor role or higher required to read enquiries.' });
      const d = await lib.readPriv('sh/enquiries.json', { enquiries: [] });
      return lib.json(res, 200, d);
    }
    if (req.method !== 'POST') return lib.json(res, 405, { error: 'method' });
    if (!lib.sameOrigin(req)) return lib.json(res, 403, { error: 'bad_origin' });
    const ip = String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
    if (throttled(ip)) return lib.json(res, 429, { error: 'slow_down', message: 'Too many enquiries from this connection. Please try again later or WhatsApp us.' });
    const b = await lib.body(req);
    if (!b || !b.name || !b.phone || !b.email) return lib.json(res, 400, { error: 'missing_fields', message: 'Name, phone and email are required.' });
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(b.email))) return lib.json(res, 400, { error: 'bad_email' });
    const rec = {
      id: 'ENQ-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
      ts: new Date().toISOString(),
      name: String(b.name).slice(0, 80), phone: String(b.phone).slice(0, 30), email: String(b.email).slice(0, 120),
      course: String(b.course || '').slice(0, 120), applying: String(b.applying || '').slice(0, 40),
      qual: String(b.qual || '').slice(0, 200), message: String(b.message || '').slice(0, 2000),
      page: String(b.page || '').slice(0, 200), lp: String(b.lp || '').slice(0, 80), campaign: String(b.campaign || '').slice(0, 80),
      utm: { source: String((b.utm && b.utm.source) || '').slice(0, 80), medium: String((b.utm && b.utm.medium) || '').slice(0, 80), campaign: String((b.utm && b.utm.campaign) || '').slice(0, 80), content: String((b.utm && b.utm.content) || '').slice(0, 80) },
      ref: String(b.ref || '').slice(0, 200), status: 'new', notes: []
    };
    const d = await lib.readPriv('sh/enquiries.json', { enquiries: [] });
    d.enquiries = (d.enquiries || []).concat([rec]).slice(-5000);
    await lib.writePriv('sh/enquiries.json', d);
    let fwd = 'skipped';
    try {
      const msg = (rec.message || '') + '\n\n[Attribution] page: ' + rec.page + (rec.lp ? ' | lp: ' + rec.lp : '') + (rec.campaign ? ' | campaign: ' + rec.campaign : '') + (rec.utm && rec.utm.source ? ' | utm_source: ' + rec.utm.source : '') + (rec.utm && rec.utm.medium ? ' | utm_medium: ' + rec.utm.medium : '');
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: 'New Student Hub enquiry (' + (rec.course || 'general') + ') ' + rec.id, from_name: 'Student Hub Website', name: rec.name, phone: rec.phone, email: rec.email, course: rec.course, applying_as: rec.applying, message: msg }), signal: AbortSignal.timeout(8000) });
      fwd = r.ok ? 'sent' : 'failed_' + r.status;
    } catch (e) { fwd = 'failed'; }
    return lib.json(res, 200, { ok: true, id: rec.id, forwarded: fwd });
  } catch (e) {
    const m = String((e && e.message) || e);
    if (m.indexOf('storage_not_configured') >= 0) return lib.json(res, 503, { error: 'not_configured' });
    return lib.json(res, 500, { error: 'server' });
  }
};
