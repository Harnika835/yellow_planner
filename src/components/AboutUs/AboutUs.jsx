import React, { useState,useEffect } from 'react';
import TestimonialModal from '../TestimonialModal/TestimonialModal';
import './AboutUs.css';

const RoundedStar = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
      fill="#FCA83C" stroke="#FCA83C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    />
  </svg>
);

const STEPS = ['discover', 'plan', 'design', 'coordinate', 'celebrate'];

/* Which connector index to animate for each active step (step→next) */
const STEP_CONNECTOR = { discover: 0, plan: 1, design: 2, coordinate: 3, celebrate: -1 };

/* Connector path data — 4 paths linking the 5 steps */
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

/* Mobile-native connector layout — matches .au-s3__step mobile positions
   (86px cards, tighter 115px column spacing, wider 180px vertical stagger)
   so the dashed paths meet the card edges exactly instead of being a
   non-uniformly stretched copy of the desktop zigzag. */
const CONNECTORS_MOBILE = [
  {
    path: 'M 43 96 L 43 209 Q 43 233 67 233 L 115 233',
    diamonds: [{ cx: 43, cy: 96 }, { cx: 115, cy: 233 }],
  },
  {
    path: 'M 158 190 L 158 77 Q 158 53 182 53 L 230 53',
    diamonds: [{ cx: 158, cy: 190 }, { cx: 230, cy: 53 }],
  },
  {
    path: 'M 316 53 L 364 53 Q 388 53 388 77 L 388 190',
    diamonds: [{ cx: 316, cy: 53 }, { cx: 388, cy: 190 }],
  },
  {
    path: 'M 431 233 L 479 233 Q 503 233 503 209 L 503 96',
    diamonds: [{ cx: 431, cy: 233 }, { cx: 503, cy: 96 }],
  },
];

const philosophyCards = {
  wisdom: {
    title: 'Wisdom',
    image: '/images/au-wisdom.png',
    imgWidth: 291,
    imgHeight: 190,
    description: 'Every extraordinary event begins with thoughtful planning. We approach every celebration with insight, strategy, and attention to detail, ensuring every decision contributes to a seamless experience.',
  },
  stability: {
    title: 'Stability',
    image: '/images/au-stability.png',
    imgWidth: 46,
    imgHeight: 232,
    description: 'Strong relationships, trusted partnerships, and flawless coordination form the foundation of our work. We bring structure to complexity and confidence to every celebration.',
  },
  beginnings: {
    title: 'New Beginnings',
    image: '/images/au-beginnings.png',
    imgWidth: 239,
    imgHeight: 213,
    description: "Every event marks a meaningful moment. Whether it's a wedding, milestone celebration, or corporate gathering, we create experiences that become cherished memories.",
  },
};

