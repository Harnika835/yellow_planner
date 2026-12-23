import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import Lightbox from '../components/Lightbox';
import { PageBanner, ConsultSection } from '../components/Sections';
import { COUPLES, img } from '../data';

// Every photo from our weddings in one place, filterable by couple. Opens in the lightbox.
export const GALLERY = COUPLES.flatMap((c) =>
  c.photos.map((file) => ({ src: img(file), slug: c.slug, couple: c.names.join(' & ') })),
);

export default function GalleryPage() {
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null);
  const shown = useMemo(() => (filter === 'all' ? GALLERY : GALLERY.filter((p) => p.slug === filter)), [filter]);
  const current = COUPLES.find((c) => c.slug === filter);

  return (
    <>
      <PageBanner img={img('esha-kartik-wedding-9.jpg')} focus="center 40%" eyebrow="Gallery" title="Moments we've had the joy of planning" />

      <section className="yp-section">
        <div className="yp-filters" role="tablist" aria-label="Filter photos by couple">
          <button type="button" className={filter === 'all' ? 'is-active' : ''} onClick={() => setFilter('all')}>All</button>
          {COUPLES.map((c) => (
            <button key={c.slug} type="button" className={filter === c.slug ? 'is-active' : ''} onClick={() => setFilter(c.slug)}>
              {c.names.join(' & ')}
            </button>
          ))}
        </div>

        {current && (
          <p className="yp-filters__note">
            {current.when} · {current.events} · <Link to={`/weddings/${current.slug}`}>Read their story</Link>
          </p>
        )}

        <div className="yp-gallery" key={filter}>
          {shown.map((p, i) => (
            <Reveal key={p.src} delay={(i % 3) * 80}>
              <button type="button" className="yp-gallery__item" onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1} from ${p.couple}'s wedding`}>
                <img src={p.src} alt={`${p.couple}'s wedding, planned by Yellow Planners`} loading="lazy" />
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <ConsultSection />

      {open !== null && (
        <Lightbox photos={shown.map((p) => p.src)} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
      )}
    </>
  );
}
