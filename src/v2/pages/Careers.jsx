import React, { useState } from 'react';
import Reveal from '../../site/components/Reveal';
import { EMAIL, WHATSAPP_NUMBER, img } from '../../site/data';
import { JOBS, ROLES, TEAM_PHOTOS, VOICES, WHY } from '../../site/pages/CareersPage';
import { pad2 } from '../data';
import { Label, PageHead, SectionHead } from '../parts';

const applyWhatsApp = (role) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Yellow Planners! I'd like to apply for the ${role} role. Here's a little about me:`)}`;
const applyEmail = (role) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(`Application: ${role}`)}&body=${encodeURIComponent(`Hi Yellow Planners,\n\nI'd like to apply for the ${role} role. My CV is attached.\n\n`)}`;

export default function Careers() {
  const [openJob, setOpenJob] = useState(0);

  return (
    <>
      <PageHead
        eyebrow="Careers"
        title="Build experiences. Create memories."
        lede="For more than 13 years our planners, designers and on-ground crew have worked as one team on over 1,000 weddings and celebrations. We’re always looking for warm, curious people who love the details as much as the big moments."
        photo={img('sukhman-vaishnav-wedding-7.jpg')}
        focus="center 55%"
        alt="A grand mandap set up by the Yellow Planners team"
      />

      <section className="v2-section">
        <SectionHead label="Grow with Yellow Planners" title="More than events, we create experiences" />
        <div className="v2-why">
          {WHY.map((w, i) => (
            <Reveal key={w.n} className="v2-why__item" delay={i * 90}>
              <span>{w.n}</span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="v2-section v2-founder">
        <Reveal className="v2-founder__side">
          <Label n="02">is an extraordinary team</Label>
          <h2>Behind every celebration</h2>
          <div className="v2-team">
            {TEAM_PHOTOS.map((src) => <img key={src} src={src} alt="The Yellow Planners team at work" loading="lazy" />)}
          </div>
        </Reveal>
        <Reveal className="v2-founder__text" delay={120}>
          <p className="v2-pull">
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
      </section>

      <section className="v2-tint">
        <SectionHead label="We’re looking for people across every part of a celebration." title="Do you love creating memorable experiences?" />
        <div className="v2-roles">
          {ROLES.map((r, i) => (
            <Reveal key={r.title} className="v2-role" delay={i * 80}>
              <img src={r.photo} alt={`${r.title} at work on a Yellow Planners celebration`} style={{ objectPosition: r.focus }} loading="lazy" />
              <span>{pad2(i + 1)}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="v2-section" id="open-roles">
        <SectionHead label="Hyderabad · Full time" title="Open positions" />
        <div className="v2-jobs">
          {JOBS.map((job, i) => {
            const open = openJob === i;
            return (
              <div key={job.title} className={`v2-offer${open ? ' is-open' : ''}`}>
                <button type="button" className="v2-offer__head" onClick={() => setOpenJob(open ? -1 : i)} aria-expanded={open}>
                  <span className="v2-offer__n">{pad2(i + 1)}</span>
                  <span className="v2-offer__title">{job.title}</span>
                  <span className="v2-offer__short">{job.location} · {job.type}</span>
                  <i aria-hidden="true" />
                </button>
                <div className="v2-offer__body">
                  <div className="v2-job__inner">
                    <div>
                      <h4>About the role</h4>
                      {job.about.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
                    </div>
                    <div>
                      {job.sections.map((s) => (
                        <React.Fragment key={s.heading}>
                          <h4>{s.heading}</h4>
                          <ul className="v2-dash">{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
                        </React.Fragment>
                      ))}
                    </div>
                    <div className="v2-job__apply">
                      <a className="v2-btn v2-btn--gold" href={applyWhatsApp(job.title)} target="_blank" rel="noreferrer">Apply on WhatsApp</a>
                      <a className="v2-link" href={applyEmail(job.title)}>Or email your CV</a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="v2-quote v2-quote--voice">
        <Label>Voices from the team</Label>
        {VOICES.map((v) => (
          <Reveal key={v.name}>
            <p>“{v.quote}”</p>
            <span><strong>{v.name}</strong> · {v.role}</span>
          </Reveal>
        ))}
      </section>

      <section className="v2-tint v2-statement">
        <Reveal>
          <h2>Ready to create something extraordinary?</h2>
          <p>Don’t see your role listed? We’re always happy to meet passionate people. Send us your CV and tell us what you love doing.</p>
          <a className="v2-btn v2-btn--gold" href={`mailto:${EMAIL}?subject=${encodeURIComponent('Careers at Yellow Planners')}`}>Send your CV</a>
        </Reveal>
      </section>
    </>
  );
}
