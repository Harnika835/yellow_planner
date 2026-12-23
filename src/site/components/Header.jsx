import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MENU, HEADER_NAV, HEADER_CTA, PHONE_DISPLAY, PHONE_TEL, EMAIL, INSTAGRAM, HERO_PAGES } from '../data';

// Yellow top bar: logo, the main links and a highlighted "Plan Your Wedding" button.
// Below 1100px the links fold into the full-screen menu behind the burger.
// On the home page it starts transparent over the hero photo and turns yellow on scroll.
export default function Header() {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState(null); // which menu group is expanded
  const [scrolled, setScrolled] = useState(false);
  const overHero = HERO_PAGES.includes(pathname) && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu whenever the page changes, and lock page scroll while it is open.
  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    if (!open) setGroup(null);
  }, [open]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className={`yp-header${overHero ? ' yp-header--clear' : ''}${open ? ' yp-header--menu' : ''}`}>
        <button
          type="button"
          className={`yp-burger${open ? ' is-open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>

        <Link to="/" className="yp-header__logo" aria-label="Yellow Planners home">
          <img src={overHero ? '/images/logo-white.png' : '/images/logo-dark.png'} alt="Yellow Planners" />
        </Link>

        <nav className="yp-header__nav" aria-label="Main">
          {HEADER_NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end className={({ isActive }) => (isActive && !n.to.includes('#') ? 'is-active' : undefined)}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <Link to={HEADER_CTA.to} className="yp-header__cta">
          {HEADER_CTA.label}
        </Link>
      </header>

      <div className={`yp-menu${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <nav className="yp-menu__nav" aria-label="Main">
          {MENU.map((item, i) => {
            const delay = { transitionDelay: open ? `${100 + i * 60}ms` : '0ms' };
            const tab = open ? 0 : -1;
            if (!item.children) {
              return (
                <Link key={item.label} to={item.to} className="yp-menu__link" style={delay} tabIndex={tab}>
                  {item.label}
                </Link>
              );
            }
            const isOpen = group === item.label;
            return (
              <div key={item.label} className={`yp-menu__group${isOpen ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="yp-menu__link"
                  style={delay}
                  tabIndex={tab}
                  aria-expanded={isOpen}
                  onClick={() => setGroup(isOpen ? null : item.label)}
                >
                  {item.label}
                  <span className="yp-menu__chev" aria-hidden="true" />
                </button>
                <div className="yp-menu__sub">
                  {item.children.map((c) => (
                    <Link key={c.to} to={c.to} tabIndex={isOpen ? 0 : -1}>
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>
        <p className="yp-menu__foot">
          <a href={`tel:${PHONE_TEL}`} tabIndex={open ? 0 : -1}>{PHONE_DISPLAY}</a>
          <span>·</span>
          <a href={`mailto:${EMAIL}`} tabIndex={open ? 0 : -1}>{EMAIL}</a>
          <span>·</span>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>Instagram</a>
        </p>
      </div>
    </>
  );
}
