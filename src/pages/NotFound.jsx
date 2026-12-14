import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found');
  return (
    <main className="page wrap">
      <div className="page-heading"><span className="section-kicker">404</span><h1>Page not <span>found.</span></h1><Link className="button button-primary" to="/">Back to home</Link></div>
    </main>
  );
}
