import React, { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

// Accessible full-size image viewer: Esc closes, arrow keys navigate, focus is kept inside.
export default function Lightbox({ items, index, onClose, onIndex }) {
  const closeRef = useRef(null);
  const open = index !== null && index !== undefined && items[index];
  const count = items.length;

  const go = useCallback((d) => onIndex((index + d + count) % count), [index, count, onIndex]);

  useEffect(() => {
    if (!open) return undefined;
    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && count > 1) go(1);
      else if (e.key === 'ArrowLeft' && count > 1) go(-1);
      else if (e.key === 'Tab') {
        const nodes = document.querySelectorAll('.lightbox button');
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open, go, onClose, count]);

  if (!open) return null;
  const s = items[index];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Screenshot viewer" onClick={onClose}>
      <button ref={closeRef} className="lb-btn lb-close" onClick={onClose} aria-label="Close viewer"><X size={22} /></button>
      {count > 1 && <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous screenshot"><ChevronLeft size={26} /></button>}
      <figure className="lb-figure" onClick={(e) => e.stopPropagation()}>
        <img src={s.src} alt={s.alt || s.caption || 'Project screenshot'} />
        <figcaption>
          <span>{s.caption || s.alt}</span>
          {count > 1 && <em>{index + 1} / {count}</em>}
        </figcaption>
      </figure>
      {count > 1 && <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next screenshot"><ChevronRight size={26} /></button>}
    </div>
  );
}
