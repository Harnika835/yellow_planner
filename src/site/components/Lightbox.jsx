import React, { useCallback, useEffect } from 'react';

// Full-screen photo viewer with previous/next, keyboard arrows and Esc to close.
export default function Lightbox({ photos, index, onClose, onChange }) {
  const prev = useCallback(() => onChange((index - 1 + photos.length) % photos.length), [index, photos.length, onChange]);
  const next = useCallback(() => onChange((index + 1) % photos.length), [index, photos.length, onChange]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, prev, next]);

  return (
    <div className="yp-lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <button type="button" className="yp-lightbox__close" onClick={onClose} aria-label="Close">×</button>
      <button
        type="button"
        className="yp-lightbox__nav yp-lightbox__nav--prev"
        onClick={(e) => { e.stopPropagation(); prev(); }}
        aria-label="Previous photo"
      >
        ←
      </button>
      <img src={photos[index]} alt="" onClick={(e) => e.stopPropagation()} />
      <button
        type="button"
        className="yp-lightbox__nav yp-lightbox__nav--next"
        onClick={(e) => { e.stopPropagation(); next(); }}
        aria-label="Next photo"
      >
        →
      </button>
      <span className="yp-lightbox__count">{index + 1} / {photos.length}</span>
    </div>
  );
}
