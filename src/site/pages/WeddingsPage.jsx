import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { PageBanner, ConsultSection } from '../components/Sections';
import { COUPLES, TESTIMONIALS, img } from '../data';

// Gallery of wedding stories: one card per couple.
export default function WeddingsPage() {
  const [openNote, setOpenNote] = useState(null);
  return (
    <>
      <PageBanner
        img={img('meghna-preetham-wedding-1.jpg')}
        eyebrow="Real weddings"
        title="Love stories we've planned"
      />
      <section className="yp-section">
        <Reveal as="p" className="yp-lede">
          Every couple, every family and every celebration is different. Here are a few of the weddings
          we've had the joy of planning and designing. Tap a couple to see their story in photos.
        </Reveal>
        <div className="yp-couples yp-couples--grid">
          {COUPLES.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 110}>
              <Link to={`/weddings/${c.slug}`} className="yp-couple">
                <div className="yp-couple__img">
                  <img src={img(c.cover)} alt={`${c.names[0]} and ${c.names[1]}`} style={{ objectPosition: c.focus }} loading="lazy" />
                </div>
                <h3 className="yp-display-italic">{c.names[0]} + {c.names[1]}</h3>
                <p className="yp-couple__events">{c.events}</p>
                <p className="yp-couple__when">{c.when}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="yp-testimonials">
        <Reveal as="h2" className="yp-display-italic yp-testimonials__title">Client Testimonials</Reveal>
        <p className="yp-testimonials__sub">Notes our couples sent us after their celebrations, shared word for word.</p>
        <div className="yp-testimonials__grid">
          {TESTIMONIALS.map((t, i) => {
            const isOpen = openNote === i;
            return (
              <Reveal key={t.name} className={`yp-tcard${isOpen ? ' is-open' : ''}`} delay={i * 110}>
                <img src={t.photo} alt={`${t.name} at their wedding`} loading="lazy" />
                <div className="yp-tcard__body">
                  <h3 className="yp-display-italic">{t.name}</h3>
                  <span className="yp-tcard__stars" aria-label={`${t.stars} out of 5 stars`}>
                    {'★'.repeat(t.stars)}<i>{'★'.repeat(5 - t.stars)}</i>
                  </span>
                  <p className="yp-tcard__text">{t.text}</p>
                  <button type="button" className="yp-tcard__more" onClick={() => setOpenNote(isOpen ? null : i)} aria-expanded={isOpen}>
                    {isOpen ? 'Show less' : 'Read more'}
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <ConsultSection />
    </>
  );
}
