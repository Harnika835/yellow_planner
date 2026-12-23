import React from 'react';
import { Link } from 'react-router-dom';
import { NAV, PHONE_DISPLAY, PHONE_TEL, EMAIL, ADDRESS, INSTAGRAM, FACEBOOK, FLICKR } from '../data';

export default function Footer() {
  return (
    <footer className="yp-footer">
      <div className="yp-footer__top">
        <div className="yp-footer__brand">
          <img src="/images/logo-dark.png" alt="Yellow Planners" />
          <p className="yp-script">Crafting moments into memories</p>
        </div>

        <div className="yp-footer__col">
          <h4>Explore</h4>
          {NAV.map((n) => (
            <Link key={n.to} to={n.to}>{n.label}</Link>
          ))}
        </div>

        <div className="yp-footer__col">
          <h4>Say hello</h4>
          <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <span className="yp-footer__address">{ADDRESS}</span>
        </div>

        <div className="yp-footer__col">
          <h4>Follow</h4>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={FACEBOOK} target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href={FLICKR} target="_blank" rel="noopener noreferrer">Flickr albums</a>
        </div>
      </div>

      <div className="yp-footer__bottom">
        <span>© {new Date().getFullYear()} Yellow Planners. All rights reserved.</span>
        <span className="yp-footer__legal">
          <Link to="/terms">Terms</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/refund">Refunds</Link>
          <Link to="/cancellation">Cancellation</Link>
        </span>
      </div>
    </footer>
  );
}
