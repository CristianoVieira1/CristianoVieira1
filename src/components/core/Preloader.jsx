import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useUIMode } from '@/components/core/uiModeContext';
import { useLang } from '@/i18n/LanguageContext';
import { copy } from '@/i18n/copy';
import '@/styles/entrance.css';

const STEP_MS = 190;
const EASE = [0.16, 1, 0.3, 1];

/** Quem chega por estes endereços já sabe o que quer: entra direto. */
const DIRECT_PATHS = ['/servicos', '/services'];

const CHOICES = [
  { id: 'hire', name: 'hire', desc: 'hireDesc' },
  { id: 'explorer', name: 'explorer', desc: 'explorerDesc' },
  { id: 'recruiter', name: 'recruiter', desc: 'recruiterDesc' },
];

const warmScene = () => import('@/components/three/CinematicScene');

const Scene = ({ id }) => {
  if (id === 'hire') {
    return (
      <span className="ent-scene ent-scene--hire" aria-hidden="true">
        <span className="ent-site">
          <i className="ent-site__bar" />
          <i className="ent-site__title" />
          <i className="ent-site__text" />
          <i className="ent-site__btn" />
          <i className="ent-site__img" />
          <i className="ent-site__card" />
          <i className="ent-site__card" />
          <i className="ent-site__card" />
        </span>
      </span>
    );
  }
  if (id === 'explorer') {
    return (
      <span className="ent-scene ent-scene--explorer" aria-hidden="true">
        <span className="ent-orbit">
          <i />
          <i />
          <i />
          <b />
        </span>
      </span>
    );
  }
  return (
    <span className="ent-scene ent-scene--recruiter" aria-hidden="true">
      <span className="ent-cv">
        <b />
        <i />
        <i />
        <i />
        <i />
      </span>
    </span>
  );
};

/**
 * Entrada do site: um boot curto no terminal, que se abre em três caminhos
 * (contratar, explorar, recrutar). As teclas 1, 2 e 3 também escolhem.
 * Chama onDone quando termina.
 */
const Preloader = ({ onDone }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { setRecruiter, setClient, enter, reveal } = useUIMode();
  const { lang } = useLang();
  const reduced = useReducedMotion();
  const boot = copy.preloader;
  const total = boot.steps.length;

  const [direct] = useState(() => DIRECT_PATHS.includes(pathname.replace(/\/$/, '')));
  const [step, setStep] = useState(reduced ? total : 0);
  const [asking, setAsking] = useState(Boolean(reduced));
  const [chosen, setChosen] = useState(null);
  const [done, setDone] = useState(direct);
  const rootRef = useRef(null);

  const finish = () => {
    enter();
    reveal();
    onDone();
  };

  useEffect(() => {
    if (!direct) return;
    setClient(true);
    finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [direct]);

  useEffect(() => {
    if (direct || asking) return undefined;
    const timer = setTimeout(
      () => (step < total ? setStep(step + 1) : setAsking(true)),
      step === 0 ? 300 : STEP_MS
    );
    return () => clearTimeout(timer);
  }, [step, asking, direct, total]);

  const choose = useCallback(
    id => {
      if (chosen) return;
      setChosen(id);
      setRecruiter(id === 'recruiter');
      setClient(id === 'hire');
      // Em "hire" a home ainda está saindo da tela: só libera o 3D no fim.
      if (id === 'hire') navigate('/servicos');
      else enter();
      setTimeout(() => setDone(true), 650);
    },
    [chosen, enter, navigate, setClient, setRecruiter]
  );

  useEffect(() => {
    if (direct || chosen) return undefined;
    const onKey = e => {
      const choice = CHOICES[Number(e.key) - 1];
      if (choice) choose(choice.id);
      else if (!asking && ['Enter', ' ', 'Escape'].includes(e.key)) setAsking(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [asking, chosen, choose, direct]);

  const glow = e => {
    rootRef.current?.style.setProperty('--gx', `${e.clientX}px`);
    rootRef.current?.style.setProperty('--gy', `${e.clientY}px`);
  };

  return (
    <AnimatePresence onExitComplete={finish}>
      {!done && (
        <motion.div
          ref={rootRef}
          className={`ent ${asking ? 'is-asking' : ''}`}
          exit={{ opacity: 1 }}
          onPointerMove={glow}
          data-lenis-prevent
        >
          <motion.div
            className="ent__panel"
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="ent__term"
            exit={{ opacity: 0, y: -24, transition: { duration: 0.4, ease: EASE } }}
          >
            <div className="ent__bar">
              <i />
              <i />
              <i />
              <span>{boot.title[lang]}</span>
              {asking ? (
                <span className="ent__pct">{chosen ? boot.launching[lang] : '100%'}</span>
              ) : (
                <button type="button" className="ent__pct" onClick={() => setAsking(true)}>
                  {boot.skip[lang]}
                </button>
              )}
            </div>

            <div className="ent__body">
              <AnimatePresence initial={false}>
                {!asking && (
                  <motion.div
                    key="log"
                    className="ent__log"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p>
                      <b>$</b> {boot.boot[lang]}
                    </p>
                    {boot.steps.slice(0, step).map((line, i) => (
                      <motion.p
                        key={line.pt}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                      >
                        <b>◆</b> {line[lang]} {i < step - 1 || step === total ? <b>ok</b> : '…'}
                      </motion.p>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {asking && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: reduced ? 0 : 0.25 }}
                >
                  <h2 className="ent__ask display">{boot.ask[lang]}</h2>
                  <div className={`ent__choices ${chosen ? 'has-pick' : ''}`}>
                    {CHOICES.map((choice, i) => (
                      <motion.button
                        key={choice.id}
                        type="button"
                        className={`ent-card ent-card--${choice.id} ${
                          chosen === choice.id ? 'is-picked' : ''
                        }`}
                        onPointerEnter={choice.id === 'recruiter' ? undefined : warmScene}
                        onClick={() => choose(choice.id)}
                        disabled={Boolean(chosen)}
                        initial={reduced ? false : { opacity: 0, y: 44 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.75, ease: EASE, delay: 0.3 + i * 0.09 }}
                      >
                        <Scene id={choice.id} />
                        <span className="ent-card__copy">
                          <span className="ent-card__name">
                            {boot[choice.name][lang]}
                            <kbd>{i + 1}</kbd>
                          </span>
                          <span className="ent-card__desc">{boot[choice.desc][lang]}</span>
                        </span>
                      </motion.button>
                    ))}
                  </div>
                  <p className="ent__hint">{boot.again[lang]}</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
