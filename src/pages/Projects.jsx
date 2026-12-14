import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import CaseStudy from '../components/CaseStudy';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProjectGrid({ items = projects }) {
  const [first, ...rest] = items;
  return (
    <div className="project-layout">
      {first && <ProjectCard p={first} featured={Boolean(first.featured)} />}
      <div className="project-grid">{rest.map((p) => <ProjectCard p={p} key={p.id} />)}</div>
    </div>
  );
}

export function Projects() {
  usePageMeta('Projects', 'A real-world project, a React website demo, a machine-learning prototype and a full-stack e-commerce application by Nandhini K.');
  return (
    <main className="page wrap">
      <div className="page-heading">
        <span className="section-kicker">PROJECTS</span>
        <h1>Things I've <span>built.</span></h1>
        <p>A real-world project, a website demo, a learning prototype and a full-stack e-commerce app.</p>
      </div>
      <ProjectGrid />
    </main>
  );
}

export function ProjectDetail() {
  const { id } = useParams();
  const p = projects.find((x) => x.id === id);
  usePageMeta(p ? p.title : 'Project not found', p?.description);
  if (!p) {
    return (
      <main className="page wrap">
        <h1>Project not found</h1>
        <Link className="text-link" to="/projects">← Back to projects</Link>
      </main>
    );
  }
  return <CaseStudy p={p} key={p.id} />;
}
