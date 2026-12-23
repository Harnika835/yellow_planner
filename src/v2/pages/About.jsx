import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../../site/components/Reveal';
import { STATS, img } from '../../site/data';
import { STEPS } from '../../site/pages/AboutPage';
import { TEAM_PHOTOS } from '../../site/pages/CareersPage';
import { to } from '../data';
import { Consult, Label, PageHead, SectionHead } from '../parts';

export default function About() {
  return (
    <>
      <PageHead
        eyebrow="About us"
        title="The people behind the petals"
        photo={img('esha-kartik-wedding-9.jpg')}
        focus="center 55%"
        alt="Esha and Kartik walking through their white floral wedding stage"
      />

      <section className="v2-section v2-founder" id="team">
        <Reveal className="v2-founder__side">
          <Label n="01">and the team behind every celebration</Label>
          <h2>Let us introduce you to us</h2>
          <div className="v2-team">
            {TEAM_PHOTOS.map((src) => (
              <img key={src} src={src} alt="The Yellow Planners team setting up a celebration" loading="lazy" />
            ))}
          </div>
        </Reveal>
        <Reveal className="v2-founder__text" delay={120}>
          <p className="v2-pull">
            Yellow Planners began in 2014 with a simple wish: to bring people <strong>together</strong>.
          </p>
          <p className="v2-dropcap">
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
      </section>

      <section className="v2-band v2-band--split">
        <img src={img('meghna-preetham-wedding-5.jpg')} alt="A couple holding hands at their wedding" loading="lazy" />
        <div className="v2-band__panel">
          <Label n="02">We're</Label>
          <h2>Yellow Planners!</h2>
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
          <Link to={to('/weddings')} className="v2-link">See our weddings</Link>
        </div>
      </section>

      <section className="v2-section" id="how-we-work">
        <SectionHead label="Step by step" title="How we work" />
        <ol className="v2-timeline">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 90}>
              <span className="v2-timeline__n">{s.n}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="v2-tint v2-tint--stats">
        <div className="v2-stats">
          <p className="v2-stats__title">Trusted by families across India</p>
          <dl>
            {STATS.map((s) => <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>)}
          </dl>
        </div>
      </section>

      <Consult />
    </>
  );
}
