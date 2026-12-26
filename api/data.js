const lib = require('./_lib');
const crypto = require('crypto');
const seeds = require('./seeds');
function fname(f){ return 'sh/' + String(f) + '.json'; }
async function load(f){
  const d = await lib.readPriv(fname(f), null);
  if (d !== null && d !== undefined) return d;
  if (f === 'calendar') return { entries: seeds.calendar };
  if (f === 'content') return { cards: seeds.content };
  if (f === 'campaigns') return { campaigns: seeds.campaigns };
  if (f === 'landing-pages') return { pages: seeds['landing-pages'] };
  if (f === 'brand') return seeds.brand;
  if (f === 'media') return { items: seeds.media };
  return null;
}
module.exports = async (req, res) => {
  try {
    const u = lib.auth(req);
    const url = new URL(req.url, 'http://x');
    const f = url.searchParams.get('file');
    if (!f || lib.FILES.indexOf(f) < 0) return lib.json(res, 400, { error: 'unknown_file' });
    if (req.method === 'GET') {
      if (f !== 'calendar' && !lib.can(u, 1)) return lib.json(res, 401, { error: 'auth_required' });
      return lib.json(res, 200, { file: f, data: await load(f) });
    }
    if (req.method !== 'POST') return lib.json(res, 405, { error: 'method' });
    if (!lib.sameOrigin(req)) return lib.json(res, 403, { error: 'bad_origin' });
    if (!lib.can(u, 4)) return lib.json(res, 403, { error: 'forbidden', message: 'Editor role or higher required.' });
    const b = await lib.body(req);
    if (!b) return lib.json(res, 400, { error: 'bad_json' });
    if (b.action) {
      if (f !== 'content') return lib.json(res, 400, { error: 'no_action_for_file' });
      if (!lib.can(u, 3)) return lib.json(res, 403, { error: 'forbidden', message: 'Reviewer role or higher required to approve.' });
      const cur = await load(f);
      const idx = (cur.cards || []).findIndex(c => c.id === b.id);
      if (idx < 0) return lib.json(res, 404, { error: 'not_found' });
      const c = cur.cards[idx];
      if (b.action === 'approve') c.stage = 'approved';
      else if (b.action === 'request-changes') { c.stage = 'drafting'; c.note = b.note || ''; }
      else if (b.action === 'reject') { c.stage = 'ideas'; c.note = b.note || ''; }
      else return lib.json(res, 400, { error: 'unknown_action' });
      c.updated = new Date().toISOString();
      c.approvedBy = b.action === 'approve' ? u.u : c.approvedBy;
      await lib.writePriv(fname(f), cur);
      return lib.json(res, 200, { ok: true, data: cur });
    }
    if (!b.data) return lib.json(res, 400, { error: 'missing_data' });
    const shapes = {
      calendar: d => !!d && Array.isArray(d.entries) && d.entries.every(x => x && typeof x === 'object' && x.id && x.date),
      content: d => !!d && Array.isArray(d.cards) && d.cards.every(x => x && typeof x === 'object' && x.id && x.title),
      campaigns: d => !!d && Array.isArray(d.campaigns),
      'landing-pages': d => !!d && Array.isArray(d.pages),
      media: d => !!d && Array.isArray(d.items),
      brand: d => !!d && typeof d === 'object' && !Array.isArray(d)
    };
    if (!shapes[f] || !shapes[f](b.data)) return lib.json(res, 400, { error: 'bad_payload', message: 'Data for "' + f + '" does not match the expected structure.' });
    const prev = await load(f);
    const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-') + '-' + crypto.randomBytes(3).toString('hex');
    if (prev) {
      let backed = false;
      for (let a = 0; a < 2 && !backed; a++) {
        try { await lib.writePriv('sh/bk/' + f + '-' + stamp + '.json', prev); backed = true; } catch (e) {}
      }
      if (!backed) return lib.json(res, 503, { error: 'backup_failed', message: 'The previous version could not be backed up, so this save was aborted and nothing was changed. Try again shortly.' });
    }
    await lib.writePriv(fname(f), b.data);
    return lib.json(res, 200, { ok: true, saved: f, data: b.data });
  } catch (e) {
    const m = String((e && e.message) || e);
    if (m.indexOf('storage_not_configured') >= 0) return lib.json(res, 503, { error: 'not_configured', message: 'Central storage is not connected yet.' });
    return lib.json(res, 500, { error: 'server' });
  }
};
