import React from 'react';
import './PolicyLayout.css';

export default function PolicyLayout({ title, subtitle, children }) {
  return (
    <div className="legal-page">
      {/* ── Hero Banner ── */}
      <section className="legal-hero">
        <span className="legal-hero__eyebrow">Yellow Planners &bull; Legal & Compliance</span>
        <h1 className="legal-hero__title">{title}</h1>
        {subtitle && <p className="legal-hero__subtitle">{subtitle}</p>}
      </section>

      {/* ── Main Document Content ── */}
      <main className="legal-container">
        <article className="legal-card">
          <div className="legal-content">
            {children}
          </div>

          {/* ── Official Contact & Grievance Section ── */}
          <div className="legal-contact-box">
            <h3>Need Clarifications or Assistance?</h3>
            <p>
              For any queries, service requests, cancellations, or refund claims regarding our services,
              please reach out to our official administrative desk:
            </p>
            <div className="legal-contact-grid">
              <div className="legal-contact-item">
                <span className="label">Brand Entity</span>
                <span className="value">Yellow Planners (Yellow Events)</span>
              </div>
              <div className="legal-contact-item">
                <span className="label">Registered Office</span>
                <span className="value">
                  4th Floor, 1-64/K/2, Opp. Kakatiya Hills Arch, Kavuri Hills Phase 3, Madhapur Rd,
                  Jubilee Hills, Hyderabad, Telangana 500033
                </span>
              </div>
              <div className="legal-contact-item">
                <span className="label">Official Email</span>
                <a href="mailto:hello@yellowplanners.in" className="value">
                  hello@yellowplanners.in
                </a>
              </div>
              <div className="legal-contact-item">
                <span className="label">Phone / WhatsApp</span>
                <a href="tel:+918099551438" className="value">
                  +91 8099551438
                </a>
              </div>
              <div className="legal-contact-item">
                <span className="label">Office Hours</span>
                <span className="value">Mon – Sat: 10:00 AM – 8:00 PM IST</span>
              </div>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
