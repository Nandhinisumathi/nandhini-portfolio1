import React from 'react';
import { site } from '../config/site';

export default function Photo({ className = '', priority = false, sizes = '(max-width: 760px) 80vw, 420px' }) {
  const p = site.photo;
  return (
    <picture>
      <source type="image/webp" srcSet={`${p.smWebp} 480w, ${p.webp} 800w`} sizes={sizes} />
      <img
        className={className}
        src={p.jpg}
        srcSet={`${p.smJpg} 480w, ${p.jpg} 800w`}
        sizes={sizes}
        width="800"
        height="1000"
        alt={`Portrait of ${site.name}`}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  );
}
