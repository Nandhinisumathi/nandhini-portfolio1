import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, GraduationCap, Briefcase, Smartphone, Rocket, UserSquare, ShoppingCart, Paintbrush, Atom, Layers } from 'lucide-react';
import { site, links, skills, alsoExplored, services, about } from '../config/site';
import Photo from '../components/Photo';
import { ProjectGrid } from './Projects';
import { usePageMeta } from '../hooks/usePageMeta';

export const ServiceIcons = { Briefcase, Smartphone, Rocket, UserSquare, ShoppingCart, Paintbrush, Atom, Layers };

export default function Home() {
  usePageMeta(null, `${site.name} is a freelance web developer building modern, responsive and user-friendly websites for businesses, startups and individuals.`);
  return (
    <main>
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" />{site.availability}</p>
          <h1 id="hero-title">{site.name}<span>.</span></h1>
          <p className="hero-role">{site.title}</p>
          <p className="hero-sub">{site.heroIntro}</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/#projects">View Projects <ArrowRight size={17} /></Link>
            <Link className="button button-ghost" to="/contact">Hire Me <ArrowUpRight size={17} /></Link>
            {site.resumeUrl && <a className="button button-ghost" href={site.resumeUrl} download><Download size={16} /> Download Resume</a>}
          </div>
          <ul className="hero-links">
            <li><a href={site.github} target="_blank" rel="noopener noreferrer"><Github size={18} /> GitHub</a></li>
            <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} /> LinkedIn</a></li>
            <li><a href={links.mailto}><Mail size={18} /> Email</a></li>
          </ul>
        </div>
        <div className="hero-photo">
          <div className="photo-frame"><Photo priority className="photo-img" /></div>
          <div className="photo-chip"><GraduationCap size={16} /> B.E. Computer Science and Design</div>
          <div className="photo-chip chip-2"><MapPin size={16} /> {site.location}</div>
        </div>
      </section>

      <section className="section wrap reveal" id="skills" aria-labelledby="skills-title">
        <div className="section-head"><div><span className="section-kicker">SKILLS</span><h2 id="skills-title">Tools I <span>work with.</span></h2></div></div>
        <div className="skills-grid">
          {skills.map((g) => (
            <div className="skill-card reveal" key={g.group}>
              <h3>{g.group}</h3>
              <ul className="tags">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="skills-note"><strong>Also explored through projects:</strong> {alsoExplored.join(' · ')}</p>
      </section>

      <section className="section wrap" id="projects" aria-labelledby="projects-title">
        <div className="section-head">
          <div><span className="section-kicker">PROJECTS</span><h2 id="projects-title">Selected <span>work.</span></h2></div>
          <Link className="text-link" to="/projects">All projects <ArrowUpRight size={17} /></Link>
        </div>
        <ProjectGrid />
      </section>

      <section className="section services-section" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-head">
            <div><span className="section-kicker">SERVICES</span><h2 id="services-title">How I can <span>help.</span></h2></div>
            <p className="section-intro">Clear, responsive websites and small web applications for businesses, startups and individuals.</p>
          </div>
          <div className="service-grid">
            {services.map((s) => {
              const Icon = ServiceIcons[s.icon] || Briefcase;
              return (
                <article className="service-card reveal" key={s.id}>
                  <div className="service-icon"><Icon size={22} /></div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              );
            })}
          </div>
          <div className="center"><Link className="button button-primary" to="/contact">Contact Me <ArrowUpRight size={17} /></Link></div>
        </div>
      </section>

      <section className="section wrap about-preview" aria-labelledby="about-title">
        <div className="about-photo"><Photo className="about-img" /></div>
        <div className="about-copy">
          <span className="section-kicker">ABOUT</span>
          <h2 id="about-title">Student developer.<br /><span>Practical builder.</span></h2>
          {about.paragraphs.slice(0, 2).map((t) => <p key={t}>{t}</p>)}
          <Link className="text-link" to="/about">More about me <ArrowRight size={17} /></Link>
        </div>
      </section>

      <section className="cta-section" aria-labelledby="cta-title">
        <div className="wrap cta-inner">
          <div>
            <span className="section-kicker">LET'S WORK TOGETHER</span>
            <h2 id="cta-title">Have a project <span>in mind?</span></h2>
            <p>Tell me what you need and I'll get back to you by email.</p>
          </div>
          <Link className="button button-primary" to="/contact">Start a conversation <ArrowUpRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
