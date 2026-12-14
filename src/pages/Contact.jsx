import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { site, links } from '../config/site';
import ContactForm from '../components/ContactForm';
import { usePageMeta } from '../hooks/usePageMeta';

const rows = [
  { Icon: Mail, label: 'EMAIL', value: site.email, href: links.mailto },
  { Icon: Phone, label: 'PHONE', value: site.phone, href: links.tel },
  { Icon: MessageCircle, label: 'WHATSAPP', value: 'Chat on WhatsApp', href: links.whatsappWithText, ext: true },
  { Icon: Linkedin, label: 'LINKEDIN', value: 'Nandhini K', href: site.linkedin, ext: true },
  { Icon: Github, label: 'GITHUB', value: 'Nandhinisumathi', href: site.github, ext: true },
];

export default function Contact() {
  usePageMeta('Contact', `Hire ${site.name} for your website project. Send an enquiry, email, call or chat on WhatsApp.`);
  return (
    <main className="page wrap contact-page">
      <div className="page-heading">
        <span className="section-kicker">CONTACT</span>
        <h1>Let's talk about <span>your project.</span></h1>
        <p>Send an enquiry and I'll reply by email, or use any of the direct links.</p>
      </div>
      <div className="contact-grid">
        <aside className="contact-aside" aria-label="Direct contact details">
          {rows.map(({ Icon, label, value, href, ext }) => (
            <a className="contact-detail" key={label} href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <span className="ci"><Icon size={20} /></span>
              <div><small>{label}</small><strong>{value}</strong></div>
              <ArrowUpRight size={16} />
            </a>
          ))}
          <div className="contact-detail static"><span className="ci"><MapPin size={20} /></span><div><small>LOCATION</small><strong>{site.location}</strong></div></div>
        </aside>
        <ContactForm />
      </div>
    </main>
  );
}
