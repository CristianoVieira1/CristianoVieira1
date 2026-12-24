import CineTitle from '@/components/core/CineTitle';
import AvatarPortrait from '@/components/common/AvatarPortrait';
import OfferLinks from '@/components/services/OfferLinks';
import { useAssistant } from '@/components/assistant/assistantContext';
import { CLIENT_BIO } from '@/data/profile';
import { useT } from '@/i18n/LanguageContext';
import { copy } from '@/i18n/copy';

const About = () => {
  const { openAssistant } = useAssistant();
  const t = useT();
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
              <CineTitle className="gradient-text" after={t(copy.about.titleA)}>{t(copy.about.titleB)}</CineTitle>
            </h1>
          </div>
          <div className="about-portrait" data-reveal data-reveal-delay={160}>
            <AvatarPortrait alt={t(copy.about.portraitAlt)} />
          </div>
        </div>

        <div className="about-bio">
          {t(CLIENT_BIO).map((p, i) => (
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

      <section className="section container">
        <h2 className="section-title" style={{ marginBottom: '2.5rem' }} data-reveal>
          {t(copy.services.offersTitle)}
        </h2>
        <OfferLinks onPick={type => openAssistant({ preset: { type } })} />
      </section>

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
        @media (max-width: 900px) {
          .about-head { grid-template-columns: minmax(0, 1.2fr) minmax(190px, .8fr); gap: 2rem; }
          .about-portrait { max-width: 320px; }
          .about-bio { grid-template-columns: 1fr; gap: 1.2rem; max-width: 640px; }
        }
        @media (max-width: 600px) {
          .about-head { grid-template-columns: 1fr; }
          .about-head__text { order: 0; }
          .about-portrait { order: 1; width: min(72vw, 280px); }
          .page-title { font-size: clamp(2.5rem, 12vw, 4rem); }
          .about-feature { grid-template-columns: 1fr; gap: 1rem; }
        }
      `}</style>
    </>
  );
};

export default About;
