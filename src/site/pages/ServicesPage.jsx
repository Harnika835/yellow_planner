import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { PageBanner, ConsultSection } from '../components/Sections';
import { SERVICES, img } from '../data';

// "What we plan": one alternating image + text row per service.
export default function ServicesPage() {
  const { hash } = useLocation();

  // Scroll to a service when arriving via a link like /services#decor.
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }, [hash]);

  return (
    <>
      <PageBanner img={img('meena-gagan-wedding-4.jpg')} eyebrow="What we plan" title="Weddings, décor & celebrations" />
      <section className="yp-section">
        <Reveal as="p" className="yp-lede">
          One team for everything: planning, design and on-the-day coordination. Pick one service or
          let us handle it all.
        </Reveal>
        {SERVICES.map((s, i) => (
          <Reveal key={s.key} className={`yp-service${i % 2 ? ' yp-service--flip' : ''}`}>
            <div className="yp-service__img" id={s.key}>
              <img src={s.img} alt={s.title} loading="lazy" />
            </div>
            <div className="yp-service__text">
              <p className="yp-service__short">{s.short}</p>
              <h2 className="yp-display-italic">{s.title}</h2>
              <p>{s.text}</p>
              <ul>
                {s.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </section>
      <ConsultSection />
    </>
  );
}
