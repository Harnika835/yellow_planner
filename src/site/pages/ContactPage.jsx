import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { ConsultSection } from '../components/Sections';
import OurWork from '../components/OurWork';
import { SERVICES, WHATSAPP_NUMBER, img } from '../data';

// Where each offering's "explore" link leads.
const OFFER_LINKS = {
  weddings: { to: '/weddings', label: 'Explore our work' },
  decor: { to: '/services#decor', label: 'See our décor' },
  celebrations: { to: '/services#celebrations', label: 'See celebrations' },
  destination: { to: '/services#destination', label: 'Destinations' },
  hospitality: { to: '/services#hospitality', label: 'How we host' },
  social: { to: '/services#social', label: 'See our events' },
};

// Add-ons offered on top of planning.
export const ADD_ONS = [
  'Grand bride & groom entries',
  'Invitations & stationery',
  'Photography & film partners',
  'Live music, DJs & artists',
  'Welcome hampers & return gifts',
  'Guest travel & stays',
];

// Wide framed slideshow in the "on the day" section.
const DAY_SLIDES = [
  { src: img('esha-kartik-wedding-9.jpg'), alt: 'Couple walking through their white floral wedding stage', focus: 'center 62%' },
  { src: img('esha-kartik-haldi-3.jpg'), alt: 'Couple laughing under a shower of petals', focus: 'center 35%' },
  { src: img('esha-kartik-sangeet-1.jpg'), alt: 'Couple on stage at their sangeet', focus: 'center 50%' },
  { src: img('esha-kartik-haldi-4.jpg'), alt: 'Couple embracing in front of a jasmine wall', focus: 'center 35%' },
  { src: img('esha-kartik-mehendi-1.jpg'), alt: 'Couple on a floral bench at their mehendi', focus: 'center 55%' },
];
const DAY_SLIDE_MS = 5000;

// Slides in the yellow "what we plan" band.
export const CELEBRATION_TYPES = [
  {
    title: 'Grand & traditional',
    points: [
      'Temple-style mandaps and heritage rituals',
      'Multi-day weddings with every function themed',
      'Baraat, varmala and pheras, planned to the minute',
      'Large guest lists with full hospitality',
    ],
  },
  {
    title: 'Intimate & personal',
    points: [
      'Small home weddings and poojas',
      'Garden haldis and mehendis',
      'Engagements and ring ceremonies',
      'Anniversary celebrations and vow renewals',
    ],
  },
  {
    title: 'Destination',
    points: [
      'Resort, palace and open-lawn weddings',
      'Guest travel, stays and welcome desks',
      'Local vendor teams wherever you go',
      'Goa, Udaipur and beyond',
    ],
  },
  {
    title: 'Celebrations & milestones',
    points: [
      'Sangeet nights built for the dance floor',
      'Birthdays, house-warmings and milestones',
      'Corporate galas and product launches',
      'Theme parties with custom installations',
    ],
  },
];

export const FAQS = [
  {
    group: ['FAQs', 'about', 'us'],
    items: [
      {
        q: 'How far in advance should we book?',
        a: 'For weddings, 6 to 12 months ahead gives you the widest choice of venues and dates. We also plan on shorter timelines, so just ask about your date.',
      },
      {
        q: 'Do you plan only in Hyderabad?',
        a: 'Hyderabad is home, and we also plan destination weddings across India, including Goa and Udaipur.',
      },
      {
        q: 'Do you plan only weddings?',
        a: 'No. Besides weddings and every pre-wedding function, we plan engagements, birthdays, anniversaries, house-warmings and corporate events.',
      },
      {
        q: 'Can we hire you just for décor?',
        a: 'Yes. Book us for full planning, or only for décor and design for one or more of your functions.',
      },
    ],
  },
  {
    group: ['FAQs', 'about', 'planning'],
    items: [
      {
        q: 'What happens in the free consultation?',
        a: 'A relaxed 30-minute call about your vision, budget, venues and dates. You leave with ideas, a rough timeline and answers to your questions.',
      },
      {
        q: 'How is pricing decided?',
        a: 'Every celebration is different, so we quote after understanding your guest count, functions, venue and décor. You get a clear, itemised proposal before you commit.',
      },
      {
        q: 'Will you work with our own vendors?',
        a: 'Absolutely. We can work with vendors you already trust, or recommend from our 200+ venue partners and trusted vendor network.',
      },
      {
        q: 'Who is with us on the day?',
        a: 'A dedicated Yellow Planners team is on-ground through every function, running vendors, timelines and guests so your family doesn’t have to.',
      },
    ],
  },
];

function Hero() {
  return (
    <section className="yp-inq-hero">
      <img src={img('hasitha-nehal-haldi-1.jpg')} alt="Bride and groom laughing at their haldi" />
      <div className="yp-inq-hero__text">
        <h1>Every celebration,<br />planned by<br />one team</h1>
        <p>13+ years · 1000+ celebrations · Hyderabad &amp; beyond</p>
      </div>
    </section>
  );
}

