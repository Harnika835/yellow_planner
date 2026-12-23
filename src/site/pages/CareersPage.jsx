import React, { useEffect, useState } from 'react';
import Reveal from '../components/Reveal';
import { PageBanner } from '../components/Sections';
import { EMAIL, WHATSAPP_NUMBER, img } from '../data';

// Behind-the-scenes photos of the Yellow Planners team at work.
export const TEAM_PHOTOS = [1, 2, 3, 4, 5, 6].map((n) => `/images/au-photo-${n}.png`);

// The team at work, from the original careers page.
export const AT_WORK = [
  { src: '/images/cr-team-venue-new.jpg', label: 'Venue walkthroughs' },
  { src: '/images/cr-team-meetings-new.jpg', label: 'Team meetings' },
  { src: '/images/cr-team-decor.png', label: 'Décor setup' },
  { src: '/images/cr-team-client-new.jpg', label: 'Client interactions' },
  { src: '/images/cr-team-execution.png', label: 'Event execution' },
];

// Team testimonials. Add more entries to turn on the carousel dots.
export const VOICES = [
  {
    name: 'Pratheek',
    role: 'Event Coordinator',
    photo: '/images/cr-team-pratheek.png',
    quote: 'Working at Yellow Planners has taught me how to turn ideas into experiences.',
  },
];
const VOICE_MS = 6000;

function Voices() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (VOICES.length < 2) return undefined;
    const t = setTimeout(() => setActive((i) => (i + 1) % VOICES.length), VOICE_MS);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <section className="yp-voices">
      <h2 className="yp-display-italic yp-voices__title">Voices from the team</h2>
      <div className="yp-voices__stage">
        {VOICES.map((v, i) => (
          <figure key={v.name + i} className={`yp-voice${i === active ? ' is-active' : ''}`} aria-hidden={i !== active}>
            <img src={v.photo} alt={v.name} />
            <blockquote>
              <p>“{v.quote}”</p>
              <figcaption>
                <strong>{v.name}</strong>
                <span>{v.role}</span>
              </figcaption>
            </blockquote>
          </figure>
        ))}
      </div>
      {VOICES.length > 1 && (
        <div className="yp-voices__dots">
          {VOICES.map((v, i) => (
            <button key={v.name + i} type="button" className={i === active ? 'is-active' : ''} onClick={() => setActive(i)} aria-label={`Show ${v.name}`} />
          ))}
        </div>
      )}
    </section>
  );
}

export const WHY = [
  { n: '01', title: 'Bring ideas to life', text: 'Turn a family’s wishes into mandaps, florals, timelines and moments, through design, planning and storytelling.' },
  { n: '02', title: 'Make memories', text: 'Every celebration you work on becomes a memory for hundreds of guests, and for a family, a day they never forget.' },
  { n: '03', title: 'Learn the whole craft', text: 'Event planning, design, vendor management, hospitality and leadership, learnt on real weddings from day one.' },
];

export const ROLES = [
  { title: 'Event Coordinators', text: 'Timelines, rituals and on-ground execution.', photo: img('sukhman-vaishnav-wedding-8.jpg'), focus: 'center 40%' },
  { title: 'Designers', text: 'Concepts, colour stories and décor that wows.', photo: img('shravya-praneeth-sangeet-2.jpg'), focus: 'center' },
  { title: 'Client Relationship', text: 'Working closely with every family we serve.', photo: img('meena-gagan-wedding-8.jpg'), focus: 'center 60%' },
  { title: 'Operations', text: 'Vendors, logistics and making events run smoothly.', photo: img('shravya-praneeth-sangeet-5.jpg'), focus: 'center' },
];

