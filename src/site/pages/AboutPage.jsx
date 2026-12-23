import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { PageBanner, ConsultSection } from '../components/Sections';
import { STATS, img } from '../data';

export const STEPS = [
  { n: '01', title: 'Discover', text: 'A relaxed call to understand your families, rituals, budget and the feeling you want.' },
  { n: '02', title: 'Design', text: 'Mood boards, colour stories and a décor concept for every function.' },
  { n: '03', title: 'Plan', text: 'Venues, vendors, guest lists and a clear timeline, all managed by one team.' },
  { n: '04', title: 'Celebrate', text: 'On the day, we run everything so you can be fully present.' },
];

// Behind-the-scenes photos of the Yellow Planners team at work.
const TEAM_PHOTOS = [1, 2, 3, 4, 5, 6].map((n) => `/images/au-photo-${n}.png`);

// "Let us introduce you to us": team photos on the left, the founding story on the right.
function IntroduceUs() {
  return (
    <section className="yp-us" id="team">
      <div className="yp-us__inner">
        <Reveal className="yp-us__media">
          <div className="yp-us__photos">
            {TEAM_PHOTOS.map((src) => (
              <img key={src} src={src} alt="The Yellow Planners team setting up a celebration" loading="lazy" />
            ))}
          </div>
          <h2 className="yp-us__title">
            <span>Let us introduce you to us</span>
            <em>and the team behind every celebration</em>
          </h2>
        </Reveal>
        <Reveal className="yp-us__text" delay={120}>
          <p>
            Yellow Planners began in 2014 with a simple wish: to bring people <strong>together</strong>.
          </p>
          <p>
            It was founded by <strong>Mr. Chunduri Phani</strong>, an MBA graduate driven by a passion for
            creating meaningful experiences. What started as a vision to bring families together through
            thoughtfully curated celebrations soon grew into one of Hyderabad's trusted event planning
            brands.
          </p>
          <p>
            From intimate family gatherings and milestone celebrations to grand weddings, corporate events
            and destination experiences, our journey has been shaped by creativity, dedication and an
            unwavering commitment to excellence. Over the years we have planned and run more than 1,000
            events, each one shaped around the story and vision of the family behind it.
          </p>
          <p>
            At the heart of Yellow Planners is one belief: every celebration deserves care, attention and
            flawless execution. We build lasting relationships with the families we work with, understand
            what they hope for, and turn their ideas into days they remember for the rest of their lives.
          </p>
          <p>
            Today, with more than 13 years behind us, our planners, designers and on-ground crew still work
            as one team, so the celebration you imagine in the first meeting is exactly the one your guests
            walk into.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageBanner img={img('esha-kartik-wedding-9.jpg')} focus="center 55%" eyebrow="About us" title="The people behind the petals" />
      <IntroduceUs />

      <section className="yp-intro yp-intro--about">
        <Reveal className="yp-intro__text">
          <p className="yp-display-italic yp-intro__pre">We're</p>
          <h2 className="yp-display-italic yp-intro__name">Yellow Planners!</h2>
          <p>
            Yellow Planners is a Hyderabad-based wedding and event planning studio. For more than 13 years
            we've designed and managed weddings, pre-wedding celebrations and milestone events for families
            across India.
          </p>
          <p>
            We believe a wedding is about the people in it: the parents who dreamt of it, the friends who
            dance till late and the couple at the centre of it all. Our job is to take care of everything
            else.
          </p>
          <Link to="/weddings" className="yp-link">See our weddings</Link>
        </Reveal>
        <Reveal className="yp-intro__photo" delay={100}>
          <img src={img('meghna-preetham-wedding-5.jpg')} alt="A couple holding hands at their wedding" />
          <span className="yp-script yp-intro__scribble">yellow, for joy</span>
        </Reveal>
      </section>

      <section className="yp-band" id="how-we-work">
        <h2 className="yp-band__title yp-display-italic">How we work</h2>
        <div className="yp-steps">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} className="yp-step" delay={i * 90}>
              <span className="yp-step__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="yp-section">
        <div className="yp-stats yp-stats--plain">
          {STATS.map((s) => (
            <div key={s.label} className="yp-stat">
              <span className="yp-stat__value">{s.value}</span>
              <span className="yp-stat__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <ConsultSection />
    </>
  );
}
