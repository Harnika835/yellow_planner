import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import TestimonialModal from '../TestimonialModal/TestimonialModal';
import './Portfolio.css';

// Import dropdown icons from assets
import birthdaysIcon from '../../assets/birthdays.png';
import housewarmingIcon from '../../assets/housewarming.png';
import destinationIcon from '../../assets/destination.png';
import anniversaryIcon from '../../assets/anniversary.png';

const dropdownItems = [
  { key: 'birthdays', label: 'Birthdays', icon: birthdaysIcon },
  { key: 'housewarming', label: 'Housewarming', icon: housewarmingIcon },
  { key: 'destination', label: 'Destination', icon: destinationIcon },
  { key: 'anniversary', label: 'Anniversary', icon: anniversaryIcon },
];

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

const recentProjects = [
  {
    key: 'simi',
    image: '/images/p-card-1.png',
    name: 'Simi & Nani',
    location: 'Hyderabad',
    guests: '500 Guests',
    days: '4 Days',
    hasOverlay: true,
  },
  {
    key: 'card2',
    image: '/images/p-card-2.png',
    name: 'Rahul & Priya',
    location: 'Hyderabad',
    guests: '300 Guests',
    days: '2 Days',
    hasOverlay: true,
  },
  {
    key: 'card3',
    image: '/images/p-card-3.png',
    name: 'Arjun & Meera',
    location: 'Hyderabad',
    guests: '400 Guests',
    days: '3 Days',
    hasOverlay: true,
  },
];

export default function Portfolio() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(location.state?.activeTab || 'weddings');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle route state changes (e.g. from /portfolio-weddings)
  useEffect(() => {
    if (location.state?.activeTab === 'more') {
      setIsDropdownOpen(true);
      setActiveTab('more');
    } else if (location.state?.activeTab) {
      setActiveTab(location.state.activeTab);
    }
  }, [location.state]);

  return (
    <div className="p-page">

      {/* ── SECTION 1: HERO ── */}
      <section className="p-s1">

        {/* Hero text block */}
        <div className="p-s1__hero">
          <span className="p-s1__label">OUR WORK</span>
          <h1 className="p-s1__title">Celebrations We've Brought To Life</h1>
          <p className="p-s1__subtitle">
            Explore a collection of thoughtfully planned events, each crafted to reflect
            our clients' unique stories and vision.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="p-s1__tabs">
          {tabs.map((tab) => {
            if (tab.key === 'more') {
              const activeDropdownItem = dropdownItems.find(item => item.key === activeTab);
              const isMoreActive = activeTab === 'more' || !!activeDropdownItem;
              return (
                <div
                  key={tab.key}
                  className="p-s1__tab-wrapper"
                  ref={dropdownRef}
                >
                  <button
                    className={`p-s1__tab${isMoreActive ? ' p-s1__tab--active' : ''}`}
                    onClick={() => setIsDropdownOpen(prev => !prev)}
                  >
                    <span className="p-s1__tab-label">
                      {activeDropdownItem ? activeDropdownItem.label : tab.label}
                    </span>
                    <span
                      className="p-s1__tab-icon"
                      aria-hidden="true"
                      style={{ WebkitMaskImage: `url(${activeDropdownItem ? activeDropdownItem.icon : tab.icon})`, maskImage: `url(${activeDropdownItem ? activeDropdownItem.icon : tab.icon})` }}
                    />
                  </button>
                  {isDropdownOpen && (
                    <div className="p-s1__dropdown">
                      {dropdownItems.map((item) => (
                        <button
                          key={item.key}
                          className="p-s1__dropdown-item"
                          onClick={() => {
                            setActiveTab(item.key);
                            setIsDropdownOpen(false);
                          }}
                        >
                          <span className="p-s1__dropdown-label">{item.label}</span>
                          <span className="p-s1__dropdown-icon" aria-hidden="true" style={{ WebkitMaskImage: `url(${item.icon})`, maskImage: `url(${item.icon})` }} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={tab.key}
                className={`p-s1__tab${activeTab === tab.key ? ' p-s1__tab--active' : ''}`}
                onClick={() => {
                  setActiveTab(tab.key);
                  if (tab.key === 'weddings') navigate('/portfolio-weddings');
                }}
              >
                <span className="p-s1__tab-label">{tab.label}</span>
                <span className="p-s1__tab-icon" aria-hidden="true" style={{ WebkitMaskImage: `url(${tab.icon})`, maskImage: `url(${tab.icon})` }} />
              </button>
            );
          })}
        </div>

        {/* Recent Projects header */}
        <div className="p-s1__recent-header">
          <h2 className="p-s1__recent-title">Recent Projects</h2>
          <span className="p-s1__recent-arrow">→</span>
        </div>

        {/* Project cards */}
        <div className="p-s1__cards">
          {recentProjects.map((project, idx) => (
            <div
              key={project.key}
              className="p-s1__card"
            >
              <img
                src={project.image}
                alt={project.name || 'Project'}
                className="p-s1__card-img"
              />
              {project.hasOverlay && (
                <div className="p-s1__card-overlay">
                  <p className="p-s1__card-name">{project.name}</p>
                  <div className="p-s1__card-meta">
                    <img src="/images/p-card-overlay-location.png" alt="" className="p-s1__meta-icon" />
                    <span>{project.location}</span>
                  </div>
                  <div className="p-s1__card-meta">
                    <img src="/images/p-card-overlay-guests.png" alt="" className="p-s1__meta-icon" />
                    <span>{project.guests}</span>
                  </div>
                  <div className="p-s1__card-meta">
                    <img src="/images/p-card-overlay-days.png" alt="" className="p-s1__meta-icon" />
                    <span>{project.days}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

      </section>

      {/* ── SECTION 2: CLIENT TESTIMONIALS ── */}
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
      {/* ── SECTION 3: CTA BANNER ── */}
<section className="p-s3">

  {/* CTA Banner */}
  <div className="p-s3__banner">

    {/* Left image */}
    <img
      src="/images/p-cta-couple.png"
      alt="Your story could be next"
      className="p-s3__banner-img"
    />

    {/* Right content */}
    <div className="p-s3__banner-content">
      <div className="p-s3__banner-text">
        <h2 className="p-s3__banner-title">Your Story Could Be Next</h2>
        <p className="p-s3__banner-sub">
          Let's create a celebration that reflects your vision and leaves lasting memories.
        </p>
      </div>
      <button className="p-s3__banner-btn">PLAN YOUR EVENT →</button>
    </div>

  </div>

  {/* Stats strip */}
  <div className="p-s3__stats">
    <div className="p-s3__stat">
      <span className="p-s3__stat-value">1000+</span>
      <span className="p-s3__stat-label">Events</span>
    </div>
    <span className="p-s3__stats-sep" />
    <div className="p-s3__stat">
      <span className="p-s3__stat-value">13+</span>
      <span className="p-s3__stat-label">Years</span>
    </div>
    <span className="p-s3__stats-sep" />
    <div className="p-s3__stat">
      <span className="p-s3__stat-value">Trusted</span>
      <span className="p-s3__stat-label">By Families &amp; Brands</span>
    </div>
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