export const JOBS = [
  {
    title: 'Event Coordinator',
    location: 'Hyderabad',
    type: 'Full time',
    about: [
      'We’re looking for an organised, energetic and detail-oriented coordinator who can help bring celebrations to life. From weddings and corporate events to destination celebrations, you’ll play a key role in planning, coordinating and running memorable experiences for our families.',
      'This role suits someone who enjoys a fast-paced environment, solving problems on the go, and working with clients, vendors and our own team to make every event flawless.',
    ],
    sections: [
      {
        heading: 'Event planning & coordination',
        items: [
          'Assist in planning and organising weddings, corporate events and social celebrations.',
          'Coordinate with clients to understand their requirements and expectations.',
          'Build event timelines, checklists and execution plans.',
        ],
      },
      {
        heading: 'Vendor management',
        items: [
          'Brief and follow up with décor, catering, photography and entertainment partners.',
          'Track bookings, deliveries and setup schedules on event days.',
        ],
      },
    ],
  },
  {
    title: 'Event Designer',
    location: 'Hyderabad',
    type: 'Full time',
    about: [
      'Join us as an Event Designer and bring your creative vision to life. You’ll conceptualise and execute designs for weddings, pre-wedding functions, corporate events and social gatherings.',
      'We’re looking for a strong aesthetic sense, a passion for detail and the ability to turn a family’s ideas into unforgettable spaces.',
    ],
    sections: [
      {
        heading: 'Design & concepts',
        items: [
          'Create mood boards, design concepts and visual presentations for clients.',
          'Source and manage décor elements, florals and styling props.',
          'Work with the coordination team for seamless execution.',
        ],
      },
      {
        heading: 'On-site execution',
        items: [
          'Oversee décor setup and styling on the event day.',
          'Make sure every element matches the approved concept.',
          'Adapt quickly to last-minute changes without losing quality.',
        ],
      },
    ],
  },
  {
    title: 'Social Media Executive',
    location: 'Hyderabad',
    type: 'Full time',
    about: [
      'We’re looking for a creative Social Media Executive to manage and grow Yellow Planners’ online presence, crafting content that shows off our celebrations and engages our community.',
      'You love storytelling, keep up with trends and can turn beautiful event moments into content people want to share.',
    ],
    sections: [
      {
        heading: 'Content creation',
        items: [
          'Plan, create and publish content across Instagram, Facebook and other platforms.',
          'Capture behind-the-scenes moments and event highlights.',
          'Track performance and refine the content plan.',
        ],
      },
      {
        heading: 'Community',
        items: [
          'Reply to comments, messages and enquiries on time.',
          'Work with the design team on branded visuals.',
          'Find and collaborate with creators and brand partners.',
        ],
      },
    ],
  },
];

const applyWhatsApp = (role) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Yellow Planners! I'd like to apply for the ${role} role. Here's a little about me:`,
  )}`;
