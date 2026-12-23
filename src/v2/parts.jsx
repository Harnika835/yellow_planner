import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../site/components/Reveal';
import {
  ADDRESS, EMAIL, EVENT_TYPES, PHONE_DISPLAY, PHONE_TEL, TESTIMONIALS, WHATSAPP_NUMBER,
} from '../site/data';
import { to } from './data';

// Small uppercase label. `n` is kept for older call sites and shown as a soft number.
export function Label({ n, children }) {
  return (
    <p className="v2-label">
      {n && <b>{n}</b>}
      {children}
    </p>
  );
}

// Thin gold line with a small diamond in the middle.
export function Ornament() {
  return <span className="v2-ornament" aria-hidden="true"><i /></span>;
}

// Opening photo of every inner page, with a centred title over a soft warm wash.
export function PageHead({ eyebrow, crumb, title, lede, photo, focus = 'center', alt = '' }) {
  return (
    <section className="v2-pagehead">
      <img src={photo} alt={alt} style={{ objectPosition: focus }} />
      <div className="v2-pagehead__text">
        <p className="v2-pagehead__crumb"><Link to={to('')}>Home</Link> <span>/</span> {crumb || eyebrow}</p>
        {crumb && eyebrow && <p className="v2-pagehead__kicker">{eyebrow}</p>}
        <h1>{title}</h1>
        {lede && <p className="v2-pagehead__lede">{lede}</p>}
      </div>
      <span className="v2-pagehead__scroll" aria-hidden="true">Scroll</span>
    </section>
  );
}

// Centred section heading: script kicker, serif title, ornament and optional text.
export function SectionHead({ label, title, children, left = false }) {
  return (
    <Reveal className={`v2-sechead${left ? ' v2-sechead--left' : ''}`}>
      {label && <p className="v2-script">{label}</p>}
      <h2>{title}</h2>
      <Ornament />
      {children}
    </Reveal>
  );
}

// Enquiry form: opens WhatsApp with the details typed out for the Yellow Planners number.
function EnquiryForm() {
  const [form, setForm] = useState({ name: '', phone: '', type: EVENT_TYPES[0], date: '', guests: '', city: '', message: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError('Please tell us your name.');
    if (form.phone.replace(/\D/g, '').length < 10) return setError('Please enter a valid phone number.');
    setError('');
    const details = [
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Event: ${form.type}`,
      form.date ? `Event date: ${form.date}` : null,
      form.guests.trim() ? `Guests: ${form.guests.trim()}` : null,
      form.city.trim() ? `City / venue: ${form.city.trim()}` : null,
      form.message.trim() ? `Notes: ${form.message.trim()}` : null,
    ].filter(Boolean);
    const text = ['Hi Yellow Planners! I would like to plan an event.', '', ...details].join('\n');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <form className="v2-form" onSubmit={submit} noValidate>
      <label><span>Your name *</span><input value={form.name} onChange={set('name')} autoComplete="name" /></label>
      <label><span>Phone *</span><input value={form.phone} onChange={set('phone')} type="tel" autoComplete="tel" /></label>
      <label>
        <span>Occasion</span>
        <select value={form.type} onChange={set('type')}>
          {EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label><span>Event date</span><input value={form.date} onChange={set('date')} type="date" /></label>
      <label><span>Approx. guests</span><input value={form.guests} onChange={set('guests')} inputMode="numeric" /></label>
      <label><span>City / venue</span><input value={form.city} onChange={set('city')} /></label>
      <label className="v2-form__wide">
        <span>Tell us about your celebration</span>
        <textarea rows={4} value={form.message} onChange={set('message')} />
      </label>
      {error && <p className="v2-form__error v2-form__wide">{error}</p>}
      {sent && <p className="v2-form__ok v2-form__wide">WhatsApp has opened with your details. Just press send and we'll reply shortly.</p>}
      <button type="submit" className="v2-btn v2-btn--gold v2-form__wide">Send on WhatsApp</button>
    </form>
  );
}

// "Let's begin with a conversation": consultation details beside the enquiry form card.
export function Consult() {
  return (
    <section className="v2-consult" id="enquire">
      <Reveal className="v2-consult__info">
        <p className="v2-script">◷ 30 minutes · ☏ Phone or video call</p>
        <h2>Let's begin with a conversation</h2>
        <Ornament />
        <p>Share a few details about your celebration and we'll get in touch to help bring it to life.</p>
        <p className="v2-consult__lead">Your free 30-minute consultation includes:</p>
        <ul className="v2-ticks">
          <li>Ideas and a mood for your wedding vision</li>
          <li>Venue and décor suggestions within your budget</li>
          <li>A planning timeline from today to your big day</li>
          <li>Answers to every wedding question you have</li>
        </ul>
        <p className="v2-consult__note">Prefer to talk right away? Call or WhatsApp us:</p>
        <div className="v2-consult__contacts">
          <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
        <p className="v2-consult__address">{ADDRESS}</p>
      </Reveal>
      <Reveal className="v2-consult__card" delay={120}>
        <EnquiryForm />
      </Reveal>
    </section>
  );
}

// Client testimonials: the couples' own notes, shown in full on "Read the full note".
export function Testimonials() {
  const [open, setOpen] = useState(null);
  return (
    <section className="v2-section v2-section--blush v2-testimonials">
      <SectionHead label="Kind words" title="Client Testimonials">
        <p>Notes our couples sent us after their celebrations, shared word for word.</p>
      </SectionHead>
      <div className="v2-quotes">
        {TESTIMONIALS.map((t, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={t.name} className={`v2-quotecard${isOpen ? ' is-open' : ''}`} delay={i * 120}>
              <img src={t.photo} alt={`${t.name} at their wedding`} loading="lazy" />
              <span className="v2-quotecard__stars" aria-label={`${t.stars} out of 5 stars`}>
                {'★'.repeat(t.stars)}<i>{'★'.repeat(5 - t.stars)}</i>
              </span>
              <p className="v2-quotecard__text">{t.text}</p>
              <button type="button" className="v2-quotecard__more" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
                {isOpen ? 'Show less' : 'Read the full note'}
              </button>
              <h3>{t.name}</h3>
              <Link to={to(`/weddings/${t.slug}`)} className="v2-link">See their wedding</Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
