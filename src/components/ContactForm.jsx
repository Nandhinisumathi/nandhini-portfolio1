import React, { useRef, useState } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { services, budgetOptions, site } from '../config/site';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[0-9+()\-\s]{7,20}$/;
const serviceOptions = [...services.map((s) => s.title), 'Something else'];
const empty = { name: '', email: '', phone: '', service: '', budget: '', message: '', company_website: '' };

const newId = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`);

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  if (f.phone.trim() && !PHONE_RE.test(f.phone.trim())) e.phone = 'Please enter a valid phone number.';
  if (!f.service) e.service = 'Please choose a service.';
  if (f.message.trim().length < 10) e.message = 'Please describe your project (at least 10 characters).';
  return e;
}

function Field({ name, label, required, hint, error, children }) {
  return (
    <div className="field">
      <label htmlFor={`f-${name}`}>{label}{required ? <span className="req" aria-hidden="true"> *</span> : <span className="opt"> (optional)</span>}</label>
      {children}
      {hint && !error && <small className="hint">{hint}</small>}
      {error && <small className="field-error" id={`e-${name}`}>{error}</small>}
    </div>
  );
}

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [serverMsg, setServerMsg] = useState('');
  const submissionId = useRef(newId());
  const inFlight = useRef(false);
  const openedAt = useRef(Date.now()); // sent to the server for a simple anti-bot timing check

  const change = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  async function submit(e) {
    e.preventDefault();
    if (inFlight.current) return; // blocks double clicks
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      document.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    inFlight.current = true;
    setStatus('sending');
    setServerMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, submissionId: submissionId.current, elapsedMs: Date.now() - openedAt.current }),
      });
      let data = null;
      try { data = await res.json(); } catch { /* not JSON */ }
      if (res.ok && data?.ok === true) {
        setStatus('success');
        setForm(empty);
        submissionId.current = newId();
        openedAt.current = Date.now();
      } else {
        if (data?.fields) setErrors(data.fields);
        setServerMsg(
          data?.error ||
            (res.status === 404
              ? 'The contact service is not available here. Please email me directly.'
              : 'Something went wrong while sending your message. Please try again.')
        );
        setStatus('error');
      }
    } catch {
      setServerMsg('Network problem: your message was not sent. Check your connection and try again, or email me directly.');
      setStatus('error');
    } finally {
      inFlight.current = false;
    }
  }

  if (status === 'success') {
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={34} />
        <h3>Message sent</h3>
        <p>Thank you! Your enquiry has been delivered to my inbox. I'll reply to you by email soon.</p>
        <button className="button button-ghost" onClick={() => setStatus('idle')}>Send another message</button>
      </div>
    );
  }

  const sending = status === 'sending';
  const aria = (name) => ({ id: `f-${name}`, name, 'aria-invalid': errors[name] ? 'true' : undefined, 'aria-describedby': errors[name] ? `e-${name}` : undefined, onChange: change, disabled: sending });

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-row">
        <Field name="name" error={errors.name} label="Full name" required>
          <input {...aria('name')} value={form.name} autoComplete="name" maxLength={100} placeholder="Your name" />
        </Field>
        <Field name="email" error={errors.email} label="Email address" required>
          <input {...aria('email')} type="email" value={form.email} autoComplete="email" maxLength={150} placeholder="you@example.com" />
        </Field>
      </div>
      <div className="form-row">
        <Field name="phone" error={errors.phone} label="Phone number">
          <input {...aria('phone')} type="tel" value={form.phone} autoComplete="tel" maxLength={20} placeholder="+91 …" />
        </Field>
        <Field name="service" error={errors.service} label="Service required" required>
          <select {...aria('service')} value={form.service}>
            <option value="">Select a service</option>
            {serviceOptions.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
      </div>
      <Field name="budget" error={errors.budget} label="Budget">
        <select {...aria('budget')} value={form.budget}>
          <option value="">Prefer not to say</option>
          {budgetOptions.map((b) => <option key={b}>{b}</option>)}
        </select>
      </Field>
      <Field name="message" error={errors.message} label="Project description" required hint="What do you want to build? Mention goals, pages and any deadline.">
        <textarea {...aria('message')} rows="5" value={form.message} maxLength={3000} placeholder="Tell me about your project" />
      </Field>

      {/* Honeypot: hidden from people, bots tend to fill it in */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-company_website">Leave this field empty</label>
        <input id="f-company_website" name="company_website" tabIndex={-1} autoComplete="off" value={form.company_website} onChange={change} />
      </div>

      {status === 'error' && (
        <div className="form-alert" role="alert"><AlertCircle size={18} /> <span>{serverMsg} <a href={`mailto:${site.email}`}>{site.email}</a></span></div>
      )}
      <button className="button button-primary submit-button" type="submit" disabled={sending} aria-busy={sending}>
        {sending ? <><Loader2 size={17} className="spin" /> Sending…</> : <>Send enquiry <Send size={16} /></>}
      </button>
    </form>
  );
}
