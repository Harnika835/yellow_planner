import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { SubNav, ConsultSection } from '../components/Sections';
import {
  HERO_SLIDES, SERVICES, MOSAIC, DECOR_CAROUSEL, COUPLES, SIGNATURES, STATS, img,
} from '../data';

const SLIDE_MS = 6500;

function Hero() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % HERO_SLIDES.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <section className="yp-hero">
      {HERO_SLIDES.map((s, i) => (
        <div key={s.src} className={`yp-hero__slide${i === active ? ' is-active' : ''}`}>
          {/* Every photo slowly zooms in and out; staggered so consecutive slides move differently. */}
          <img
            src={s.src}
            alt={s.alt}
            style={{ objectPosition: s.focus, transformOrigin: s.focus, animationDelay: `${-i * 7}s` }}
          />
        </div>
      ))}
      <div className="yp-hero__text">
        <h1 className="yp-hero__title">Crafting Moments to Memories</h1>
        <p className="yp-hero__sub">Luxury wedding &amp; event planners · Hyderabad</p>
      </div>
      <div className="yp-hero__dots">
        {HERO_SLIDES.map((s, i) => (
          <button
            key={s.src}
            type="button"
            className={i === active ? 'is-active' : ''}
            onClick={() => setActive(i)}
            aria-label={`Show photo ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="yp-intro">
      <Reveal className="yp-intro__text">
        <p className="yp-display-italic yp-intro__pre">We're</p>
        <h2 className="yp-display-italic yp-intro__name">Yellow Planners!</h2>
        <p>
          For over 13 years we've planned and designed weddings and celebrations across Hyderabad and
          beyond: the mandaps, the florals, the guest lists and the timelines, so your family can simply
          enjoy the day.
        </p>
        <p>
          From a sunny haldi to the last pheras, one team looks after every detail, start to finish.
        </p>
        <Link to="/about" className="yp-link">The full story</Link>
      </Reveal>

      <Reveal className="yp-intro__photo" delay={100}>
        <img src={img('hasitha-nehal-wedding-2.jpg')} alt="A wedding ceremony planned by Yellow Planners" />
        <span className="yp-script yp-intro__scribble">every marigold, placed by hand…</span>
      </Reveal>

      <Reveal className="yp-intro__badge" delay={200}>
        <div className="yp-badge">
          <img src="/images/logo-dark.png" alt="" />
        </div>
        <p className="yp-display-italic">
          Weddings, décor &amp; celebrations,<br />planned with love<br />for 13+ years.
        </p>
      </Reveal>
    </section>
  );
}

function WhatWePlan() {
  return (
    <section className="yp-section">
      <Reveal as="h2" className="yp-heading">What we plan</Reveal>
      <div className="yp-tiles">
        {SERVICES.map((s, i) => (
          <Reveal key={s.key} delay={(i % 3) * 90}>
            <Link to={`/services#${s.key}`} className="yp-tile">
              <img src={s.img} alt={s.title} loading="lazy" />
              <span className="yp-tile__label">
                <strong>{s.title}</strong>
                <em>{s.short}</em>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// Couples in their décor, crossfading slowly behind the "experience" card.
const EXPERIENCE_SLIDES = [
  { src: img('meghna-preetham-haldi-1.jpg'), alt: 'Couple dancing at their garden haldi', focus: 'center 30%' },
  { src: img('esha-kartik-haldi-1.jpg'), alt: 'Couple in yellow in front of a jasmine wall', focus: 'center 55%' },
  { src: img('esha-kartik-haldi-2.jpg'), alt: 'Couple laughing at their haldi', focus: 'center 65%' },
];

function Experience() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % EXPERIENCE_SLIDES.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <section className="yp-experience">
      <div className="yp-experience__bg">
        {EXPERIENCE_SLIDES.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            loading="lazy"
            className={i === active ? 'is-active' : ''}
            style={{ objectPosition: s.focus, transformOrigin: s.focus, animationDelay: `${-i * 7}s` }}
          />
        ))}
      </div>
      <Reveal className="yp-experience__card">
        <h2 className="yp-heading">The Yellow Planners experience</h2>
        <p>
          The décor is only what everyone sees. The real work starts much earlier: understanding your
          families, your rituals and the feeling you want guests to carry home. By the time the wedding
          arrives, every vendor, every timeline and every small detail is already in place, so all you
          have to do is be in the moment.
        </p>
        <Link to="/services" className="yp-link">How we plan</Link>
      </Reveal>
    </section>
  );
}

