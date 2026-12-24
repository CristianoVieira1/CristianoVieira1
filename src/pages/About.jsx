import {
  IconSchool,
  IconMapPin,
  IconCertificate,
  IconQuote,
  IconArrowUpRight,
} from '@tabler/icons-react';
import CineTitle from '@/components/core/CineTitle';
import AvatarPortrait from '@/components/common/AvatarPortrait';
import OfferLinks from '@/components/services/OfferLinks';
import { useAssistant } from '@/components/assistant/assistantContext';
import { useUIMode } from '@/components/core/uiModeContext';
import { BIO, CLIENT_BIO } from '@/data/profile';
import { SKILLS } from '@/data/skills';
import { EXPERIENCE, EDUCATION } from '@/data/experience';
import { RECOMMENDATIONS } from '@/data/recommendations';
import { CERTIFICATIONS } from '@/data/certifications';
import { useT } from '@/i18n/LanguageContext';
import { copy } from '@/i18n/copy';

const About = () => {
  const { client } = useUIMode();
  const { openAssistant } = useAssistant();
  const t = useT();
  const showCreds = RECOMMENDATIONS.length > 0 || CERTIFICATIONS.length > 0;
  return (
    <>
      <div className="aurora" aria-hidden="true" />

      <section className="section container page-top">
        <div className="about-head">
          <div className="about-head__text">
            <span className="eyebrow" data-reveal>
              {t(copy.about.eyebrow)}
            </span>
            <span className="about-role" data-reveal data-reveal-delay={40}>{t(copy.about.role)}</span>
            <h1 className="page-title display">
              <CineTitle>{t(copy.about.titleA)}</CineTitle>
              <br />
              <CineTitle className="gradient-text" delay={0.3}>{t(copy.about.titleB)}</CineTitle>
            </h1>
          </div>
          <div className="about-portrait" data-reveal data-reveal-delay={160}>
            <AvatarPortrait alt={t(copy.about.portraitAlt)} />
          </div>
        </div>

        <div className="about-bio">
          {t(client ? CLIENT_BIO : BIO).map((p, i) => (
            <p key={i} className="about-bio__p" data-reveal data-reveal-delay={i * 80}>
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className="section container">
        <article className="about-feature" data-reveal>
          <div className="about-feature__index">{t(copy.about.featureIndex)}</div>
          <div className="about-feature__content">
            <h2>{t(copy.about.featureTitle)}</h2>
            <p className="about-feature__lead">{t(copy.about.featureLead)}</p>
            <p className="about-feature__body">{t(copy.about.featureBody)}</p>
          </div>
        </article>
      </section>

      {client && (
        <section className="section container">
          <h2 className="section-title" style={{ marginBottom: '2.5rem' }} data-reveal>
            {t(copy.services.offersTitle)}
          </h2>
          <OfferLinks onPick={type => openAssistant({ preset: { type } })} />
        </section>
      )}

      {/* Skills */}
      {!client && (
        <section className="section container">
          <div className="section-head">
            <div>
              <span className="section-index" data-reveal>
                {t(copy.about.skillsIndex)}
              </span>
              <h2 className="section-title" data-reveal data-reveal-delay={80}>
                {t(copy.about.skillsTitle)}
              </h2>
            </div>
          </div>

          <div className="skills">
            {SKILLS.map((group, i) => (
              <article className="skill-group" key={group.title.pt} data-reveal data-reveal-delay={(i % 2) * 90}>
                <h3>{t(group.title)}</h3>
                <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      <section className="section container">
        <div className="section-head">
          <div>
            <span className="section-index" data-reveal>
              {t(copy.about.journeyIndex)}
            </span>
            <h2 className="section-title" data-reveal data-reveal-delay={80}>
              {t(copy.about.journeyTitle)}
            </h2>
          </div>
        </div>

        <div className="timeline">
          {EXPERIENCE.map((exp, i) => (
            <div className="tl-item" key={`${exp.company}-${t(exp.date)}`} data-reveal data-reveal-delay={i * 80}>
              <div className="tl-item__marker">
                <span />
              </div>
              <div className="tl-item__content">
                <div className="tl-item__head">
                  <h3 className="tl-item__role">{t(exp.role)}</h3>
                  <span className="tl-item__date">{t(exp.date)}</span>
                </div>
                <p className="tl-item__company">
                  <span className="gradient-text">{exp.company}</span>
                  {exp.client && <span className="tl-item__client"> · {t({ pt: 'produto da', en: 'product for' })} {exp.client}</span>}
                  <span className="tl-item__loc">· {t(exp.location)}</span>
                </p>
                <ul className="tl-item__points">
                  {exp.points.map((pt, j) => (
                    <li key={j}>{t(pt)}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {showCreds && (
      <section className="section container">
        <div className="creds">
          <Link to="/recommendations" className="cred" data-reveal data-cursor-label="View">
            <span className="cred__icon">
              <IconQuote size={26} />
            </span>
            <span className="cred__body">
              <span className="cred__count display gradient-text">{RECOMMENDATIONS.length}</span>
              <span className="cred__label">Recommendations</span>
              <span className="cred__sub">What people say about working with me</span>
            </span>
            <IconArrowUpRight size={22} className="cred__go" />
          </Link>

          <Link
            to="/certifications"
            className="cred"
            data-reveal
            data-reveal-delay={100}
            data-cursor-label="View"
          >
            <span className="cred__icon">
              <IconCertificate size={26} />
            </span>
            <span className="cred__body">
              <span className="cred__count display gradient-text">{CERTIFICATIONS.length}</span>
              <span className="cred__label">Certifications</span>
              <span className="cred__sub">Verified courses &amp; specializations</span>
            </span>
            <IconArrowUpRight size={22} className="cred__go" />
          </Link>
        </div>
      </section>
      )}

      {/* Education */}
      {!client && (
        <section className="section container">
          <div className="section-head">
            <div>
              <span className="section-index" data-reveal>
                {t(copy.about.eduIndex)}
              </span>
              <h2 className="section-title" data-reveal data-reveal-delay={80}>
                {t(copy.about.eduTitle)}
              </h2>
            </div>
          </div>

          <div className="edu">
            {EDUCATION.map(e => (
              <div className="edu__item" key={e.school} data-reveal>
                <span className="edu__icon">
                  <IconSchool size={24} />
                </span>
                <div className="edu__body">
                  <h3 className="edu__degree">{t(e.degree)}</h3>
                  <p className="edu__school">{e.school}</p>
                  <p className="edu__meta">
                    <IconMapPin size={14} /> {t(e.location)} &nbsp;·&nbsp; {t(e.date)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <style>{`
        .about-head {
          display: grid;
          grid-template-columns: 1.25fr 0.95fr;
          gap: clamp(2rem, 6vw, 4rem);
          align-items: center;
          margin-bottom: 3.5rem;
        }
        .page-title {
          font-size: clamp(2.6rem, 7.4vw, 6rem);
          letter-spacing: -0.04em;
          line-height: 0.98;
          margin-top: 1rem;
        }
        .about-role { display: block; margin-top: 1.35rem; color: var(--ink-mute); font: 0.72rem var(--font-mono); letter-spacing: 0.14em; }
        .about-bio {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          max-width: 1000px;
        }
        .about-bio__p {
          color: var(--ink-dim);
          font-size: 0.98rem;
          line-height: 1.7;
        }
        .about-feature { display: grid; grid-template-columns: minmax(150px, .55fr) 1.45fr; gap: clamp(1.5rem, 5vw, 5rem); padding: clamp(1.7rem, 4vw, 3.5rem) 0; border-block: 1px solid var(--line); }
        .about-feature__index { color: var(--amber); font: 0.72rem var(--font-mono); letter-spacing: .12em; text-transform: uppercase; }
        .about-feature__content { max-width: 760px; }
        .about-feature h2 { font: 600 clamp(1.8rem, 4vw, 3rem)/1.05 var(--font-display); letter-spacing: -.035em; }
        .about-feature__lead { margin-top: 1.2rem; color: var(--amber); font: 500 1.15rem var(--font-display); }
        .about-feature__body { margin-top: .75rem; color: var(--ink-dim); line-height: 1.75; max-width: 68ch; }
        .skills {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.2rem;
        }
        .skill-group { padding: 1.5rem; border: 1px solid var(--line); border-radius: var(--radius-lg); background: var(--bg-elev); }
        .skill-group h3 { color: var(--amber); font: 600 1rem var(--font-display); margin-bottom: 1rem; }
        .skill-group ul { display: flex; flex-wrap: wrap; gap: .55rem; }
        .skill-group li { color: var(--ink-dim); font-size: .88rem; line-height: 1.4; padding: .35rem .65rem; border: 1px solid var(--line); border-radius: 999px; }
        .timeline {
          position: relative;
          padding-left: 1.5rem;
        }
        .timeline::before {
          content: '';
          position: absolute;
          left: 5px;
          top: 8px;
          bottom: 8px;
          width: 1px;
          background: linear-gradient(var(--amber), rgba(255, 138, 61, 0.25), transparent);
        }
        .tl-item {
          position: relative;
          padding-left: 2rem;
          padding-bottom: 2.8rem;
        }
        .tl-item:last-child {
          padding-bottom: 0;
        }
        .tl-item__marker {
          position: absolute;
          left: -1.5rem;
          top: 6px;
        }
        .tl-item__marker span {
          display: block;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--amber);
          box-shadow: 0 0 16px rgba(255, 138, 61, .35);
        }
        .tl-item__head {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .tl-item__role {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 600;
        }
        .tl-item__date {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--ink-mute);
          white-space: nowrap;
        }
        .tl-item__company {
          font-weight: 600;
          margin-block: 0.2rem 0.8rem;
        }
        .tl-item__loc {
          color: var(--ink-mute);
          font-weight: 400;
          font-size: 0.9rem;
          margin-left: 0.45rem;
        }
        .tl-item__client { color: var(--ink-dim); font-weight: 500; }
        .tl-item__points {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .tl-item__points li {
          position: relative;
          padding-left: 1.1rem;
          color: var(--ink-dim);
          font-size: 0.94rem;
          line-height: 1.6;
        }
        .tl-item__points li::before {
          content: '▹';
          position: absolute;
          left: 0;
          color: var(--cyan);
        }
        .creds {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.6rem;
        }
        .cred {
          position: relative;
          display: flex;
          align-items: center;
          gap: 1.3rem;
          padding: clamp(1.6rem, 3vw, 2.2rem);
          border-radius: var(--radius-lg);
          border: 1px solid var(--line);
          background: var(--bg-elev);
          overflow: hidden;
          transition: border-color 0.7s var(--ease-power3-out), transform 0.7s var(--ease-out), background 0.7s var(--ease-power3-out);
        }
        .cred:hover {
          border-color: var(--line-strong);
          transform: translateY(-4px);
          background: rgba(255, 138, 61, 0.04);
        }
        .cred__icon {
          display: grid;
          place-items: center;
          width: 60px;
          height: 60px;
          border-radius: 16px;
          background: var(--grad-soft);
          color: var(--cyan);
          flex-shrink: 0;
        }
        .cred__body {
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .cred__count {
          font-size: 2.4rem;
          line-height: 1;
        }
        .cred__label {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 1.1rem;
          margin-top: 0.2rem;
        }
        .cred__sub {
          font-size: 0.85rem;
          color: var(--ink-mute);
          margin-top: 0.15rem;
        }
        .cred__go {
          color: var(--ink-mute);
          flex-shrink: 0;
          transition: color 0.7s var(--ease-power3-out), transform 0.7s var(--ease-power3-out);
        }
        .cred:hover .cred__go {
          color: var(--cyan);
          transform: translate(3px, -3px);
        }
        .edu__item {
          display: flex;
          gap: 1.2rem;
          padding: 1.6rem;
          border-radius: var(--radius-lg);
          border: 1px solid var(--line);
          background: var(--bg-elev);
          max-width: 720px;
        }
        .edu__icon {
          display: grid;
          place-items: center;
          width: 52px;
          height: 52px;
          border-radius: 14px;
          background: var(--grad-soft);
          color: var(--violet);
          flex-shrink: 0;
        }
        .edu__degree {
          font-family: var(--font-display);
          font-size: 1.2rem;
          font-weight: 600;
        }
        .edu__school {
          color: var(--ink-dim);
          margin-block: 0.3rem;
        }
        .edu__meta {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--ink-mute);
        }
        @media (max-width: 900px) {
          .about-head { grid-template-columns: minmax(0, 1.2fr) minmax(190px, .8fr); gap: 2rem; }
          .about-portrait { max-width: 320px; }
          .about-bio { grid-template-columns: 1fr; gap: 1.2rem; max-width: 640px; }
          .skills { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
          .creds { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .about-head { grid-template-columns: 1fr; }
          .about-head__text { order: 0; }
          .about-portrait { order: 1; width: min(72vw, 280px); }
          .page-title { font-size: clamp(2.5rem, 12vw, 4rem); }
          .about-feature { grid-template-columns: 1fr; gap: 1rem; }
          .skills { grid-template-columns: 1fr; }
          .tl-item { padding-bottom: 2rem; }
          .tl-item__head { align-items: flex-start; flex-direction: column; gap: .35rem; }
          .edu__item { padding: 1.2rem; }
          .edu__meta { flex-wrap: wrap; line-height: 1.6; }
        }
      `}</style>
    </>
  );
};

export default About;
