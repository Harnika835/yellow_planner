import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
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
  { img: '/images/review-1.png', name: 'Esha and Karthik', stars: 5, text: 'Hey!\nFirstly I wanted to thank you Harika for everything you and your team have done to make my vision become reality! I loved every small detail you incorporated and loved all t...' },
  { img: '/images/review-2.png', name: 'Hasitha and Nehal', stars: 4, text: 'Thank you so much Yellow planners team ❤️ Each and every single person here put all the effort they could to make the last weekend as amazing it was. Everyone loved all the arrangements at the venue an......' },
  { img: '/images/review-3.png', name: 'Meghna and Preetam', stars: 5, text: 'We cannot express enough how thrilled we are with the wedding planning services provided. From the very beginning, your team went above and beyond to ensure our dream wedding came to life. Their dedica......' },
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
                    <img
                      src={activeDropdownItem ? activeDropdownItem.icon : tab.icon}
                      alt={activeDropdownItem ? activeDropdownItem.label : tab.label}
                      className="p-s1__tab-icon"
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
                          <img src={item.icon} alt={item.label} className="p-s1__dropdown-icon" />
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
                <img src={tab.icon} alt={tab.label} className="p-s1__tab-icon" />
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
                <button className="p-s2__read-more">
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
    <span className="p-s3__stats-text">1000+ Events</span>
    <span className="p-s3__stats-sep">|</span>
    <span className="p-s3__stats-text">11+ Years</span>
    <span className="p-s3__stats-sep">|</span>
    <span className="p-s3__stats-text">Trusted by Families &amp; Brands</span>
  </div>

</section>

    </div>
  );
}