// The website's way in. The writing itself is in server/writing.js.
const { readOrder, writeCopy } = require('../server/writing.js');

// Allows a visitor 10 requests a minute. Each server copy counts on its own, so this slows abuse
// down rather than stopping it completely.
const LIMIT = 10;
const visits = new Map();
function isTooFast(visitor) {
  const now = Date.now();
  if (visits.size > 5000) visits.clear();
  const recent = (visits.get(visitor) || []).filter(time => now - time < 60000);
  recent.push(now);
  visits.set(visitor, recent);
  return recent.length > LIMIT;
}

module.exports = async function handler(req, res) {
  const fail = (status, code) => res.status(status).json({ code });
  if (req.method !== 'POST') return fail(405, 'NOT_ALLOWED');

  // Only Tono's own page may ask.
  let from = '';
  try { from = new URL(req.headers.origin).host; } catch { /* no origin sent */ }
  if (!from || from !== req.headers.host) return fail(403, 'NOT_ALLOWED');

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = null; } }
  const order = readOrder(body);
  if (!order) return fail(400, 'BAD_REQUEST');

  const visitor = String(req.headers['x-forwarded-for'] || 'local').split(',')[0].trim();
  if (isTooFast(visitor)) return fail(429, 'RATE_LIMIT');

  const key = (process.env.GROQ_API_KEY || '').trim();
  if (!key) {
    console.error('[tono] GROQ_API_KEY is not set');
    return fail(500, 'SERVER_ERROR');
  }

  try {
    return res.status(200).json({ copy: await writeCopy(order, key) });
  } catch (error) {
    return error.code === 'RATE_LIMIT' ? fail(429, 'RATE_LIMIT') : fail(502, 'SERVER_ERROR');
  }
};
