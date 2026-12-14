import { adminConfigured, createSessionCookie, safeEqual } from '../_lib/auth.js';
import { clientIp, isLimited } from '../_lib/rateLimit.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  if (!adminConfigured()) {
    return res.status(503).json({ ok: false, error: 'Admin login is not configured on the server yet.' });
  }
  if (isLimited(`login:${clientIp(req)}`, 5, 15 * 60 * 1000)) {
    return res.status(429).json({ ok: false, error: 'Too many attempts. Try again in a few minutes.' });
  }
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!password || !safeEqual(password, process.env.ADMIN_PASSWORD)) {
    return res.status(401).json({ ok: false, error: 'Incorrect password.' });
  }
  res.setHeader('Set-Cookie', createSessionCookie());
  return res.status(200).json({ ok: true });
}
