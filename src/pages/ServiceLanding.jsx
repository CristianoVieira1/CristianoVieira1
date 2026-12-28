import { Link, useParams } from 'react-router-dom';
import { IconArrowUpRight, IconCheck } from '@tabler/icons-react';
import NotFound from './NotFound';
import CineTitle from '@/components/core/CineTitle';
import { useAssistant } from '@/components/assistant/assistantContext';
import { LANDINGS, landingPath } from '@/data/landing';
import { OFFERS, STEPS } from '@/data/services';
import { DEMO_SITES } from '@/data/home';
import { useT } from '@/i18n/LanguageContext';
import { copy } from '@/i18n/copy';

const ServiceLanding = () => {
  const { slug } = useParams();
  const { openAssistant } = useAssistant();
  const t = useT();
  const page = LANDINGS.find(item => item.slug === slug);
  if (!page) return <NotFound />;
  const offer = OFFERS.find(item => item.id === page.offer);

  return (
    <>
      <div className="aurora" aria-hidden="true" />
      <article className="section container page-top landing">
        <h1 className="display">
          <CineTitle>{t(page.name)}</CineTitle>
        </h1>
        <p className="landing__intro">{t(page.intro)}</p>
        <button
          type="button"
          className="btn btn--primary btn--lg"
          onClick={() => openAssistant({ preset: { type: page.offer } })}
        >
          <span>{t(offer.cta)}</span>
          <IconArrowUpRight size={19} />
        </button>

        {page.demo && (
          <Link to={`/?demo=${page.demo}`} className="btn btn--ghost btn--lg landing__demo">
            {t(DEMO_SITES.open)}
          </Link>
        )}

        <ul className="landing__items">
          {(page.items ?? offer.items).map(item => (
            <li key={item.pt}>
              <IconCheck size={18} stroke={2.5} />
              {t(item)}
            </li>
          ))}
        </ul>

        <h2>{t(copy.services.stepsTitle)}</h2>
        <ol className="landing__steps">
          {STEPS.map(step => (
            <li key={step.title.pt}>
              <strong>{t(step.title)}.</strong> {t(step.body)}
            </li>
          ))}
        </ol>

        {page.faq.map(({ q, a }) => (
          <div key={q.pt} className="landing__faq">
            <h3>{t(q)}</h3>
            <p>{t(a)}</p>
          </div>
        ))}

        <nav className="landing__more">
          {LANDINGS.filter(item => item !== page).map(item => (
            <Link key={item.slug} to={landingPath(item)} className="btn btn--ghost">
              {t(item.name)}
            </Link>
          ))}
        </nav>
      </article>

      <style>{`
        .landing { max-width: 860px; }
        .landing h1 { font-size: clamp(2.4rem, 7vw, 4.6rem); line-height: 1; }
        .landing h2 { margin: 3.5rem 0 1.25rem; font-size: clamp(1.6rem, 4vw, 2.2rem); }
        .landing__intro { margin: 1.5rem 0 2rem; font-size: 1.15rem; line-height: 1.7; color: var(--ink-dim); }
        .landing__demo { margin-left: 0.8rem; }
        @media (max-width: 560px) { .landing__demo { margin: 0.8rem 0 0; } }
        .landing__items { display: grid; gap: 0.8rem; margin-top: 2.5rem; }
        .landing__items li { display: flex; gap: 0.7rem; align-items: center; }
        .landing__items svg { flex: none; color: var(--amber); }
        .landing__steps { display: grid; gap: 0.9rem; padding-left: 1.2rem; line-height: 1.6; color: var(--ink-dim); }
        .landing__steps strong { color: var(--ink); }
        .landing__faq { margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--line); }
        .landing__faq p { margin-top: 0.5rem; line-height: 1.6; color: var(--ink-dim); }
        .landing__more { display: flex; flex-wrap: wrap; gap: 0.8rem; margin-top: 3rem; }
      `}</style>
    </>
  );
};

export default ServiceLanding;
