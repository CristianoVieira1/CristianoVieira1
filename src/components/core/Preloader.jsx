import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIMode } from '@/components/core/uiModeContext';
import { useLang } from '@/i18n/LanguageContext';
import { copy } from '@/i18n/copy';

const STEP_MS = [260, 340, 380, 300, 260];

/**
 * Terminal boot intro: a small shell window runs through a fake boot log,
 * then asks — right in the terminal — whether the visitor wants the full
 * cinematic experience or the fast recruiter view (clickable options).
 * Asked on every load so the choice is always one click away.
 * Calls onDone when finished.
 */
const Preloader = ({ onDone }) => {
  const [step, setStep] = useState(0);
  const [asking, setAsking] = useState(false);
  const [chosen, setChosen] = useState(null);
  const [done, setDone] = useState(false);
  const { setRecruiter } = useUIMode();
  const { lang } = useLang();
  const steps = copy.preloader.steps.map((line, i) => ({ text: line[lang], ms: STEP_MS[i] }));
  const stepsRef = useRef(steps);
  stepsRef.current = steps;

  useEffect(() => {
    let cancelled = false;
    let timer;

    const advance = i => {
      if (cancelled) return;
      if (i > stepsRef.current.length) {
        timer = setTimeout(() => !cancelled && setAsking(true), 350);
        return;
      }
      setStep(i);
      const wait = i < stepsRef.current.length ? stepsRef.current[i].ms + Math.random() * 120 : 420;
      timer = setTimeout(() => advance(i + 1), wait);
    };

    timer = setTimeout(() => advance(1), 420);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  const choose = recruiter => {
    if (chosen !== null) return;
    setChosen(recruiter ? 'recruiter' : 'explorer');
    setRecruiter(recruiter);
    setTimeout(() => setDone(true), 700);
  };

  // The options are labelled [1] and [2], so make the keys work too.
  useEffect(() => {
    if (!asking || chosen !== null) return undefined;
    const onKey = e => {
      if (e.key === '1') choose(false);
      if (e.key === '2') choose(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asking, chosen]);

  const booted = step > steps.length - 1 && step !== 0;
  const pct = Math.min(100, Math.round((step / steps.length) * 100));
  const boot = copy.preloader;

  return (
    <AnimatePresence onExitComplete={onDone}>
      {!done && (
        <motion.div className="preloader" initial={{ opacity: 1 }} exit={{ opacity: 1 }}>
          <motion.div
            className="preloader__panel"
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            style={{ transformOrigin: 'top' }}
          />
          <motion.div
            className="preloader__term"
            exit={{ opacity: 0, y: -18, transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] } }}
          >
            <div className="preloader__bar">
              <span className="preloader__dot preloader__dot--r" />
              <span className="preloader__dot preloader__dot--y" />
              <span className="preloader__dot preloader__dot--g" />
              <span className="preloader__title">{boot.title[lang]}</span>
              <span className="preloader__pct">{pct}%</span>
            </div>
            <div className="preloader__body">
              <p className="preloader__line">
                <span className="preloader__prompt">$</span> {boot.boot[lang]}
              </p>
              {steps.slice(0, step).map((s, i) => (
                <motion.p
                  key={s.text}
                  className="preloader__line"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
                >
                  <span className="preloader__mark">◆</span> {s.text}
                  <span className="preloader__ok">{i < step - 1 || booted ? ' ok' : ' …'}</span>
                </motion.p>
              ))}
              {booted && !asking && (
                <motion.p
                  className="preloader__line preloader__ready"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
                >
                  ✔ {boot.ready[lang]}
                </motion.p>
              )}

              {asking && (
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
                >
                  <p className="preloader__line preloader__ready">
                    ✔ {boot.ask[lang]}
                  </p>
                  <div className="preloader__choices">
                    <button
                      className={`preloader__choice ${chosen === 'explorer' ? 'is-picked' : ''}`}
                      onClick={() => choose(false)}
                      disabled={chosen !== null}
                    >
                      <span className="preloader__key">[1]</span>
                      <span className="preloader__choice-name">{boot.explorer[lang]}</span>
                      <span className="preloader__choice-desc">{boot.explorerDesc[lang]}</span>
                    </button>
                    <button
                      className={`preloader__choice preloader__choice--amber ${
                        chosen === 'recruiter' ? 'is-picked' : ''
                      }`}
                      onClick={() => choose(true)}
                      disabled={chosen !== null}
                    >
                      <span className="preloader__key">[2]</span>
                      <span className="preloader__choice-name">{boot.recruiter[lang]}</span>
                      <span className="preloader__choice-desc">{boot.recruiterDesc[lang]}</span>
                    </button>
                  </div>
                  <p className="preloader__line preloader__hint">{boot.again[lang]}</p>
                  {chosen && (
                    <p className="preloader__line preloader__ok">
                      ✔ {boot.launching[lang]}
                    </p>
                  )}
                </motion.div>
              )}

              {!asking && (
                <p className="preloader__line">
                  <span className="preloader__prompt">$</span>
                  <span className="preloader__caret" />
                </p>
              )}
            </div>
          </motion.div>

          <style>{`
            .preloader {
              position: fixed;
              inset: 0;
              z-index: 100000;
              display: grid;
              place-items: center;
              overflow: hidden;
            }
            .preloader__panel {
              position: absolute;
              inset: 0;
              background: var(--bg);
            }
            .preloader__term {
              position: relative;
              z-index: 1;
              width: min(92vw, 560px);
              border-radius: 14px;
              border: 1px solid var(--line-strong);
              background: rgba(10, 12, 20, 0.85);
              box-shadow: 0 30px 90px -30px rgba(0, 0, 0, 0.9), 0 0 60px rgba(255, 138, 61, 0.06);
              overflow: hidden;
              font-family: var(--font-mono);
            }
            .preloader__bar {
              display: flex;
              align-items: center;
              gap: 0.45rem;
              padding: 0.65rem 0.9rem;
              border-bottom: 1px solid var(--line);
              background: rgba(255, 255, 255, 0.02);
            }
            .preloader__dot { width: 11px; height: 11px; border-radius: 50%; }
            .preloader__dot--r { background: #ff5f57; }
            .preloader__dot--y { background: #febc2e; }
            .preloader__dot--g { background: #28c840; }
            .preloader__title {
              margin-left: 0.6rem;
              font-size: 0.72rem;
              color: var(--ink-mute);
              letter-spacing: 0.04em;
            }
            .preloader__pct {
              margin-left: auto;
              font-size: 0.72rem;
              color: var(--cyan);
            }
            .preloader__body {
              padding: 1.1rem 1.2rem 1.3rem;
              min-height: 218px;
              font-size: 0.84rem;
              line-height: 1.9;
            }
            .preloader__line { color: var(--ink-dim); margin: 0; }
            .preloader__prompt { color: var(--amber); margin-right: 0.55rem; }
            .preloader__mark { color: var(--cyan); margin-right: 0.35rem; }
            .preloader__ok { color: var(--amber); }
            .preloader__ready { color: var(--ink); }
            .preloader__hint { color: var(--ink-mute); font-size: 0.72rem; }
            .preloader__choices {
              display: flex;
              flex-direction: column;
              gap: 0.55rem;
              margin: 0.7rem 0;
            }
            .preloader__choice {
              display: flex;
              align-items: baseline;
              gap: 0.6rem;
              width: 100%;
              text-align: left;
              padding: 0.65rem 0.9rem;
              border-radius: 10px;
              border: 1px solid var(--line-strong);
              background: rgba(255, 255, 255, 0.02);
              color: var(--ink);
              font-family: inherit;
              font-size: 0.84rem;
              transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s var(--ease-out);
            }
            .preloader__choice:hover:not(:disabled) {
              border-color: var(--cyan);
              background: rgba(255, 138, 61, 0.06);
              transform: translateX(4px);
            }
            .preloader__choice--amber:hover:not(:disabled) {
              border-color: var(--amber);
              background: rgba(255, 178, 107, 0.06);
            }
            .preloader__choice.is-picked {
              border-color: var(--cyan);
              background: rgba(255, 138, 61, 0.1);
            }
            .preloader__choice--amber.is-picked {
              border-color: var(--amber);
              background: rgba(255, 178, 107, 0.1);
            }
            .preloader__key { color: var(--amber); flex-shrink: 0; }
            .preloader__choice-name { font-weight: 700; letter-spacing: 0.02em; }
            .preloader__choice-desc { color: var(--ink-mute); font-size: 0.76rem; }
            .preloader__caret {
              display: inline-block;
              width: 0.55em;
              height: 1.05em;
              margin-left: 0.15em;
              vertical-align: text-bottom;
              background: var(--cyan);
              animation: caret-blink 0.9s steps(1) infinite;
            }
            @keyframes caret-blink {
              50% { opacity: 0; }
            }
            @media (max-width: 480px) {
              .preloader__choice { flex-wrap: wrap; }
            }
            @media (prefers-reduced-motion: reduce) {
              .preloader__caret { animation: none; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
