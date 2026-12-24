import { useCallback, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { IconArrowUp, IconArrowUpRight, IconCheck } from '@tabler/icons-react';
import CineTitle from '@/components/core/CineTitle';
import StarField from '@/components/services/StarField';
import IdeaScene from '@/components/services/IdeaScene';
import SiteBuilder from '@/components/services/SiteBuilder';
import OfferScene from '@/components/services/OfferScene';
import ProjectCard from '@/components/projects/ProjectCard';
import { useAssistant } from '@/components/assistant/assistantContext';
import { useUIMode } from '@/components/core/uiModeContext';
import { useGetProjects } from '@/hooks/useGetProjects';
import { DEMOS, OFFERS, STEPS } from '@/data/services';
import { useT } from '@/i18n/LanguageContext';
import { copy } from '@/i18n/copy';
import '@/styles/services.css';

const SHOWN_PROJECTS = ['jobtto', 'otica', 'apotiguar'];

const Prompt = ({ id }) => {
  const t = useT();
  const { openAssistant } = useAssistant();
  const [text, setText] = useState('');

  const submit = e => {
    e.preventDefault();
    openAssistant({ text: text.trim() });
    setText('');
  };

  return (
    <form className="sv-prompt" onSubmit={submit}>
      <label htmlFor={id}>{t(copy.services.promptLabel)}</label>
      <div>
        <input
          id={id}
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder={t(copy.services.promptHint)}
          maxLength={600}
          autoComplete="off"
        />
        <button type="submit" aria-label={t(copy.services.promptSend)}>
          <IconArrowUp size={21} />
        </button>
      </div>
    </form>
  );
};

const Steps = () => {
  const t = useT();
  const ref = useRef(null);
  const { recruiter } = useUIMode();
  const still = useReducedMotion() || recruiter;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <ol className="sv-steps" ref={ref}>
      <span className="sv-steps__rail" aria-hidden="true">
        <motion.i style={{ scaleY: still ? 1 : progress }} />
      </span>
      {STEPS.map((step, i) => (
        <motion.li
          key={step.title.pt}
          initial={still ? false : { opacity: 0.25, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '0px 0px -38% 0px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="sv-steps__n">{i + 1}</span>
          <div>
            <h3>{t(step.title)}</h3>
            <p>{t(step.body)}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
};

const Services = () => {
  const t = useT();
  const navigate = useNavigate();
  const { openAssistant } = useAssistant();
  const { projects } = useGetProjects();
  const [covered, setCovered] = useState(false);
  const [demo, setDemo] = useState(0);
  const selectDemo = useCallback(i => setDemo(i), []);
  const shown = useMemo(
    () => SHOWN_PROJECTS.map(id => projects.find(p => p.id === id)).filter(Boolean),
    [projects]
  );

  return (
    <div className="sv">
      <StarField paused={covered} />
      <div className="aurora" aria-hidden="true" />

      <section className="sv-hero container">
        <div className="sv-hero__copy">
          <h1 className="display">
            <span className="sv-hero__first">
              <CineTitle>{t(copy.services.titleA)}</CineTitle>
            </span>{' '}
            <CineTitle className="gradient-text" delay={0.3}>
              {t(copy.services.titleB)}
            </CineTitle>
          </h1>
          <p className="sv-hero__lead">{t(copy.services.lead)}</p>
          <Prompt id="sv-prompt-top" />
          <button
            type="button"
            className="sv-link"
            onClick={() =>
              openAssistant({ preset: { type: 'site', business: t(DEMOS[demo].label) } })
            }
          >
            {t(copy.services.likeThis)} {t(DEMOS[demo].label).toLowerCase()}
            <IconArrowUpRight size={17} />
          </button>
        </div>
        <SiteBuilder index={demo} onSelect={selectDemo} />
      </section>

      <IdeaScene onCover={setCovered} />

      <section className="section container">
        <h2 className="section-title sv-h2" data-reveal>
          {t(copy.services.offersTitle)}
        </h2>
        <div className="sv-offers">
          {OFFERS.map((offer, i) => (
            <article
              key={offer.id}
              className={`sv-offer sv-offer--${offer.id}`}
              style={{ '--i': i }}
            >
              <div className="sv-offer__copy">
                <h3 className="display">{t(offer.name)}</h3>
                <p className="sv-offer__lead">{t(offer.lead)}</p>
                <ul>
                  {offer.items.map(item => (
                    <li key={item.pt}>
                      <IconCheck size={18} stroke={2.5} />
                      {t(item)}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="btn sv-offer__cta"
                  onClick={() => openAssistant({ preset: { type: offer.id } })}
                >
                  <span>{t(offer.cta)}</span>
                  <IconArrowUpRight size={18} />
                </button>
              </div>
              <OfferScene kind={offer.id} />
            </article>
          ))}
        </div>
      </section>

      <section className="section container sv-how">
        <div className="sv-how__head">
          <h2 className="section-title" data-reveal>
            {t(copy.services.stepsTitle)}
          </h2>
          <p data-reveal data-reveal-delay={80}>
            {t(copy.services.stepsLead)}
          </p>
        </div>
        <Steps />
      </section>

      <section className="section container">
        <div className="section-head">
          <h2 className="section-title" data-reveal>
            {t(copy.services.workTitle)}
          </h2>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => navigate('/projects')}
            data-reveal
          >
            <span>{t(copy.home.allProjects)}</span>
            <IconArrowUpRight size={17} />
          </button>
        </div>
        <div className="sv-work">
          {shown.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpen={p => navigate(`/projects?project=${p.id}`)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
