import React, { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X, Mail, Github, Linkedin, MessageCircle } from 'lucide-react';
import { site, links } from '../config/site';

const navItems = [
  { to: '/projects', label: 'Projects' },
  { to: '/#skills', label: 'Skills' },
  { to: '/#services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

// Subtle reveal-on-scroll. Content is only hidden once JS is running, and never when
// the visitor prefers reduced motion.
function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
}

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Brand() {
  return (
    <Link className="brand" to="/" aria-label={`${site.name} - home`}>
      <span className="brand-mark" aria-hidden="true">N.</span>
      <span>NANDHINI<span className="brand-dot">.</span></span>
    </Link>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <header className="nav">
      <Brand />
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open} aria-controls="primary-nav">
        {open ? <X /> : <Menu />}
      </button>
      <nav id="primary-nav" className={open ? 'nav-links open' : 'nav-links'} aria-label="Primary">
        {navItems.map((n) => {
          const [path, h] = n.to.split('#');
          const active = h ? pathname === '/' && hash === `#${h}` : pathname === path || pathname.startsWith(`${path}/`);
          return <Link key={n.to} to={n.to} className={active ? 'nav-link active' : 'nav-link'} aria-current={active ? 'page' : undefined}>{n.label}</Link>;
        })}
        <Link className="nav-cta" to="/contact">Hire me <ArrowUpRight size={16} /></Link>
      </nav>
    </header>
  );
}

export function SocialLinks({ className = '' }) {
  return (
    <ul className={`social-row ${className}`}>
      <li><a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Github size={20} /></a></li>
      <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Linkedin size={20} /></a></li>
      <li><a href={links.mailto} aria-label={`Email ${site.email}`}><Mail size={20} /></a></li>
      <li><a href={links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={20} /></a></li>
    </ul>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div>
          <Brand />
          <p>{site.title}</p>
          <p className="footer-muted">{site.location}</p>
        </div>
        <div className="footer-right">
          <SocialLinks />
          <span className="footer-muted">© {new Date().getFullYear()} {site.name}</span>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFab() {
  return (
    <a className="wa-fab" href={links.whatsappWithText} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <MessageCircle size={26} />
    </a>
  );
}

export default function Layout() {
  useReveal();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollManager />
      <Nav />
      <div id="main"><Outlet /></div>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
