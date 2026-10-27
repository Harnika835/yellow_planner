import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ConsultationModal from '../ConsultationModal/ConsultationModal';
import '../ConsultationModal/ConsultationModal.css';
import TestimonialModal from '../TestimonialModal/TestimonialModal';
import './Home.css';

const YEARS = [2026, 2027];
const MONTHS = [
  { key: 'Jan', num: 0 }, { key: 'Feb', num: 1 }, { key: 'Mar', num: 2 },
  { key: 'Apr', num: 3 }, { key: 'May', num: 4 }, { key: 'Jun', num: 5 },
  { key: 'Jul', num: 6 }, { key: 'Aug', num: 7 }, { key: 'Sep', num: 8 },
  { key: 'Oct', num: 9 }, { key: 'Nov', num: 10 }, { key: 'Dec', num: 11 },
];

const today = new Date();
const isMonthDisabled = (year, monthNum) =>
  year < today.getFullYear() ||
  (year === today.getFullYear() && monthNum < today.getMonth());

const RoundedStar = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
      fill="#FCA83C"
      stroke="#FCA83C"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const logoImg = '/images/logo.png';
const heroImg = '/images/hero.png';

const slides = [
  { name: 'Kiara & Sid', location: 'HYD', date: "Apr' 2025", image: heroImg },
  { name: 'Rahul & Priya', location: 'MUM', date: "Mar' 2025", image: heroImg },
  { name: 'Arjun & Meera', location: 'DEL', date: "Feb' 2025", image: heroImg },
];

const EVENT_TYPES = [
  'Weddings & Celebrations',
  'Corporate Events & Galas',
  'Social Celebrations',
  'Destination Weddings',
  'Decor & Styling Only',
  'Stationery & Favours',
];

