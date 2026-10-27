import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const RoundedStar = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
      fill="#FCA83C" stroke="#FCA83C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    />
  </svg>
);

const services = [
  'Weddings & Celebrations',
  'Corporate Events & Galas',
  'Social Celebrations',
  'Destination Weddings',
  'Decor & Styling only',
  'Stationary & Favour',
];

const company = [
  { label: 'About Us',  path: '/about' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Blogs',     path: '/blogs' },
  { label: 'Careers',   path: '/careers' },
];

export default function Footer() {
  return (
    <footer className="f-footer">

      {/* ── MAIN ROW ── */}
      <div className="f-footer__main">

        {/* ── Col 1: Brand ── */}
        <div className="f-footer__brand">
          <div className="f-footer__logo-wrap">
            <img
              src="/images/logo-white.png"
              alt="Yellow Planners"
              className="f-footer__logo"
            />
            <span className="f-footer__logo-sub">Est. 2014 &bull; Hyderabad</span>
          </div>

          <p className="f-footer__address">
            4th Floor, 1-64/K/2, Opposite Kakatiya Hills Arch, Kavuri Hills Phase 3,
            Madhapur Rd, Jubilee Hills, Hyderabad, Telangana, 500033
          </p>

          <p className="f-footer__tagline">
            Crafting moments into memories since 2014.
          </p>

          {/* Award badges */}
          <div className="f-footer__badges">
            <span className="f-footer__badge">WedMeGood Top Planner 2024</span>
            <div className="f-footer__badges-row2">
              <span className="f-footer__badge">4.9 <RoundedStar size={14} /> Google</span>
              <span className="f-footer__badge">850+ Events</span>
            </div>
          </div>
        </div>

        {/* ── Col 2: Services ── */}
        <div className="f-footer__col f-footer__col--services">
          <span className="f-footer__col-heading">SERVICES</span>
          <ul className="f-footer__list">
            {services.map(s => (
              <li key={s}>
                <Link to="/services" className="f-footer__link">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Col 3: Company ── */}
        <div className="f-footer__col f-footer__col--company">
          <span className="f-footer__col-heading">COMPANY</span>
          <ul className="f-footer__list">
            {company.map(c => (
              <li key={c.label}>
                <Link to={c.path} className="f-footer__link">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Col 4: Quick Contact ── */}
        <div className="f-footer__col f-footer__col--contact">
          <span className="f-footer__col-heading">QUICK CONTACT</span>
          <a href="tel:+91987654321" className="f-footer__contact-row">
            <svg
              className="f-footer__phone-icon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-label="Phone"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.59 3.47 2 2 0 0 1 3.56 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.79a16 16 0 0 0 6.29 6.29l.87-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.91 16.92z" />
            </svg>
            <span className="f-footer__link">+91-987654321</span>
          </a>

          <span className="f-footer__col-heading f-footer__col-heading--mt">
            OFFICE HOURS
          </span>
          <span className="f-footer__link">Mon – Sat: 10 Am to 8 Pm</span>
        </div>

      </div>

      {/* ── DIVIDER ── */}
      <div className="f-footer__divider" />

      {/* ── BOTTOM BAR ── */}
      <div className="f-footer__bottom">
        <span className="f-footer__copy">
          © 2025 Yellow Events. Made with 💛 in Hyderabad.
        </span>
        <div className="f-footer__legal">
          <Link to="/terms-and-conditions" className="f-footer__legal-link">Terms & Conditions</Link>
          <Link to="/privacy-policy" className="f-footer__legal-link">Privacy Policy</Link>
          <Link to="/refund" className="f-footer__legal-link">Refund Policy</Link>
          <Link to="/cancellation" className="f-footer__legal-link">Cancellation Policy</Link>
        </div>
      </div>

    </footer>
  );
}
