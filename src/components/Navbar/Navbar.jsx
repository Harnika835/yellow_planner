import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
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
  const [isOpen, setIsOpen] = useState(false);

  // Home page has its own hero navbar — hide this one on /
  if (location.pathname === '/') return null;

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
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

      <ul className={`n-navbar__links ${isOpen ? 'n-navbar__links--open' : ''}`}>
        {navLinks.map((link) => (
          <li key={link.label}>
            <Link
              to={link.path}
              className={`n-navbar__link ${location.pathname === link.path ? 'n-navbar__link--active' : ''}`}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
