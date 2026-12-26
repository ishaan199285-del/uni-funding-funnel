const crypto = require('crypto');
let blobmod = null;
try { blobmod = require('@vercel/blob'); } catch (e) { blobmod = null; }
const SECRET = process.env.STUDIO_SECRET || '';
const HAS_BLOB = !!(blobmod && process.env.BLOB_READ_WRITE_TOKEN);
const CONFIGURED = !!(SECRET && HAS_BLOB);
const b64u = b => Buffer.from(b).toString('base64url');
const unb64u = s => Buffer.from(s, 'base64url');
function encKey(){ return crypto.createHash('sha256').update(SECRET + '|sh-data-v1').digest(); }
function seal(obj){
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', encKey(), iv);
  const ct = Buffer.concat([c.update(JSON.stringify(obj), 'utf8'), c.final()]);
  return 'v1.' + b64u(iv) + '.' + b64u(c.getAuthTag()) + '.' + b64u(ct);
}
function unseal(s){
  try {
    const parts = String(s).split('.');
    if (parts.length !== 4 || parts[0] !== 'v1') return null;
    const d = crypto.createDecipheriv('aes-256-gcm', encKey(), unb64u(parts[1]));
    d.setAuthTag(unb64u(parts[2]));
    return JSON.parse(Buffer.concat([d.update(unb64u(parts[3])), d.final()]).toString('utf8'));
  } catch (e) { return null; }
}
async function bget(path){
  const { blobs } = await blobmod.list({ prefix: path, limit: 5 });
  const b = blobs.find(x => x.pathname === path) || blobs[0];
  if (!b) return null;
  const r = await fetch(b.url, { cache: 'no-store' });
  return await r.text();
}
async function readPriv(path, fallback){
  if (!HAS_BLOB) return fallback === undefined ? null : fallback;
  try { const raw = await bget(path); if (raw == null) return fallback; const d = unseal(raw); return d === null ? fallback : d; }
  catch (e) { return fallback === undefined ? null : fallback; }
}
async function writePriv(path, obj){
  if (!HAS_BLOB) throw new Error('storage_not_configured');
  await blobmod.put(path, seal(obj), { access: 'public', addRandomSuffix: false, allowOverwrite: true });
  return true;
}
const PW_ITERATIONS = 600000;      // current standard (OWASP 2024: >=600k for PBKDF2-SHA256)
const PW_ITERATIONS_LEGACY = 60000; // original build; verified then transparently upgraded on next login
function hashPw(pw, salt, iters){ return crypto.pbkdf2Sync(String(pw), String(salt), iters || PW_ITERATIONS_LEGACY, 32, 'sha256').toString('hex'); }
function makeUser(u, p, role){ const salt = crypto.randomBytes(16).toString('hex'); return { u: String(u).slice(0,40), salt, hash: hashPw(p, salt, PW_ITERATIONS), role, created: new Date().toISOString(), iters: PW_ITERATIONS }; }
function getUsers(){ return readPriv('sh/users.json', { users: [] }); }
function saveUsers(u){ return writePriv('sh/users.json', u); }
function token(user, role){
  const p = b64u(JSON.stringify({ u: user, r: role, e: Date.now() + 7 * 864e5 }));
  return p + '.' + crypto.createHmac('sha256', SECRET).update(p).digest('base64url');
}
function safeEq(a, b){
  const ba = Buffer.from(String(a == null ? '' : a));
  const bb = Buffer.from(String(b == null ? '' : b));
  if (ba.length === 0 || ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}
function auth(req){
  if (!SECRET) return null;
  const m = /(?:^|;\s*)sh_auth=([^;]+)/.exec(req.headers.cookie || '');
  if (!m) return null;
  const t = m[1]; const i = t.lastIndexOf('.');
  if (i < 0) return null;
  const p = t.slice(0, i);
  let sig; try { sig = crypto.createHmac('sha256', SECRET).update(p).digest('base64url'); } catch (e) { return null; }
  if (!safeEq(sig, t.slice(i + 1))) return null;
  try { const d = JSON.parse(unb64u(p).toString('utf8')); return d.e > Date.now() ? d : null; } catch (e) { return null; }
}
const CAN = { admin: 5, editor: 4, reviewer: 3, viewer: 1 };
function can(user, level){ return !!(user && CAN[user.r] >= level); }
function json(res, code, obj){ res.statusCode = code; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(obj)); }
function setCookie(res, tok){ res.setHeader('Set-Cookie', 'sh_auth=' + tok + '; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800'); }
function clearCookie(res){ res.setHeader('Set-Cookie', 'sh_auth=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0'); }
function body(req){
  return new Promise(function(resolve){
    let d = '';
    req.on('data', function(c){ d += c; });
    req.on('end', function(){ try { resolve(JSON.parse(d || '{}')); } catch (e) { resolve(null); } });
    req.on('error', function(){ resolve(null); });
  });
}
const FILES = ['calendar','content','campaigns','media','brand','landing-pages'];
function sameOrigin(req){
  const o = req.headers.origin;
  if (!o) return true; // same-origin navigations and tools may omit Origin; only reject a present mismatch
  try { return new URL(o).host === (req.headers.host || ''); } catch (e) { return false; }
}
module.exports = { safeEq, sameOrigin, PW_ITERATIONS, PW_ITERATIONS_LEGACY, CONFIGURED, HAS_BLOB, SECRET, readPriv, writePriv, hashPw, makeUser, getUsers, saveUsers, token, auth, can, json, setCookie, clearCookie, body, FILES };
