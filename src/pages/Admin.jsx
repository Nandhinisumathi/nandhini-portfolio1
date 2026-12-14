import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, LayoutDashboard, FolderKanban, Inbox, ShieldCheck, LogOut, ExternalLink, Copy, RotateCcw, Save, AlertTriangle } from 'lucide-react';
import { site } from '../config/site';
import { projects as baseProjects, statusLabels } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';

const DRAFT_KEY = 'portfolio_admin_project_drafts';
const readDrafts = () => { try { return JSON.parse(localStorage.getItem(DRAFT_KEY)) || null; } catch { return null; } };
const writeDrafts = (v) => { try { v ? localStorage.setItem(DRAFT_KEY, JSON.stringify(v)) : localStorage.removeItem(DRAFT_KEY); } catch { /* storage unavailable */ } };

async function api(path, options) {
  const res = await fetch(path, { credentials: 'same-origin', ...options });
  let data = null;
  try { data = await res.json(); } catch { /* not JSON */ }
  return { res, data };
}

export function AdminLogin() {
  usePageMeta('Admin sign in', undefined, { noindex: true });
  const nav = useNavigate();
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setErr('');
    try {
      const { res, data } = await api('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) });
      if (res.ok && data?.ok) nav('/admin');
      else if (res.status === 404) setErr('The admin API is not available here. It runs on Vercel (or with "vercel dev"), not with "npm run dev".');
      else setErr(data?.error || 'Sign in failed.');
    } catch { setErr('Could not reach the server.'); }
    setBusy(false);
  }

  return (
    <main className="login-wrap">
      <form className="login-card" onSubmit={submit}>
        <div className="brand-mark">N.</div>
        <span className="section-kicker">PORTFOLIO ADMIN</span>
        <h1>Sign in</h1>
        <p>The password is checked on the server and never stored in the website code.</p>
        <label htmlFor="pw">Password</label>
        <div className="password-wrap">
          <input id="pw" type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={17} /> : <Eye size={17} />}</button>
        </div>
        {err && <p className="form-alert" role="alert"><AlertTriangle size={18} /> <span>{err}</span></p>}
        <button className="button button-primary full" disabled={busy}>{busy ? 'Checking…' : <>Sign in <ArrowRight size={16} /></>}</button>
        <Link to="/" className="text-link">← Back to website</Link>
      </form>
    </main>
  );
}

const tabs = [
  ['overview', 'Overview', LayoutDashboard],
  ['projects', 'Projects', FolderKanban],
  ['enquiries', 'Enquiries', Inbox],
  ['security', 'Security', ShieldCheck],
];

