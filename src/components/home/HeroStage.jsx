import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import SiteBuilder from '@/components/services/SiteBuilder';
import { DEMOS } from '@/data/services';
import { useT } from '@/i18n/LanguageContext';

const useView = () => {
  const read = () => ({ w: window.innerWidth, h: window.innerHeight });
  const [view, setView] = useState(read);
  useEffect(() => {
    const onResize = () => setView(read());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return view;
};

/** O mesmo negócio de exemplo, visto no celular. */
const Phone = ({ demo }) => {
  const t = useT();
  return (
    <div className="hh-phone" aria-hidden="true">
      <motion.div
        key={demo.id}
        className={`sb-site sb-site--${demo.id}`}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
      >
        <b className="hh-phone__brand">{demo.brand}</b>
        <span className="hh-phone__title">{t(demo.title)}</span>
        <span className="hh-phone__action">{t(demo.action)}</span>
        {demo.items.slice(0, 3).map(item => (
          <span key={t(item)} className="hh-phone__item">
            {t(item)}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

/**
 * Abertura em cena: o título em cima e o site de exemplo deitado em perspectiva,
 * que se levanta até ficar de frente conforme a rolagem.
 */
const HeroStage = ({ children, demo, onSelect }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const view = useView();
  const staged = !still && view.w >= 981 && view.h >= 620;

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.35 });

  const fit = Math.min(1, (view.h - 110) / 610);
  const y = useTransform(p, [0, 0.7], [view.h * 0.74, Math.max(92, (view.h - 610 * fit) / 2 + 30)]);
  const rotateX = useTransform(p, [0, 0.7], [34, 0]);
  const scale = useTransform(p, [0, 0.7], [fit * 0.92, fit]);
  const copyOpacity = useTransform(p, [0.04, 0.34], [1, 0]);
  const copyY = useTransform(p, [0, 0.4], [0, -150]);
  const copyScale = useTransform(p, [0, 0.4], [1, 0.9]);
  const copyEvents = useTransform(p, v => (v > 0.25 ? 'none' : 'auto'));
  const sides = useTransform(p, [0.45, 0.8], [0, 1]);
  const spread = useTransform(p, [0.45, 0.8], [140, 0]);
  const spreadLeft = useTransform(spread, v => -v);

  // O ponteiro move as camadas em profundidades diferentes.
  const px = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const py = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const nearX = useTransform(px, v => v * 46);
  const nearY = useTransform(py, v => v * 30);
  const farX = useTransform(px, v => v * -22);
  const farY = useTransform(py, v => v * -16);
  const move = e => {
    if (!staged || e.pointerType !== 'mouse') return;
    px.set(e.clientX / view.w - 0.5);
    py.set(e.clientY / view.h - 0.5);
  };

  const current = DEMOS[demo];

  return (
    <section className={`hh${staged ? ' is-staged' : ''}`} ref={ref} onPointerMove={move}>
      <div className="hh-pin">
        <motion.span
          className="hh-beam"
          style={staged ? { x: farX, y: farY } : undefined}
          aria-hidden="true"
        />
        <motion.div
          className="hh-copy sv-hero__copy"
          style={
            staged
              ? { opacity: copyOpacity, y: copyY, scale: copyScale, pointerEvents: copyEvents }
              : undefined
          }
        >
          {children}
        </motion.div>

        <motion.div
          className="hh-stage"
          style={staged ? { y, rotateX, scale, transformPerspective: 1300 } : undefined}
        >
          <SiteBuilder index={demo} onSelect={onSelect} />
          {staged && view.w >= 1200 && (
            <>
              <motion.div className="hh-side hh-side--phone" style={{ opacity: sides, x: spread }}>
                <motion.div style={{ x: nearX, y: nearY }}>
                  <Phone demo={current} />
                </motion.div>
              </motion.div>
              <motion.div
                className="hh-side hh-side--note"
                style={{ opacity: sides, x: spreadLeft }}
              >
                <motion.div style={{ x: farX, y: farY }}>
                  <NoteCard text={current.toast} />
                </motion.div>
              </motion.div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
};

const NoteCard = ({ text }) => {
  const t = useT();
  return (
    <p className="hh-note" aria-hidden="true">
      <i />
      {t(text)}
    </p>
  );
};

export default HeroStage;
