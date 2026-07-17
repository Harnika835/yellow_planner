import React, { useState } from 'react';
import './ContactUs.css';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const isFormValid = formData.name.trim() !== '' &&
                      formData.phone.trim() !== '' &&
                      formData.email.trim() !== '' &&
                      formData.message.trim() !== '';
  return (
    <div className="cu-page">

      {/* ── MAIN CONTENT AREA ── */}
      <div className="cu-wrapper">

        {/* Decorative stars — sits BEHIND the card */}
        <img
          src="/images/cu-stars.png"
          alt=""
          className="cu-decor cu-decor--stars-left"
        />

        {/* Decorative ring — sits BEHIND the card on the right */}
        <img
          src="/images/cu-ring-decor.png"
          alt=""
          className="cu-decor cu-decor--ring"
        />

        {/* ── OUTER CARD ── */}
        <div className="cu-card">

          {/* ── LEFT COL ── */}
          <div className="cu-left">

            {/* Heading */}
            <h1 className="cu-heading">
              <span className="cu-heading__line1">Start Planning your</span>
              <em className="cu-heading__line2">Dream Event</em>
            </h1>

            {/* Subtitle */}
            <p className="cu-subtitle">
              Tell us your vision and we'll take it from there. No hard sell — just a conversation about your big day.
            </p>

            {/* Contact info */}
            <div className="cu-info-list">
              {/* Phone */}
              <div className="cu-info-item">
                <div className="cu-info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.59 3.47 2 2 0 0 1 3.56 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.79a16 16 0 0 0 6.29 6.29l.87-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.91 16.92z"/>
                  </svg>
                </div>
                <div className="cu-info-text">
                  <span className="cu-info-label">PHONE NUMBER</span>
                  <span className="cu-info-value">+91 – 8099551438</span>
                </div>
              </div>

              {/* Email */}
              <div className="cu-info-item">
                <div className="cu-info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div className="cu-info-text">
                  <span className="cu-info-label">EMAIL ADDRESS</span>
                  <span className="cu-info-value">hello@yellowplanners.in</span>
                </div>
              </div>

              {/* Address */}
              <div className="cu-info-item">
                <div className="cu-info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div className="cu-info-text">
                  <span className="cu-info-label">ADDRESS</span>
                  <span className="cu-info-value cu-info-value--address">
                    4th Floor, 1-64/K/2, Opposite Kakatiya Hills Arch, Kavuri Hills Phase 3, Madhapur Rd, Jubilee Hills, Hyderabad, Telangana, 500033
                  </span>
                  <div className="cu-tags">
                    {['Hyderabad', 'Mumbai', 'Udaipur', 'Goa'].map(city => (
                      <span className="cu-tag" key={city}>{city}</span>
                    ))}
                    <span className="cu-tag">+Desinations</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* ── RIGHT FORM CARD ── */}
          <div className="cu-form-card">

            <div className="cu-form-fields">
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="cu-input"
                type="text"
                placeholder="Enter Your Name"
              />
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="cu-input"
                type="tel"
                placeholder="Phone Number"
              />
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="cu-input"
                type="email"
                placeholder="Email Address"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="cu-textarea"
                placeholder="Your Message"
                rows={5}
              />
            </div>

            <div className="cu-form-bottom">
              <button className="cu-submit" disabled={!isFormValid}>
                SEND MY ENQUIRY →
              </button>
              <p className="cu-note">We reply within 24 hours. No spam, ever.</p>
            </div>

            {/* Logo watermark at bottom */}
            <img
              src="/images/logo.png"
              alt="Yellow Planners"
              className="cu-form-logo"
            />

          </div>
        </div>

        {/* ── STATS PILL ── */}
        <div className="cu-stats-pill">
          1000+ Events &nbsp;|&nbsp; 11+ Years &nbsp;|&nbsp; Trusted by Families &amp; Brands
        </div>

        {/* ── SKYLINE DECORATION ── */}
        <div className="cu-skyline-wrap">
          <div
            className="cu-skyline"
            style={{
              WebkitMaskImage: "url('/images/cu-skyline.png')",
              maskImage: "url('/images/cu-skyline.png')",
            }}
          />
        </div>

      </div>
    </div>
  );
}