function StatsBand() {
  return (
    <section className="yp-band">
      <p className="yp-band__title yp-display-italic">Trusted by families across India</p>
      <div className="yp-stats">
        {STATS.map((s, i) => (
          <Reveal key={s.label} className="yp-stat" delay={i * 90}>
            <span className="yp-stat__value">{s.value}</span>
            <span className="yp-stat__label">{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Mosaic() {
  return (
    <section className="yp-section">
      <div className="yp-mosaic">
        {MOSAIC.map((m, i) => (
          <Reveal key={m.src} className={`yp-mosaic__item yp-mosaic__item--${m.size}`} delay={(i % 3) * 90}>
            <img src={m.src} alt={m.label} loading="lazy" />
            <span className="yp-mosaic__label">{m.label}</span>
          </Reveal>
        ))}
      </div>
      <div className="yp-center">
        <Link to="/weddings" className="yp-link">Explore our weddings</Link>
      </div>
      <p className="yp-script yp-note">Warning: we may cry at your pheras. Every single time.</p>
    </section>
  );
}

function QuoteBand() {
  return (
    <section className="yp-quote">
      <img src={img('esha-kartik-wedding-4.jpg')} alt="" loading="lazy" />
      <Reveal as="h2" className="yp-quote__text">Every detail,<br />planned with love.</Reveal>
    </section>
  );
}

function DecorCarousel() {
  const track = useRef(null);
  const scroll = (dir) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };
  return (
    <section className="yp-section">
      <Reveal as="h2" className="yp-heading">Décor we've designed</Reveal>
      <div className="yp-carousel" ref={track}>
        {DECOR_CAROUSEL.map((d) => (
          <figure key={d.src} className="yp-carousel__item">
            <img src={d.src} alt={d.label} loading="lazy" />
            <figcaption>{d.label}</figcaption>
          </figure>
        ))}
      </div>
      <div className="yp-carousel__controls">
        <button type="button" onClick={() => scroll(-1)} aria-label="Previous">←</button>
        <Link to="/services#decor" className="yp-link">View more décor</Link>
        <button type="button" onClick={() => scroll(1)} aria-label="Next">→</button>
      </div>
    </section>
  );
}

function WeddingStories() {
  return (
    <section className="yp-section">
      <Reveal as="h2" className="yp-heading">Weddings</Reveal>
      <div className="yp-couples">
        {COUPLES.slice(0, 3).map((c, i) => (
          <Reveal key={c.slug} delay={i * 110}>
            <Link to={`/weddings/${c.slug}`} className="yp-couple">
              <div className="yp-couple__img">
                <img src={img(c.cover)} alt={`${c.names[0]} and ${c.names[1]}`} style={{ objectPosition: c.focus }} loading="lazy" />
              </div>
              <h3 className="yp-display-italic">{c.names[0]} + {c.names[1]}</h3>
              <p className="yp-couple__events">{c.events}</p>
              <p className="yp-couple__blurb">{c.blurb}</p>
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="yp-center">
        <Link to="/weddings" className="yp-link">Enter the gallery</Link>
      </div>
    </section>
  );
}

function SignaturesBand() {
  return (
    <section className="yp-band">
      <h2 className="yp-band__title yp-display-italic">Our signature details</h2>
      <div className="yp-signatures">
        {SIGNATURES.map((s, i) => (
          <Reveal key={s.title} className="yp-signature" delay={i * 80}>
            <img src={s.src} alt={s.title} loading="lazy" />
            <span>{s.title}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <SubNav />
      <Intro />
      <WhatWePlan />
      <Experience />
      <StatsBand />
      <Mosaic />
      <QuoteBand />
      <DecorCarousel />
      <WeddingStories />
      <SignaturesBand />
      <ConsultSection />
    </>
  );
}
