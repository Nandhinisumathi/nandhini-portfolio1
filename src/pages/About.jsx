import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { site, about, skills, alsoExplored } from '../config/site';
import Photo from '../components/Photo';
import { usePageMeta } from '../hooks/usePageMeta';

export default function About() {
  usePageMeta('About', `${site.name} is a final-year Computer Science and Design student and freelance web developer in ${site.location}.`);
  return (
    <main className="page wrap">
      <div className="about-page-head">
        <div className="about-photo"><Photo priority className="about-img" /></div>
        <div>
          <span className="section-kicker">ABOUT ME</span>
          <h1>{site.name}</h1>
          <p className="hero-role">{site.title}</p>
          <p className="edu"><GraduationCap size={18} /> {site.education}</p>
          {about.paragraphs.map((t) => <p className="lead" key={t}>{t}</p>)}
          <Link className="button button-primary" to="/contact">Work with me <ArrowRight size={16} /></Link>
        </div>
      </div>
      <div className="highlight-grid">
        {about.highlights.map((h) => <div className="skill-card" key={h.title}><h3>{h.title}</h3><p>{h.text}</p></div>)}
      </div>
      <h2 className="subhead">Skills</h2>
      <div className="skills-grid">
        {skills.map((g) => <div className="skill-card" key={g.group}><h3>{g.group}</h3><ul className="tags">{g.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}
      </div>
      <p className="skills-note"><strong>Also explored through projects:</strong> {alsoExplored.join(' · ')}</p>
    </main>
  );
}
