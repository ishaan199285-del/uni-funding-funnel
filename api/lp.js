const lib = require('./_lib');
const seeds = require('./seeds');
const COURSES = require('../data/courses.json').courses;
const WEB3FORMS_KEY = process.env.WEB3FORMS_KEY || 'f89e032a-2799-4616-a9dd-41bf5c662c25';
// Web3Forms access key: environment variable first (the key is also embedded client-side by design for the browser fallback form; Web3Forms access keys are public-by-design).
function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
async function loadPages(){
  const d = await lib.readPriv('sh/landing-pages.json', null);
  if (d && d.pages && d.pages.length) return d.pages;
  return seeds['landing-pages'];
}
function lpHTML(lp){
  const courses = COURSES.filter(c => (lp.courses || []).indexOf(c.id) >= 0);
  const courseCards = courses.map(c =>
    '<div class="ccard"><span class="ckind">' + esc(c.level) + '</span><h3>' + esc(c.title) + '</h3>' +
    '<p class="cinst">' + esc(c.institution) + (c.duration ? ' · ' + esc(c.duration) : '') + '</p>' +
    '<p class="centry">' + esc(c.entry) + '</p>' +
    '<a class="btn gold" href="#apply">Enquire about this course</a></div>').join('\n');
  const bullets = (lp.bullets || []).map(b => '<li>' + esc(b) + '</li>').join('');
  const faq = (lp.faq || []).map(f => '<details><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>').join('\n');
  const courseOpts = COURSES.map(c => '<option value="' + esc(c.title) + '"' + ((lp.courses || []).indexOf(c.id) === 0 ? ' selected' : '') + '>' + esc(c.title) + '</option>').join('');
  return '<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
'<title>' + esc(lp.title) + ' | Student Hub — Funded Degrees Manchester</title>' +
'<meta name="description" content="' + esc(lp.sub || lp.headline) + '">' +
'<meta property="og:title" content="' + esc(lp.headline) + '"><meta property="og:description" content="' + esc(lp.sub || '') + '">' +
'<style>*{box-sizing:border-box;margin:0}body{font-family:system-ui,-apple-system,sans-serif;color:#231a14;background:#fffdf7;line-height:1.55}' +
'header{background:#6d1a2c;color:#f3e9da;padding:14px 5vw;display:flex;justify-content:space-between;align-items:center}' +
'header .logo{font-family:Georgia,serif;font-weight:bold;letter-spacing:.25em;font-size:.95rem;color:#fff;text-decoration:none}' +
'header nav a{color:#f3e9da;text-decoration:none;font-size:.8rem;letter-spacing:.08em;text-transform:uppercase;margin-left:16px}' +
'.hero{position:relative;min-height:62vh;display:flex;align-items:center;background:#6d1a2c}' +
'.hero img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.38}' +
'.hero .inner{position:relative;padding:9vh 6vw;max-width:900px}' +
'.hero .kicker{color:#c9a227;font-weight:700;letter-spacing:.2em;text-transform:uppercase;font-size:.78rem;margin-bottom:14px}' +
'.hero h1{font-family:Georgia,serif;color:#fff;font-size:clamp(2rem,5.4vw,3.4rem);line-height:1.12}' +
'.hero p{color:#f3e9da;font-size:1.06rem;margin-top:18px;max-width:640px}' +
'.btn{display:inline-block;padding:14px 26px;border-radius:999px;text-decoration:none;font-weight:700;font-size:.9rem;letter-spacing:.04em}' +
'.btn.gold{background:#c9a227;color:#231a14}.btn.ghost{background:#fff;color:#6d1a2c;border:2px solid #fff}' +
'.hero .ctas{margin-top:26px;display:flex;gap:12px;flex-wrap:wrap}' +
'section{padding:64px 6vw;max-width:1080px;margin:0 auto}' +
'h2{font-family:Georgia,serif;color:#6d1a2c;font-size:1.9rem;margin-bottom:8px}' +
'.lead{color:#5b4a3f;max-width:640px;margin-bottom:28px}' +
'ul.bens{list-style:none;padding:0;display:grid;gap:12px;max-width:640px}' +
'ul.bens li{background:#fff;border:1px solid #e8ddcb;border-radius:14px;padding:14px 18px;font-weight:600}' +
'ul.bens li:before{content:"✓ ";color:#c9a227;font-weight:800}' +
'.cgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px}' +
'.ccard{background:#fff;border:1px solid #e8ddcb;border-radius:18px;padding:22px;display:flex;flex-direction:column;gap:10px}' +
'.ckind{color:#c9a227;font-size:.72rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase}' +
'.ccard h3{font-family:Georgia,serif;color:#6d1a2c;font-size:1.15rem}' +
'.cinst{font-size:.85rem;color:#8a7566}.centry{font-size:.9rem;color:#5b4a3f}' +
'.fund{background:#6d1a2c;color:#f3e9da;border-radius:20px;padding:30px;display:flex;gap:24px;flex-wrap:wrap;align-items:center;justify-content:space-between}' +
'.fund .fig{font-family:Georgia,serif;font-size:2rem;color:#c9a227;font-weight:700}' +
'form.formcard{background:#fff;border:1px solid #e8ddcb;border-radius:20px;padding:26px;max-width:620px;display:grid;gap:14px}' +
'form.formcard label{font-size:.78rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#6d1a2c}' +
'form.formcard input,form.formcard select,form.formcard textarea{padding:12px;border:1px solid #d8cbb6;border-radius:10px;font-size:1rem;font-family:inherit}' +
'form.formcard .btn{justify-self:start}' +
'.msg{font-size:.9rem;color:#6d1a2c;font-weight:600;display:none}' +
'details{background:#fff;border:1px solid #e8ddcb;border-radius:14px;padding:14px 18px;margin-bottom:10px}' +
'details summary{font-weight:700;cursor:pointer;color:#6d1a2c}' +
'footer{background:#231a14;color:#cbbfae;padding:34px 6vw;font-size:.85rem}' +
'footer a{color:#c9a227;text-decoration:none}' +
'.wa{position:fixed;left:18px;bottom:18px;width:54px;height:54px;border-radius:50%;background:#25d366;display:flex;align-items:center;justify-content:center;font-size:1.6rem;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.25);z-index:60}' +
'@media(max-width:640px){section{padding:44px 5vw}.hero .inner{padding:7vh 5vw}}' +
'</style></head><body>' +
'<header><a class="logo" href="/">STUDENT HUB</a><nav><a href="/#finder">Find Opportunities</a><a href="/courses.html">Courses</a><a href="/funding.html">Funding</a><a class="navcta" style="background:#c9a227;color:#231a14;padding:8px 14px;border-radius:999px;font-weight:700" href="#apply">Enquire</a></nav></header>' +
'<div class="hero"><img class="bg" src="' + esc(lp.hero || 'assets/day4.jpg') + '" alt=""><div class="inner"><div class="kicker">Student Hub · Funded Degrees Manchester</div><h1>' + esc(lp.headline) + '</h1><p>' + esc(lp.sub || '') + '</p><div class="ctas"><a class="btn gold" href="#apply">' + esc(lp.cta || 'Check if you qualify') + '</a><a class="btn ghost" href="/courses.html">See all courses</a></div></div></div>' +
'<section><h2>Why this route works</h2><p class="lead">Everything below is how these routes actually run — no small print hidden.</p><ul class="bens">' + bullets + '</ul></section>' +
'<section style="padding-top:0"><h2>Courses built for this</h2><p class="lead">Every course below is from the current prospectus. Places and funding are confirmed at enrolment.</p><div class="cgrid">' + courseCards + '</div></section>' +
'<section style="padding-top:0"><div class="fund"><div><div style="font-size:.75rem;letter-spacing:.15em;text-transform:uppercase;color:#c9a227;font-weight:700">Funding available</div><div class="fig">up to £11,000</div><div style="font-size:.85rem">single applicant · ceilings, not promises</div></div><div><div style="font-size:.75rem;letter-spacing:.15em;text-transform:uppercase;color:#c9a227;font-weight:700">&nbsp;</div><div class="fig">up to £15,000</div><div style="font-size:.85rem">couple or with children · confirmed at enrolment</div></div><a class="btn gold" href="#apply">Check your funding</a></div></section>' +
'<section style="padding-top:0"><h2>Straight answers</h2>' + faq + '</section>' +
'<section id="apply" style="padding-top:0"><h2>Take the first step</h2><p class="lead">Two minutes. A same-day callback from the Student Hub team.</p>' +
'<form class="formcard" id="lpform">' +
'<input type="hidden" name="lp" value="' + esc(lp.slug) + '"><input type="hidden" name="campaign" value="' + esc(lp.campaign || '') + '">' +
'<input type="hidden" name="page" value="/lp/' + esc(lp.slug) + '">' +
'<input type="hidden" name="utm_source" id="f_utm_source"><input type="hidden" name="utm_medium" id="f_utm_medium"><input type="hidden" name="utm_campaign" id="f_utm_campaign">' +
'<div><label for="fn">Full name</label><input id="fn" name="name" required autocomplete="name"></div>' +
'<div><label for="fp">Phone</label><input id="fp" name="phone" type="tel" required autocomplete="tel"></div>' +
'<div><label for="fe">Email</label><input id="fe" name="email" type="email" required autocomplete="email"></div>' +
'<div><label for="fc">Course you are interested in</label><select id="fc" name="course">' + courseOpts + '</select></div>' +
'<div><label for="fm">Anything we should know? (optional)</label><textarea id="fm" name="message" rows="3"></textarea></div>' +
'<div class="msg" id="lmsg">Sending…</div>' +
'<button class="btn gold" type="submit">Send my enquiry</button>' +
'</form></section>' +
'<footer><div><b style="color:#f3e9da">Student Hub</b> — funded degrees & HND routes near Manchester.</div><div style="margin-top:10px"><a href="/">Home</a> · <a href="/courses.html">Courses</a> · <a href="/funding.html">Funding</a> · <a href="/toolkit.html">Student Toolkit</a></div><div style="margin-top:10px;font-size:.8rem">Funding figures are ceilings subject to eligibility, confirmed at enrolment. Awarding institutions shown in the prospectus.</div></footer>' +
'<a class="wa" href="https://wa.me/447933858186" aria-label="WhatsApp us">💬</a>' +
'<script>' +
'var q=new URLSearchParams(location.search);["source","medium","campaign"].forEach(function(k){var e=document.getElementById("f_utm_"+k);if(e){var v=q.get("utm_"+k);if(k==="campaign"&&!v)e.value=' + JSON.stringify(lp.campaign || '') + ';else if(v)e.value=v;}});' +
'document.getElementById("lpform").addEventListener("submit",function(ev){ev.preventDefault();var f=ev.target,m=document.getElementById("lmsg");m.style.display="block";m.textContent="Sending…";' +
'var o={};new FormData(f).forEach(function(v,k){o[k]=v;});o.utm={source:o.utm_source,medium:o.utm_medium,campaign:o.utm_campaign};' +
'fetch("/api/enquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(o)}).then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j};});}).then(function(x){' +
'if(x.ok&&x.j&&x.j.ok){location.href="/index.html?thanks=1&lp=" + ' + JSON.stringify(lp.slug) + ';}else{throw new Error("failed");}}).catch(function(){' +
'var wf=new FormData();wf.append("access_key",' + JSON.stringify(WEB3FORMS_KEY) + ');wf.append("subject","New Student Hub enquiry (LP: ' + esc(lp.slug) + ')");wf.append("from_name","Student Hub Website");' +
'["name","phone","email","course","message","lp","campaign","utm_source","utm_medium","utm_campaign","page"].forEach(function(k){wf.append(k,o[k]||"");});' +
'fetch("https://api.web3forms.com/submit",{method:"POST",body:wf}).then(function(){location.href="/index.html?thanks=1";}).catch(function(){m.textContent="Could not send — please WhatsApp us instead.";});});});' +
'var tb={events:[{p:"/lp/' + esc(lp.slug) + '",src:q.get("utm_source")||(document.referrer?new URL(document.referrer).hostname:"direct"),campaign:q.get("utm_campaign")||' + JSON.stringify(lp.campaign || '') + ',lp:"' + esc(lp.slug) + '"}]};' +
'try{fetch("/api/track",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(tb),keepalive:true});}catch(e){}' +
'<\/script></body></html>';
}
module.exports = async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    const slug = url.searchParams.get('slug');
    if (req.method === 'GET' && url.searchParams.get('list')) {
      const u = lib.auth(req);
      if (!lib.can(u, 1)) return lib.json(res, 401, { error: 'auth_required' });
      return lib.json(res, 200, { pages: await loadPages() });
    }
    if (!slug) return lib.json(res, 400, { error: 'missing_slug' });
    const pages = await loadPages();
    const lp = (pages || []).find(p => p.slug === slug);
    if (!lp) { res.statusCode = 404; res.setHeader('Content-Type', 'text/html; charset=utf-8'); return res.end('<!DOCTYPE html><html><body style="font-family:system-ui;padding:8vw"><h1>Page not found</h1><p><a href="/" style="color:#6d1a2c">Back to Student Hub</a></p></body></html>'); }
    if (lp.status !== 'published') {
      const u = lib.auth(req);
      if (!lib.can(u, 1)) { res.statusCode = 404; res.setHeader('Content-Type', 'text/html; charset=utf-8'); return res.end('<!DOCTYPE html><html><body style="font-family:system-ui;padding:8vw"><h1>Page not found</h1><p>This page is not published yet.</p></body></html>'); }
    }
    if (req.method === 'GET' && url.searchParams.get('format') === 'json') {
      const u = lib.auth(req);
      if (!lib.can(u, 1)) return lib.json(res, 200, { slug: lp.slug, status: lp.status, title: lp.title });
      return lib.json(res, 200, { lp: lp });
    }
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(lpHTML(lp));
  } catch (e) { return lib.json(res, 500, { error: 'server' }); }
};
