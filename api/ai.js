const lib = require('./_lib');
module.exports = async (req, res) => {
  try {
    if (req.method !== 'POST') return lib.json(res, 405, { error: 'method' });
    const u = lib.auth(req);
    if (!lib.can(u, 4)) return lib.json(res, 403, { error: 'forbidden' });
    const key = process.env.AI_API_KEY || '';
    if (!key) return lib.json(res, 501, { needsConfig: true, message: 'AI assistant is not configured yet: a Google AI Studio API key needs to be saved as the AI_API_KEY environment variable.' });
    const b = await lib.body(req);
    if (!b || !b.prompt) return lib.json(res, 400, { error: 'missing_prompt' });
    const platform = String(b.platform || 'Instagram');
    const audience = String(b.audience || 'adult learners');
    const sys = 'You write social media marketing content for Student Hub, a UK funded-degree recruitment brand for adults aged 18-40 near Manchester. Voice: world-class university-recruitment specialist — outcome-first, concrete numbers up front, objection-handling headlines, never robotic or template-like. Hard rules: never invent statistics, testimonials, partnerships or funding guarantees. Verified facts you may use: funding up to £11,000 (single) or £15,000 (couple/with children), ceilings confirmed at enrolment; 2 days a week (4 hours) Mon-Sat; HND routes need no GCSEs when 2+ years work experience stands in (proof asked); degree routes start from a foundation year; intakes February 2027 (closing soon) and Summer 2027; awarding institutions Canterbury Christ Church University, Bath Spa University, Pearson BTEC, University of Suffolk; site funded-degrees-manchester.vercel.app; WhatsApp 07933 858186. Output: ready-to-post copy for ' + platform + ' aimed at ' + audience + ', with 1 headline, body, and hashtags. Keep it original every time.';
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + key, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: sys + '\n\nTask: ' + String(b.prompt).slice(0, 2000) }] }] }), signal: AbortSignal.timeout(25000) });
    const j = await r.json();
    const text = (j && j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts && j.candidates[0].content.parts[0] && j.candidates[0].content.parts[0].text) || '';
    if (!text) return lib.json(res, 502, { error: 'ai_empty', message: 'The AI service returned no content.' });
    return lib.json(res, 200, { ok: true, text: text });
  } catch (e) { return lib.json(res, 500, { error: 'server', message: String((e && e.message) || e) }); }
};
