import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../../site/components/Reveal';
import { COUPLES, DECOR_CAROUSEL, SIGNATURES, STATS, img } from '../../site/data';
import { STEPS } from '../../site/pages/AboutPage';
import { SERVICES_V2, to } from '../data';
import { Consult, Ornament, SectionHead } from '../parts';

// Full-screen slideshow of couples. `focus` keeps faces in frame.
const SLIDES = [
  { src: img('esha-kartik-wedding-2.jpg'), focus: 'center 18%', couple: 'Esha & Kartik', alt: 'Esha and Kartik embracing on their white floral wedding stage' },
  { src: img('hasitha-nehal-wedding-5.jpg'), focus: 'center 40%', couple: 'Hasitha & Nehal', alt: 'Hasitha and Nehal in front of a carved gold wedding stage' },
  { src: img('sukhman-vaishnav-wedding-2.jpg'), focus: 'center 70%', couple: 'Sukhman & Vaishnav', alt: 'Sukhman and Vaishnav under falling rose petals' },
  { src: img('meghna-preetham-wedding-1.jpg'), focus: 'center 50%', couple: 'Meghna & Preetham', alt: 'Meghna and Preetham at their daylight garden wedding' },
];
const SLIDE_MS = 6000;

function Hero() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <section className="v2-hero">
      <div className="v2-hero__slides">
        {SLIDES.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={i === active ? s.alt : ''}
            className={i === active ? 'is-active' : ''}
            style={{ objectPosition: s.focus, transformOrigin: s.focus }}
            fetchPriority={i === 0 ? 'high' : 'auto'}
          />
        ))}
      </div>
      <div className="v2-hero__content">
        <p className="v2-hero__kicker">Luxury Wedding &amp; Event Planners · Hyderabad</p>
        <h1>Crafting Moments<br />to <em>Memories</em></h1>
        <p className="v2-hero__sub">Weddings, décor &amp; celebrations, planned with love for 13+ years.</p>
        <div className="v2-hero__actions">
          <Link to={to('/contact#enquire')} className="v2-btn v2-btn--gold">Plan your wedding</Link>
          <Link to={to('/weddings')} className="v2-btn v2-btn--white">Explore our weddings</Link>
        </div>
      </div>
      <div className="v2-hero__foot">
        <p className="v2-hero__couple">{SLIDES[active].couple}</p>
        <div className="v2-hero__dots">
          {SLIDES.map((s, i) => (
            <button key={s.src} type="button" className={i === active ? 'is-active' : ''} onClick={() => setActive(i)} aria-label={`Show ${s.couple}`} />
          ))}
        </div>
        <span className="v2-hero__scroll" aria-hidden="true">Scroll</span>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="v2-trust">
      <p className="v2-trust__title">Trusted by families across India</p>
      <dl>
        {STATS.map((s) => <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>)}
      </dl>
    </section>
  );
}

function Welcome() {
  return (
    <section className="v2-welcome">
      <Reveal className="v2-welcome__img v2-welcome__img--left">
        <img src={img('hasitha-nehal-wedding-2.jpg')} alt="A wedding ceremony planned by Yellow Planners" loading="lazy" />
      </Reveal>
      <Reveal className="v2-welcome__text" delay={100}>
        <p className="v2-script">We're</p>
        <h2>Yellow Planners!</h2>
        <Ornament />
        <p>
          For over 13 years we've planned and designed weddings and celebrations across Hyderabad and
          beyond: the mandaps, the florals, the guest lists and the timelines, so your family can simply
          enjoy the day.
        </p>
        <p>From a sunny haldi to the last pheras, one team looks after every detail, start to finish.</p>
        <Link to={to('/about')} className="v2-link">The full story</Link>
      </Reveal>
      <Reveal className="v2-welcome__img v2-welcome__img--right" delay={200}>
        <img src={img('meghna-preetham-wedding-5.jpg')} alt="A couple holding hands at their wedding" loading="lazy" />
        <p className="v2-script v2-welcome__note">every marigold, placed by hand…</p>
      </Reveal>
    </section>
  );
}

