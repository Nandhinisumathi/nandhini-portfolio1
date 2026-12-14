import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { statusLabels } from '../data/projects';

export function StatusBadge({ status }) {
  return <span className={`status-badge status-${status}`}>{statusLabels[status] || status}</span>;
}

// Shows the real screenshot when the file exists. If the image is missing or fails to load,
// it falls back to a neutral title panel, so a fake or broken preview is never shown.
export function ProjectVisual({ p, large = false }) {
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => { setFailed(false); }, [p.image]);
  if (p.image && !failed) {
    return (
      <img
        src={p.image}
        alt={`${p.title} screenshot`}
        loading="lazy"
        width="1600"
        height="1000"
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <div className={large ? 'visual-fallback large' : 'visual-fallback'} aria-hidden="true">
      <span>{p.title}</span>
    </div>
  );
}

export function ProjectLinks({ p, full = false }) {
  return (
    <div className={full ? 'project-links full' : 'project-links'}>
      <Link className="button button-primary small" to={`/projects/${p.id}`}>
        View details <ArrowUpRight size={15} />
      </Link>
      {p.liveUrl && (
        <a className="button button-ghost small" href={p.liveUrl} target="_blank" rel="noopener noreferrer">
          Live demo <ExternalLink size={15} />
        </a>
      )}
      {p.repoUrl && (
        <a className="button button-ghost small" href={p.repoUrl} target="_blank" rel="noopener noreferrer">
          <Github size={15} /> GitHub
        </a>
      )}
    </div>
  );
}

export default function ProjectCard({ p, featured = false }) {
  const stack = (p.stack || []).map((t) => (typeof t === 'string' ? t : t.name)).filter(Boolean);
  return (
    <article className={featured ? 'project-card featured reveal' : 'project-card reveal'}>
      <Link to={`/projects/${p.id}`} className="project-image" aria-label={`View details of ${p.title}`} tabIndex={-1}>
        <ProjectVisual p={p} large={featured} />
        <span className="project-open"><ArrowUpRight size={18} /></span>
      </Link>
      <div className="project-body">
        <div className="project-meta">
          <span>{[p.category, p.year].filter(Boolean).join(' · ')}</span>
          <StatusBadge status={p.status} />
        </div>
        <h3><Link to={`/projects/${p.id}`}>{p.title}</Link></h3>
        <p>{p.description}</p>
        {stack.length > 0 && <ul className="tags" aria-label="Technologies used">{stack.map((s) => <li key={s}>{s}</li>)}</ul>}
        <ProjectLinks p={p} />
      </div>
    </article>
  );
}