function Offerings() {
  return (
    <section className="yp-section" id="offerings">
      <Reveal as="h2" className="yp-display-italic yp-inq-title">Offerings</Reveal>
      <div className="yp-offers">
        {SERVICES.map((s, i) => (
          <Reveal key={s.key} className="yp-offer" delay={(i % 3) * 90}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <div className="yp-offer__price">
              <span>Pricing</span>
              <strong>Tailored to your celebration</strong>
            </div>
            <div className="yp-offer__links">
              <Link to={OFFER_LINKS[s.key].to} className="yp-link">{OFFER_LINKS[s.key].label}</Link>
              <a href="#enquire" className="yp-link">Ask for a quote</a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function AddOns() {
  return (
    <section className="yp-addons">
      <Reveal className="yp-addons__text">
        <h2>Beyond planning &amp; décor</h2>
        <p>
          Thoughtful extras that make the celebration feel complete, arranged by the same team so
          everything fits together.
        </p>
        <p className="yp-addons__label">Add-ons available upon consultation.</p>
        <ul>
          {ADD_ONS.map((a) => (
            <li key={a} className="yp-display-italic">{a}</li>
          ))}
        </ul>
      </Reveal>
      <Reveal className="yp-addons__img" delay={120}>
        <img src={img('esha-kartik-wedding-10.jpg')} alt="Couple walking out under sparklers" loading="lazy" />
      </Reveal>
    </section>
  );
}

function OnTheDay() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % DAY_SLIDES.length), DAY_SLIDE_MS);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <section className="yp-onday">
      <Reveal className="yp-onday__note">
        On the day, our team runs every ritual, vendor and timeline in real time, so your family can
        stay in the moment and simply enjoy it.
      </Reveal>
      <Reveal className="yp-onday__show">
        {DAY_SLIDES.map((sl, i) => (
          <img
            key={sl.src}
            src={sl.src}
            alt={sl.alt}
            loading="lazy"
            className={i === active ? 'is-active' : ''}
            style={{ objectPosition: sl.focus, transformOrigin: sl.focus }}
          />
        ))}
        <div className="yp-onday__dots">
          {DAY_SLIDES.map((sl, i) => (
            <button
              key={sl.src}
              type="button"
              className={i === active ? 'is-active' : ''}
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1}`}
            />
          ))}
        </div>
      </Reveal>
      <Reveal className="yp-onday__statement">
        <p>For every family that trusts us.</p>
        <h2>13+ years. 1000+ celebrations. One team for all of them.</h2>
        <p>
          Big or small, traditional or unconventional: every celebration gets the same care, from the
          first call to the last guest leaving. Our planners, designers and on-ground crew work as one
          team, so the vision you share in the first meeting is exactly what your guests walk into.
        </p>
      </Reveal>
    </section>
  );
}

function CelebrationBand() {
  const [i, setI] = useState(0);
  const n = CELEBRATION_TYPES.length;
  const slide = CELEBRATION_TYPES[i];
  return (
    <section className="yp-band yp-wish">
      <div className="yp-wish__nav">
        <button type="button" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous">←</button>
        <p>
          What we plan
          <br />
          {i + 1} / {n}
        </p>
        <button type="button" onClick={() => setI((i + 1) % n)} aria-label="Next">→</button>
      </div>
      <div className="yp-wish__slide" key={slide.title}>
        <h3 className="yp-display-italic">{slide.title}</h3>
        <ul>
          {slide.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faqs() {
  const [open, setOpen] = useState(null);
  return (
    <section className="yp-faqs" id="faqs">
      <Reveal as="h2" className="yp-display-italic yp-inq-title">Frequently asked questions</Reveal>
      {FAQS.map((g) => (
        <div className="yp-faqs__group" key={g.group.join(' ')}>
          <h3 className="yp-faqs__label">
            {g.group.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </h3>
          <div className="yp-faqs__items">
            {g.items.map((f) => {
              const isOpen = open === f.q;
              return (
                <div key={f.q} className={`yp-faq${isOpen ? ' is-open' : ''}`}>
                  <button type="button" onClick={() => setOpen(isOpen ? null : f.q)} aria-expanded={isOpen}>
                    <span className="yp-faq__chev" aria-hidden="true" />
                    {f.q}
                  </button>
                  {isOpen && <p>{f.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <Reveal className="yp-morequestions">
        <h2>Have more questions?</h2>
        <p>
          Every celebration is different, and sometimes a conversation explains more than a website
          ever can. Reach out to talk about your dates, ideas and how we work.
        </p>
        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="yp-link">
          Drop a text
        </a>
      </Reveal>
    </section>
  );
}

function Explore() {
  const links = [
    { to: '/weddings', title: 'Weddings', sub: 'See real love stories' },
    { to: '/services', title: 'What we plan', sub: 'Every service, in pictures' },
    { to: '/about', title: 'About us', sub: 'Why families choose us' },
  ];
  return (
    <section className="yp-explore">
      <Reveal className="yp-explore__img">
        <img src={img('hasitha-nehal-mehendi-1.jpg')} alt="Couple smiling at their mehendi" loading="lazy" />
        <p className="yp-display-italic">Explore<br />the world of<br />Yellow Planners</p>
      </Reveal>
      <Reveal className="yp-explore__panel" delay={120}>
        {links.map((l) => (
          <Link key={l.to} to={l.to}>
            <strong>{l.title}</strong>
            <em>{l.sub}</em>
          </Link>
        ))}
      </Reveal>
    </section>
  );
}

export default function ContactPage() {
  return (
    <>
      <Hero />
      <Offerings />
      <OurWork />
      <AddOns />
      <OnTheDay />
      <CelebrationBand />
      <Faqs />
      <Explore />
      <ConsultSection booking />
    </>
  );
}
