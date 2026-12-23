import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Reveal from '../components/Reveal';
import Lightbox from '../components/Lightbox';
import { PageBanner, ConsultSection } from '../components/Sections';
import { COUPLES, img } from '../data';

// One couple's story: banner, short intro and a photo grid that opens a full-screen viewer.
export default function WeddingStoryPage() {
  const { slug } = useParams();
  const couple = COUPLES.find((c) => c.slug === slug);
  const [open, setOpen] = useState(null);

  if (!couple) return <Navigate to="/weddings" replace />;

  const photos = couple.photos.map(img);
  const others = COUPLES.filter((c) => c.slug !== slug).slice(0, 3);

  return (
    <>
      <PageBanner
        img={img(couple.cover)}
        focus={couple.focus}
        eyebrow={couple.events}
        title={`${couple.names[0]} + ${couple.names[1]}`}
      />
      <section className="yp-section">
        <Reveal className="yp-story__intro">
          <p className="yp-couple__when">{couple.when}</p>
          <p className="yp-lede">{couple.blurb}</p>
        </Reveal>

        <div className="yp-gallery">
          {photos.map((p, i) => (
            <Reveal key={p} delay={(i % 3) * 80}>
              <button type="button" className="yp-gallery__item" onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1}`}>
                <img src={p} alt="" loading="lazy" />
              </button>
            </Reveal>
          ))}
        </div>

        <div className="yp-center">
          <Link to="/weddings" className="yp-link">All weddings</Link>
        </div>
      </section>

      <section className="yp-section yp-section--tight">
        <h2 className="yp-heading">More love stories</h2>
        <div className="yp-couples">
          {others.map((c) => (
            <Link key={c.slug} to={`/weddings/${c.slug}`} className="yp-couple">
              <div className="yp-couple__img">
                <img src={img(c.cover)} alt={`${c.names[0]} and ${c.names[1]}`} style={{ objectPosition: c.focus }} loading="lazy" />
              </div>
              <h3 className="yp-display-italic">{c.names[0]} + {c.names[1]}</h3>
              <p className="yp-couple__events">{c.events}</p>
            </Link>
          ))}
        </div>
      </section>

      <ConsultSection />

      {open !== null && (
        <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
      )}
    </>
  );
}