function ProjectEditor({ project, onChange }) {
  const set = (k) => (e) => onChange({ ...project, [k]: e.target.value });
  // Keep the raw text while typing so commas and spaces are not removed mid-edit.
  const [featuresText, setFeaturesText] = useState((project.features || []).join('\n'));
  const [stackText, setStackText] = useState((project.stack || []).join(', '));
  return (
    <div className="editor">
      <label>Title<input value={project.title} onChange={set('title')} /></label>
      <label>Description<textarea rows="3" value={project.description} onChange={set('description')} /></label>
      <div className="form-row">
        <label>Status<select value={project.status} onChange={set('status')}>{Object.entries(statusLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        <label>Technologies (comma separated)<input value={stackText} onChange={(e) => { setStackText(e.target.value); onChange({ ...project, stack: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) }); }} /></label>
      </div>
      <label>The problem it addresses<textarea rows="2" value={project.problem || ''} onChange={set('problem')} /></label>
      <label>My contribution<textarea rows="2" value={project.role || ''} onChange={set('role')} /></label>
      <label>Features (one per line)<textarea rows="4" value={featuresText} onChange={(e) => { setFeaturesText(e.target.value); onChange({ ...project, features: e.target.value.split('\n').map((x) => x.trim()).filter(Boolean) }); }} /></label>
      <div className="form-row">
        <label>Live URL<input value={project.liveUrl || ''} onChange={set('liveUrl')} placeholder="https://…" /></label>
        <label>GitHub URL<input value={project.repoUrl || ''} onChange={set('repoUrl')} placeholder="https://github.com/…" /></label>
      </div>
    </div>
  );
}

export function Admin() {
  usePageMeta('Admin', undefined, { noindex: true });
  const nav = useNavigate();
  const [auth, setAuth] = useState('checking');
  const [tab, setTab] = useState('overview');
  const [list, setList] = useState(() => {
    const drafts = readDrafts();
    if (!Array.isArray(drafts)) return baseProjects;
    // Merge by id so projects added to the code later still appear.
    return baseProjects.map((b) => drafts.find((d) => d.id === b.id) || b);
  });
  const [openId, setOpenId] = useState(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    api('/api/admin/session').then(({ data }) => {
      if (data?.authenticated) setAuth('ok'); else nav('/admin/login');
    }).catch(() => nav('/admin/login'));
  }, [nav]);

  async function logout() { await api('/api/admin/logout', { method: 'POST' }).catch(() => {}); nav('/admin/login'); }
  const update = (p) => setList(list.map((x) => (x.id === p.id ? p : x)));
  const saveDraft = () => { writeDrafts(list); setNotice('Draft saved in this browser only.'); };
  const reset = () => { if (confirm('Discard drafts and reload projects from the code?')) { writeDrafts(null); setList(baseProjects); setNotice('Drafts discarded.'); } };
  async function copyExport() {
    const text = `export const projects = ${JSON.stringify(list, null, 2)};\n`;
    try { await navigator.clipboard.writeText(text); setNotice('Copied. Paste it into src/data/projects.js (keep the statusLabels export below it).'); }
    catch { setNotice('Copy failed. Your browser blocked clipboard access.'); }
  }

  if (auth !== 'ok') return <main className="login-wrap"><p>Checking session…</p></main>;

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="brand" to="/"><span className="brand-mark">N.</span><span>ADMIN</span></Link>
        {tabs.map(([id, label, Icon]) => (
          <button key={id} className={tab === id ? 'admin-nav active' : 'admin-nav'} onClick={() => setTab(id)}><Icon size={18} />{label}</button>
        ))}
        <button className="admin-nav logout" onClick={logout}><LogOut size={18} />Log out</button>
      </aside>
      <main className="admin-main">
        <header className="admin-top">
          <h1>{tabs.find((t) => t[0] === tab)[1]}</h1>
          <Link className="button button-ghost small" to="/" target="_blank">View website <ExternalLink size={14} /></Link>
        </header>
        {notice && <button className="admin-notice" onClick={() => setNotice('')}>{notice}</button>}

        {tab === 'overview' && (
          <div className="admin-panel">
            <div className="admin-stats">
              <div><span>Projects</span><strong>{list.length}</strong></div>
              <div><span>With live link</span><strong>{list.filter((p) => p.liveUrl).length}</strong></div>
              <div><span>Real-world</span><strong>{list.filter((p) => p.status === 'realworld').length}</strong></div>
            </div>
            <h2>What is stored where</h2>
            <table className="storage-table">
              <thead><tr><th>Feature</th><th>Where it lives</th><th>Shared / secure?</th></tr></thead>
              <tbody>
                <tr><td>Sign-in</td><td>Server (env variable + signed cookie)</td><td>Yes, checked on the server</td></tr>
                <tr><td>Enquiries</td><td>Your email inbox (via Resend)</td><td>Not stored on the site</td></tr>
                <tr><td>Project edits</td><td>This browser's localStorage</td><td>No. Private draft only, not secure or shared</td></tr>
                <tr><td>Published projects</td><td>src/data/projects.js in your code</td><td>Changed by editing code and redeploying</td></tr>
              </tbody>
            </table>
            <h2>How this admin works</h2>
            <ul className="plain-list">
              <li>Sign-in is checked on the server with a signed, HTTP-only cookie.</li>
              <li>Enquiries are emailed to <strong>{site.email}</strong>. There is no database, so none are stored here.</li>
              <li>Project edits are drafts in this browser. Export them and paste into <code>src/data/projects.js</code> to publish.</li>
            </ul>
          </div>
        )}

        {tab === 'projects' && (
          <div className="admin-panel">
            <div className="callout"><AlertTriangle size={18} /> Drafts live only in this browser's localStorage. Visitors see what is in <code>src/data/projects.js</code>.</div>
            {list.map((p) => (
              <div className="admin-row" key={p.id}>
                <div className="admin-row-head">
                  <div><strong>{p.title}</strong><span>{statusLabels[p.status]} · {(p.stack || []).join(', ') || 'No technologies added yet'}</span></div>
                  <button className="button button-ghost small" onClick={() => setOpenId(openId === p.id ? null : p.id)}>{openId === p.id ? 'Close' : 'Edit'}</button>
                </div>
                {openId === p.id && <ProjectEditor project={p} onChange={update} />}
              </div>
            ))}
            <div className="admin-actions">
              <button className="button button-primary small" onClick={saveDraft}><Save size={15} /> Save draft</button>
              <button className="button button-ghost small" onClick={copyExport}><Copy size={15} /> Copy as code</button>
              <button className="button button-ghost small" onClick={reset}><RotateCcw size={15} /> Reset</button>
            </div>
          </div>
        )}

        {tab === 'enquiries' && (
          <div className="admin-panel">
            <h2>Enquiries are delivered by email</h2>
            <p>Every contact-form submission is sent to <strong>{site.email}</strong> through Resend. Search your inbox for "New enquiry". Nothing is kept in the browser.</p>
            <p>To manage enquiries here (status, notes, export), the site needs a real database such as Vercel Postgres, Supabase or MongoDB Atlas, with the contact API saving each enquiry and admin routes reading them behind the server-side login.</p>
          </div>
        )}

        {tab === 'security' && (
          <div className="admin-panel">
            <h2>Security status</h2>
            <ul className="plain-list">
              <li><strong>Authentication:</strong> password verified on the server (environment variable), signed cookie, 8-hour session, login rate limit.</li>
              <li><strong>Authorization:</strong> the session endpoint checks the cookie on the server. The admin screen reads no secrets.</li>
              <li><strong>Limit:</strong> because there is no database yet, there are no server-side admin actions to protect. When you add one, check the cookie with <code>isAuthenticated(req)</code> from <code>api/_lib/auth.js</code> in every admin API route.</li>
              <li><strong>localStorage</strong> is not secure or shared storage. It is used here only for private drafts.</li>
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}
