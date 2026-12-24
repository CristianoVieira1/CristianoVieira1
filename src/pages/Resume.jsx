import { Link } from 'react-router-dom';
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconDownload,
  IconMail,
  IconMapPin,
  IconSchool,
} from '@tabler/icons-react';
import { BIO, PERSON, STATS } from '@/data/profile';
import { SKILLS } from '@/data/skills';
import { EXPERIENCE, EDUCATION } from '@/data/experience';
import { useT } from '@/i18n/LanguageContext';
import { copy } from '@/i18n/copy';

/** Para recrutadores: currículo, experiência e formação, sem efeitos. */
const Resume = () => {
  const t = useT();
  return (
    <>
      <section className="rhero container">
        <p className="eyebrow">{t(copy.resume.eyebrow)}</p>
        <h1 className="rhero__name display">{PERSON.shortName}</h1>
        <p className="rhero__bio">{t(BIO)[0]}</p>

        <div className="rhero__actions">
          <a href={PERSON.cvPath} download={PERSON.cvFile} className="btn btn--primary btn--lg">
            <IconDownload size={18} />
            <span>{t(copy.resume.resume)}</span>
          </a>
          <Link to="/contact" className="btn btn--ghost btn--lg">
            <IconMail size={18} />
            <span>{t(copy.resume.contact)}</span>
          </Link>
          <a
            href={PERSON.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost btn--lg"
          >
            <IconBrandLinkedin size={18} />
            <span>LinkedIn</span>
          </a>
          <a
            href={PERSON.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost btn--lg"
          >
            <IconBrandGithub size={18} />
            <span>GitHub</span>
          </a>
        </div>

        <dl className="rhero__stats">
          {STATS.map(s => (
            <div key={s.value} className="rhero__stat">
              <dt className="rhero__label">{t(s.label)}</dt>
              <dd className="rhero__value display">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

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
            <div
              className="tl-item"
              key={`${exp.company}-${t(exp.date)}`}
              data-reveal
              data-reveal-delay={i * 80}
            >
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
                  {exp.client && (
                    <span className="tl-item__client">
                      {' '}
                      · {t({ pt: 'produto da', en: 'product for' })} {exp.client}
                    </span>
                  )}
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

      {/* Skills */}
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
            <article
              className="skill-group"
              key={group.title.pt}
              data-reveal
              data-reveal-delay={(i % 2) * 90}
            >
              <h3>{t(group.title)}</h3>
              <ul>
                {group.items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Education */}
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

      <style>{`
        .rhero {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1.2rem;
          padding-block: 10rem 4rem;
        }
        .rhero__name {
          font-size: clamp(2.6rem, 7vw, 4.6rem);
          margin: 0;
          letter-spacing: -0.03em;
        }
        .rhero__bio {
          max-width: 68ch;
          color: var(--ink-dim);
          font-size: 1.05rem;
          line-height: 1.7;
          margin: 0;
        }
        .rhero__actions {
          display: flex;
          gap: 0.7rem;
          flex-wrap: wrap;
          margin-top: 0.4rem;
        }
        .rhero__stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(120px, 1fr));
          gap: 1rem;
          width: 100%;
          margin: 1.6rem 0 0;
          padding: 1.4rem 0 0;
          border-top: 1px solid var(--line);
        }
        .rhero__stat { display: flex; flex-direction: column-reverse; gap: 0.2rem; }
        .rhero__value { font-size: clamp(1.7rem, 4vw, 2.4rem); color: var(--ink); margin: 0; }
        .rhero__label {
          font-family: var(--font-mono);
          font-size: 0.74rem;
          color: var(--ink-mute);
          letter-spacing: 0.06em;
        }
        @media (max-width: 720px) {
          .rhero__stats { grid-template-columns: repeat(2, 1fr); }
        }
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
        @media (max-width: 600px) {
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

export default Resume;
