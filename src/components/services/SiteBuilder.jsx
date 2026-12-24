import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { IconCheck } from '@tabler/icons-react';
import { DEMOS } from '@/data/services';
import { useT } from '@/i18n/LanguageContext';
import { copy } from '@/i18n/copy';
import { useUIMode } from '@/components/core/uiModeContext';

const EASE = [0.16, 1, 0.3, 1];
/* Fases: 0 estrutura em linhas, 1 identidade aplicada, 2 no ar recebendo cliente. */
const PHASE_MS = [1500, 1500, 5200];

const ITEM = {
  hidden: { opacity: 0, y: 26, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
};

const Block = ({ className = '', children, as = 'div' }) => {
  const Tag = motion[as];
  return (
    <Tag variants={ITEM} className={`sb-b ${className}`}>
      {children}
    </Tag>
  );
};

const Art = ({ kind }) => {
  if (kind === 'barber') {
    return (
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <g className="sb-pole">
          <rect x="44" y="18" width="32" height="84" rx="6" fill="#f3ede2" />
          <clipPath id="sb-pole-clip">
            <rect x="44" y="18" width="32" height="84" rx="6" />
          </clipPath>
          <g clipPath="url(#sb-pole-clip)">
            <g className="sb-stripes">
              {[-2, -1, 0, 1, 2, 3, 4, 5].map(i => (
                <path
                  key={i}
                  d={`M40 ${i * 24 + 20} l40 -18 v11 l-40 18z`}
                  fill={i % 2 ? '#c9483b' : '#3f6f66'}
                />
              ))}
            </g>
          </g>
          <rect x="38" y="10" width="44" height="11" rx="5" fill="#d8a657" />
          <rect x="38" y="99" width="44" height="11" rx="5" fill="#d8a657" />
        </g>
      </svg>
    );
  }
  if (kind === 'food') {
    return (
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="50" fill="#fff" />
        <circle cx="60" cy="60" r="36" fill="#f0e2cf" />
        <circle cx="60" cy="60" r="29" fill="#b93a22" />
        <g className="sb-spin" fill="#f2cd7e">
          {[0, 60, 120, 180, 240, 300].map(a => (
            <ellipse key={a} cx="60" cy="44" rx="9" ry="6" transform={`rotate(${a} 60 60)`} />
          ))}
        </g>
        <path d="M60 52c8-8 16-5 17-4-1 8-9 11-17 4z" fill="#4f7a3a" />
      </svg>
    );
  }
  if (kind === 'clinic') {
    return (
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="48" fill="#cfe6df" />
        <path
          className="sb-pulse"
          d="M14 62h26l8-20 13 40 11-28 6 8h28"
          fill="none"
          stroke="#1d6b5c"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="62" cy="56" r="44" fill="#d9c7ee" />
      <path
        d="M46 34h28c0 14 14 20 14 40 0 18-12 28-28 28S32 92 32 74c0-20 14-26 14-40z"
        fill="#5a3d83"
      />
      <rect x="42" y="27" width="36" height="9" rx="4" fill="#452c69" />
      <path d="M36 66c14 8 34 8 48 0" stroke="#f0b8a0" strokeWidth="5" fill="none" />
    </svg>
  );
};

const DemoSite = ({ demo }) => {
  const t = useT();
  return (
    <motion.div
      className={`sb-site sb-site--${demo.id}`}
      initial="hidden"
      animate="show"
      exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.25 } }}
      variants={{ show: { transition: { staggerChildren: 0.09 } } }}
    >
      <div className="sb-nav">
        <Block className="sb-brand">{demo.brand}</Block>
        <Block className="sb-links">
          <i />
          <i />
          <i />
        </Block>
      </div>
      <div className="sb-hero">
        <div className="sb-copy">
          <Block className="sb-title">{t(demo.title)}</Block>
          <Block className="sb-action">{t(demo.action)}</Block>
        </div>
        <Block className="sb-art">
          <Art kind={demo.id} />
        </Block>
      </div>
      <div className="sb-items">
        {demo.items.map((item, i) => (
          <Block key={t(item)} className="sb-item">
            <span>{t(item)}</span>
            {demo.prices && <b>{demo.prices[i]}</b>}
          </Block>
        ))}
      </div>
    </motion.div>
  );
};

/** Uma janela de navegador em que um site de exemplo se monta por ramo. */
const SiteBuilder = ({ index, onSelect }) => {
  const t = useT();
  const { recruiter } = useUIMode();
  const still = useReducedMotion() || recruiter;
  const ref = useRef(null);
  const visible = useInView(ref, { amount: 0.25 });
  const [phase, setPhase] = useState(0);
  const [auto, setAuto] = useState(true);
  const demo = DEMOS[index];

  useEffect(() => {
    setPhase(0);
  }, [index]);

  useEffect(() => {
    if (still || !visible) return undefined;
    if (phase === 2 && !auto) return undefined;
    const timer = setTimeout(() => {
      if (phase < 2) setPhase(phase + 1);
      else onSelect((index + 1) % DEMOS.length);
    }, PHASE_MS[phase]);
    return () => clearTimeout(timer);
  }, [phase, index, auto, visible, still, onSelect]);

  const shown = still ? 2 : phase;

  const tilt = e => {
    if (still || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    e.currentTarget.style.setProperty('--ry', `${x * 9}deg`);
    e.currentTarget.style.setProperty('--rx', `${-y * 7}deg`);
  };
  const flat = e => {
    e.currentTarget.style.setProperty('--ry', '0deg');
    e.currentTarget.style.setProperty('--rx', '0deg');
  };

  return (
    <div className="sb" ref={ref}>
      <div className="sb-tabs" role="group" aria-label={t(copy.services.pick)}>
        {DEMOS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={i === index}
            onClick={() => {
              setAuto(false);
              setPhase(0);
              onSelect(i);
            }}
          >
            {i === index && (
              <motion.span
                layoutId="sb-tab"
                className="sb-tabs__on"
                transition={{ duration: still ? 0 : 0.45, ease: EASE }}
              />
            )}
            <span>{t(item.label)}</span>
          </button>
        ))}
      </div>

      <div className="sb-stage" onPointerMove={tilt} onPointerLeave={flat}>
        <div className={`sb-window is-phase-${shown}`}>
          <div className="sb-bar">
            <i />
            <i />
            <i />
            <span>{t(copy.services.demoUrl)}</span>
          </div>
          <div className="sb-view" aria-hidden="true">
            <AnimatePresence mode="wait" initial={!still}>
              <DemoSite key={demo.id} demo={demo} />
            </AnimatePresence>
          </div>
        </div>
        <AnimatePresence>
          {shown === 2 && (
            <motion.p
              key={demo.id}
              className="sb-toast"
              aria-hidden="true"
              initial={still ? false : { opacity: 0, y: 30, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, transition: { duration: 0.2 } }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: still ? 0 : 0.6 }}
            >
              <span>
                <IconCheck size={16} stroke={3} />
              </span>
              {t(demo.toast)}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="sb-foot">
        <ol className="sb-phases" aria-hidden="true">
          {copy.services.phases.map((label, i) => (
            <li key={label.pt} className={i <= shown ? 'is-on' : ''}>
              {t(label)}
            </li>
          ))}
        </ol>
        <p>{t(copy.services.demoNote)}</p>
      </div>
    </div>
  );
};

export default SiteBuilder;
