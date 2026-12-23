import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../../site/components/Reveal';
import {
  ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_NUMBER, img,
} from '../../site/data';
import { FAQS } from '../../site/pages/ContactPage';
import { SERVICES_V2, pad2, to } from '../data';
import OurWork from '../../site/components/OurWork';
import { Consult, Label, PageHead, SectionHead } from '../parts';

const OFFER_LINKS = {
  weddings: { to: to('/weddings'), label: 'Explore our work' },
  decor: { to: to('/services#decor'), label: 'See our décor' },
  celebrations: { to: to('/services#celebrations'), label: 'See celebrations' },
  destination: { to: to('/services#destination'), label: 'Destinations' },
  hospitality: { to: to('/services#hospitality'), label: 'How we host' },
  social: { to: to('/services#social'), label: 'See our events' },
};

export default function Contact() {
  // The offering in the middle of the screen is the active one: its title lights up on the left.
  const [active, setActive] = useState(0);
  const panels = useRef([]);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    panels.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const [openFaq, setOpenFaq] = useState('0-0');

  return (
    <>
      <PageHead
        crumb="Contact"
        eyebrow="13+ years · 1000+ celebrations · Hyderabad & beyond"
        title="Every celebration, planned by one team"
        lede="On the day, our team runs every ritual, vendor and timeline in real time, so your family can stay in the moment and simply enjoy it."
        photo={img('hasitha-nehal-haldi-1.jpg')}
        focus="center 40%"
        alt="Bride and groom laughing at their haldi"
      />

      <section className="v2-contactstrip">
        <a href={`tel:${PHONE_TEL}`}><span>Call</span>{PHONE_DISPLAY}</a>
        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span>Drop a text</a>
        <a href={`mailto:${EMAIL}`}><span>Email</span>{EMAIL}</a>
        <p><span>Visit</span>{ADDRESS}</p>
      </section>

      <section className="v2-section" id="offerings">
        <SectionHead label="Book your wedding" title="Offerings" />
        <div className="v2-offerscroll">
          <nav className="v2-offerscroll__nav" aria-label="Offerings">
            {SERVICES_V2.map((s, i) => (
              <button
                key={s.key}
                type="button"
                className={active === i ? 'is-active' : ''}
                onClick={() => document.getElementById(`offer-${s.key}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
              >
                <span>{pad2(i + 1)}</span>
                {s.title}
              </button>
            ))}
          </nav>
          <div className="v2-offerscroll__list">
            {SERVICES_V2.map((s, i) => (
              <article
                key={s.key}
                id={`offer-${s.key}`}
                data-i={i}
                ref={(el) => { panels.current[i] = el; }}
                className={`v2-offerpanel${active === i ? ' is-active' : ''}`}
              >
                <div className="v2-offerpanel__img">
                  <img src={s.photo.src} alt={s.photo.alt} style={{ objectPosition: s.photo.focus }} loading="lazy" />
                </div>
                <p className="v2-offerpanel__short"><b>{pad2(i + 1)}</b> {s.short}</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="v2-offer__price">
                  <span>Pricing</span>
                  <em className="v2-placeholder">[Starting price: to be added]</em>
                </p>
                <div className="v2-offer__links">
                  <Link to={OFFER_LINKS[s.key].to} className="v2-link">{OFFER_LINKS[s.key].label}</Link>
                  <a href="#enquire" className="v2-btn v2-btn--gold">Ask for a quote</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <OurWork p="v2" base="/v2" />

      <section className="v2-tint v2-statement">
        <Reveal>
          <Label>For every family that trusts us.</Label>
          <h2>13+ years. 1000+ celebrations. One team for all of them.</h2>
          <p>
            Big or small, traditional or unconventional: every celebration gets the same care, from the
            first call to the last guest leaving. Our planners, designers and on-ground crew work as one
            team, so the vision you share in the first meeting is exactly what your guests walk into.
          </p>
        </Reveal>
      </section>

      <section className="v2-section" id="faqs">
        <SectionHead label="FAQs" title="Frequently asked questions" />
        <div className="v2-faqs">
          {FAQS.map((g, gi) => (
            <div key={g.group.join(' ')} className="v2-faqs__group">
              <h3>{g.group.join(' ')}</h3>
              {g.items.map((f, fi) => {
                const id = `${gi}-${fi}`;
                const open = openFaq === id;
                return (
                  <div key={id} className={`v2-faq${open ? ' is-open' : ''}`}>
                    <button type="button" onClick={() => setOpenFaq(open ? null : id)} aria-expanded={open}>
                      <span>{f.q}</span>
                      <i aria-hidden="true" />
                    </button>
                    <div className="v2-faq__a"><p>{f.a}</p></div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <Reveal className="v2-more">
          <div>
            <h3>Have more questions?</h3>
            <p>
              Every celebration is different, and sometimes a conversation explains more than a website
              ever can. Reach out to talk about your dates, ideas and how we work.
            </p>
          </div>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="v2-btn v2-btn--gold">Drop a text</a>
        </Reveal>
      </section>

      <Consult />
    </>
  );
}