function Services() {
  return (
    <section className="v2-section v2-section--cream">
      <SectionHead label="Services" title="What we plan" />
      <div className="v2-services">
        {SERVICES_V2.map((s, i) => (
          <Reveal key={s.key} className="v2-service" delay={(i % 3) * 100}>
            <Link to={to(`/services#${s.key}`)}>
              <div className="v2-service__img">
                <img src={s.photo.src} alt={s.photo.alt} style={{ objectPosition: s.photo.focus }} loading="lazy" />
              </div>
              <p className="v2-service__short">{s.short}</p>
              <h3>{s.title}</h3>
              <p className="v2-service__text">{s.text}</p>
              <span className="v2-link">Discover</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="v2-parallax" style={{ backgroundImage: `url(${img('esha-kartik-wedding-9.jpg')})` }}>
      <Reveal className="v2-parallax__card">
        <p className="v2-script">How we plan</p>
        <h2>The Yellow Planners experience</h2>
        <Ornament />
        <p>
          The décor is only what everyone sees. The real work starts much earlier: understanding your
          families, your rituals and the feeling you want guests to carry home. By the time the wedding
          arrives, every vendor, every timeline and every small detail is already in place, so all you
          have to do is be in the moment.
        </p>
        <Link to={to('/services')} className="v2-link">How we plan</Link>
      </Reveal>
    </section>
  );
}

function Steps() {
  return (
    <section className="v2-section">
      <SectionHead label="Step by step" title="How we work" />
      <ol className="v2-steps">
        {STEPS.map((s, i) => (
          <Reveal as="li" key={s.n} className="v2-step" delay={i * 100}>
            <span className="v2-step__n">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

function LoveStories() {
  return (
    <section className="v2-section v2-section--blush">
      <SectionHead label="Real weddings" title="Weddings" />
      <div className="v2-stories">
        {COUPLES.slice(0, 3).map((c, i) => (
          <Reveal key={c.slug} delay={i * 120}>
            <Link to={to(`/weddings/${c.slug}`)} className="v2-story">
              <div className="v2-story__img">
                <img src={img(c.cover)} alt={`${c.names[0]} and ${c.names[1]} at their wedding`} style={{ objectPosition: c.focus }} loading="lazy" />
                <div className="v2-story__hover"><p>{c.blurb}</p><span>See their story</span></div>
              </div>
              <p className="v2-story__when">{c.when}</p>
              <h3>{c.names[0]} <em>&amp;</em> {c.names[1]}</h3>
              <p className="v2-story__events">{c.events}</p>
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="v2-center">
        <Link to={to('/weddings')} className="v2-btn v2-btn--outline">Enter the gallery</Link>
      </div>
    </section>
  );
}

// Endless, slowly moving ribbon of décor photos.
function DecorRibbon() {
  const items = [...DECOR_CAROUSEL, ...DECOR_CAROUSEL];
  return (
    <section className="v2-ribbon">
      <SectionHead label="Décor we've designed" title="Our signature details" />
      <div className="v2-ribbon__track">
        {items.map((d, i) => (
          <figure key={i} className="v2-ribbon__item" aria-hidden={i >= DECOR_CAROUSEL.length}>
            <img src={d.src} alt={i < DECOR_CAROUSEL.length ? d.label : ''} loading="lazy" />
            <figcaption>{d.label}</figcaption>
          </figure>
        ))}
      </div>
      <div className="v2-signatures">
        {SIGNATURES.map((s, i) => (
          <Reveal key={s.title} className="v2-signature" delay={i * 80}>
            <img src={s.src} alt={s.title} loading="lazy" />
            <h3>{s.title}</h3>
          </Reveal>
        ))}
      </div>
      <div className="v2-center">
        <Link to={to('/services#decor')} className="v2-link">View more décor</Link>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section className="v2-quote">
      <Ornament />
      <Reveal as="p">Warning: we may cry at your pheras. Every single time.</Reveal>
      <Ornament />
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Trust />
      <Welcome />
      <Services />
      <Experience />
      <Steps />
      <LoveStories />
      <DecorRibbon />
      <Quote />
      <Consult />
    </>
  );
}
