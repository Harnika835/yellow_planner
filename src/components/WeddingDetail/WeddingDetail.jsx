import React, { useState } from 'react';
import TestimonialModal from '../TestimonialModal/TestimonialModal';
import './WeddingDetail.css';
import '../PortfolioWeddings/PortfolioWeddings.css';
import '../Portfolio/Portfolio.css';
import '../AboutUs/AboutUs.css';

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

const eventTabs = ['Complete Event', 'Vision', 'Challenge', 'Solution'];
const photoTabs = ['All', 'Bride & Bride Groom', 'Wedding', 'Reception'];

const visionContent = {
  images: [
    '/images/wd-vision-1.png',
    '/images/wd-vision-2.png',
    '/images/wd-vision-3.png',
  ],
  paragraphs: [
    <>The couple envisioned a wedding that celebrated their <b>South Indian heritage</b> while offering guests a <b>luxurious and immersive cultural experience.</b></>,
    <>Inspired by <b>temple architecture, traditional handloom patterns, and sacred symbolism,</b> they wanted every detail to feel meaningful, elegant, and deeply rooted in tradition.</>,
  ],
};

const challengeContent = {
  images: [
    '/images/wd-challenge-1.png',
    '/images/wd-challenge-2.png',
    '/images/wd-challenge-3.png',
    '/images/wd-challenge-4.png',
    '/images/wd-challenge-5.png',
  ],
  paragraph:
    'Transforming a modern event venue into an authentic temple-inspired setting required balancing grandeur with cultural authenticity. The project involved managing multiple ceremonies, coordinating numerous vendors, and ensuring a seamless guest experience for over 500 attendees across multiple events.',
};

const solutionContent = {
  images: [
    '/images/wd-solution-1.png',
    '/images/wd-solution-2.png',
    '/images/wd-solution-3.png',
    '/images/wd-solution-4.png',
    '/images/wd-solution-5.png',
  ],
  paragraph:
    'Our team developed a complete design narrative inspired by South Indian temple towns. From custom gopuram-inspired backdrops and sacred pathway installations to handloom-inspired décor elements and brass accents, every detail was thoughtfully curated. Alongside design execution, we managed guest hospitality, vendor coordination, venue logistics, RSVP management, and on-ground event operations to ensure a flawless experience.',
};
const photoGridRows = [
  // Row 1 & 3 — 3 cols (tall | wide | narrow)
  [
    { key: 'r1c1', img: '/images/wd-grid-1.png', cls: 'wd-s1__photo--r1c3' },
    { key: 'r1c2', img: '/images/wd-grid-2.png', cls: 'wd-s1__photo--r1c2' },
    { key: 'r1c3', img: '/images/wd-grid-3.png', cls: 'wd-s1__photo--r1c3' },
  ],
  // Row 2 & 4 — 2 cols (wide | wide)
  [
    { key: 'r2c1', img: '/images/wd-grid-4.png', cls: 'wd-s1__photo--r2c1' },
    { key: 'r2c2', img: '/images/wd-grid-5.png', cls: 'wd-s1__photo--r2c2' },
  ],
  [
    { key: 'r3c1', img: '/images/wd-grid-6.png',  cls: 'wd-s1__photo--r1c3' },
    { key: 'r3c2', img: '/images/wd-grid-7.png',  cls: 'wd-s1__photo--r1c2' },
    { key: 'r3c3', img: '/images/wd-grid-8.png',  cls: 'wd-s1__photo--r1c3' },
  ],
  [
    { key: 'r4c1', img: '/images/wd-grid-9.png',  cls: 'wd-s1__photo--r2c1' },
    { key: 'r4c2', img: '/images/wd-grid-10.png', cls: 'wd-s1__photo--r2c2' },
  ],
];

// Flat list of all grid images for lightbox navigation
const allGridImages = photoGridRows.flat().map((card) => card.img);

