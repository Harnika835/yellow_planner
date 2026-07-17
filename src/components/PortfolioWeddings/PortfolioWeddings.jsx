import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TestimonialModal from '../TestimonialModal/TestimonialModal';
import './PortfolioWeddings.css';
import '../AboutUs/AboutUs.css';
import '../Portfolio/Portfolio.css';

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

const tabs = [
  { key: 'weddings',  label: 'Weddings',        icon: '/images/p-icon-weddings.png' },
  { key: 'corporate', label: 'Corporate Events', icon: '/images/p-icon-corporate.png' },
  { key: 'more',      label: 'More',             icon: '/images/p-icon-more.png' },
];

const cards = [
  { key: 'c1', image: '/images/p-card-1.png',    name: 'Samyuktha & Vedh',  location: 'Hyderabad' },
  { key: 'c2', image: '/images/p-card-2.png',    name: 'Harshi & Madhav',   location: 'Udaipur' },
  { key: 'c3', image: '/images/p-card-3.png',    name: 'Harshi & Madhav',   location: 'Udaipur' },
  { key: 'c4', image: '/images/plan-weddings.jpg', name: 'Harshi & Madhav', location: 'Udaipur' },
];

// 3 rows × 4 cards = 12 cards total (same 4 repeated)
const gridCards = [...cards, ...cards, ...cards];

export default function PortfolioWeddings() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('weddings');
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  return (
    <div className="pw-page">

      {/* ── SECTION 1: GRID ── */}
      <section className="pw-s1">

        {/* Hero text block — same as portfolio page */}
        <div className="p-s1__hero">
          <span className="p-s1__label">OUR WORK</span>
          <h1 className="p-s1__title">Celebrations We've Brought To Life</h1>
          <p className="p-s1__subtitle">
            Explore a collection of thoughtfully planned events, each crafted to reflect
            our clients' unique stories and vision.
          </p>
        </div>

        {/* Filter tabs — same as portfolio page */}
        <div className="pw-s1__tabs">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`pw-s1__tab${activeTab === tab.key ? ' pw-s1__tab--active' : ''}`}
              onClick={() => {
                setActiveTab(tab.key);
                if (tab.key === 'corporate') {
                  navigate('/portfolio', { state: { activeTab: 'corporate' } });
                } else if (tab.key === 'more') {
                  navigate('/portfolio', { state: { activeTab: 'more' } });
                }
              }}
            >
              <span className="pw-s1__tab-label">{tab.label}</span>
              <img src={tab.icon} alt={tab.label} className="pw-s1__tab-icon" />
            </button>
          ))}
        </div>

        {/* Section title */}
        <h2 className="pw-s1__title">Where Forever Begins</h2>

        {/* 4-col × 3-row card grid */}
        <div className="pw-s1__grid">
          {gridCards.map((card, idx) => (
            <div
              key={`${card.key}-${idx}`}
              className="pw-s1__card"
              onClick={idx === 0 ? () => navigate('/wedding-detail') : undefined}
              style={idx === 0 ? { cursor: 'pointer' } : undefined}
            >
              <img
                src={card.image}
                alt={card.name}
                className="pw-s1__card-img"
              />
              <div className="pw-s1__card-overlay">
                <p className="pw-s1__card-name">{card.name}</p>
                <p className="pw-s1__card-location">
                  <svg width="10" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {card.location}
                </p>
              </div>
            </div>
          ))}
        </div>

      </section>
      {/* ── SECTION 2: RECENT PROJECTS ── */}
<section className="pw-s2">

  <div className="pw-s2__inner">

  {/* Header row */}
  <div className="pw-s2__header">
    <h2 className="pw-s2__title">Recent Projects</h2>
    <span className="pw-s2__arrow">→</span>
  </div>

  {/* Cards row */}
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

  </div>{/* pw-s2__inner */}

</section>

      {/* ── SECTION 3: EVENTS WE CURATE ── */}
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

      {/* ── SECTION 4: RECENT GLIMPSES ── */}
      <section className="pw-s3">
        <div className="pw-s3__inner">
          <div className="pw-s3__header">
            <h2 className="pw-s3__title">Recent Glimpses</h2>
            <span className="pw-s3__arrow">→</span>
          </div>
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
        </div>
      </section>

      {/* ── SECTION 5: CLIENT TESTIMONIALS ── */}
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

      {/* ── SECTION 6: CTA BANNER ── */}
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
      <TestimonialModal
        isOpen={selectedTestimonial !== null}
        onClose={() => setSelectedTestimonial(null)}
        testimonial={selectedTestimonial}
      />
    </div>
  );
}