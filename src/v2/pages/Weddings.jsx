import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Reveal from '../../site/components/Reveal';
import Lightbox from '../../site/components/Lightbox';
import { COUPLES, img } from '../../site/data';
import { pad2, to } from '../data';
import { Consult, PageHead, SectionHead, Testimonials } from '../parts';

// One couple as an editorial row: number, names, details and photo.
function CoupleRow({ c, i }) {
  return (
    <Reveal>
      <Link to={to(`/weddings/${c.slug}`)} className={`v2-row${i % 2 ? ' v2-row--flip' : ''}`}>
        <span className="v2-row__n">{pad2(i + 1)}</span>
        <div className="v2-row__text">
          <p className="v2-row__when">{c.when}</p>
          <h2>{c.names[0]} <em>&amp;</em> {c.names[1]}</h2>
          <p className="v2-row__events">{c.events}</p>
          <p className="v2-row__blurb">{c.blurb}</p>
          <span className="v2-link">See their story</span>
        </div>
        <div className="v2-row__img">
          <img src={img(c.cover)} alt={`${c.names[0]} and ${c.names[1]} at their wedding`} style={{ objectPosition: c.focus }} loading="lazy" />
        </div>
      </Link>
    </Reveal>
  );
}

export function Weddings() {
  return (
    <>
      <PageHead
        eyebrow="Real weddings"
        title="Love stories we've planned"
        lede="Every couple, every family and every celebration is different. Here are a few of the weddings we've had the joy of planning and designing. Tap a couple to see their story in photos."
        photo={img('meghna-preetham-wedding-1.jpg')}
        alt="Meghna and Preetham at their daylight garden wedding"
      />
      <section className="v2-section">
        {COUPLES.map((c, i) => <CoupleRow key={c.slug} c={c} i={i} />)}
      </section>
      <Testimonials />
      <Consult />
    </>
  );
}

export function Story() {
  const { slug } = useParams();
  const couple = COUPLES.find((c) => c.slug === slug);
  const [open, setOpen] = useState(null);
  if (!couple) return <Navigate to={to('/weddings')} replace />;

  const photos = couple.photos.map(img);
  const index = COUPLES.indexOf(couple);
  const next = COUPLES[(index + 1) % COUPLES.length];
  const name = `${couple.names[0]} & ${couple.names[1]}`;

  return (
    <>
      <PageHead
        eyebrow={couple.when}
        title={name}
        lede={couple.blurb}
        photo={img(couple.cover)}
        focus={couple.focus}
        alt={`${name} at their wedding`}
      />
      <section className="v2-section">
        <ul className="v2-tags">
          {couple.events.split(' · ').map((e) => <li key={e}>{e}</li>)}
        </ul>
        <div className="v2-gallery">
          {photos.map((p, i) => (
            <button key={p} type="button" className="v2-gallery__item" onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1} of ${name}`}>
              <img src={p} alt={`${name} at their celebration, ${i + 1} of ${photos.length}`} loading="lazy" />
            </button>
          ))}
        </div>
      </section>

      <section className="v2-section">
        <SectionHead label="Next love story" title={`${next.names[0]} & ${next.names[1]}`}>
          <Link to={to('/weddings')} className="v2-link">All weddings</Link>
        </SectionHead>
        <CoupleRow c={next} i={(index + 1) % COUPLES.length} />
      </section>

      <Consult />
      {open !== null && <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}
    </>
  );
}
