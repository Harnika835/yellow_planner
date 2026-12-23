import React, { useEffect, useRef, useState } from 'react';
import Reveal from '../../site/components/Reveal';
import { img } from '../../site/data';
import { ADD_ONS, CELEBRATION_TYPES } from '../../site/pages/ContactPage';
import { SERVICES_V2, pad2 } from '../data';
import { Consult, PageHead, SectionHead } from '../parts';

// Pinned photo on the left that changes as each service scrolls past on the right.
function StickyServices() {
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="v2-pin">
      <div className="v2-pin__media" aria-hidden="true">
        <div className="v2-pin__frame">
          {SERVICES_V2.map((s, i) => (
            <img key={s.key} src={s.photo.src} alt="" style={{ objectPosition: s.photo.focus }} className={i === active ? 'is-active' : ''} loading="lazy" />
          ))}
          <span className="v2-pin__count">{pad2(active + 1)} / {pad2(SERVICES_V2.length)}</span>
        </div>
      </div>
      <div className="v2-pin__list">
        {SERVICES_V2.map((s, i) => (
          <article
            key={s.key}
            id={s.key}
            data-i={i}
            ref={(el) => { refs.current[i] = el; }}
            className={`v2-pin__item${i === active ? ' is-active' : ''}`}
          >
            <img className="v2-pin__mobile" src={s.photo.src} alt={s.photo.alt} style={{ objectPosition: s.photo.focus }} loading="lazy" />
            <span className="v2-pin__n">{pad2(i + 1)}</span>
            <p className="v2-pin__short">{s.short}</p>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
            <ul className="v2-dash">
              {s.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <>
      <PageHead
        eyebrow="What we plan"
        title="Weddings, décor & celebrations"
        lede="One team for everything: planning, design and on-the-day coordination. Pick one service or let us handle it all."
        photo={img('meena-gagan-wedding-5.jpg')}
        alt="Temple mandap with pink and gold décor"
      />

      <StickyServices />

      <section className="v2-tint">
        <SectionHead label="Every kind of celebration" title="What we plan" />
        <div className="v2-types">
          {CELEBRATION_TYPES.map((t, i) => (
            <Reveal key={t.title} className="v2-type" delay={i * 80}>
              <span>{pad2(i + 1)}</span>
              <h3>{t.title}</h3>
              <ul className="v2-dash">
                {t.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="v2-section v2-addons">
        <SectionHead label="Add-ons available upon consultation." title="Beyond planning & décor">
          <p>Thoughtful extras that make the celebration feel complete, arranged by the same team so everything fits together.</p>
        </SectionHead>
        <ol className="v2-addons__list">
          {ADD_ONS.map((a, i) => (
            <Reveal as="li" key={a} delay={i * 50}><b>{pad2(i + 1)}</b>{a}</Reveal>
          ))}
        </ol>
      </section>

      <Consult />
    </>
  );
}
