const lib = require('./_lib');
const seeds = require('./seeds');
module.exports = async (req, res) => {
  try {
    const u = lib.auth(req);
    if (!lib.can(u, 1)) return lib.json(res, 401, { error: 'auth_required' });
    if (req.method === 'GET') {
      const d = await lib.readPriv('sh/media.json', null);
      return lib.json(res, 200, { items: (d && d.items) ? d.items : seeds.media });
    }
    if (req.method !== 'POST') return lib.json(res, 405, { error: 'method' });
    if (!lib.sameOrigin(req)) return lib.json(res, 403, { error: 'bad_origin' });
    if (!lib.can(u, 4)) return lib.json(res, 403, { error: 'forbidden' });
    const b = await lib.body(req);
    if (!b || !b.name || !b.dataB64) return lib.json(res, 400, { error: 'missing_fields' });
    const okTypes = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4'];
    if (okTypes.indexOf(b.type) < 0) return lib.json(res, 400, { error: 'bad_type', message: 'Images (jpg, png, webp) or mp4 video only.' });
    const buf = Buffer.from(String(b.dataB64), 'base64');
    if (buf.length > 4 * 1024 * 1024) return lib.json(res, 413, { error: 'too_large', message: 'Maximum upload is 4 MB.' });
    const magicOk = (b.type === 'image/jpeg' && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff)
      || (b.type === 'image/png' && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47)
      || (b.type === 'image/webp' && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP')
      || (b.type === 'video/mp4' && buf.length > 12 && buf.toString('ascii', 4, 8) === 'ftyp');
    if (!magicOk) return lib.json(res, 400, { error: 'bad_type', message: 'The uploaded file does not match its declared type. Images (jpg, png, webp) or mp4 video only.' });
    const safe = String(b.name).replace(/[^a-zA-Z0-9._-]/g, '-').slice(-60);
    const path = 'sh/media-files/' + Date.now() + '-' + safe;
    const out = await require('@vercel/blob').put(path, buf, { access: 'public', addRandomSuffix: false, contentType: b.type });
    const d = (await lib.readPriv('sh/media.json', null)) || { items: seeds.media };
    const item = { id: 'm-' + Date.now().toString(36), name: safe, url: out.url, type: b.type.indexOf('video') === 0 ? 'video' : 'image', src: 'upload', ts: new Date().toISOString() };
    d.items = (d.items || []).concat([item]);
    await lib.writePriv('sh/media.json', d);
    return lib.json(res, 200, { ok: true, item: item });
  } catch (e) { return lib.json(res, 500, { error: 'server' }); }
};
