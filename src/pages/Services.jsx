import { useCallback, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { IconArrowUp, IconArrowUpRight, IconCheck } from '@tabler/icons-react';
import CineTitle from '@/components/core/CineTitle';
import StarField from '@/components/services/StarField';
import IdeaScene from '@/components/services/IdeaScene';
import HeroStage from '@/components/home/HeroStage';
import { useTypedHint } from '@/components/home/useTypedHint';
import { HINTS } from '@/data/home';
import OfferScene from '@/components/services/OfferScene';
import Manifesto from '@/components/home/Manifesto';
import Tidy from '@/components/home/Tidy';
import Demos from '@/components/home/Demos';
import Reel from '@/components/home/Reel';
import { Faq, Finale } from '@/components/home/Closing';
import { useAssistant } from '@/components/assistant/assistantContext';
import { DEMOS, OFFERS, STEPS } from '@/data/services';
import { useT } from '@/i18n/LanguageContext';
import { copy } from '@/i18n/copy';
import '@/styles/services.css';
import '@/styles/home.css';

const Prompt = ({ id }) => {
  const t = useT();
  const { openAssistant } = useAssistant();
  const [text, setText] = useState('');
  const hints = useMemo(() => HINTS.map(t), [t]);
  const hint = useTypedHint(hints, t(copy.services.promptHint));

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
          placeholder={hint}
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
  const still = useReducedMotion();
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
  const { openAssistant } = useAssistant();
  const [covered, setCovered] = useState(false);
  // Atrás do carrossel a esfera continua viva, em versão leve. Com uma
  // demonstração aberta por cima, o fundo em 3D não precisa rodar.
  const [reel, setReel] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [demo, setDemo] = useState(0);
  const selectDemo = useCallback(i => setDemo(i), []);

  return (
    <div className="sv">
      <StarField paused={covered || demoOpen} light={reel} />
      <div className="aurora" aria-hidden="true" />

      <HeroStage demo={demo} onSelect={selectDemo}>
        <h1 className="display">
          <span className="sv-hero__first">
            <CineTitle>{t(copy.services.titleA)}</CineTitle>
          </span>{' '}
          <CineTitle className="gradient-text" after={t(copy.services.titleA)}>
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
      </HeroStage>

      <Manifesto />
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

      <Demos onReel={setReel} onOpen={setDemoOpen} />

      <IdeaScene onCover={setCovered} />
      <Tidy />

      <Reel />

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

      <Faq />
      <Finale />
    </div>
  );
};

export default Services;