export default function WeddingDetail() {
  const [activeEventTab, setActiveEventTab] = useState('Complete Event');
  const [activePhotoTab, setActivePhotoTab] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  const openLightbox = (idx) => setLightbox(idx);
  const closeLightbox = () => setLightbox(null);
  const prevSlide = (e) => { e.stopPropagation(); setLightbox((lightbox - 1 + allGridImages.length) % allGridImages.length); };
  const nextSlide = (e) => { e.stopPropagation(); setLightbox((lightbox + 1) % allGridImages.length); };

  return (
    <div className="wd-page">

      {/* ── LIGHTBOX ── */}
      {lightbox !== null && (
        <div className="pw-lightbox" onClick={closeLightbox}>
          <button className="pw-lightbox__close" onClick={closeLightbox}>✕</button>
          <button className="pw-lightbox__arrow pw-lightbox__arrow--left" onClick={prevSlide}>‹</button>
          <div className="pw-lightbox__frame" onClick={(e) => e.stopPropagation()}>
            <img src="/images/logo.png" alt="Yellow Planners" className="pw-lightbox__logo" />
            <p className="pw-lightbox__name">Shreshta X Praful</p>
            <img src={allGridImages[lightbox]} alt="" className="pw-lightbox__img" />
            <span className="pw-lightbox__counter">{String(lightbox + 1).padStart(2,'0')}/{String(allGridImages.length).padStart(2,'0')}</span>
          </div>
          <button className="pw-lightbox__arrow pw-lightbox__arrow--right" onClick={nextSlide}>›</button>
        </div>
      )}

      {/* ── SECTION 1 ── */}
      <section className="wd-s1">

        {/* Hero strip — 4 images side by side */}
        <div className="wd-s1__hero-strip">
          <img src="/images/wd-hero-1.png" alt="" className="wd-s1__hero-img" />
          <img src="/images/wd-hero-2.png" alt="" className="wd-s1__hero-img" />
          <img src="/images/wd-hero-3.png" alt="" className="wd-s1__hero-img" />
          <img src="/images/wd-hero-4.png" alt="" className="wd-s1__hero-img" />
        </div>

        {/* Title */}
        <h1 className="wd-s1__title">Shreshta X Praful</h1>

        {/* Meta row — infinite ticker */}
        <div className="wd-s1__meta-ticker">
          <div className="wd-s1__meta">
            {[0, 1].map((copy) => (
              <div key={copy} className="wd-s1__meta-track" aria-hidden={copy === 1}>
                <span className="wd-s1__meta-label">Location</span>
                <span className="wd-s1__meta-value">Hyderabad</span>
                <span className="wd-s1__meta-dot" />
                <span className="wd-s1__meta-label">Duration</span>
                <span className="wd-s1__meta-value">2 Days</span>
                <span className="wd-s1__meta-dot" />
                <span className="wd-s1__meta-label">Guests</span>
                <span className="wd-s1__meta-value">500+</span>
                <span className="wd-s1__meta-dot" />
                <span className="wd-s1__meta-label">Vendors Managed</span>
                <span className="wd-s1__meta-value">35+</span>
                <span className="wd-s1__meta-dot" />
                <span className="wd-s1__meta-label">Team Members</span>
                <span className="wd-s1__meta-value">20+</span>
                <span className="wd-s1__meta-dot" />
              </div>
            ))}
          </div>
        </div>

        {/* Event tabs */}
        <div className="wd-s1__event-tabs">
          {eventTabs.map((tab) => (
            <button
              key={tab}
              className={`wd-s1__event-tab${activeEventTab === tab ? ' wd-s1__event-tab--active' : ''}`}
              onClick={() => setActiveEventTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeEventTab === 'Complete Event' ? (
          <>
            {/* Photo filter tabs */}
            <div className="wd-s1__photo-tabs">
              {photoTabs.map((tab) => (
                <button
                  key={tab}
                  className={`wd-s1__photo-tab${activePhotoTab === tab ? ' wd-s1__photo-tab--active' : ''}`}
                  onClick={() => setActivePhotoTab(tab)}
                >
                  {tab}
                  {activePhotoTab === tab && <span className="wd-s1__photo-tab-bar" />}
                </button>
              ))}
            </div>

            {/* Photo grid — 4 rows */}
            <div className="wd-s1__photo-grid">
              {(() => {
                let flatIdx = 0;
                return photoGridRows.map((row, ri) => (
                  <div
                    key={ri}
                    className={`wd-s1__photo-row wd-s1__photo-row--${ri % 2 === 0 ? 'odd' : 'even'}`}
                  >
                    {row.map((card) => {
                      const idx = flatIdx++;
                      return (
                        <div
                          key={card.key}
                          className={`wd-s1__photo-card ${card.cls}`}
                          onClick={() => openLightbox(idx)}
                          style={{ cursor: 'pointer' }}
                        >
                          <img src={card.img} alt="" className="wd-s1__photo-card-img" />
                        </div>
                      );
                    })}
                  </div>
                ));
              })()}
            </div>

            {/* Logo below grid */}
            <div className="wd-s1__logo-wrap">
              <img src="/images/logo.png" alt="Yellow Planners" className="wd-s1__logo" />
            </div>
          </>
        ) : activeEventTab === 'Vision' ? (
          <>
            <div className="wd-s1__vision">
              <div className="wd-s1__vision-collage">
                <img src={visionContent.images[0]} alt="" className="wd-s1__vision-img wd-s1__vision-img--1" />
                <img src={visionContent.images[1]} alt="" className="wd-s1__vision-img wd-s1__vision-img--2" />
                <img src={visionContent.images[2]} alt="" className="wd-s1__vision-img wd-s1__vision-img--3" />
              </div>
              <div className="wd-s1__vision-text">
                {visionContent.paragraphs.map((p, i) => (
                  <p className="wd-s1__vision-para" key={i}>{p}</p>
                ))}
              </div>
            </div>

            {/* Logo centered below collage + text */}
            <div className="wd-s1__logo-wrap wd-s1__logo-wrap--vision">
              <img src="/images/logo.png" alt="Yellow Planners" className="wd-s1__logo" />
            </div>
          </>
        ) : activeEventTab === 'Challenge' ? (
          <>
            <div className="wd-s1__challenge">
              <div className="wd-s1__challenge-collage">
                <img src={challengeContent.images[0]} alt="" className="wd-s1__challenge-img wd-s1__challenge-img--1" />
                <img src={challengeContent.images[1]} alt="" className="wd-s1__challenge-img wd-s1__challenge-img--2" />
                <img src={challengeContent.images[2]} alt="" className="wd-s1__challenge-img wd-s1__challenge-img--3" />
                <img src={challengeContent.images[3]} alt="" className="wd-s1__challenge-img wd-s1__challenge-img--4" />
                <img src={challengeContent.images[4]} alt="" className="wd-s1__challenge-img wd-s1__challenge-img--5" />
              </div>

              <p className="wd-s1__challenge-para">{challengeContent.paragraph}</p>
            </div>

            {/* Logo below challenge collage */}
            <div className="wd-s1__logo-wrap wd-s1__logo-wrap--challenge">
              <img src="/images/logo.png" alt="Yellow Planners" className="wd-s1__logo" />
            </div>
          </>
        ) : activeEventTab === 'Solution' ? (
          <>
            <div className="wd-s1__solution">
              <div className="wd-s1__solution-collage">
                <img src={solutionContent.images[0]} alt="" className="wd-s1__solution-img wd-s1__solution-img--1" />
                <img src={solutionContent.images[1]} alt="" className="wd-s1__solution-img wd-s1__solution-img--2" />
                <img src={solutionContent.images[2]} alt="" className="wd-s1__solution-img wd-s1__solution-img--3" />
                <img src={solutionContent.images[3]} alt="" className="wd-s1__solution-img wd-s1__solution-img--4" />
                <img src={solutionContent.images[4]} alt="" className="wd-s1__solution-img wd-s1__solution-img--5" />
              </div>

              <p className="wd-s1__solution-para">{solutionContent.paragraph}</p>
            </div>

            {/* Logo below solution collage */}
            <div className="wd-s1__logo-wrap wd-s1__logo-wrap--solution">
              <img src="/images/logo.png" alt="Yellow Planners" className="wd-s1__logo" />
            </div>
          </>
        ) : null}

      </section>

      {/* ── SECTION 2: RECENT PROJECTS / RECENT GLIMPSES ── */}
      {activeEventTab === 'Vision' ? (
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
              <div
                key={i}
                className={`pw-s3__card ${i % 2 === 0 ? 'pw-s3__card--down' : 'pw-s3__card--up'}`}
              >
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
      ) : (
        <section className="pw-s2">
          <div className="pw-s2__inner">

            <div className="pw-s2__header">
              <h2 className="pw-s2__title">Recent Projects</h2>
              <span className="pw-s2__arrow">→</span>
            </div>

            <div className="pw-s2__cards">

              <div className="pw-s2__card">
                <img src="/images/p-card-1.png" alt="Simi & Nani" className="pw-s2__card-img" />
                <div className="pw-s2__card-overlay">
                  <p className="pw-s2__card-name">Simi &amp; Nani</p>
                  <div className="pw-s2__card-meta">
                    <img src="/images/p-card-overlay-location.png" alt="" className="pw-s2__meta-icon" />
                    <span>Hyderabad</span>
                  </div>
                  <div className="pw-s2__card-meta">
                    <img src="/images/p-card-overlay-guests.png" alt="" className="pw-s2__meta-icon" />
                    <span>500 Guests</span>
                  </div>
                  <div className="pw-s2__card-meta">
                    <img src="/images/p-card-overlay-days.png" alt="" className="pw-s2__meta-icon" />
                    <span>4 Days</span>
                  </div>
                </div>
              </div>

              <div className="pw-s2__card">
                <img src="/images/p-card-2.png" alt="Rahul & Priya" className="pw-s2__card-img" />
                <div className="pw-s2__card-overlay">
                  <p className="pw-s2__card-name">Rahul &amp; Priya</p>
                  <div className="pw-s2__card-meta">
                    <img src="/images/p-card-overlay-location.png" alt="" className="pw-s2__meta-icon" />
                    <span>Hyderabad</span>
                  </div>
                  <div className="pw-s2__card-meta">
                    <img src="/images/p-card-overlay-guests.png" alt="" className="pw-s2__meta-icon" />
                    <span>300 Guests</span>
                  </div>
                  <div className="pw-s2__card-meta">
                    <img src="/images/p-card-overlay-days.png" alt="" className="pw-s2__meta-icon" />
                    <span>2 Days</span>
                  </div>
                </div>
              </div>

              <div className="pw-s2__card">
                <img src="/images/p-card-3.png" alt="Arjun & Meera" className="pw-s2__card-img" />
                <div className="pw-s2__card-overlay">
                  <p className="pw-s2__card-name">Arjun &amp; Meera</p>
                  <div className="pw-s2__card-meta">
                    <img src="/images/p-card-overlay-location.png" alt="" className="pw-s2__meta-icon" />
                    <span>Hyderabad</span>
                  </div>
                  <div className="pw-s2__card-meta">
                    <img src="/images/p-card-overlay-guests.png" alt="" className="pw-s2__meta-icon" />
                    <span>400 Guests</span>
                  </div>
                  <div className="pw-s2__card-meta">
                    <img src="/images/p-card-overlay-days.png" alt="" className="pw-s2__meta-icon" />
                    <span>3 Days</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* ── EVENTS WE CURATE — Vision / Challenge / Solution tabs ── */}
      {activeEventTab !== 'Complete Event' && (
        <section className="au-s5">
          <div className="au-s5__inner">
            <h2 className="au-s5__title">Events we Curate</h2>
            <div className="au-s5__grid">
              <div className="au-s5__col">
                <span className="au-s5__tag">Weddings</span>
                <span className="au-s5__tag">Corporate Events</span>
                <span className="au-s5__tag">Engagement</span>
              </div>
              <div className="au-s5__col">
                <span className="au-s5__tag">Destination Weddings</span>
                <span className="au-s5__tag">Birthdays</span>
              </div>
              <div className="au-s5__col">
                <span className="au-s5__tag">Bridal Shower</span>
                <span className="au-s5__tag">Baby Shower</span>
              </div>
              <div className="au-s5__col">
                <span className="au-s5__tag">Anniversaries</span>
                <span className="au-s5__tag">House Warming</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── CLIENT TESTIMONIALS — before CTA on Vision / Challenge / Solution tabs ── */}
      {activeEventTab !== 'Complete Event' && (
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
                    <svg width="13.75" height="13.75" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <polyline points="1,2.5 7,8 13,2.5" stroke="#F99F21" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                      <polyline points="1,7 7,12.5 13,7" stroke="#F99F21" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── CTA BANNER ── */}
      <section className="pw-s6">
        <div className="pw-s6__banner">
          <h2 className="pw-s6__banner-title">Your Story Could Be Next</h2>
          <p className="pw-s6__banner-sub">
            Let's create a celebration that reflects your vision and leaves lasting memories.
          </p>
          <button className="pw-s6__banner-btn">PLAN YOUR EVENT →</button>
        </div>
        <div className="pw-s6__stats">
          <span className="pw-s6__stats-text">
            1000+ Events | 11+ Years | Trusted by Families &amp; Brands
          </span>
        </div>
      </section>

      {/* ── CLIENT TESTIMONIALS — after CTA on Complete Event tab only ── */}
      {activeEventTab === 'Complete Event' && (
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
                    <svg width="13.75" height="13.75" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <polyline points="1,2.5 7,8 13,2.5" stroke="#F99F21" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                      <polyline points="1,7 7,12.5 13,7" stroke="#F99F21" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <TestimonialModal
        isOpen={selectedTestimonial !== null}
        onClose={() => setSelectedTestimonial(null)}
        testimonial={selectedTestimonial}
      />

    </div>
  );
}