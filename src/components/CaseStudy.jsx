import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, ArrowUpRight, ExternalLink, Github, Info, Maximize2, Sparkles, Target, Users, Lightbulb,
  Wrench, Code2, Puzzle, Layers, Database, Server, Palette, Globe, Cpu, Shield, ListChecks, Rocket,
  Search, PenTool, FlaskConical, Check, Zap, CreditCard, Bell, Lock, FileText, Smartphone, LayoutDashboard,
} from 'lucide-react';
import { StatusBadge, ProjectVisual } from './ProjectCard';
import Lightbox from './Lightbox';

/* ---------- helpers: every one of these returns nothing when the data is empty ---------- */
const clean = (v) => (typeof v === 'string' ? v.trim() : '');
const list = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);
const norm = (item) => (typeof item === 'string' ? { title: item } : item);

const ICONS = { sparkles: Sparkles, target: Target, users: Users, lightbulb: Lightbulb, wrench: Wrench, code: Code2, puzzle: Puzzle,
  layers: Layers, database: Database, server: Server, palette: Palette, globe: Globe, cpu: Cpu, shield: Shield, list: ListChecks,
  rocket: Rocket, search: Search, pen: PenTool, test: FlaskConical, check: Check, zap: Zap, payment: CreditCard, bell: Bell,
  lock: Lock, file: FileText, mobile: Smartphone, dashboard: LayoutDashboard };
const iconFor = (name, fallback = Check) => ICONS[clean(name).toLowerCase()] || fallback;

// Technology badge icon is chosen by name; unknown technologies get a neutral icon.
const TECH_ICONS = [
  [/react|vue|angular|next|svelte|html|css|tailwind|bootstrap|javascript|typescript|vite/i, Code2],
  [/node|express|php|laravel|django|flask|spring|java|python|api|backend/i, Server],
  [/sql|mongo|firebase|supabase|postgres|database|sqlite/i, Database],
  [/figma|canva|photoshop|ui|ux/i, Palette],
  [/vercel|netlify|aws|render|heroku|hosting|deploy/i, Globe],
];
const techIcon = (name) => (TECH_ICONS.find(([re]) => re.test(name)) || [null, Cpu])[1];

function Section({ id, kicker, title, children, className = '' }) {
  return (
    <section id={id} className={`cs-section reveal ${className}`} aria-labelledby={`${id}-h`}>
      <div className="cs-head">
        <span className="section-kicker">{kicker}</span>
        <h2 id={`${id}-h`}>{title}</h2>
      </div>
      {children}
    </section>
  );
}

