// Vercel serverless function: POST /api/contact
// Sends the enquiry to your inbox through Resend. The API key stays on the server.
import { clientIp, isLimited } from './_lib/rateLimit.js';

const SERVICES = [
  'Business Website Development',
  'Responsive Website Development',
  'Landing Page Development',
  'Portfolio Website Development',
  'E-commerce Website Development',
  'Website Redesign',
  'React.js Development',
  'Basic Full-Stack Web Applications',
  'Something else',
];
const BUDGETS = ['Not sure yet', 'Under ₹5,000', '₹5,000 – ₹15,000', '₹15,000 – ₹30,000', '₹30,000+'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[0-9+()\-\s]{7,20}$/;

// Remove control characters and trim.
const clean = (v, max) =>
  String(v ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max);

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

async function sendViaResend(payload, idempotencyKey) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
      },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
    });
    const data = await r.json().catch(() => ({}));
    return { ok: r.ok && Boolean(data.id), status: r.status, data };
  } finally {
    clearTimeout(timer);
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};

  // Honeypot: real visitors never see or fill this field. Bots usually do.
  if (clean(body.company_website, 200)) {
    return res.status(200).json({ ok: true });
  }

  // Timing check: a human needs more than a couple of seconds to fill in the form.
  // Instant posts are rejected with a visible message (never silently dropped, so a fast
  // real visitor using autofill just presses Send again).
  if (typeof body.elapsedMs === 'number' && body.elapsedMs < 2500) {
    return res.status(429).json({ ok: false, error: 'That was very quick. Please press Send again.' });
  }

  if (isLimited(`contact:${clientIp(req)}`, 5, 10 * 60 * 1000)) {
    return res.status(429).json({ ok: false, error: 'Too many messages sent. Please try again in a few minutes.' });
  }

  const name = clean(body.name, 100);
  const email = clean(body.email, 150);
  const phone = clean(body.phone, 20);
  const service = clean(body.service, 80);
  const budget = clean(body.budget, 40);
  const message = clean(body.message, 3000);
  const submissionId = clean(body.submissionId, 64).replace(/[^a-zA-Z0-9-]/g, '');

  const errors = {};
  if (name.length < 2) errors.name = 'Please enter your full name.';
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
  if (phone && !PHONE_RE.test(phone)) errors.phone = 'Please enter a valid phone number.';
  if (!SERVICES.includes(service)) errors.service = 'Please choose a service.';
  if (budget && !BUDGETS.includes(budget)) errors.budget = 'Please choose a valid budget option.';
  if (message.length < 10) errors.message = 'Please describe your project (at least 10 characters).';
  if (Object.keys(errors).length) {
    return res.status(400).json({ ok: false, error: 'Please correct the highlighted fields.', fields: errors });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not set');
    return res.status(503).json({ ok: false, error: 'The contact service is not configured yet. Please email me directly.' });
  }

  const to = process.env.CONTACT_TO_EMAIL || 'nandhunandhini1317@gmail.com';
  const from = process.env.CONTACT_FROM_EMAIL || 'Portfolio Enquiries <onboarding@resend.dev>';
  const when = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'full', timeStyle: 'short' }) + ' IST';

  const rows = [
    ['Name', name],
    ['Email', email],
    ['Phone', phone || 'Not provided'],
    ['Service', service],
    ['Budget', budget || 'Not provided'],
    ['Submitted', when],
  ];
  const html = `<div style="font-family:Arial,sans-serif;max-width:600px">
<h2 style="margin:0 0 16px">New portfolio enquiry</h2>
<table style="border-collapse:collapse;width:100%">${rows
    .map(([k, v]) => `<tr><td style="padding:8px;border-bottom:1px solid #eee;color:#666;width:120px">${k}</td><td style="padding:8px;border-bottom:1px solid #eee"><strong>${esc(v)}</strong></td></tr>`)
    .join('')}</table>
<h3 style="margin:20px 0 8px">Project description</h3>
<p style="white-space:pre-wrap;line-height:1.6">${esc(message)}</p>
<p style="color:#888;font-size:12px">Reply directly to this email to answer ${esc(name)}.</p></div>`;
  const text = `New portfolio enquiry\n\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nProject description:\n${message}`;

  try {
    const result = await sendViaResend(
      { from, to: [to], reply_to: email, subject: `New enquiry: ${service} from ${name}`.slice(0, 200), html, text },
      submissionId ? `enquiry-${submissionId}` : undefined
    );
    if (!result.ok) {
      console.error('Resend rejected the email', result.status, JSON.stringify(result.data));
      return res.status(502).json({ ok: false, error: "Your message couldn't be sent right now. Please try again or email me directly." });
    }

    // Optional acknowledgement to the visitor. Needs a verified domain in Resend.
    let acknowledged = false;
    if (process.env.SEND_ACK_EMAIL === 'true') {
      try {
        const ack = await sendViaResend(
          {
            from,
            to: [email],
            reply_to: to,
            subject: 'Thanks for your enquiry',
            text: `Hi ${name},\n\nThank you for contacting me about "${service}". I have received your message and will reply soon.\n\nNandhini K`,
          },
          submissionId ? `ack-${submissionId}` : undefined
        );
        acknowledged = ack.ok;
      } catch (e) {
        console.error('Acknowledgement email failed', e);
      }
    }
    return res.status(200).json({ ok: true, acknowledged });
  } catch (err) {
    console.error('Contact send failed', err);
    const timedOut = err?.name === 'AbortError';
    return res.status(502).json({
      ok: false,
      error: timedOut ? 'The email service took too long to respond. Please try again.' : "Your message couldn't be sent right now. Please try again or email me directly.",
    });
  }
}