const applyEmail = (role) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(`Application: ${role}`)}&body=${encodeURIComponent(
    `Hi Yellow Planners,\n\nI'd like to apply for the ${role} role. My CV is attached.\n\n`,
  )}`;

function Job({ job, open, onToggle }) {
  return (
    <div className={`yp-job${open ? ' is-open' : ''}`}>
      <button type="button" className="yp-job__head" onClick={onToggle} aria-expanded={open}>
        <span className="yp-job__title">{job.title}</span>
        <span className="yp-job__meta">{job.location} · {job.type}</span>
        <span className="yp-job__chev" aria-hidden="true" />
      </button>
      <div className="yp-job__body">
        <div className="yp-job__inner">
          <div>
            <h4>About the role</h4>
            {job.about.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
          <div>
            {job.sections.map((s) => (
              <React.Fragment key={s.heading}>
                <h4>{s.heading}</h4>
                <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </React.Fragment>
            ))}
          </div>
          <div className="yp-job__apply">
            <a className="yp-btn yp-btn--yellow" href={applyWhatsApp(job.title)} target="_blank" rel="noreferrer">
              Apply on WhatsApp
            </a>
            <a className="yp-link" href={applyEmail(job.title)}>Or email your CV</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CareersPage() {
  const [openJob, setOpenJob] = useState(0);

  return (
    <>
      <PageBanner
        img={img('sukhman-vaishnav-wedding-7.jpg')}
        focus="center 55%"
        eyebrow="Careers"
        title="Build experiences. Create memories."
      />

      <section className="yp-intro yp-intro--about">
        <Reveal className="yp-intro__text">
          <p className="yp-display-italic yp-intro__pre">Grow with</p>
          <h2 className="yp-display-italic yp-intro__name">Yellow Planners</h2>
          <p>
            For more than 13 years our planners, designers and on-ground crew have worked as one team on
            over 1,000 weddings and celebrations. We’re always looking for warm, curious people who love the
            details as much as the big moments.
          </p>
          <p>
            Join us and you’ll be part of every step, from the first family meeting to the last guest
            leaving.
          </p>
          <a href="#open-roles" className="yp-link">View open roles</a>
        </Reveal>
        <Reveal className="yp-intro__photo" delay={100}>
          <img src={img('meena-gagan-wedding-2.jpg')} alt="Hand-styled décor details at a Yellow Planners wedding" />
          <span className="yp-script yp-intro__scribble">made by hand…</span>
        </Reveal>
      </section>

      <section className="yp-band">
        <h2 className="yp-band__title yp-display-italic">More than events, we create experiences</h2>
        <div className="yp-steps yp-steps--three">
          {WHY.map((s, i) => (
            <Reveal key={s.n} className="yp-step" delay={i * 90}>
              <span className="yp-step__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="yp-us yp-us--light">
        <div className="yp-us__inner">
          <Reveal className="yp-us__media">
            <div className="yp-us__photos">
              {TEAM_PHOTOS.map((src) => (
                <img key={src} src={src} alt="The Yellow Planners team at work" loading="lazy" />
              ))}
            </div>
            <h2 className="yp-us__title">
              <span>Behind every celebration</span>
              <em>is an extraordinary team</em>
            </h2>
          </Reveal>
          <Reveal className="yp-us__text" delay={120}>
            <p>
              Venue walkthroughs at sunrise, mood boards spread across the studio table, florists and
              carpenters working through the night, and a crew on radios making sure the baraat leaves on
              time.
            </p>
            <p>
              That’s a normal week at Yellow Planners. It’s busy and it’s hands-on, and nothing beats the
              moment a family walks into a space you helped build.
            </p>
            <p>
              We train you on real celebrations, give you room to grow, and trust you with the details that
              matter.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="yp-atwork">
        <Reveal as="h2" className="yp-heading">Life at Yellow Planners</Reveal>
        <div className="yp-atwork__grid">
          {AT_WORK.map((w, i) => (
            <Reveal key={w.label} className="yp-atwork__item" delay={i * 70}>
              <img src={w.src} alt={w.label} loading="lazy" />
              <span>{w.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="yp-section">
        <Reveal as="h2" className="yp-heading">Do you love creating memorable experiences?</Reveal>
        <p className="yp-lede">We’re looking for people across every part of a celebration.</p>
        <div className="yp-roles">
          {ROLES.map((r, i) => (
            <Reveal key={r.title} className="yp-role" delay={i * 80}>
              <div className="yp-role__img">
                <img src={r.photo} alt="" style={{ objectPosition: r.focus }} loading="lazy" />
              </div>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="yp-jobs" id="open-roles">
        <h2 className="yp-display-italic yp-jobs__title">Open positions</h2>
        <div className="yp-jobs__list">
          {JOBS.map((job, i) => (
            <Job key={job.title} job={job} open={openJob === i} onToggle={() => setOpenJob(openJob === i ? -1 : i)} />
          ))}
        </div>
      </section>

      <Voices />

      <section className="yp-crcta">
        <img src={img('sukhman-vaishnav-wedding-4.jpg')} alt="" loading="lazy" />
        <Reveal className="yp-crcta__box">
          <h2 className="yp-display-italic">Ready to create something extraordinary?</h2>
          <p>Don’t see your role listed? We’re always happy to meet passionate people. Send us your CV and tell us what you love doing.</p>
          <a className="yp-btn yp-btn--yellow" href={`mailto:${EMAIL}?subject=${encodeURIComponent('Careers at Yellow Planners')}`}>
            Send your CV
          </a>
        </Reveal>
      </section>
    </>
  );
}