/* ---------- section builders ---------- */
function Overview({ o }) {
  const rows = [
    ['what', 'What it is', Sparkles], ['purpose', 'Purpose', Target], ['users', 'Who uses it', Users],
    ['problem', 'Problem it addresses', Lightbulb], ['why', 'Why it was built', Wrench],
  ].map(([k, label, Icon]) => ({ k, label, Icon, text: clean(o[k]) })).filter((r) => r.text);
  if (!rows.length) return null;
  const odd = rows.length % 2 === 1;
  return (
    <Section id="overview" kicker="OVERVIEW" title="About the project">
      <div className="overview-grid">
        {rows.map((r, i) => (
          <article key={r.k} className={`ov-card${odd && i === 0 ? ' wide' : ''}`}>
            <span className="ov-icon"><r.Icon size={20} /></span>
            <h3>{r.label}</h3>
            <p>{r.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Features({ items }) {
  const feats = items.map(norm).filter((f) => f && clean(f.title));
  if (!feats.length) return null;
  return (
    <Section id="features" kicker="KEY FEATURES" title="What the application does">
      <div className="feature-cards">
        {feats.map((f, i) => {
          const Icon = iconFor(f.icon, [Zap, Layers, Check, Sparkles][i % 4]);
          return (
            <article className="fc" key={f.title}>
              <span className="fc-icon"><Icon size={22} /></span>
              <h3>{f.title}</h3>
              {clean(f.text) && <p>{f.text}</p>}
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function Contribution({ c }) {
  const summary = clean(c.summary);
  const blocks = [
    ['built', 'What I developed', Code2], ['parts', 'Parts I worked on', Layers],
    ['tech', 'Technologies I used', Cpu], ['challenges', 'Challenges I solved', Puzzle],
  ].map(([k, title, Icon]) => ({ k, title, Icon, items: list(c[k]).map(clean).filter(Boolean) })).filter((b) => b.items.length);
  if (!summary && !blocks.length) return null;
  return (
    <Section id="contribution" kicker="MY CONTRIBUTION" title="What I did on this project">
      {summary && <p className="cs-lead">{summary}</p>}
      {blocks.length > 0 && (
        <div className="contrib-grid">
          {blocks.map((b) => (
            <article className="contrib-card" key={b.k}>
              <h3><b.Icon size={18} /> {b.title}</h3>
              <ul>{b.items.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          ))}
        </div>
      )}
    </Section>
  );
}

function Stack({ stack }) {
  const items = list(stack).map(norm).filter((s) => s && clean(s.name || s.title));
  if (!items.length) return null;
  return (
    <Section id="stack" kicker="TECHNOLOGY STACK" title="Built with">
      <ul className="tech-grid">
        {items.map((s) => {
          const name = clean(s.name || s.title);
          const Icon = techIcon(name);
          return <li key={name} className="tech-badge"><Icon size={18} /><span>{name}</span>{clean(s.role) && <small>{s.role}</small>}</li>;
        })}
      </ul>
    </Section>
  );
}

/* Optional extra sections: p.sections = [{ id, after, kicker, title, lead, items: [{ title, text, icon, problem, solution }] }]
   Existing projects have none, so nothing changes for them. */
function Deep({ s }) {
  const items = list(s.items).filter((it) => it && clean(it.title));
  return (
    <Section id={s.id} kicker={s.kicker} title={s.title}>
      {clean(s.lead) && <p className="cs-lead">{s.lead}</p>}
      {items.length > 0 && (
        <div className={s.layout === 'pairs' ? 'contrib-grid cs-pairs' : 'feature-cards'}>
          {items.map((it, i) => {
            if (s.layout === 'pairs') {
              return (
                <article className="contrib-card" key={it.title}>
                  <h3>{it.title}</h3>
                  {clean(it.problem) && <p className="pair-line"><strong>Challenge</strong>{it.problem}</p>}
                  {clean(it.solution) && <p className="pair-line"><strong>Solution</strong>{it.solution}</p>}
                </article>
              );
            }
            const Icon = iconFor(it.icon, [Zap, Layers, Check, Sparkles][i % 4]);
            return (
              <article className="fc" key={it.title}>
                <span className="fc-icon"><Icon size={22} /></span>
                <h3>{it.title}</h3>
                {clean(it.text) && <p>{it.text}</p>}
              </article>
            );
          })}
        </div>
      )}
    </Section>
  );
}

function Gallery({ shots, title, onOpen, heading }) {
  const groups = useMemo(() => ['All', ...Array.from(new Set(shots.map((s) => clean(s.group)).filter(Boolean)))], [shots]);
  const [group, setGroup] = useState('All');
  const visible = group === 'All' ? shots : shots.filter((s) => s.group === group);
  return (
    <Section id="screenshots" kicker={(heading && heading.kicker) || 'SCREENSHOTS'} title={(heading && heading.title) || 'Inside the application'}>
      {groups.length > 2 && (
        <div className="gallery-filter" role="group" aria-label="Filter screenshots">
          {groups.map((g) => <button key={g} className={g === group ? 'on' : ''} aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>)}
        </div>
      )}
      {heading && clean(heading.note) && <p className="cs-lead">{heading.note}</p>}
      <div className={`gallery${visible.length === 1 ? ' single' : ''}`}>
        {visible.map((s) => (
          <button key={s.src} className="gallery-item" onClick={() => onOpen(shots.indexOf(s))} aria-label={`Enlarge screenshot: ${s.caption || s.alt || title}`}>
            <img src={s.src} alt={s.alt || s.caption || `${title} screenshot`} loading="lazy" />
            <span className="gi-bar"><span>{s.caption || s.alt}</span><Maximize2 size={16} /></span>
          </button>
        ))}
      </div>
    </Section>
  );
}

function Process({ steps }) {
  const items = list(steps).filter((s) => s && clean(s.title) && clean(s.text));
  if (!items.length) return null;
  return (
    <Section id="process" kicker="DEVELOPMENT PROCESS" title="How it was built">
      <ol className="process">
        {items.map((s, i) => {
          const Icon = iconFor(s.icon, [Search, PenTool, Code2, Server, Database, Rocket][i % 6]);
          return (
            <li key={s.title}>
              <span className="pr-node"><Icon size={18} /></span>
              <div><small>Step {i + 1}</small><h3>{s.title}</h3><p>{s.text}</p></div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

/* ---------- the page ---------- */
export default function CaseStudy({ p }) {
  const [lb, setLb] = useState(null);
  const o = p.overview || {};
  const c = p.contribution || {};
  const shots = list(p.screenshots).filter((s) => s && clean(s.src));
  const features = list(p.features);
  const stack = list(p.stack);
  const steps = list(p.process);
  const extra = list(p.sections).filter((x) => x && clean(x.id) && clean(x.title) && (list(x.items).length || clean(x.lead)));
  const extraAfter = (key) => extra.filter((x) => (x.after || 'stack') === key);

  const has = {
    overview: ['what', 'purpose', 'users', 'problem', 'why'].some((k) => clean(o[k])),
    features: features.map(norm).some((f) => f && clean(f.title)),
    contribution: Boolean(clean(c.summary)) || ['built', 'parts', 'tech', 'challenges'].some((k) => list(c[k]).length),
    stack: stack.length > 0,
    screenshots: shots.length > 0,
    process: steps.some((s) => s && clean(s.title) && clean(s.text)),
  };
  const base = [
    ['overview', 'Overview'], ['features', 'Features'], ['contribution', 'My role'],
    ['stack', 'Stack'], ['screenshots', 'Screenshots'], ['process', 'Process'],
  ].filter(([k]) => has[k]);
  // extra sections slot in after the built-in section they name (default: after Stack)
  const nav = base.flatMap(([k, label]) => [[k, label], ...extraAfter(k).map((x) => [x.id, x.navLabel || x.title])]);
  const hasContent = nav.length > 0;

  const intro = clean(p.intro) || clean(p.description);
  const heroShot = clean(p.image) || (shots[0] && shots[0].src) || '';
  const heroProject = { ...p, image: heroShot };
  const facts = [
    ['Category', clean(p.category)], ['Year', clean(p.year)], ['Role', clean(p.roleTitle)], ['Status note', clean(p.statusNote)],
  ].filter(([, v]) => v);
  const heroStack = stack.map((s) => clean(typeof s === 'string' ? s : s.name)).filter(Boolean);

  return (
    <main className="page wrap detail-page case-study">
      <Link className="back-link" to="/projects"><ArrowLeft size={16} /> Back to Projects</Link>

      {/* HERO */}
      <header className="cs-hero">
        <div className="cs-hero-copy">
          <div className="cs-badges">
            {p.status === 'realworld' && <span className="rw-badge"><Check size={14} /> Real-world project</span>}
            {p.status !== 'realworld' && <StatusBadge status={p.status} />}
            {clean(p.statusNote) && <span className="status-note">{p.statusNote}</span>}
          </div>
          <h1>{p.title}</h1>
          {clean(p.tagline) && <p className="cs-tagline">{p.tagline}</p>}
          {intro && <p className="cs-intro">{intro}</p>}
          {heroStack.length > 0 && <ul className="tags" aria-label="Technologies used">{heroStack.map((s) => <li key={s}>{s}</li>)}</ul>}
          <div className="project-links">
            {clean(p.liveUrl) && <a className="button button-primary" href={p.liveUrl} target="_blank" rel="noopener noreferrer">Live demo <ExternalLink size={16} /></a>}
            {clean(p.repoUrl) && <a className="button button-ghost" href={p.repoUrl} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a>}
            <Link className="button button-ghost" to="/projects"><ArrowLeft size={16} /> Back to Projects</Link>
          </div>
        </div>
        <div className="cs-hero-visual">
          {heroShot && shots.length > 0 ? (
            <button className="browser-frame as-button" onClick={() => setLb(Math.max(0, shots.findIndex((s) => s.src === heroShot)))} aria-label="Enlarge project preview">
              <span className="bf-bar" aria-hidden="true"><i /><i /><i /></span>
              <ProjectVisual p={heroProject} large />
            </button>
          ) : (
            <div className="browser-frame">
              <span className="bf-bar" aria-hidden="true"><i /><i /><i /></span>
              <ProjectVisual p={heroProject} large />
            </div>
          )}
        </div>
      </header>

      {/* QUICK FACTS: only real, filled-in facts */}
      {facts.length > 0 && (
        <dl className="cs-facts">
          {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      )}

      {hasContent && nav.length > 1 && (
        <nav className="cs-nav" aria-label="Case study sections">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }}>{label}</a>)}
        </nav>
      )}

      {/* SECTIONS: each renders only when it has real content */}
      {has.overview && <Overview o={o} />}
      {extraAfter('overview').map((x) => <Deep key={x.id} s={x} />)}
      {has.features && <Features items={features} />}
      {extraAfter('features').map((x) => <Deep key={x.id} s={x} />)}
      {has.contribution && <Contribution c={c} />}
      {extraAfter('contribution').map((x) => <Deep key={x.id} s={x} />)}
      {has.stack && <Stack stack={stack} />}
      {extraAfter('stack').map((x) => <Deep key={x.id} s={x} />)}
      {has.screenshots && <Gallery shots={shots} title={p.title} onOpen={setLb} heading={p.screenshotsHeading} />}
      {extraAfter('screenshots').map((x) => <Deep key={x.id} s={x} />)}
      {has.process && <Process steps={steps} />}

      {/* One compact, intentional panel while the full write-up is still being completed */}
      {!hasContent && (
        <section className="cs-pending reveal" aria-label="Case study status">
          <span className="ov-icon"><Sparkles size={20} /></span>
          <div>
            <h2>Full case study coming soon</h2>
            <p>The detailed write-up for this project is being completed. If you would like to know more about it now, I am happy to talk it through.</p>
          </div>
          <Link className="button button-primary" to="/contact">Ask about this project <ArrowUpRight size={16} /></Link>
        </section>
      )}

      {clean(p.note) && <p className="callout"><Info size={18} /> {p.note}</p>}

      <section className="cs-cta reveal">
        <div>
          <h2>Need something similar?</h2>
          <p>Let's talk about your goals, scope and timeline.</p>
        </div>
        <div className="cs-cta-actions">
          <Link className="button button-primary" to="/contact">Contact me <ArrowUpRight size={16} /></Link>
          <Link className="button button-ghost" to="/projects"><ArrowLeft size={16} /> Back to Projects</Link>
        </div>
      </section>

      <Lightbox items={shots} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </main>
  );
}
