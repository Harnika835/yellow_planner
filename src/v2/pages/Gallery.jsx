import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Lightbox from '../../site/components/Lightbox';
import { COUPLES, img } from '../../site/data';
import { GALLERY } from '../../site/pages/GalleryPage';
import { to } from '../data';
import { Consult, PageHead, SectionHead } from '../parts';

// Every wedding photo in one place, filterable by couple, opening in the lightbox.
export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null);
  const shown = useMemo(() => (filter === 'all' ? GALLERY : GALLERY.filter((p) => p.slug === filter)), [filter]);
  const current = COUPLES.find((c) => c.slug === filter);

  return (
    <>
      <PageHead
        eyebrow="Gallery"
        title="Moments we've had the joy of planning"
        photo={img('esha-kartik-wedding-9.jpg')}
        focus="center 40%"
        alt="Esha and Kartik's wedding stage dressed in white florals"
      />

      <section className="v2-section">
        <SectionHead label="Real weddings" title="From our albums" />
        <div className="v2-filters" role="tablist" aria-label="Filter photos by couple">
          <button type="button" className={filter === 'all' ? 'is-active' : ''} onClick={() => setFilter('all')}>All</button>
          {COUPLES.map((c) => (
            <button key={c.slug} type="button" className={filter === c.slug ? 'is-active' : ''} onClick={() => setFilter(c.slug)}>
              {c.names.join(' & ')}
            </button>
          ))}
        </div>
        {current && (
          <p className="v2-filters__note">
            {current.when} · {current.events} · <Link to={to(`/weddings/${current.slug}`)}>Read their story</Link>
          </p>
        )}

        <div className="v2-gallery" key={filter}>
          {shown.map((p, i) => (
            <button key={p.src} type="button" className="v2-gallery__item" onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1} from ${p.couple}'s wedding`}>
              <img src={p.src} alt={`${p.couple}'s wedding, planned by Yellow Planners`} loading="lazy" />
            </button>
          ))}
        </div>
      </section>

      <Consult />

      {open !== null && <Lightbox photos={shown.map((p) => p.src)} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}
    </>
  );
}