export default function AboutUs() {
  const [activeCard, setActiveCard] = useState(null);
  const [activeStep, setActiveStep] = useState('discover');
  const [isMobile, setIsMobile] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      i = (i + 1) % STEPS.length;
      setActiveStep(STEPS[i]);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCircle = (card) => setActiveCard(prev => prev === card ? null : card);

  return (
    <div className="au-page">
      {/* ── SECTION 1: ABOUT US INTRO ── */}
{/*
  Place this inside AboutUs.jsx return, as the first section after the opening <div className="au-page">.
  Import the CSS: import './AboutUs.css';
*/}

<section className="au-s1">

  {/* ── HERO BLOCK ── */}
  <div className="au-s1__hero">

    {/* Tagline */}
    <h2 className="au-s1__tagline">
      Creating Extraordinary Celebrations Since 2014
    </h2>

    {/* Photo collage */}
    <div className="au-s1__collage">
      <img src="/images/au-photo-1.png" alt="" className="au-s1__photo au-s1__photo--1" />
      <img src="/images/au-photo-2.png" alt="" className="au-s1__photo au-s1__photo--2" />
      <img src="/images/au-photo-3.png" alt="" className="au-s1__photo au-s1__photo--3" />
      <img src="/images/au-photo-4.png" alt="" className="au-s1__photo au-s1__photo--4" />
      <img src="/images/au-photo-5.png" alt="" className="au-s1__photo au-s1__photo--5" />
      <img src="/images/au-photo-6.png" alt="" className="au-s1__photo au-s1__photo--6" />
    </div>

    {/* Description */}
    <p className="au-s1__desc">
      For over 11 years, Yellow Planners has been transforming ideas into unforgettable experiences through creativity, precision, and seamless execution.
    </p>

    {/* Decorative divider */}
    <div className="au-s1__divider">
      <span className="au-s1__divider-line" />
      <img src="/images/au-divider-icon.png" alt="" className="au-s1__divider-icon" />
      <span className="au-s1__divider-line" />
    </div>

  </div>

  {/* ── OUR STORY CARD ── */}
  <div className="au-s1__story-card">

    {/* Left: Our Story label */}
    <div className="au-s1__story-label-wrap">
      <span className="au-s1__story-label">Our Story</span>
      {/* Dashed curve decorative line */}
      <svg className="au-s1__story-curve" viewBox="-10 -10 264 246" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M 244 0 A 244 226 0 0 0 0 226"
          stroke="#E08F21"
          strokeWidth="2"
          strokeDasharray="10 10"
          fill="none"
        />
        <circle cx="244" cy="0" r="7" fill="#E08F21" />
        <circle cx="0" cy="226" r="7" fill="#E08F21" />
      </svg>
    </div>

    {/* Right: story content */}
    <div className="au-s1__story-content">
      <h3 className="au-s1__story-subtitle">
        A Journey Built on Trust, Creativity &amp; Celebration
      </h3>

      <div className="au-s1__story-body">
        <p>
          Yellow Planners was founded in 2014 by <strong>Mr. Chunduri Phani</strong>, an MBA graduate driven by a passion for creating meaningful experiences. What started as a vision to bring people together through thoughtfully curated celebrations soon grew into one of Hyderabad's trusted event planning brands.
        </p>
        <p>
          From intimate family gatherings and milestone celebrations to grand weddings, corporate events, and destination experiences, our journey has been shaped by creativity, dedication, and an unwavering commitment to excellence. Over the years, we have successfully planned and executed more than 1000 events, each tailored to reflect the unique story and vision of our clients.
        </p>
        <p>
          At the heart of Yellow Planners is a simple belief: every celebration deserves care, attention, and flawless execution. We focus on building lasting relationships with our clients, understanding their aspirations, and transforming ideas into unforgettable experiences. By combining thoughtful planning, innovative design, and seamless coordination, we create events that are not only beautifully executed but also deeply personal.
        </p>
        <p>
          Today, with over 12+ years of experience, Yellow Planners continues to craft extraordinary celebrations that leave lasting impressions and cherished memories.
        </p>
      </div>
    </div>

  </div>

  {/* ── OUR PHILOSOPHY + LOGO ── */}
  <div className="au-s1__philosophy">

    {/* "Our Philosophy" label + dashed curve */}
    <div className="au-s1__phil-label-wrap">
      <span className="au-s1__phil-label">Our Philosophy</span>
      <svg className="au-s1__phil-curve" viewBox="-10 -10 264 246" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M 244 0 A 244 226 0 0 0 0 226"
          stroke="#E08F21"
          strokeWidth="2"
          strokeDasharray="10 10"
          fill="none"
        />
        <circle cx="244" cy="0" r="7" fill="#E08F21" />
        <circle cx="0" cy="226" r="7" fill="#E08F21" />
      </svg>
    </div>

    {/* Logo display */}
    <div className="au-s1__logo-block">
      <div className="au-s1__logo-ellipse au-s1__logo-ellipse--tl" onClick={() => handleCircle('wisdom')} />
      <div className="au-s1__logo-ellipse au-s1__logo-ellipse--br" onClick={() => handleCircle('stability')} />
      <div className="au-s1__logo-ellipse au-s1__logo-ellipse--flower" onClick={() => handleCircle('beginnings')} />

      <img
        src="/images/logo-large.png"
        alt="Yellow Planners"
        className="au-s1__logo-img"
      />
    </div>

    {/* Philosophy card overlay — shown on circle click */}
    {activeCard && (
      <div className="au-phil-overlay" onClick={() => setActiveCard(null)}>
        <div className="au-phil-card" onClick={(e) => e.stopPropagation()}>
          <button 
            type="button" 
            className="au-phil-card__close" 
            onClick={() => setActiveCard(null)}
            aria-label="Close philosophy details"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          
          <img
            src={philosophyCards[activeCard].image}
            alt={philosophyCards[activeCard].title}
            className="au-phil-card__img"
            style={{ width: philosophyCards[activeCard].imgWidth, height: philosophyCards[activeCard].imgHeight }}
          />
          <div className="au-phil-card__content">
            <h3 className="au-phil-card__title">{philosophyCards[activeCard].title}</h3>
            <p className="au-phil-card__desc">{philosophyCards[activeCard].description}</p>
          </div>
        </div>
      </div>
    )}

  </div>

</section>

{/* ── SECTION 2: WHY CLIENTS CHOOSE US ── */}
{/* Add directly after </section> of au-s1 in AboutUs.jsx */}

<section className="au-s2">

  {/* Decorative illustration — top left, behind card */}
  <img src="/images/au-decor-event.png" alt="" className="au-s2__decor au-s2__decor--left" />

  {/* Decorative illustration — bottom right, behind card */}
  <img src="/images/au-decor-event.png" alt="" className="au-s2__decor au-s2__decor--right" />

  {/* ── INNER CARD ── */}
  <div className="au-s2__card">

    {/* ── TOP ROW: two feature cards ── */}
    <div className="au-s2__top-row">
      <div className="au-s2__feature-card">
        <span className="au-s2__feature-title">Personalized Planning</span>
        <span className="au-s2__feature-sub">Every event is tailored.</span>
      </div>
      <div className="au-s2__feature-card au-s2__feature-card--right">
        <span className="au-s2__feature-title">Creative Design</span>
        <span className="au-s2__feature-sub">Unique Concepts &amp; Décor.</span>
      </div>
    </div>

    {/* ── MIDDLE: icons left + heading center + icons right ── */}
    <div className="au-s2__middle">

      {/* Left: top icon + bottom icon */}
      <div className="au-s2__icons-col">
        <div className="au-s2__icon-box au-s2__icon-box--planning">
          <div className="au-s2__icon" style={{WebkitMaskImage:'url(/images/au-icon-planning.png)',maskImage:'url(/images/au-icon-planning.png)'}} />
        </div>
        <div className="au-s2__icon-box au-s2__icon-box--execution">
          <div className="au-s2__icon" style={{WebkitMaskImage:'url(/images/au-icon-execution.png)',maskImage:'url(/images/au-icon-execution.png)'}} />
        </div>
      </div>

      {/* Center heading */}
      <h2 className="au-s2__heading">Why Clients Choose Us</h2>

      {/* Right: top icon + bottom icon */}
      <div className="au-s2__icons-col">
        <div className="au-s2__icon-box au-s2__icon-box--design">
          <div className="au-s2__icon" style={{WebkitMaskImage:'url(/images/au-icon-design.png)',maskImage:'url(/images/au-icon-design.png)'}} />
        </div>
        <div className="au-s2__icon-box au-s2__icon-box--stress">
          <div className="au-s2__icon" style={{WebkitMaskImage:'url(/images/au-icon-stress.png)',maskImage:'url(/images/au-icon-stress.png)'}} />
        </div>
      </div>

    </div>

    {/* ── BOTTOM ROW: two feature cards ── */}
    <div className="au-s2__bottom-row">
      <div className="au-s2__feature-card">
        <span className="au-s2__feature-title">Flawless Execution</span>
        <span className="au-s2__feature-sub">End-to-end coordination.</span>
      </div>
      <div className="au-s2__feature-card au-s2__feature-card--right">
        <span className="au-s2__feature-title">Stress-Free Experience</span>
        <span className="au-s2__feature-sub">We handle the details with care.</span>
      </div>
    </div>

  </div>

</section>
{/* ── SECTION 3: OUR PROCESS ── */}
<section className="au-s3">

  <div className="au-s3__inner">

    {/* Title */}
    <h2 className="au-s3__title">Our Process</h2>

    {/* Process flow — wrapped in a scroll container so it can scroll horizontally on mobile
        while the native 1084px-wide zigzag (flow/connector/steps) stays unscaled. */}
    <div className="au-s3__flow-scroll">
    <div className="au-s3__flow">

      {/* SVG dashed connector paths — active connector animates as marching dashes.
          Same native-size zigzag is reused on mobile inside a horizontal scroll container. */}
      <svg className="au-s3__connector" viewBox={isMobile ? "0 0 546 276" : "0 0 1084 321"} width={isMobile ? "546" : "1084"} height={isMobile ? "276" : "321"} fill="none" xmlns="http://www.w3.org/2000/svg">
        {(isMobile ? CONNECTORS_MOBILE : CONNECTORS).map((conn, idx) => {
          const active = STEP_CONNECTOR[activeStep] === idx;
          return (
            <g key={idx}>
              <path
                d={conn.path}
                className={active ? 'au-s3__conn--active' : 'au-s3__conn--inactive'}
                fill="none"
              />
              {conn.diamonds.map((d, di) => (
                <polygon
                  key={di}
                  points={`${d.cx},${d.cy - 8.485} ${d.cx + 8.485},${d.cy} ${d.cx},${d.cy + 8.485} ${d.cx - 8.485},${d.cy}`}
                  className={active ? 'au-s3__diamond--active' : 'au-s3__diamond--inactive'}
                />
              ))}
            </g>
          );
        })}
      </svg>

      {/* Render all steps as direct siblings inside the flow wrapper for absolute positioning */}
      {[
        { key: 'discover',  label: 'Discover',  icon: '/images/au-proc-discover.png' },
        { key: 'plan',      label: 'Plan',      icon: '/images/au-proc-plan.png' },
        { key: 'design',    label: 'Design',    icon: '/images/au-proc-design.png' },
        { key: 'coordinate',label: 'Coordinate',icon: '/images/au-proc-coordinate.png' },
        { key: 'celebrate', label: 'Celebrate', icon: '/images/au-proc-celebrate.png' },
      ].map(({ key, label, icon }) => (
        <div
          key={key}
          className={`au-s3__step au-s3__step--${key}${activeStep === key ? ' au-s3__step--active' : ''}`}
        >
          <img src={icon} alt={label} className="au-s3__step-icon" />
          <span className="au-s3__step-label">{label}</span>
        </div>
      ))}

    </div>
    </div>
  </div>
</section>
{/* ── SECTION 4: AWARDS & RECOGNITION ── */}
<section className="au-s4">

  {/* Decorative floral watermark — right side */}
  <img src="/images/au-awards-floral.png" alt="" className="au-s4__watermark" />

  <div className="au-s4__inner">

    {/* Title */}
    <h2 className="au-s4__title">Awards &amp; Recognition</h2>

    {/* Logo row — wrapped in container and track for infinite horizontal scrolling marquee */}
    <div className="au-s4__logos-container">
      <div className="au-s4__logos-track">
        {/* Group 1 */}
        <div className="au-s4__logos-group">
          {[1, 2, 3, 4].map((i) => (
            <div className="au-s4__logo-card" key={`g1-${i}`}>
              <img
                src="/images/au-tcei-logo.png"
                alt="TCEI — Telangana Chamber of Events Industry"
                className="au-s4__logo-img"
              />
            </div>
          ))}
        </div>
        {/* Group 2 — duplicate for seamless loop */}
        <div className="au-s4__logos-group">
          {[1, 2, 3, 4].map((i) => (
            <div className="au-s4__logo-card" key={`g2-${i}`}>
              <img
                src="/images/au-tcei-logo.png"
                alt="TCEI — Telangana Chamber of Events Industry"
                className="au-s4__logo-img"
              />
            </div>
          ))}
        </div>
      </div>
    </div>

  </div>
</section>
{/* ── SECTION 5: EVENTS WE CURATE ── */}
<section className="au-s5">
  <div className="au-s5__inner">

    {/* Title */}
    <h2 className="au-s5__title">Events we Curate</h2>

    {/* Tag grid — 4 columns */}
    <div className="au-s5__grid">

      {/* Column 1 */}
      <div className="au-s5__col">
        <span className="au-s5__tag">Weddings</span>
        <span className="au-s5__tag">Corporate Events</span>
        <span className="au-s5__tag">Engagement</span>
      </div>

      {/* Column 2 */}
      <div className="au-s5__col">
        <span className="au-s5__tag">Destination Weddings</span>
        <span className="au-s5__tag">Birthdays</span>
      </div>

      {/* Column 3 */}
      <div className="au-s5__col">
        <span className="au-s5__tag">Bridal Shower</span>
        <span className="au-s5__tag">Baby Shower</span>
      </div>

      {/* Column 4 */}
      <div className="au-s5__col">
        <span className="au-s5__tag">Anniversaries</span>
        <span className="au-s5__tag">House Warming</span>
      </div>

    </div>
  </div>
</section>
{/* ── SECTION 6: CLIENT TESTIMONIALS + CTA ── */}
<section className="au-s6">

  {/* Title */}
  <h2 className="au-s6__title">Client Testimonials</h2>

  {/* 3 Testimonial Cards */}
  <div className="au-s6__cards">

    {[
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
    ].map((card, i) => (
      <div className="au-s6__card" key={i}>
        <img src={card.img} alt={card.name} className="au-s6__card-img" />
        <div className="au-s6__card-body">
          <span className="au-s6__card-name">{card.name}</span>
          <div className="au-s6__card-stars">
            {Array.from({ length: card.stars }).map((_, j) => (
              <RoundedStar key={j} size={16} />
            ))}
          </div>
          <p className="au-s6__card-text">{card.text}</p>
          <button 
            className="au-s6__read-more"
            onClick={() => setSelectedTestimonial(card)}
          >
            Read More
            <svg width="13.75" height="13.75" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polyline points="1,2.5 7,8 13,2.5" stroke="#F99F21" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              <polyline points="1,7 7,12.5 13,7" stroke="#F99F21" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
          </button>
        </div>
      </div>
    ))}

  </div>

  {/* CTA Banner */}
  <div className="au-s6__cta">
    <div className="au-s6__cta-text">
      <h3 className="au-s6__cta-title">Let's Create Something Extraordinary Together</h3>
      <p className="au-s6__cta-sub">
        Whether you're planning an intimate gathering or a grand celebration, we're here to bring your vision to life.
      </p>
    </div>
    <button className="au-s6__cta-btn">PLAN YOUR EVENT →</button>
  </div>

</section>
      <TestimonialModal
        isOpen={selectedTestimonial !== null}
        onClose={() => setSelectedTestimonial(null)}
        testimonial={selectedTestimonial}
      />
    </div>
  );
}