const STATS = [
  { icon: '/images/icon-events.png', number: '1200+', label: 'Events Done' },
  { icon: '/images/icon-clients.png', number: '2000+', label: 'Happy Clients' },
  { icon: '/images/icon-venue.png', number: '200+', label: 'Venue Partners' },
  { icon: '/images/icon-rating.png', number: '4.9/5', label: 'Rating' },
  { icon: '/images/icon-vendors.png', number: '300+', label: 'Vendors' },
];

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Portfilio', path: '/portfolio' },
  { label: 'Concepts', path: '/concepts' },
  { label: 'About Us', path: '/about' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact Us', path: '/contact' },
];

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeSlide, setActiveSlide] = useState(0);
  const [showConsultation, setShowConsultation] = useState(false);
  const [isQuickQuoteMode, setIsQuickQuoteMode] = useState(false);
  const [quoteTitle, setQuoteTitle] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activePlanCard, setActivePlanCard] = useState(null);

  return (
    <div className="h-page">
      {/* ── SECTION 1: HERO ── */}
      <section className="h-hero">
        <div className="h-hero__bg">
          <img
            src={slides[activeSlide].image}
            alt="hero"
            className="h-hero__img"
          />

          {/* Navbar overlaid on hero */}
          <nav className={`h-navbar ${isMenuOpen ? 'h-navbar--open' : ''}`}>
            <div className="h-navbar__logo" onClick={() => { setIsMenuOpen(false); navigate('/'); }}>
              <img src={logoImg} alt="Yellow Planners" className="h-navbar__logo-img" />
              <span className="h-navbar__logo-sub">Est. 2014 &bull; Hyderabad</span>
            </div>

            <button
              className={`h-navbar__toggle ${isMenuOpen ? 'h-navbar__toggle--open' : ''}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className="h-navbar__toggle-line"></span>
              <span className="h-navbar__toggle-line"></span>
              <span className="h-navbar__toggle-line"></span>
            </button>

            {/* Desktop-only links */}
            <ul className="h-navbar__links">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <span
                    className={`h-navbar__link ${link.path === '/' ? 'h-navbar__link--active' : ''}`}
                    onClick={() => { setIsMenuOpen(false); navigate(link.path); }}
                  >
                    {link.label}
                  </span>
                </li>
              ))}
            </ul>

            {/* Mobile menu drawer overlay */}
            <div className={`menu-drawer ${isMenuOpen ? 'menu-drawer--open' : ''}`}>
              <div className="menu-drawer__header">
                <div className="menu-drawer__logo" onClick={() => { setIsMenuOpen(false); navigate('/'); }}>
                  <img src="/images/logo-white.png" alt="Yellow Planners" className="menu-drawer__logo-img" />
                  <span className="menu-drawer__logo-sub">Est. 2014 &bull; Hyderabad</span>
                </div>
                <button className="menu-drawer__close" onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FEB051" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              <ul className="menu-drawer__links">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <span
                      className={`menu-drawer__link ${location.pathname === link.path ? 'menu-drawer__link--active' : ''}`}
                      onClick={() => { setIsMenuOpen(false); navigate(link.path); }}
                    >
                      {link.label}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="menu-drawer__ctas">
                <a href="https://wa.me/91987654321" className="menu-drawer__btn menu-drawer__btn--wa" target="_blank" rel="noopener noreferrer">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  <span>Chat with us</span>
                </a>
                <button
                  className="menu-drawer__btn menu-drawer__btn--quote"
                  onClick={() => { setIsMenuOpen(false); setShowConsultation(true); }}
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

          {/* Slide info — bottom right */}
          <div className="h-hero__slide-info">
            <div className="h-hero__slide-meta">
              <span className="h-hero__slide-name">{slides[activeSlide].name}</span>
              <div className="h-hero__slide-tags">
                <span className="h-hero__tag">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {slides[activeSlide].location}
                </span>
                <span className="h-hero__tag">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {slides[activeSlide].date}
                </span>
              </div>
            </div>
            <div className="h-hero__dots">
              {slides.map((_, i) => (
                <button
                  key={i}
                  className={`h-hero__dot ${i === activeSlide ? 'h-hero__dot--active' : ''}`}
                  onClick={() => setActiveSlide(i)}
                />
              ))}
            </div>
          </div>

          {/* Bottom: tagline + CTA */}
          <div className="h-hero__bottom">
            <p className="h-hero__tagline">Crafting Moments to Memories</p>
            <button className="h-hero__cta" onClick={() => { setIsQuickQuoteMode(false); setShowConsultation(true); }}>PLAN YOUR EVENT »</button>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: STATS BAR ── */}
      <div className="h-stats-container">
        <div
          className="h-stats__rings-left"
          style={{ WebkitMaskImage: "url('/images/circularrings.png')", maskImage: "url('/images/circularrings.png')" }}
        />
        <div
          className="h-stats__rings-right"
          style={{ WebkitMaskImage: "url('/images/circularrings.png')", maskImage: "url('/images/circularrings.png')" }}
        />
        <section className="h-stats">
          <div className="h-stats__row">
            {/* rendered 4x back-to-back (not just 2x) so there's always enough
                duplicated content off-screen to fill wide viewports without
                the strip running out mid-loop */}
            {Array.from({ length: 4 }, () => STATS).flat().map((stat, i) => (
              <div className="h-stats__card-wrapper" key={i} aria-hidden={i >= STATS.length}>
                <div className="h-stats__card">
                  <img src={stat.icon} alt="" className="h-stats__icon" />
                  <div className="h-stats__text">
                    <span className="h-stats__number">{stat.number}</span>
                    <span className="h-stats__label">{stat.label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Decorative circular rings — top left, between section 2 and 3 */}
      <div
        className="h-glimpses__rings"
        style={{ WebkitMaskImage: "url('/images/circularrings.png')", maskImage: "url('/images/circularrings.png')" }}
      />

      {/* ── SECTIONS 3 + 4 WRAPPER: allows decorations to bleed across the boundary ── */}
      <div className="h-sections-3-4-wrapper">
        {/* ── SECTION 3: GLIMPSES ── */}
        <section className="h-glimpses">

          {/* Decorative: top-left rotated flower */}
          <img src="/images/flower-top.png" alt="" className="h-glimpses__flower-top" />

          {/* Decorative: bottom-right mirrored flower */}
          <div className="h-glimpses__flower-right" style={{ WebkitMaskImage: "url('/images/flower-top.png')", maskImage: "url('/images/flower-top.png')" }} />

          {/* Decorative: bottom flower */}
          <img src="/images/flower-bottom.png" alt="" className="h-glimpses__flower-bottom" />

          {/* Decorative: small ornament beside last card */}
          <img src="/images/flower-center.png" alt="" className="h-glimpses__flower-side" />
          {/* Decorative: small ornament centered at bottom */}
          <img src="/images/flower-center.png" alt="" className="h-glimpses__flower-side-center" />

          {/* Title */}
          <h2 className="h-glimpses__title">Glimpses of Recently Executed Events</h2>

          {/* Heart decor — below last card */}
          <img src="/images/heart-decor.png" alt="" className="h-glimpses__heart" />

          {/* Staggered cards row */}
          <div className="h-glimpses__row">
            {[
              { img: '/images/glimpse-1.jpg', name: 'Samyuktha & Vedh', location: 'Hyderabad', textTop: false },
              { img: '/images/glimpse-2.jpg', name: 'Harshi & Madhav', location: 'Udaipur', textTop: true },
              { img: '/images/glimpse-3.jpg', name: 'Harshi & Madhav', location: 'Udaipur', textTop: false },
              { img: '/images/glimpse-4.jpg', name: 'Harshi & Madhav', location: 'Udaipur', textTop: false },
              { img: '/images/glimpse-5.jpg', name: 'Harshi & Madhav', location: 'Udaipur', textTop: false },
            ].map((card, i) => (
              <div
                className={`h-glimpses__card ${i % 2 === 0 ? 'h-glimpses__card--down' : 'h-glimpses__card--up'}`}
                key={i}
              >
                <img src={card.img} alt={card.name} className="h-glimpses__card-img" />
                <div className={`h-glimpses__card-info ${card.textTop ? 'h-glimpses__card-info--top' : ''}`}>
                  <span className="h-glimpses__card-name">{card.name}</span>
                  <span className="h-glimpses__card-location">
                    <svg width="10" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {card.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── SECTION 4: JOURNEY ── */}
        <JourneySection
          onBookConsultation={(customTitle) => {
            setIsQuickQuoteMode(true);
            setQuoteTitle(customTitle || '');
            setShowConsultation(true);
          }}
        />

      </div>{/* end h-sections-3-4-wrapper */}

      <ConsultationModal
        isOpen={showConsultation}
        onClose={() => { setShowConsultation(false); setQuoteTitle(''); }}
        isFullPage={!isQuickQuoteMode}
        isQuickQuote={isQuickQuoteMode}
        quoteTitle={quoteTitle}
      />
    </div>
  );
}

function JourneySection({ onBookConsultation }) {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [activePlanCard, setActivePlanCard] = useState(null);
  const stepRefs = [useRef(null), useRef(null), useRef(null)];
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const lastActiveStepRef = useRef(0);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  // Approx Date selection dropdown state
  const [monthYearOpen, setMonthYearOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState(2026);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const calendarRef = useRef(null);

  // Close calendar popover on click outside
  useEffect(() => {
    function handleOutsideClick(event) {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setMonthYearOpen(false);
      }
    }
    if (monthYearOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [monthYearOpen]);

  // Event Type selection dropdown state
  const [eventType, setEventType] = useState('');
  const [eventTypeOpen, setEventTypeOpen] = useState(false);
  const eventTypeRef = useRef(null);

  // Close event type popover on click outside
  useEffect(() => {
    function handleOutsideClick(event) {
      if (eventTypeRef.current && !eventTypeRef.current.contains(event.target)) {
        setEventTypeOpen(false);
      }
    }
    if (eventTypeOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [eventTypeOpen]);

  // "Let's Connect" enquiry form state
  const [connectName, setConnectName] = useState('');
  const [connectPhone, setConnectPhone] = useState('');
  const [connectEmail, setConnectEmail] = useState('');
  const [connectVision, setConnectVision] = useState('');
  const isConnectFormComplete =
    connectName.trim() !== '' &&
    connectPhone.trim() !== '' &&
    connectEmail.trim() !== '' &&
    eventType !== '' &&
    selectedMonth !== null &&
    connectVision.trim() !== '';

  const steps = [
    {
      title: 'Share Your Vision',
      desc: 'Tell us your date, budget, and the feeling you want your guests to carry home. One call is all it takes.',
      img: '/images/journey-step1.png',
    },
    {
      title: 'We Plan It All',
      desc: 'Our team crafts every detail — from décor to catering — so you can be fully present.',
      img: '/images/journey-step2.png',
    },
    {
      title: 'Relive the Magic',
      desc: 'Watch your vision come alive and carry the memories home forever.',
      img: '/images/journey-step3.png',
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const isMobile = window.innerWidth <= 768;
      if (isMobile) {
        if (!sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        const viewH = window.innerHeight;
        const scrolled = viewH - rect.top;
        const total = rect.height + viewH;
        const pct = scrolled / total;

        let next = 0;
        if (pct >= 0.65) next = 2;
        else if (pct >= 0.40) next = 1;
        else next = 0;

        if (next !== lastActiveStepRef.current) {
          lastActiveStepRef.current = next;
          setActiveStep(next);
        }
      } else {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const viewH = window.innerHeight;
        const maxScroll = rect.height - viewH;
        if (maxScroll <= 0) return;

        const scrolled = -rect.top;
        const pct = scrolled / maxScroll;

        let next = 0;
        if (pct >= 0.66) {
          next = 2;
        } else if (pct >= 0.33) {
          next = 1;
        } else {
          next = 0;
        }

        if (next !== lastActiveStepRef.current) {
          lastActiveStepRef.current = next;
          setActiveStep(next);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="h-journey-container" ref={containerRef}>
        <section className="h-journey" ref={sectionRef}>

          {/* Top flower — continuation from section 3 bottom flower */}
          <img src="/images/flower-bottomsection4.png" alt="" className="h-journey__flower-top-left" />

          {/* Top right decorative */}
          <div
            className="h-journey__flower-right"
            style={{
              WebkitMaskImage: "url('/images/journey-flower-right.png')",
              maskImage: "url('/images/journey-flower-right.png')",
            }}
          />

          {/* HOW IT WORKS label + heading */}
          <div className="h-journey__header">
            <span className="h-journey__label">
              <span className="h-journey__label-line" />
              HOW IT WORKS
            </span>
            <h2 className="h-journey__heading">
              Your Journey <em>With Us</em>
            </h2>
          </div>

          {/* Dynamic section subtitle */}
          <p className="h-journey__step-title h-journey__section-title">{steps[activeStep]?.title}</p>

          {/* Steps row */}
          <div className="h-journey__body">

            {steps.map((step, i) => {
              const isActive = activeStep === i;
              return (
                <React.Fragment key={i}>
                  {/* Step */}
                  <div
                    ref={stepRefs[i]}
                    className={`h-journey__step ${isActive ? 'h-journey__step--active' : 'h-journey__step--small'}`}
                    onClick={() => { lastActiveStepRef.current = i; setActiveStep(i); }}
                  >
                    {/* Ring + image */}
                    <div className="h-journey__ring-wrap">
                      {/* Badge */}
                      <div className="h-journey__badge">{i + 1}</div>

                      {/* Decorative floral ring — always rendered, fades in/out */}
                      <div className={`h-journey__ring h-journey__ring--spin${isActive ? ' h-journey__ring--visible' : ''}`}>
                        <img
                          src="/images/journey-ring.png"
                          alt=""
                          className="h-journey__ring-img"
                        />
                      </div>

                      {/* Plain circle ring — always visible on all steps */}
                      <div className="h-journey__plain-ring">
                        <div className="h-journey__img-circle">
                          <img src={step.img} alt={step.title} className="h-journey__step-img" />
                        </div>
                      </div>
                    </div>

                    {/* Description — fades in/out with active step */}
                    <div className={`h-journey__step-text${isActive ? ' h-journey__step-text--visible' : ''}`}>
                      <h3 className="h-journey__step-title-inline">{step.title}</h3>
                      <p className="h-journey__step-desc">{step.desc}</p>
                    </div>
                  </div>

                  {/* Dashed arc connector between steps */}
                  {i < steps.length - 1 && (
                    <div className={`h-journey__connector ${activeStep === i ? 'h-journey__connector--left-active' : ''} ${activeStep === i + 1 ? 'h-journey__connector--right-active' : ''}`}>
                      <svg
                        viewBox="0 0 260 180"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        preserveAspectRatio="none"
                      >
                        <path
                          d={i === 0
                            ? "M 0 90 Q 130 160 260 90"
                            : "M 0 90 Q 130 20 260 90"
                          }
                          stroke="#B88724"
                          strokeWidth="2.5"
                          strokeDasharray="6 5"
                          fill="none"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  )}
                </React.Fragment>
              );
            })}

          </div>
        </section>
      </div>
      {/* ── SECTION 5: WHAT WE PLAN ── */}
      <section className="h-plan">

        {/* Header */}
        <div className="h-plan__header">
          <div className="h-plan__label-row">
            <span className="h-plan__label">WHAT WE PLAN</span>
            <span className="h-plan__label-line" />
          </div>
          <h2 className="h-plan__heading">
            <span className="h-plan__heading-line1">Every Occasion,</span>
            <em className="h-plan__heading-line2">Made Extraordinary</em>
          </h2>
        </div>

        {/* Main image grid */}
        <div className="h-plan__grid">

          {/* Left large card */}
          <div
            className={`h-plan__card h-plan__card--large ${activePlanCard === 0 ? 'h-plan__card--active' : ''}`}
            onClick={() => navigate('/services')}
          >
            <img src="/images/plan-weddings.jpg" alt="Weddings" className="h-plan__card-img" />
            <div className="h-plan__card-overlay">
              {/* Top stat */}
              <div className="h-plan__stat">
                <span className="h-plan__stat-number">650+</span>
                <span className="h-plan__stat-label">Weddings<br />Delivered</span>
              </div>
              {/* Arrow button top right */}
              <button className="h-plan__arrow-btn h-plan__arrow-btn--tl">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-plan__arrow-icon">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </button>

              {/* Bottom info */}
              <div className="h-plan__card-info">
                <span className="h-plan__card-tag">WEDDINGS</span>
                <h3 className="h-plan__card-title">Weddings &amp; Celebration</h3>
                <p className="h-plan__card-desc">
                  Mehendi, Haldi, Sangeet, Ceremony, Reception — every ritual, every detail, designed with intention and executed without a flaw.
                </p>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="h-plan__right-col">
            {/* Top right card */}
            <div
              className={`h-plan__card h-plan__card--right-top ${activePlanCard === 1 ? 'h-plan__card--active' : ''}`}
              onClick={() => setActivePlanCard(activePlanCard === 1 ? null : 1)}
            >
              <img src="/images/plan-corporate.jpg" alt="Corporate" className="h-plan__card-img" />
              <div className="h-plan__card-overlay">
                {/* Top stat */}
                <div className="h-plan__stat">
                  <span className="h-plan__stat-number">150+</span>
                  <span className="h-plan__stat-label">Events<br />Managed</span>
                </div>
                {/* Arrow button top right */}
                <button className="h-plan__arrow-btn h-plan__arrow-btn--tr">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-plan__arrow-icon">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>

                {/* Bottom info */}
                <div className="h-plan__card-info h-plan__card-info--right">
                  <span className="h-plan__card-tag">CORPORATE</span>
                  <h3 className="h-plan__card-title">Corporate<br />Events &amp; Galas</h3>
                  <p className="h-plan__card-desc">
                    Conferences, product launches, award nights, team offsites — seamless execution that aligns with your brand standards.
                  </p>
                </div>
              </div>
            </div>
            {/* Bottom right card */}
            <div
              className={`h-plan__card h-plan__card--right-bottom ${activePlanCard === 2 ? 'h-plan__card--active' : ''}`}
              onClick={() => setActivePlanCard(activePlanCard === 2 ? null : 2)}
            >
              <img src="/images/plan-social.jpg" alt="Social" className="h-plan__card-img" />
              <div className="h-plan__card-overlay">
                {/* Top stat */}
                <div className="h-plan__stat">
                  <span className="h-plan__stat-number">200+</span>
                  <span className="h-plan__stat-label">Milestones<br />Milestones<br />Celebrated</span>
                </div>
                {/* Arrow button top right */}
                <button className="h-plan__arrow-btn h-plan__arrow-btn--tr">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-plan__arrow-icon">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>

                {/* Bottom info */}
                <div className="h-plan__card-info h-plan__card-info--right">
                  <span className="h-plan__card-tag">SOCIAL</span>
                  <h3 className="h-plan__card-title">Social<br />Celebrations</h3>
                  <p className="h-plan__card-desc">
                    Anniversaries, birthdays, baby showers, housewarmings — bringing your loved ones together for unforgettable moments.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Add-on tiles row */}
        <div className="h-plan__addons">
          {[
            { tag: 'DESTINATION', title: <>Destination Weddings</>, plain: 'Destination Weddings' },
            { tag: 'DESIGN', title: <>Decor &<br />Styling Only</>, plain: 'Decor & Styling Only' },
            { tag: 'ADD - ON', title: <>Stationery &<br />Favours</>, plain: 'Stationery & Favours' },
          ].map((item, i) => (
            <div
              className="h-plan__addon"
              key={i}
              onClick={() => onBookConsultation(`Get a quote for ${item.plain}`)}
              role="button"
              tabIndex={0}
            >
              <div className="h-plan__addon-text">
                <span className="h-plan__addon-tag">{item.tag}</span>
                <span className="h-plan__addon-title">{item.title}</span>
              </div>
              <span className="h-plan__addon-arrow">→</span>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="h-plan__cta">
          <div className="h-plan__cta-text">
            <h3 className="h-plan__cta-heading">Not sure which fits your event?</h3>
            <p className="h-plan__cta-sub">Talk to us — we'll figure it out together. No pressure, no hard sell.</p>
            <div className="h-plan__cta-btns">
              <button className="h-plan__btn h-plan__btn--dark" onClick={onBookConsultation}>BOOK A CONSULTATION →</button>
              <button className="h-plan__btn h-plan__btn--dark">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                WHATSAPP US
              </button>
            </div>
          </div>
        </div>

      </section>
      {/* ── SECTION 6: CLIENTS LOVE ── */}
      <section className="h-clients">

        {/* Header */}
        <div className="h-clients__header">
          <div className="h-clients__label-row">
            <span className="h-clients__label-line" />
            <span className="h-clients__label">CLIENTS LOVE</span>
          </div>
          <h2 className="h-clients__heading">
            Words from our <em>Happy Couple</em>
          </h2>
          <p className="h-clients__subtitle">
            Real stories from real celebrations we had the honour of crafting
          </p>
        </div>

        {/* Stats bar */}
        <div className="h-clients__stats">
          {[
            { value: '4.9', sub: 'Google Rating', stars: true },
            { value: '900+', sub: 'Events Delivered', stars: false },
            { value: '98%', sub: 'Recommend Us', stars: false },
            { value: '200+', sub: '5-star Reviews', stars: false },
          ].map((s, i) => (
            <div className="h-clients__stat" key={i}>
              <div className="h-clients__stat-top">
                <span className="h-clients__stat-value">{s.value}</span>
                <div className="h-clients__stars">
                  {s.stars ? [1, 2, 3, 4, 5].map(n => (
                    <RoundedStar key={n} size={18} />
                  )) : null}
                </div>
              </div>
              <span className="h-clients__stat-label">{s.sub}</span>
            </div>
          ))}
        </div>

        {/* Review cards */}
        <div className="h-clients__cards">
          {[
            {
              img: '/images/review-1.png',
              name: 'Esha and Karthik',
              stars: 5,
              text: 'Hey!\nFirstly I wanted to thank you Harika for everything you and your team have done to make my vision become reality! I loved every small detail you incorporated and loved all t..',
              fullText: `Hey!
Firstly I wanted to thank you Harika for everything you and your team have done to make my vision become reality! I loved every small detail you incorporated and loved all the elephants in the decor!! You really did an amazing job.`
            },
            {
              img: '/images/review-2.png',
              name: 'Hasitha and Nehal',
              stars: 4,
              text: 'Thank you so much Yellow planners team ❤️ Each and every single person here put all the effort they could to make the last weekend as amazing it was. Everyone loved all the arrangements at the venue an......',
              fullText: `Thank you so much Yellow planners team ✨\u2665

Each and every single person here put all the effort they could to make the last weekend as amazing it was ✨
Everyone loved all the arrangements at the venue and the events

Yamini, I haven’t seen a person as prompt as you in any of the follow ups or requests we had – thanks for all the support and the effort 🤍

Pooja, I don’t think anyone could incorporate all the 20000 inputs all of us had in a better way and with no complaints as you did – I am sure it was not easy but we never heard a no from you for any of our requests at any time of the day or night that we made – couldn’t have found a better designer for this event that could handle all of us as well as you did 😊🌝
Kudos to you ✨

Harika, we literally made our pellikuthru and pellikodudku mood boards in 5 days before the event and the left the most of it to you to design and the decor came out beautifully ♥️ you are one person who I saw up close at home during the execution part of it – it’s not a easy job 😅

To be on your feet the whole time and still have that smile ain’t so easy. Thanks for helping with everything and taking up the whole responsibility of our home decor ✨

Last but not the least Vineeth and Phani you guys are the absolute best ♥️
The amount of time and care you catered to us in the last 2 months is insane – again, I don’t think any other planner would have done the same that you have done for us

I am glad we found friends as well in this process.
Thank you for accommodating every request we had and making the last weekend an absolute banger

Every compliment we got about the whole event being a banger goes to Yellow planners team

Please convey my thanks to Pavan as well and every other person involved in our wedding ♥️`
            },
            {
              img: '/images/review-3.png',
              name: 'Meghna and Preetam',
              stars: 5,
              text: 'We cannot express enough how thrilled we are with the wedding planning services provided. From the very beginning, your team went above and beyond to ensure our dream wedding came to life. Their dedica......',
              fullText: `We cannot express enough how thrilled we are with the wedding planning services provided.

From the very beginning, your team went above and beyond to ensure our dream wedding came to life. Their dedication and attention to detail were evident in every step of the process.

We started by discussing mood boards, where they took the time to understand my vision and preferences thoroughly. They were incredibly patient, revising and refining the boards until everything was just right. Their expertise in translating these concepts into a cohesive plan was remarkable.

The final output exceeded all our expectations. Not only did they deliver everything outlined on the mood board, but they also added unexpected and delightful touches that made the day truly special. Their commitment to excellence and their ability to bring our vision to reality was nothing short of spectacular.

Thank you, yellow planners, for making our wedding day as magical as we had always dreamed.`
            },
          ].map((card, i) => (
            <div className="h-clients__card" key={i}>
              <img src={card.img} alt={card.name} className="h-clients__card-img" />
              <div className="h-clients__card-body">
                <span className="h-clients__card-name">{card.name}</span>
                <div className="h-clients__card-stars">
                  {Array.from({ length: card.stars }).map((_, j) => (
                    <RoundedStar key={j} size={16} />
                  ))}
                </div>
                <p className="h-clients__card-text">{card.text}</p>
                <button
                  className="h-clients__read-more"
                  onClick={() => setSelectedTestimonial(card)}
                >
                  Read More
                  <svg width="13.75" height="13.75" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <polyline points="1,2.5 7,8 13,2.5" stroke="#F99F21" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <polyline points="1,7 7,12.5 13,7" stroke="#F99F21" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials label */}
        <div className="h-clients__testimonials-label">
          <span className="h-clients__label-line" />
          <span className="h-clients__testimonials-title">TESTIMONIALS</span>
        </div>

        {/* Video thumbnails */}
        <div className="h-clients__videos">
          {[
            { img: '/images/video-1.jpg', caption: 'Hardik & Madhu · Wedding' },
            { img: '/images/video-2.jpg', caption: 'Samskruta & Vedh · Ceremony' },
            { img: '/images/video-3.jpg', caption: 'Priya & Rohan · Reception' },
          ].map((v, i) => (
            <div className="h-clients__video" key={i}>
              <img src={v.img} alt={v.caption} className="h-clients__video-img" />
              <div className="h-clients__play" aria-label="Play video">
                <svg viewBox="0 0 68 48" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
                    fill="#F2DC72"
                  />
                  <polygon points="27,34 45,24 27,14" fill="#40370A" />
                </svg>
              </div>
              <span className="h-clients__video-caption">{v.caption}</span>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="h-clients__cta">
          <div className="h-clients__cta-text">
            <h3 className="h-clients__cta-heading">Want to be our next happy couple?</h3>
            <p className="h-clients__cta-sub">Let's start planning your story together.</p>
          </div>
          <button className="h-clients__cta-btn" onClick={onBookConsultation}>BOOK A CONSULTATION →</button>
        </div>

      </section>

      {/* ── SECTION 7: LETS CONNECT ── */}
      {/* Add this block inside the return of JourneySection (after </section> of h-plan closing tag),
    OR add it directly in Home's return after the h-plan section closing tag.
    It sits just above the Footer. */}

      <section className="h-connect">

        {/* ── LEFT COLUMN ── */}
        <div className="h-connect__left">

          {/* Label */}
          <div className="h-connect__label-row">
            <span className="h-connect__label-line" />
            <span className="h-connect__label">LETS CONNECT</span>
          </div>

          {/* Heading */}
          <h2 className="h-connect__heading">
            <span className="h-connect__heading-line1">Start Planning your</span>
            <em className="h-connect__heading-line2">Dream Event</em>
          </h2>

          {/* Subtitle */}
          <p className="h-connect__subtitle">
            Tell us your vision and we'll take it from there. No hard sell — just a conversation about your big day.
          </p>

          {/* Contact info items */}
          <div className="h-connect__info-list">
            {/* Phone */}
            <div className="h-connect__info-item">
              <div className="h-connect__info-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.59 3.47 2 2 0 0 1 3.56 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.79a16 16 0 0 0 6.29 6.29l.87-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.91 16.92z" />
                </svg>
              </div>
              <div className="h-connect__info-text">
                <span className="h-connect__info-label">PHONE NUMBER</span>
                <span className="h-connect__info-value">+91 – 987654321</span>
              </div>
            </div>

            {/* Email */}
            <div className="h-connect__info-item">
              <div className="h-connect__info-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div className="h-connect__info-text">
                <span className="h-connect__info-label">EMAIL ADDRESS</span>
                <span className="h-connect__info-value">hello@yellowplanners.in</span>
              </div>
            </div>

            {/* Location */}
            <div className="h-connect__info-item">
              <div className="h-connect__info-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className="h-connect__info-text">
                <span className="h-connect__info-label">BASED IN</span>
                <span className="h-connect__info-value">Hyderabad, India</span>
              </div>
            </div>
          </div>

          {/* Location tags — indented to align with info text (after icon) */}
          <div className="h-connect__tags">
            {['Hyderabad', 'Mumbai', 'Udaipur', 'Goa'].map(city => (
              <span className="h-connect__tag" key={city}>{city}</span>
            ))}
            <span className="h-connect__tag">+Desinations</span>
          </div>

          {/* Social icons */}
          <div className="h-connect__socials h-connect__socials--desktop">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/yellowplanners"
              target="_blank"
              rel="noopener noreferrer"
              className="h-connect__social-icon"
              aria-label="Instagram"
            >
              <svg width="100%" height="100%" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <radialGradient id="h-insta-grad-desktop" cx="20%" cy="100%" r="100%">
                    <stop offset="0%" stopColor="#fdf497" />
                    <stop offset="10%" stopColor="#fdf497" />
                    <stop offset="50%" stopColor="#fd5949" />
                    <stop offset="70%" stopColor="#d6249f" />
                    <stop offset="100%" stopColor="#285AEB" />
                  </radialGradient>
                </defs>
                <circle cx="18" cy="18" r="18" fill="url(#h-insta-grad-desktop)" />
                <rect x="9" y="9" width="18" height="18" rx="5" stroke="#FFFFFF" strokeWidth="2" fill="none" />
                <circle cx="18" cy="18" r="4.2" stroke="#FFFFFF" strokeWidth="2" fill="none" />
                <circle cx="22.8" cy="13.2" r="1.2" fill="#FFFFFF" />
              </svg>
            </a>
            {/* Facebook */}
            <a
              href="https://www.facebook.com/yellowplanners"
              target="_blank"
              rel="noopener noreferrer"
              className="h-connect__social-icon"
              aria-label="Facebook"
            >
              <svg width="100%" height="100%" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="18" cy="18" r="18" fill="#1877F2" />
                <path
                  transform="translate(-1, 0)"
                  d="M25.2 19.5l.7-4.5h-4.3v-2.9c0-1.2.6-2.4 2.5-2.4h2V5.9s-1.8-.3-3.5-.3c-3.6 0-6 2.2-6 6.1v3.4h-4v4.5h4v10.9c.8.1 1.6.2 2.5.2.9 0 1.7-.1 2.5-.2V19.5h3.6z"
                  fill="#FFFFFF"
                />
              </svg>
            </a>
            {/* WhatsApp */}
            <a
              href="https://wa.me/91987654321"
              target="_blank"
              rel="noopener noreferrer"
              className="h-connect__social-icon"
              aria-label="WhatsApp"
            >
              <svg width="100%" height="100%" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="18" cy="18" r="18" fill="#25D366" />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M18 7C11.925 7 7 11.925 7 18c0 2.115.6 4.18 1.74 5.96L7 30l6.23-1.635A10.95 10.95 0 0018 29c6.075 0 11-4.925 11-11S24.075 7 18 7zm5.82 14.89c-.25.7-.99 1.28-1.78 1.44-.54.1-1.24.16-3.61-.83-3.03-1.26-5-4.33-5.15-4.53-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.19 1.04-2.49.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.19.01.44-.07.69.53.26.62.88 2.15.96 2.3.08.16.13.35.02.56-.11.22-.17.35-.33.54-.17.19-.35.42-.5.57-.17.16-.34.34-.15.67.2.33.88 1.45 1.89 2.35 1.3 1.16 2.39 1.52 2.73 1.69.34.17.54.14.74-.09.2-.23.86-1 1.09-1.35.23-.34.46-.29.77-.17.31.11 1.98.93 2.32 1.1.34.17.57.26.65.4.08.15.08.86-.17 1.56z"
                  fill="#FFFFFF"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* ── RIGHT COLUMN: FORM ── */}
        <div className="h-connect__form-wrap">

          {/* Row 1: Name + Phone */}
          <div className="h-connect__form-row">
            <div className="h-connect__field h-connect__field--half">
              <label className="h-connect__field-label">YOUR NAME</label>
              <input
                className="h-connect__input"
                type="text"
                placeholder="Enter your name"
                autoComplete="off"
                value={connectName}
                onChange={(e) => setConnectName(e.target.value)}
              />
            </div>
            <div className="h-connect__field h-connect__field--half">
              <label className="h-connect__field-label">PHONE NUMBER</label>
              <input
                className="h-connect__input"
                type="tel"
                placeholder="Enter your phone number"
                autoComplete="off"
                value={connectPhone}
                onChange={(e) => setConnectPhone(e.target.value.replace(/\D/g, ''))}
              />
            </div>
          </div>

          {/* Row 2: Email */}
          <div className="h-connect__field">
            <label className="h-connect__field-label">EMAIL ADDRESS</label>
            <input
              className="h-connect__input"
              type="email"
              placeholder="Enter your email address"
              autoComplete="off"
              value={connectEmail}
              onChange={(e) => setConnectEmail(e.target.value)}
            />
          </div>

          {/* Row 3: Event Type + Approx Date */}
          <div className="h-connect__form-row">
            <div className="h-connect__field h-connect__field--half" ref={eventTypeRef} style={{ position: 'relative' }}>
              <label className="h-connect__field-label">EVENT TYPE</label>
              <button
                type="button"
                className="h-connect__input"
                style={{
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  border: 'none',
                  outline: 'none',
                  textTransform: 'none',
                  width: '100%',
                }}
                onClick={() => setEventTypeOpen(!eventTypeOpen)}
              >
                <span style={{ color: eventType ? '#4D4945' : 'rgba(77, 73, 69, 0.55)' }}>
                  {eventType || 'Select event type'}
                </span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5, flexShrink: 0 }}>
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {eventTypeOpen && (
                <div className="cm-quote-dropdown-list" style={{ zIndex: 10 }}>
                  {EVENT_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={`cm-quote-dropdown-item${eventType === type ? ' cm-quote-dropdown-item--selected' : ''}`}
                      onClick={() => { setEventType(type); setEventTypeOpen(false); }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="h-connect__field h-connect__field--half" ref={calendarRef} style={{ position: 'relative' }}>
              <label className="h-connect__field-label">APPROX. DATE</label>
              <button
                type="button"
                className="h-connect__input"
                style={{
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  border: 'none',
                  outline: 'none',
                  textTransform: 'none'
                }}
                onClick={() => setMonthYearOpen(!monthYearOpen)}
              >
                <span style={{ color: selectedMonth !== null ? '#4D4945' : 'rgba(77, 73, 69, 0.55)' }}>
                  {selectedMonth !== null ? `${MONTHS[selectedMonth].key} ${selectedYear}` : 'Select approx. date'}
                </span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5 }}>
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {monthYearOpen && (
                <div className="cm-calendar-popover" style={{ top: 'calc(100% + 8px)', left: 0, width: '100%' }}>
                  <div className="cm-calendar__years">
                    {YEARS.map((year) => (
                      <button
                        key={year}
                        type="button"
                        className={`cm-calendar__year-tab${selectedYear === year ? ' cm-calendar__year-tab--active' : ''}`}
                        onClick={() => setSelectedYear(year)}
                      >
                        {year}
                      </button>
                    ))}
                  </div>
                  <div className="cm-calendar__divider" />
                  <div className="cm-calendar__months">
                    {MONTHS.map((m) => {
                      const disabled = isMonthDisabled(selectedYear, m.num);
                      const active = selectedMonth === m.num;
                      return (
                        <button
                          key={m.key}
                          type="button"
                          disabled={disabled}
                          className={`cm-calendar__month${active ? ' cm-calendar__month--active' : ''}${disabled ? ' cm-calendar__month--disabled' : ''}`}
                          onClick={() => {
                            setSelectedMonth(m.num);
                            setMonthYearOpen(false);
                          }}
                        >
                          {m.key}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Row 4: Vision textarea */}
          <div className="h-connect__field">
            <label className="h-connect__field-label">TELL US ABOUT YOUR VISION</label>
            <textarea
              className="h-connect__textarea"
              placeholder="Tell us about your dream event – theme, guest count, vibe, location, ideas.."
              rows={6}
              value={connectVision}
              onChange={(e) => setConnectVision(e.target.value)}
            />
          </div>

          {/* Submit */}
          <button className="h-connect__submit" disabled={!isConnectFormComplete}>
            SEND MY ENQUIRY
            <span className="h-connect__submit-arrow">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </button>
          <p className="h-connect__note">We reply within 24 hours. No spam, ever.</p>

        </div>

        {/* Social icons (Mobile Only) */}
        <div className="h-connect__socials h-connect__socials--mobile">
          {/* Instagram */}
          <a
            href="https://www.instagram.com/yellowplanners"
            target="_blank"
            rel="noopener noreferrer"
            className="h-connect__social-icon"
            aria-label="Instagram"
          >
            <svg width="100%" height="100%" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="h-insta-grad-mobile" cx="20%" cy="100%" r="100%">
                  <stop offset="0%" stopColor="#fdf497" />
                  <stop offset="10%" stopColor="#fdf497" />
                  <stop offset="50%" stopColor="#fd5949" />
                  <stop offset="70%" stopColor="#d6249f" />
                  <stop offset="100%" stopColor="#285AEB" />
                </radialGradient>
              </defs>
              <circle cx="18" cy="18" r="18" fill="url(#h-insta-grad-mobile)" />
              <rect x="9" y="9" width="18" height="18" rx="5" stroke="#FFFFFF" strokeWidth="2" fill="none" />
              <circle cx="18" cy="18" r="4.2" stroke="#FFFFFF" strokeWidth="2" fill="none" />
              <circle cx="22.8" cy="13.2" r="1.2" fill="#FFFFFF" />
            </svg>
          </a>
          {/* Facebook */}
          <a
            href="https://www.facebook.com/yellowplanners"
            target="_blank"
            rel="noopener noreferrer"
            className="h-connect__social-icon"
            aria-label="Facebook"
          >
            <svg width="100%" height="100%" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="18" cy="18" r="18" fill="#1877F2" />
              <path
                transform="translate(0, 0)"
                d="M25.2 19.5l.7-4.5h-4.3v-2.9c0-1.2.6-2.4 2.5-2.4h2V5.9s-1.8-.3-3.5-.3c-3.6 0-6 2.2-6 6.1v3.4h-4v4.5h4v10.9c.8.1 1.6.2 2.5.2.9 0 1.7-.1 2.5-.2V19.5h3.6z"
                fill="#FFFFFF"
              />
            </svg>
          </a>
          {/* WhatsApp */}
          <a
            href="https://wa.me/91987654321"
            target="_blank"
            rel="noopener noreferrer"
            className="h-connect__social-icon"
            aria-label="WhatsApp"
          >
            <svg width="100%" height="100%" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="18" cy="18" r="18" fill="#25D366" />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M18 7C11.925 7 7 11.925 7 18c0 2.115.6 4.18 1.74 5.96L7 30l6.23-1.635A10.95 10.95 0 0018 29c6.075 0 11-4.925 11-11S24.075 7 18 7zm5.82 14.89c-.25.7-.99 1.28-1.78 1.44-.54.1-1.24.16-3.61-.83-3.03-1.26-5-4.33-5.15-4.53-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.19 1.04-2.49.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.19.01.44-.07.69.53.26.62.88 2.15.96 2.3.08.16.13.35.02.56-.11.22-.17.35-.33.54-.17.19-.35.42-.5.57-.17.16-.34.34-.15.67.2.33.88 1.45 1.89 2.35 1.3 1.16 2.39 1.52 2.73 1.69.34.17.54.14.74-.09.2-.23.86-1 1.09-1.35.23-.34.46-.29.77-.17.31.11 1.98.93 2.32 1.1.34.17.57.26.65.4.08.15.08.86-.17 1.56z"
                fill="#FFFFFF"
              />
            </svg>
          </a>
        </div>
      </section>

      <TestimonialModal
        isOpen={selectedTestimonial !== null}
        onClose={() => setSelectedTestimonial(null)}
        testimonial={selectedTestimonial}
      />
    </>
  );
}