import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import EnquiryForm from './EnquiryForm';
import { PHONE_DISPLAY, PHONE_TEL, EMAIL, ADDRESS, WHATSAPP_NUMBER } from '../data';

// Row of underlined, all-caps category links with a solid "Plan your wedding" button.
export function SubNav() {
  const links = [
    { label: 'Weddings', to: '/weddings' },
    { label: 'Décor & Design', to: '/services#decor' },
    { label: 'Haldi · Mehendi · Sangeet', to: '/services#celebrations' },
    { label: 'Destinations', to: '/services#destination' },
    { label: 'About Us', to: '/about' },
  ];
  return (
    <nav className="yp-subnav" aria-label="Explore">
      {links.map((l) => (
        <Link key={l.label} to={l.to} className="yp-link">{l.label}</Link>
      ))}
      <Link to="/contact" className="yp-btn yp-btn--yellow">Plan your wedding</Link>
    </nav>
  );
}

// Simple banner for inner pages: photo, eyebrow and italic title.
export function PageBanner({ img, focus = 'center', eyebrow, title }) {
  return (
    <section className="yp-banner">
      <img src={img} alt="" style={{ objectPosition: focus }} />
      <div className="yp-banner__text">
        {eyebrow && <p className="yp-banner__eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
      </div>
    </section>
  );
}

// "Let's begin with a conversation": what the free call covers, contact details and the form.
// With `booking`, the form starts with a calendar to pick a time for the call.
export function ConsultSection({ booking = false }) {
  return (
    <section className={`yp-consult${booking ? ' yp-consult--booking' : ''}`} id="enquire">
      <Reveal className="yp-consult__info">
        <p className="yp-consult__lead">Your free 30-minute consultation includes:</p>
        <ul className="yp-consult__list">
          <li>Ideas and a mood for your wedding vision</li>
          <li>Venue and décor suggestions within your budget</li>
          <li>A planning timeline from today to your big day</li>
          <li>Answers to every wedding question you have</li>
        </ul>
        <p className="yp-consult__note">Prefer to talk right away? Call or WhatsApp us:</p>
        <div className="yp-consult__contacts">
          <a href={`tel:${PHONE_TEL}`} className="yp-link">{PHONE_DISPLAY}</a>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="yp-link">WhatsApp</a>
          <a href={`mailto:${EMAIL}`} className="yp-link">{EMAIL}</a>
        </div>
        <p className="yp-consult__address">{ADDRESS}</p>
      </Reveal>

      <Reveal className="yp-consult__form" delay={120}>
        <h2 className="yp-display-italic">Let's begin with a conversation</h2>
        <p className="yp-consult__meta">
          <span>◷ 30 minutes</span>
          <span>☏ Phone or video call</span>
        </p>
        <p className="yp-consult__intro">
          {booking
            ? 'Pick a time for your free call, share a few details, and we\'ll be in touch to help bring it to life.'
            : 'Share a few details about your celebration and we\'ll get in touch to help bring it to life.'}
        </p>
        <EnquiryForm withSlots={booking} />
      </Reveal>
    </section>
  );
}
