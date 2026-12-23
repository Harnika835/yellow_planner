import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { COUPLES, img } from '../data';
import { OUR_WORK, WORK_MORE, WORK_MORE_ITEMS, WORK_TABS, workLabel } from '../ourWork';

// "Our Work: Celebrations We've Brought To Life" with Weddings / Corporate Events / More tabs.
// Weddings shows our real couples. Other tabs keep a marked placeholder until their photos are added.
// `p` is the class prefix ('yp' for V1, 'v2' for V2) and `base` the link prefix ('' or '/v2').
export default function OurWork({ p = 'yp', base = '' }) {
  const [tab, setTab] = useState('weddings');
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef(null);
  const moreItem = WORK_MORE_ITEMS.find((m) => m.key === tab);

  useEffect(() => {
    if (!moreOpen) return undefined;
    const close = (e) => { if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [moreOpen]);

  const Icon = ({ src }) => (
    <span className={`${p}-work__icon`} aria-hidden="true" style={{ WebkitMaskImage: `url(${src})`, maskImage: `url(${src})` }} />
  );

  return (
    <section className={`${p}-work`} id="our-work">
      <div className={`${p}-work__head`}>
        <p className={`${p}-work__label`}>{OUR_WORK.label}</p>
        <h2 className={`${p}-work__title`}>{OUR_WORK.title}</h2>
        <p className={`${p}-work__text`}>{OUR_WORK.text}</p>
      </div>

      <div className={`${p}-work__tabs`} role="tablist">
        {WORK_TABS.map((t) => (
          <button key={t.key} type="button" role="tab" aria-selected={tab === t.key}
            className={`${p}-work__tab${tab === t.key ? ' is-active' : ''}`} onClick={() => setTab(t.key)}>
            <span>{t.label}</span><Icon src={t.icon} />
          </button>
        ))}
        <div className={`${p}-work__more`} ref={moreRef}>
          <button type="button" aria-expanded={moreOpen}
            className={`${p}-work__tab${moreItem ? ' is-active' : ''}`} onClick={() => setMoreOpen((o) => !o)}>
            <span>{moreItem ? moreItem.label : WORK_MORE.label}</span><Icon src={moreItem ? moreItem.icon : WORK_MORE.icon} />
          </button>
          {moreOpen && (
            <div className={`${p}-work__menu`}>
              {WORK_MORE_ITEMS.map((m) => (
                <button key={m.key} type="button" onClick={() => { setTab(m.key); setMoreOpen(false); }}>
                  <span>{m.label}</span><Icon src={m.icon} />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {tab === 'weddings' ? (
        <div className={`${p}-work__cards`} key="weddings">
          {COUPLES.map((c) => (
            <Link key={c.slug} to={`${base}/weddings/${c.slug}`} className={`${p}-work__card`}>
              <img src={img(c.cover)} alt={`${c.names[0]} and ${c.names[1]} at their wedding`} style={{ objectPosition: c.focus }} loading="lazy" />
              <div className={`${p}-work__overlay`}>
                <h3>{c.names.join(' & ')}</h3>
                <p>{c.when}</p>
                <p>{c.events}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className={`${p}-work__empty`} key={tab}>
          <em className={p === 'v2' ? 'v2-placeholder' : `${p}-work__placeholder`}>
            [Photos and details for {workLabel(tab)}: to be added]
          </em>
          <p>Planning something like this? We'd love to hear about it.</p>
          <Link to={`${base}/contact#enquire`} className={p === 'v2' ? 'v2-btn v2-btn--gold' : `${p}-work__btn`}>Plan your event</Link>
        </div>
      )}
    </section>
  );
}
