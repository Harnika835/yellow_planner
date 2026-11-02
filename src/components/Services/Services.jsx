import React, { useState, useEffect, useRef } from 'react';
import './Services.css';
import '../Portfolio/Portfolio.css';
import '../PortfolioWeddings/PortfolioWeddings.css';
import ConsultationModal from '../ConsultationModal/ConsultationModal';
import TestimonialModal from '../TestimonialModal/TestimonialModal';

const RoundedStar = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
      fill="#FCA83C" stroke="#FCA83C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    />
  </svg>
);

const testimonials = [
  {
    img: '/images/review-1.png',
    name: 'Esha and Karthik',
    stars: 5,
    text: 'Hey!\nFirstly I wanted to thank you Harika for everything you and your team have done to make my vision become reality! I loved every small detail you incorporated and loved all t...',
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
];

const STEPS = ['discover', 'plan', 'design', 'coordinate', 'celebrate'];
const STEP_CONNECTOR = { discover: 0, plan: 1, design: 2, coordinate: 3, celebrate: -1 };
// Corner radius of the L-shaped connectors below (currently 32 — was 20). Raise/lower this
// value and recompute the "C" control points to change how curvy the corners look.
const CONNECTORS = [
  {
    path: 'M 76 152 L 76 165 C 76 209.18, 111.82 245, 156 245 L 234 245',
    diamonds: [{ x: 70, y: 146, cx: 76, cy: 152 }, { x: 228, y: 239, cx: 234, cy: 245 }],
  },
  {
    path: 'M 310 169 L 310 156 C 310 111.82, 345.82 76, 390 76 L 466 76',
    diamonds: [{ x: 304, y: 163, cx: 310, cy: 169 }, { x: 460, y: 70, cx: 466, cy: 76 }],
  },
  {
    path: 'M 618 76 L 696 76 C 740.18, 76, 776 111.82, 776 156 L 776 169',
    diamonds: [{ x: 612, y: 70, cx: 618, cy: 76 }, { x: 770, y: 163, cx: 776, cy: 169 }],
  },
  {
    path: 'M 852 245 L 928 245 C 972.18, 245, 1008 209.18, 1008 165 L 1008 152',
    diamonds: [{ x: 846, y: 239, cx: 852, cy: 245 }, { x: 1002, y: 146, cx: 1008, cy: 152 }],
  },
];

/* Mobile-native connector layout — mirrors the "Our Process" section on the
   About Us page (86px cards, 115px column spacing, 180px vertical stagger)
   so the dashed paths meet the card edges exactly instead of being a
   non-uniformly stretched copy of the desktop zigzag. */
const CONNECTORS_MOBILE = [
  {
    path: 'M 43 86 L 43 150 C 43 216.27, 96.73 270, 163 270 L 230 270',
    diamonds: [{ x: 37, y: 80, cx: 43, cy: 86 }, { x: 224, y: 264, cx: 230, cy: 270 }],
  },
  {
    path: 'M 302 266 L 302 248 C 302 181.73, 355.73 128, 422 128 L 478 128',
    diamonds: [{ x: 296, y: 260, cx: 302, cy: 266 }, { x: 472, y: 122, cx: 478, cy: 128 }],
  },
  {
    path: 'M 521 128 L 577 128 C 643.27, 128, 697 181.73, 697 248 L 697 266',
    diamonds: [{ x: 515, y: 122, cx: 521, cy: 128 }, { x: 691, y: 260, cx: 697, cy: 266 }],
  },
  {
    path: 'M 740 270 L 807 270 C 873.27, 270, 927 216.27, 927 150 L 927 86',
    diamonds: [{ x: 734, y: 264, cx: 740, cy: 270 }, { x: 921, y: 80, cx: 927, cy: 86 }],
  },
];

const faqItems = [
  {
    question: 'Do you only plan weddings?',
    answer: 'No — while weddings are our specialty, we also plan corporate events, engagements, birthdays, and other celebrations.',
  },
  {
    question: 'Do you provide decor services?',
    answer: 'Yes, our in-house design team handles everything from concept to execution, including florals, lighting, and themed setups.',
  },
  {
    question: 'Can you manage destination events?',
    answer: 'Absolutely — we coordinate venues, vendors, and logistics for destination weddings and events across India and abroad.',
  },
];

// Resting tilt (deg) for each pinned note on the "What's Included" mood board
const MOODBOARD_TILTS = [-4, 3, -2, 4, -3];

const SERVICES_DATA = {
  'wedding-planning': {
    title: 'Wedding Planning',
    boardTitle: 'Wedding Planning Mood Board',
    boardSub: "What's Included · The Architectural & Experiential Blueprint",
    items: [
      {
        id: 'budget',
        title: 'Budget Planning',
        desc: 'Allocation, Real-time Tracking & Cost Optimisation',
        image: '/images/sv-wp-budget.jpg',
        pos: 'top-left'
      },
      {
        id: 'venue',
        title: 'Venue Shortlisting',
        desc: 'Curated Heritage Sites & Site Inspections',
        image: '/images/sv-wp-venue.jpg',
        pos: 'bottom-left'
      },
      {
        id: 'vendor',
        title: 'Vendor Coordination',
        desc: 'Artisans, Sound, Catering & On-Ground Sync',
        image: '/images/sv-wp-vendor.jpg',
        pos: 'center'
      },
      {
        id: 'timeline',
        title: 'Timeline Planning',
        desc: 'Milestone Schedules & Run-Sheets',
        image: '/images/sv-wp-timeline.jpg',
        pos: 'top-right'
      },
      {
        id: 'guest',
        title: 'Guest Management',
        desc: 'Personalized RSVPs & Seamless Room Allocations',
        image: '/images/sv-wp-guest.jpg',
        pos: 'bottom-right'
      },
    ],
    palette: [
      { color: '#F99F21', label: 'Haldi Gold' },
      { color: '#D47A22', label: 'Terracotta' },
      { color: '#FFEDD8', label: 'Peach Silk' },
      { color: '#FFF6EB', label: 'Ivory Canvas' },
      { color: '#8A7968', label: 'Warm Sand' },
      { color: '#2E2A26', label: 'Mughal Charcoal' },
    ]
  },
  'decor-design': {
    title: 'Decor & Design',
    boardTitle: 'Decor & Styling Mood Board',
    boardSub: "What's Included · Bespoke Thematic Installations & Atmospheres",
    items: [
      {
        id: 'theme',
        title: 'Theme Conception',
        desc: 'Custom Color Stories & Mood Boards',
        image: '/images/sv-dd-theme.jpg',
        pos: 'top-left'
      },
      {
        id: 'venue-styling',
        title: 'Venue Styling',
        desc: 'Drapery, Textiles & Architectural Accents',
        image: '/images/sv-dd-venue.jpg',
        pos: 'bottom-left'
      },
      {
        id: 'stage',
        title: 'Stage Architecture',
        desc: 'Sacred Mandap & Grand Reception Focal',
        image: '/images/sv-dd-stage.jpg',
        pos: 'center'
      },
      {
        id: 'mood',
        title: 'Mood Boarding',
        desc: 'Material Samples & Spatial Rendering',
        image: '/images/sv-dd-mood.jpg',
        pos: 'top-right'
      },
      {
        id: 'floral',
        title: 'Floral Design',
        desc: 'Mogra Canopies & Exotic Bloom Curation',
        image: '/images/sv-dd-floral.jpg',
        pos: 'bottom-right'
      },
    ],
    palette: [
      { color: '#E08F21', label: 'Marigold' },
      { color: '#C8684A', label: 'Rose Clay' },
      { color: '#F5E6D3', label: 'Raw Linen' },
      { color: '#5A6B4F', label: 'Olive Leaf' },
      { color: '#D4AF37', label: 'Antique Brass' },
      { color: '#3A2E2B', label: 'Teak Wood' },
    ]
  },
  'event-management': {
    title: 'Event Management',
    boardTitle: 'Event Production Mood Board',
    boardSub: "What's Included · Seamless On-Ground Execution & Operations",
    items: [
      {
        id: 'hospitality',
        title: 'Hospitality',
        desc: 'Airport Desks, Warm Welcome & Care',
        image: '/images/sv-hospitality.jpg',
        pos: 'top-left'
      },
      {
        id: 'room-alloc',
        title: 'Room Allocation',
        desc: 'Key Handover & Guest Suite Planning',
        image: '/images/sv-room-allocation.jpg',
        pos: 'bottom-left'
      },
      {
        id: 'execution',
        title: 'On-Ground Execution',
        desc: 'Minute-by-Minute Live Show Control',
        image: '/images/service-event-management-real.jpg',
        pos: 'center'
      },
      {
        id: 'vendor-mgmt',
        title: 'Vendor Management',
        desc: 'Briefing, Sound Checks & Deliverables',
        image: '/images/sv-wp-vendor.jpg',
        pos: 'top-right'
      },
      {
        id: 'logistics',
        title: 'Logistics & Travel',
        desc: 'Fleet Management & VIP Escorts',
        image: '/images/sv-travel-assistance.jpg',
        pos: 'bottom-right'
      },
    ],
    palette: [
      { color: '#2B4C5F', label: 'Royal Slate' },
      { color: '#F99F21', label: 'Amber' },
      { color: '#EFE8DE', label: 'Parchment' },
      { color: '#A38B75', label: 'Taupe' },
      { color: '#333333', label: 'Onyx' },
    ]
  }
};

export default function Services() {
  const [activeStep, setActiveStep] = useState('discover');
  const [openFaq, setOpenFaq] = useState(null);
  const [showConsultation, setShowConsultation] = useState(false);
  const [activeService, setActiveService] = useState('wedding-planning');
  const [hoveredItem, setHoveredItem] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [radialInView, setRadialInView] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);
  const radialSectionRef = useRef(null);

  useEffect(() => {
    const currentRef = radialSectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasIntersected(true);
          setRadialInView(true);
        }
      },
      { threshold: 0.1 }
    );
    if (currentRef) {
      observer.observe(currentRef);
    }
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleServiceChange = (serviceKey) => {
    setRadialInView(false);
    setActiveService(serviceKey);
  };

  useEffect(() => {
    if (hasIntersected) {
      const timer = setTimeout(() => {
        setRadialInView(true);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [activeService, hasIntersected]);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      i = (i + 1) % STEPS.length;
      setActiveStep(STEPS[i]);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="services-page">

      {/* ── SECTION 1 — HERO ── */}
      <section className="sv-s1">
        <span className="sv-s1__eyebrow">SERVICES</span>
        <h1 className="sv-s1__title">Creating Extraordinary Celebrations, End To End</h1>
        <p className="sv-s1__subtitle">
          From planning and design to flawless execution, we manage every detail so you can focus on making memories.
        </p>
        <div className="sv-s1__stats">
          1000+ Events&nbsp;&nbsp;|&nbsp;&nbsp;12+ Years&nbsp;&nbsp;|&nbsp;&nbsp;100+ Trusted Vendors
        </div>
      </section>

      {/* ── SECTION 2 — EVERYTHING YOU NEED ── */}
      <section className="sv-s2">
        <h2 className="sv-s2__title">Everything You Need, Under One Roof</h2>

        <div className="sv-s2__cards">
          <div
            className={`sv-s2__card ${activeService === 'wedding-planning' ? 'sv-s2__card--active' : ''}`}
            onClick={() => handleServiceChange('wedding-planning')}
          >
            <div className="sv-s2__card-media">
              <img src="/images/sv-card-wedding.jpg" alt="Wedding Planning" className="sv-s2__card-photo" loading="lazy" decoding="async" />
            </div>
            <h3 className="sv-s2__card-title">Wedding Planning</h3>
            <p className="sv-s2__card-desc">Turning your vision into a celebration that feels uniquely yours.</p>
          </div>

          <div
            className={`sv-s2__card ${activeService === 'decor-design' ? 'sv-s2__card--active' : ''}`}
            onClick={() => handleServiceChange('decor-design')}
          >
            <div className="sv-s2__card-media">
              <img src="/images/sv-card-decor.jpg" alt="Decor &amp; Design" className="sv-s2__card-photo" loading="lazy" decoding="async" />
            </div>
            <h3 className="sv-s2__card-title">Decor &amp; Design</h3>
            <p className="sv-s2__card-desc">Creating immersive experiences through thoughtful design and storytelling.</p>
          </div>

          <div
            className={`sv-s2__card ${activeService === 'event-management' ? 'sv-s2__card--active' : ''}`}
            onClick={() => handleServiceChange('event-management')}
          >
            <div className="sv-s2__card-media">
              <img src="/images/sv-card-event.jpg" alt="Event Management" className="sv-s2__card-photo" loading="lazy" decoding="async" />
            </div>
            <h3 className="sv-s2__card-title">Event Management</h3>
            <p className="sv-s2__card-desc">Ensuring every moment unfolds seamlessly.</p>
          </div>
        </div>
      </section>
      {/* ── SECTION 3 — WEDDING PLANNING / WHAT'S INCLUDED (EDITORIAL MOOD BOARD) ── */}
      <section className={`sv-s3 ${radialInView ? 'sv-s3--in-view' : ''}`} ref={radialSectionRef}>
        {/* Editorial Mood Board Frame matching Architectural Mood Board style */}
        <div className="sv-mb">
          {/* Header */}
          <div className="sv-mb__header">
            <span className="sv-mb__kicker">WHAT'S INCLUDED</span>
            <h2 className="sv-mb__title">{SERVICES_DATA[activeService].boardTitle}</h2>
            <p className="sv-mb__sub">{SERVICES_DATA[activeService].boardSub}</p>
          </div>

          {/* Desktop/Tablet Stage: Central 5-photo collage with dashed callout pointers */}
          <div className="sv-mb__stage">
            {/* The Central Collaged Images */}
            <div className="sv-mb__collage">
              {SERVICES_DATA[activeService].items.map((item, idx) => (
                <div
                  key={item.id}
                  className={`sv-mb__photo-card sv-mb__photo-card--${item.pos} ${hoveredItem === idx ? 'sv-mb__photo-card--hover' : ''}`}
                  onMouseEnter={() => setHoveredItem(idx)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <img src={item.image} alt={item.title} className="sv-mb__photo-img" loading="lazy" decoding="async" />
                  <div className="sv-mb__photo-badge">
                    <span className="sv-mb__photo-num">0{idx + 1}</span>
                    <span className="sv-mb__photo-label">{item.title}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Pointers with Dashed Lines & Typography Callouts */}
            <div className="sv-mb__callouts">
              {SERVICES_DATA[activeService].items.map((item, idx) => (
                <div
                  key={`callout-${item.id}`}
                  className={`sv-mb__callout sv-mb__callout--${item.pos} ${hoveredItem === idx ? 'sv-mb__callout--active' : ''}`}
                  onMouseEnter={() => setHoveredItem(idx)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <div className="sv-mb__callout-content">
                    <span className="sv-mb__callout-title">{item.title}</span>
                    <span className="sv-mb__callout-desc">{item.desc}</span>
                  </div>
                  <div className="sv-mb__pointer-line" aria-hidden="true">
                    {item.pos === 'center' ? (
                      <>
                        <span className="sv-mb__pointer-dot" />
                        <span className="sv-mb__pointer-dash sv-mb__pointer-dash--vert" />
                        <svg width="10" height="7" viewBox="0 0 10 7" className="sv-mb__pointer-arrow-svg" fill="currentColor">
                          <path d="M5 7L0 0h10L5 7z" />
                        </svg>
                      </>
                    ) : item.pos.includes('right') ? (
                      /* Callouts on right side: Arrow points LEFT towards card */
                      <>
                        <svg width="7" height="10" viewBox="0 0 7 10" className="sv-mb__pointer-arrow-svg" fill="currentColor">
                          <path d="M0 5L7 0v10L0 5z" />
                        </svg>
                        <span className="sv-mb__pointer-dash" />
                        <span className="sv-mb__pointer-dot" />
                      </>
                    ) : (
                      /* Callouts on left side: Arrow points RIGHT towards card */
                      <>
                        <span className="sv-mb__pointer-dot" />
                        <span className="sv-mb__pointer-dash" />
                        <svg width="7" height="10" viewBox="0 0 7 10" className="sv-mb__pointer-arrow-svg" fill="currentColor">
                          <path d="M7 5L0 0v10L7 5z" />
                        </svg>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Stacked Mood Board Cards */}
          <div className="sv-mb__mobile-cards">
            {SERVICES_DATA[activeService].items.map((item, idx) => (
              <div key={`m-${item.id}`} className="sv-mb__mobile-card">
                <div className="sv-mb__mobile-card-img-wrap">
                  <img src={item.image} alt={item.title} className="sv-mb__mobile-card-img" loading="lazy" decoding="async" />
                  <span className="sv-mb__mobile-card-tag">0{idx + 1}</span>
                </div>
                <div className="sv-mb__mobile-card-body">
                  <div className="sv-mb__mobile-callout-line">
                    <span className="sv-mb__pointer-dot" />
                    <span className="sv-mb__pointer-dash sv-mb__pointer-dash--vert" />
                    <svg width="10" height="7" viewBox="0 0 10 7" className="sv-mb__pointer-arrow-svg" fill="currentColor">
                      <path d="M5 7L0 0h10L5 7z" />
                    </svg>
                  </div>
                  <h4 className="sv-mb__mobile-card-title">{item.title}</h4>
                  <p className="sv-mb__mobile-card-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="sv-s3__actions">
          <button className="sv-s3__btn sv-s3__btn--primary" onClick={() => setShowConsultation(true)}>
            BOOK A CONSULTATION
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </section>

      {/* ── SECTION 4 — HOW WE BRING CELEBRATIONS TO LIFE ── */}
      <section className="sv-s4">
        <div className="sv-s4__inner">
          <h2 className="sv-s4__title">How We Bring Celebrations to Life</h2>

          <div className="sv-s4__flow">
            <svg className="sv-s4__connector" viewBox={isMobile ? "0 0 546 276" : "0 0 1084 321"} width={isMobile ? "546" : "1084"} height={isMobile ? "276" : "321"} fill="none" xmlns="http://www.w3.org/2000/svg">
              {(isMobile ? CONNECTORS_MOBILE : CONNECTORS).map((conn, idx) => {
                const active = STEP_CONNECTOR[activeStep] === idx;
                return (
                  <g key={idx}>
                    <path
                      d={conn.path}
                      className={active ? 'sv-s4__conn--active' : 'sv-s4__conn--inactive'}
                      fill="none"
                    />
                    {conn.diamonds.map((d, di) => (
                      <rect
                        key={di}
                        x={d.x} y={d.y}
                        width="12" height="12"
                        className={active ? 'sv-s4__diamond--active' : 'sv-s4__diamond--inactive'}
                        transform={`rotate(45 ${d.cx} ${d.cy})`}
                      />
                    ))}
                  </g>
                );
              })}
            </svg>

            {[
              { key: 'discover',   label: 'Discover',   icon: '/images/au-proc-discover.png' },
              { key: 'plan',       label: 'Plan',       icon: '/images/au-proc-plan.png' },
              { key: 'design',     label: 'Design',     icon: '/images/au-proc-design.png' },
              { key: 'coordinate', label: 'Coordinate', icon: '/images/au-proc-coordinate.png' },
              { key: 'celebrate',  label: 'Celebrate',  icon: '/images/au-proc-celebrate.png' },
            ].map(({ key, label, icon }) => (
              <div
                key={key}
                className={`sv-s4__step sv-s4__step--${key}${activeStep === key ? ' sv-s4__step--active' : ''}`}
              >
                <img src={icon} alt={label} className="sv-s4__step-icon" />
                <span className="sv-s4__step-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ── SECTION 5 — EVERY GUEST MATTERS ── */}
<section className="sv-s5">
  <h2 className="sv-s5__title">Every Guest Matters</h2>
  <p className="sv-s5__subtitle">
    Creating seamless experiences from the moment an invitation is sent until the final farewell.
  </p>

  <div className="sv-s5__row sv-s5__row--three">
    <div className="sv-s5__item">
      <div className="sv-s5__item-icon sv-s5__item-icon--line" aria-hidden="true"><span className="sv-s5__item-glyph" style={{ WebkitMaskImage: "url('/images/decor%20and%20design.png')", maskImage: "url('/images/decor%20and%20design.png')" }} /></div>
      <span className="sv-s5__item-label">Decor &amp; Design</span>
    </div>
    <div className="sv-s5__item">
      <div className="sv-s5__item-icon sv-s5__item-icon--line" aria-hidden="true"><span className="sv-s5__item-glyph" style={{ WebkitMaskImage: "url('/images/Entertainment.png')", maskImage: "url('/images/Entertainment.png')" }} /></div>
      <span className="sv-s5__item-label">Entertainment</span>
    </div>
    <div className="sv-s5__item">
      <div className="sv-s5__item-icon sv-s5__item-icon--line" aria-hidden="true"><span className="sv-s5__item-glyph" style={{ WebkitMaskImage: "url('/images/Vendor%20Referrals.png')", maskImage: "url('/images/Vendor%20Referrals.png')" }} /></div>
      <span className="sv-s5__item-label">Vendor Referrals</span>
    </div>
  </div>

  <div className="sv-s5__row sv-s5__row--three">
    <div className="sv-s5__item">
      <div className="sv-s5__item-icon sv-s5__item-icon--line" aria-hidden="true"><span className="sv-s5__item-glyph" style={{ WebkitMaskImage: "url('/images/Invitation%20%26%20Stationery%20Design.png')", maskImage: "url('/images/Invitation%20%26%20Stationery%20Design.png')" }} /></div>
      <span className="sv-s5__item-label">Invitation &amp; Stationery Design</span>
    </div>
    <div className="sv-s5__item">
      <div className="sv-s5__item-icon sv-s5__item-icon--line" aria-hidden="true"><span className="sv-s5__item-glyph" style={{ WebkitMaskImage: "url('/images/Bespoke%20Return%20Favours.png')", maskImage: "url('/images/Bespoke%20Return%20Favours.png')" }} /></div>
      <span className="sv-s5__item-label">Bespoke Return Favours</span>
    </div>
    <div className="sv-s5__item">
      <div className="sv-s5__item-icon sv-s5__item-icon--line" aria-hidden="true"><span className="sv-s5__item-glyph" style={{ WebkitMaskImage: "url('/images/Management%20%26%20Co-ordination.png')", maskImage: "url('/images/Management%20%26%20Co-ordination.png')" }} /></div>
      <span className="sv-s5__item-label">Management &amp; Co-ordination</span>
    </div>
  </div>

  <button className="sv-s5__btn" onClick={() => setShowConsultation(true)}>
    Request Quote
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  </button>
</section>

      {/* ── SECTION 6 — CLIENT TESTIMONIALS ── */}
      <section className="p-s2">
        <h2 className="p-s2__title">Client Testimonials</h2>
        <div className="p-s2__cards">
          {testimonials.map((card, i) => (
            <div className="p-s2__card" key={i}>
              <img src={card.img} alt={card.name} className="p-s2__card-img" />
              <div className="p-s2__card-body">
                <span className="p-s2__card-name">{card.name}</span>
                <div className="p-s2__card-stars">
                  {Array.from({ length: card.stars }).map((_, j) => (
                    <RoundedStar key={j} size={16} />
                  ))}
                </div>
                <p className="p-s2__card-text">{card.text}</p>
                <button 
                  className="p-s2__read-more"
                  onClick={() => setSelectedTestimonial(card)}
                >
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 7 — FAQ ── */}
      <section className="sv-s7">
        <h2 className="sv-s7__title">Frequently Asked Questions</h2>

        <div className="sv-s7__list">
          {faqItems.map((item, i) => (
            <div className="sv-s7__item" key={i}>
              <button
                className="sv-s7__question"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span>{item.question}</span>
                <svg
                  width="24" height="24" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round"
                  className={`sv-s7__caret${openFaq === i ? ' sv-s7__caret--open' : ''}`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {openFaq === i && (
                <p className="sv-s7__answer">{item.answer}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 8 — CTA BANNER ── */}
      <section className="sv-s8">
        <h2 className="sv-s8__title">Let's Create Something Extraordinary Together</h2>
        <p className="sv-s8__subtitle">Tell us about your event and we'll help bring it to life.</p>
        <button className="sv-s8__btn" onClick={() => setShowConsultation(true)}>
          START PLANNING
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </section>

      {/* ── SECTION 9 — RECENT GLIMPSES ── */}
      <section className="pw-s3">
        <h2 className="pw-s3__title">Recent Glimpses</h2>
        <div className="pw-s3__row">
          {[
            { img: '/images/glimpse-1.jpg', name: 'Samyuktha & Vedh', location: 'Hyderabad', textTop: false },
            { img: '/images/glimpse-2.jpg', name: 'Harshi & Madhav',  location: 'Udaipur',   textTop: true  },
            { img: '/images/glimpse-3.jpg', name: 'Harshi & Madhav',  location: 'Udaipur',   textTop: false },
            { img: '/images/glimpse-4.jpg', name: 'Harshi & Madhav',  location: 'Udaipur',   textTop: false },
            { img: '/images/glimpse-5.jpg', name: 'Harshi & Madhav',  location: 'Udaipur',   textTop: false },
          ].map((card, i) => (
            <div key={i} className={`pw-s3__card ${i % 2 === 0 ? 'pw-s3__card--down' : 'pw-s3__card--up'}`}>
              <img src={card.img} alt={card.name} className="pw-s3__card-img" />
              <div className={`pw-s3__card-info${card.textTop ? ' pw-s3__card-info--top' : ''}`}>
                <span className="pw-s3__card-name">{card.name}</span>
                <span className="pw-s3__card-location">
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

      <ConsultationModal isOpen={showConsultation} onClose={() => setShowConsultation(false)} />
      <TestimonialModal
        isOpen={selectedTestimonial !== null}
        onClose={() => setSelectedTestimonial(null)}
        testimonial={selectedTestimonial}
      />
    </div>
  );
}