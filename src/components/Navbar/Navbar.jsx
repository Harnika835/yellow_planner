import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ConsultationModal from '../ConsultationModal/ConsultationModal';
import './Navbar.css';

const logoImg = '/images/logo.png';

const navLinks = [
  { label: 'Home',       path: '/' },
  { label: 'Services',   path: '/services' },
  { label: 'Portfilio',  path: '/portfolio' },
  { label: 'Concepts',   path: '/concepts' },
  { label: 'About Us',   path: '/about' },
  { label: 'Careers',    path: '/careers' },
  { label: 'Contact Us', path: '/contact' },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [showConsultation, setShowConsultation] = useState(false);

  // Home page has its own hero navbar — hide this one on /
  if (location.pathname === '/') return null;

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav className="n-navbar">
        <Link to="/" className="n-navbar__logo" onClick={closeMenu}>
          <img src={logoImg} alt="Yellow Planners" className="n-navbar__logo-img" />
          <span className="n-navbar__logo-sub">Est. 2014 &bull; Hyderabad</span>
        </Link>

        <button 
          className={`n-navbar__toggle ${isOpen ? 'n-navbar__toggle--open' : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className="n-navbar__toggle-line"></span>
          <span className="n-navbar__toggle-line"></span>
          <span className="n-navbar__toggle-line"></span>
        </button>

        {/* Desktop Links (standard list, visible on desktop, hidden on mobile) */}
        <ul className="n-navbar__links-desktop">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                to={link.path}
                className={`n-navbar__link ${location.pathname === link.path ? 'n-navbar__link--active' : ''}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile menu drawer overlay */}
        <div className={`menu-drawer ${isOpen ? 'menu-drawer--open' : ''}`}>
          <div className="menu-drawer__header">
            <div className="menu-drawer__logo" onClick={() => { closeMenu(); navigate('/'); }}>
              <img src="/images/logo-white.png" alt="Yellow Planners" className="menu-drawer__logo-img" />
              <span className="menu-drawer__logo-sub">Est. 2014 &bull; Hyderabad</span>
            </div>
            <button className="menu-drawer__close" onClick={closeMenu} aria-label="Close menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FEB051" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <ul className="menu-drawer__links">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.path}
                  className={`menu-drawer__link ${location.pathname === link.path ? 'menu-drawer__link--active' : ''}`}
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="menu-drawer__ctas">
            <a href="https://wa.me/918099551438" className="menu-drawer__btn menu-drawer__btn--wa" target="_blank" rel="noopener noreferrer">
              <img src="/images/whatsapp-logo.png" alt="" className="menu-drawer__btn-icon" />
              <span>Chat with us</span>
            </a>
            <button 
              className="menu-drawer__btn menu-drawer__btn--quote"
              onClick={() => { closeMenu(); setShowConsultation(true); }}
            >
              Get a Quote
            </button>
          </div>

          <div className="menu-drawer__footer">
            <div className="menu-drawer__footer-logo">
              <img src="/images/logo-white.png" alt="Yellow Planners" className="menu-drawer__footer-logo-img" />
              <span className="menu-drawer__footer-logo-sub">Est. 2014 &bull; Hyderabad</span>
            </div>
            <p className="menu-drawer__address">
              4th Floor, 1-64/K/2, Opposite Kakatiya Hills Arch, Kavuri Hills Phase 3, Madhapur Rd, Jubilee Hills, Hyderabad, Telangana, 500033
            </p>
            <p className="menu-drawer__motto">
              Crafting moments into memories since 2014.
            </p>
          </div>
        </div>
      </nav>

      <ConsultationModal isOpen={showConsultation} onClose={() => setShowConsultation(false)} />
    </>
  );
}
