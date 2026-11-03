import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import './Careers.css';

const eventCoordinator = {
  title: 'Event Coordinator',
  location: 'Hyderabad',
  type: 'Full Time',
  about: [
    "At Yellow Planners, we're looking for an organized, energetic, and detail-oriented Event Executive who can help bring celebrations to life. From weddings and corporate events to destination celebrations and social gatherings, you'll play a key role in planning, coordinating, and executing memorable experiences for our clients.",
    "This role is perfect for someone who enjoys working in a fast-paced environment, solving problems on the go, and collaborating with clients, vendors, and internal teams to ensure flawless event execution.",
  ],
  responsibilities: [
    {
      heading: 'Event Planning & Coordination',
      items: [
        'Assist in planning and organizing weddings, corporate events, and social celebrations.',
        'Coordinate with clients to understand event requirements and expectations.',
        'Support the creation of event timelines, checklists, and execution plans.',
      ],
    },
    {
      heading: 'Vendor Management',
      items: [],
    },
  ],
};

const eventDesigner = {
  title: 'Event Designer',
  location: 'Hyderabad',
  type: 'Full Time',
  about: [
    'Join Yellow Planners as an Event Designer and bring your creative vision to life. You will conceptualize and execute stunning designs for weddings, corporate events, and social gatherings.',
    'We are looking for someone with a strong aesthetic sense, a passion for details, and the ability to translate client ideas into unforgettable visual experiences.',
  ],
  responsibilities: [
    {
      heading: 'Design & Conceptualization',
      items: [
        'Create mood boards, design concepts, and visual presentations for clients.',
        'Source and manage décor elements, floral arrangements, and styling props.',
        'Collaborate with the coordination team to ensure seamless execution.',
      ],
    },
    {
      heading: 'On-Site Execution',
      items: [
        'Oversee décor setup and styling on event day.',
        'Ensure all design elements are executed as per the approved concept.',
        'Adapt quickly to last-minute changes while maintaining quality.',
      ],
    },
  ],
};

const socialMediaExecutive = {
  title: 'Social Media\nExecutive',
  location: 'Hyderabad',
  type: 'Full Time',
  about: [
    "We are looking for a creative Social Media Executive to manage and grow Yellow Planners' online presence. You will craft compelling content that showcases our events and engages our community.",
    'The ideal candidate is passionate about storytelling, stays current with social trends, and can translate beautiful event moments into shareable digital content.',
  ],
  responsibilities: [
    {
      heading: 'Content Creation & Management',
      items: [
        'Plan, create, and publish content across Instagram, Facebook, and other platforms.',
        'Capture behind-the-scenes moments and event highlights.',
        'Analyze performance metrics and optimize content strategies accordingly.',
      ],
    },
    {
      heading: 'Community Engagement',
      items: [
        'Respond to comments, messages, and inquiries in a timely manner.',
        'Collaborate with the design team for branded visual content.',
        'Identify and engage with influencers and brand partners.',
      ],
    },
  ],
};

const JOBS = [
  eventCoordinator,
  eventDesigner,
  socialMediaExecutive,
  socialMediaExecutive,
  socialMediaExecutive,
  eventCoordinator,
  eventDesigner,
  socialMediaExecutive,
  eventCoordinator,
  eventDesigner,
  socialMediaExecutive,
  eventCoordinator,
];

const TEAM_VOICES = [
  {
    name: 'Pratheek',
    photo: '/images/cr-team-pratheek.png',
    quote: 'Working at Yellow Planners has taught me how to turn ideas into experiences.',
    role: 'Event Coordinator',
  },
  {
    name: 'Pratheek',
    photo: '/images/cr-team-pratheek.png',
    quote: 'Working at Yellow Planners has taught me how to turn ideas into experiences.',
    role: 'Event Coordinator',
  },
  {
    name: 'Pratheek',
    photo: '/images/cr-team-pratheek.png',
    quote: 'Working at Yellow Planners has taught me how to turn ideas into experiences.',
    role: 'Event Coordinator',
  },
];

function TeamVoicesCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // auto-advance; restarts whenever the slide changes so a dot click gets a full interval
  useEffect(() => {
    if (paused) return undefined;
    const id = setTimeout(() => setActive((i) => (i + 1) % TEAM_VOICES.length), 4000);
    return () => clearTimeout(id);
  }, [active, paused]);

  return (
    <div
      className="cr-s7__carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="cr-s7__viewport">
        <div className="cr-s7__track" style={{ transform: `translateX(-${active * 100}%)` }}>
          {TEAM_VOICES.map((v, i) => (
            <div className="cr-s7__slide" key={i} aria-hidden={i !== active}>
              <div className="cr-s7__card">
                <img src={v.photo} alt={v.name} className="cr-s7__photo" />
                <div className="cr-s7__info">
                  <h3 className="cr-s7__name">{v.name}</h3>
                  <p className="cr-s7__quote">"{v.quote}"</p>
                  <p className="cr-s7__role">- {v.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cr-s7__dots">
        {TEAM_VOICES.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`cr-s7__dot${i === active ? ' cr-s7__dot--active' : ''}`}
            onClick={() => setActive(i)}
            aria-label={`Show team voice ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Careers() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const job = JOBS[selectedIdx];

  const listRef = useRef(null);
  const [thumbTop, setThumbTop] = useState(0);
  const [thumbHeight, setThumbHeight] = useState(0);

  const updateThumb = () => {
    const el = listRef.current;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    const h = Math.round((159 / scrollHeight) * clientHeight);
    const maxTop = clientHeight - h;
    setThumbHeight(h);
    setThumbTop(scrollHeight > clientHeight ? (scrollTop / (scrollHeight - clientHeight)) * maxTop : 0);
  };

  useLayoutEffect(() => {
    updateThumb();
  }, [selectedIdx]);

  return (
    <div className="careers-page">

      {/* ── SECTION 1 — HERO BANNER IMAGE ── */}
      <section className="cr-s1">
        <img src="/images/cr-hero-banner.png" alt="" className="cr-s1__img" />
      </section>

      {/* ── SECTION 2 — INTRO / CTA BLOCK ── */}
      <section className="cr-s2">
        <div className="cr-s2__content">
          <span className="cr-s2__eyebrow">CAREERS</span>
          <h2 className="cr-s2__heading">
            Build Experiences. Create Memories.<br />
            Grow With Us.
          </h2>
          <p className="cr-s2__subtext">
            Join a team that transforms ideas into unforgettable celebrations and experiences.
          </p>
          <button className="cr-s2__btn">
            View Open Roles
            <svg className="cr-s2__btn-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </section>

      {/* ── SECTION 3 — MORE THAN EVENTS ── */}
      <section className="cr-s3">
        <h2 className="cr-s3__heading">More Than Events. We Create Experiences.</h2>
        <div className="cr-s3__cards">
          <div className="cr-s3__card">
            <img src="/images/cr-icon-ideas.png" alt="" className="cr-s3__icon" />
            <p className="cr-s3__text">Bring ideas to life through design, planning, and storytelling.</p>
          </div>
          <div className="cr-s3__card">
            <img src="/images/cr-icon-memory.png" alt="" className="cr-s3__icon" />
            <p className="cr-s3__text">Every event you work on becomes a memory for hundreds of people.</p>
          </div>
          <div className="cr-s3__card">
            <img src="/images/cr-icon-learn.png" alt="" className="cr-s3__icon" />
            <p className="cr-s3__text">Learn event planning, design, vendor management, hospitality, and leadership.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 4 — BEHIND THE SCENES TEAM ── */}
      <section className="cr-s4">
        <div className="cr-s4__inner">
          <h2 className="cr-s4__heading">
            Behind Every Celebration<br />
            Is An Extraordinary Team
          </h2>
          <div className="cr-s4__images">
            <div className="cr-s4__imgwrap">
              <img src="/images/cr-team-venue-new.jpg" alt="Venue walkthroughs" className="cr-s4__img" />
              <span className="cr-s4__badge">Venue walkthroughs</span>
            </div>
            <div className="cr-s4__imgwrap">
              <img src="/images/cr-team-meetings-new.jpg" alt="Team Meetings" className="cr-s4__img" />
              <span className="cr-s4__badge">Team Meetings</span>
            </div>
            <div className="cr-s4__imgwrap">
              <img src="/images/cr-team-decor.png" alt="Decor setup" className="cr-s4__img" />
              <span className="cr-s4__badge">Decor setup</span>
            </div>
            <div className="cr-s4__imgwrap">
              <img src="/images/cr-team-client-new.jpg" alt="Client Interactions" className="cr-s4__img" />
              <span className="cr-s4__badge">Client Interactions</span>
            </div>
            <div className="cr-s4__imgwrap">
              <img src="/images/cr-team-execution.png" alt="Event Execution" className="cr-s4__img" />
              <span className="cr-s4__badge">Event Execution</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5 — DO YOU LOVE CREATING MEMORABLE EXPERIENCES ── */}
      <section className="cr-s5">
        <h2 className="cr-s5__heading">Do You Love Creating Memorable Experiences?</h2>
        <div className="cr-s5__cards">
          <div className="cr-s5__card">
            <h3 className="cr-s5__title">Event Coordinators</h3>
            <p className="cr-s5__text">Managing timelines and execution.</p>
          </div>
          <div className="cr-s5__card">
            <h3 className="cr-s5__title">Designers</h3>
            <p className="cr-s5__text">Creating concepts and experiences.</p>
          </div>
          <div className="cr-s5__card">
            <h3 className="cr-s5__title">Client Relationship Managers</h3>
            <p className="cr-s5__text">Working closely with clients.</p>
          </div>
          <div className="cr-s5__card">
            <h3 className="cr-s5__title">Operations Specialists</h3>
            <p className="cr-s5__text">Making events run smoothly.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 6 — OPEN POSITIONS ── */}
      <section className="cr-s6">
        <h2 className="cr-s6__heading">Open Positions</h2>

        <div className="cr-s6__layout">
          {/* Left: job list */}
          <div className="cr-s6__list" ref={listRef} onScroll={updateThumb}>
            {JOBS.map((j, idx) => {
              const isActive = idx === selectedIdx;
              return (
                <div
                  key={idx}
                  className={`cr-s6__item${isActive ? ' cr-s6__item--active' : ''}`}
                  onClick={() => setSelectedIdx(idx)}
                >
                  <div className={isActive ? 'cr-s6__item-badge' : undefined}>
                    <h3 className="cr-s6__item-title">{j.title}</h3>
                  </div>
                  <p className="cr-s6__item-meta">
                    <img src="/images/cr-icon-pin.png" alt="" className="cr-s6__pin" />
                    {j.location} <span className="cr-s6__divider" /> {j.type}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Custom scrollbar */}
          <div className="cr-s6__scrollbar">
            <div className="cr-s6__scrollbar-thumb" style={{ top: thumbTop, height: thumbHeight }} />
          </div>

          {/* Right: job detail panel */}
          <div className="cr-s6__detail">
            <div className="cr-s6__detail-top">
              <div>
                <h3 className="cr-s6__detail-title">{job.title}</h3>
                <p className="cr-s6__detail-meta">
                  <img src="/images/cr-icon-pin.png" alt="" className="cr-s6__pin" />
                  {job.location} <span className="cr-s6__divider" /> {job.type}
                </p>
              </div>
              <div className="cr-s6__detail-actions">
                <img src="/images/cr-icon-share.png" alt="Share" className="cr-s6__share" />
                <button className="cr-s6__apply-btn">Apply</button>
              </div>
            </div>

            <h4 className="cr-s6__detail-subheading">About The Role</h4>
            {job.about.map((para, i) => (
              <p key={i} className="cr-s6__detail-text">{para}</p>
            ))}

            <h4 className="cr-s6__detail-subheading">Key Responsibilities</h4>
            {job.responsibilities.map((section, i) => (
              <React.Fragment key={i}>
                <h5 className="cr-s6__detail-subsubheading">{section.heading}</h5>
                <ul className="cr-s6__detail-list">
                  {section.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
      {/* ── SECTION 7 — VOICES FROM THE TEAM ── */}
<section className="cr-s7">
  <h2 className="cr-s7__heading">Voices From The Team</h2>

  <TeamVoicesCarousel />
</section>

{/* ── SECTION 8 — READY TO CREATE SOMETHING EXTRAORDINARY (CTA) ── */}
      <section className="cr-s8">
        <div className="cr-s8__content">
          <div className="cr-s8__text">
            <h2 className="cr-s8__heading">Ready To Create Something Extraordinary?</h2>
            <p className="cr-s8__subtext">
              We're always looking for passionate people who love creating memorable experiences.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
