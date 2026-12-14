import { useEffect } from 'react';
import { site } from '../config/site';

function setMeta(selector, attr, value) {
  document.querySelector(selector)?.setAttribute(attr, value);
}

// Updates the title, description and social tags per page. Pass { noindex: true } for private pages.
export function usePageMeta(title, description, { noindex = false } = {}) {
  useEffect(() => {
    const full = title ? `${title} | ${site.name}` : `${site.name} | ${site.title}`;
    document.title = full;
    setMeta('meta[property="og:title"]', 'content', full);
    setMeta('meta[name="twitter:title"]', 'content', full);
    if (description) {
      setMeta('meta[name="description"]', 'content', description);
      setMeta('meta[property="og:description"]', 'content', description);
      setMeta('meta[name="twitter:description"]', 'content', description);
    }
    let robots = document.querySelector('meta[name="robots"]');
    if (noindex) {
      if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.appendChild(robots); }
      robots.content = 'noindex, nofollow';
    } else if (robots) {
      robots.remove();
    }
  }, [title, description, noindex]);
}
