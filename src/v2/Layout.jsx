import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ADDRESS, EMAIL, FACEBOOK, FLICKR, INSTAGRAM, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_NUMBER,
} from '../site/data';
import { NAV, to } from './data';

const LEFT = NAV.slice(1, 4); // About Us, Portfolio, What We Plan
const RIGHT = NAV.slice(4, 7); // Services, Gallery, Careers

// Transparent header over each page's opening photo; turns white once you scroll.
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname, hash]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const solid = scrolled || open;
  const link = (n) => (
    <NavLink key={n.to} to={n.to} end className={({ isActive }) => (isActive && !n.to.includes('#') ? 'active' : '')}>{n.label}</NavLink>
  );

  return (
    <header className={`v2-header${solid ? ' is-solid' : ''}`}>
      <div className="v2-header__bar">
        <nav className="v2-header__nav v2-header__nav--left" aria-label="Main">{LEFT.map(link)}</nav>
        <Link to={to('')} className="v2-header__logo" aria-label="Yellow Planners home">
          <img src="/images/logo-dark.png" alt="Yellow Planners" />
        </Link>
        <nav className="v2-header__nav v2-header__nav--right" aria-label="More">
          {RIGHT.map(link)}
          <Link to={to('/contact#enquire')} className="v2-btn v2-btn--gold v2-btn--sm v2-header__cta">Plan Your Wedding</Link>
        </nav>
        <button
          type="button"
          className={`v2-burger${open ? ' is-open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span /><span /><span />
        </button>
      </div>

      <div className={`v2-menu${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {NAV.map((n, i) => (
            <NavLink key={n.to} to={n.to} end={n.to === to('')} tabIndex={open ? 0 : -1} style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <Link to={to('/contact#enquire')} className="v2-btn v2-btn--gold" tabIndex={open ? 0 : -1}>Plan your wedding</Link>
        <p className="v2-menu__contact">
          <a href={`tel:${PHONE_TEL}`} tabIndex={open ? 0 : -1}>{PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`} tabIndex={open ? 0 : -1}>{EMAIL}</a>
        </p>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="v2-footer">
      <div className="v2-footer__cta">
        <p className="v2-script">Crafting moments into memories</p>
        <h2>Every detail, planned with love.</h2>
        <Link to={to('/contact#enquire')} className="v2-btn v2-btn--gold">Plan your wedding</Link>
      </div>
      <div className="v2-footer__grid">
        <div className="v2-footer__brand">
          <img src="/images/logo-dark.png" alt="Yellow Planners" loading="lazy" />
          <p>{ADDRESS}</p>
        </div>
        <div className="v2-footer__col">
          <h4>Explore</h4>
          {NAV.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
        </div>
        <div className="v2-footer__col">
          <h4>Say hello</h4>
          <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
        <div className="v2-footer__col">
          <h4>Follow</h4>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={FACEBOOK} target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href={FLICKR} target="_blank" rel="noopener noreferrer">Flickr albums</a>
        </div>
      </div>
      <div className="v2-footer__bottom">
        <span>© {new Date().getFullYear()} Yellow Planners. All rights reserved.</span>
        <span className="v2-footer__legal">
          <Link to="/terms">Terms</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/refund">Refunds</Link>
          <Link to="/cancellation">Cancellation</Link>
        </span>
      </div>
    </footer>
  );
}
