import { useRef } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { resolveAssetPath } from '@/components/utils/paths';
import { useUIMode } from '@/components/core/uiModeContext';
import { projects } from '@/data/projects';
import { useT } from '@/i18n/LanguageContext';
import { copy } from '@/i18n/copy';

const COLUMNS = [0, 1, 2, 3].map(column =>
  [0, 1, 2].map(row => projects[(column * 3 + row) % projects.length])
);

const Column = ({ items, index, progress }) => {
  const way = index % 2 ? 1 : -1;
  const y = useTransform(progress, [0.1, 0.85], [`${way * 22}%`, '0%']);
  return (
    <motion.div className="idea__col" style={{ y }}>
      {items.map(project => (
        <img
          key={project.id}
          src={resolveAssetPath(project.image)}
          alt=""
          loading="lazy"
          decoding="async"
        />
      ))}
    </motion.div>
  );
};

/**
 * Plano-sequência preso à rolagem: um ponto de luz se abre como a íris de uma
 * câmera, sobrevoa os projetos e termina de frente para eles.
 */
const Scene = ({ onCover }) => {
  const t = useT();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });

  // Com a íris toda aberta, o que está atrás da cena não aparece.
  useMotionValueEvent(p, 'change', value => onCover?.(value > 0.45 && value < 0.98));

  const iris = useTransform(p, [0.08, 0.42], [0, 76]);
  const clipPath = useTransform(iris, r => `circle(${r}% at 50% 56%)`);
  const bars = useTransform(p, [0.02, 0.16, 0.92, 1], [0, 1, 1, 0]);

  const rotateX = useTransform(p, [0.08, 0.78], [58, 0]);
  const rotateZ = useTransform(p, [0.08, 0.78], [-24, 0]);
  const scale = useTransform(p, [0.08, 0.78], [1.9, 1.02]);
  const shade = useTransform(p, [0.6, 0.8], [0, 0.8]);

  const sparkScale = useTransform(p, [0, 0.1, 0.2], [1, 2.6, 0]);
  const firstOpacity = useTransform(p, [0.1, 0.24], [1, 0]);
  const firstY = useTransform(p, [0.05, 0.24], [0, -90]);
  const lastOpacity = useTransform(p, [0.68, 0.8], [0, 1]);
  const lastScale = useTransform(p, [0.68, 0.9], [1.25, 1]);

  return (
    <section className="idea" ref={ref}>
      <div className="idea__pin">
        <motion.p
          className="idea__line idea__line--first display"
          style={{ opacity: firstOpacity, y: firstY }}
        >
          {t(copy.services.ideaA)}
        </motion.p>
        <motion.span className="idea__spark" style={{ scale: sparkScale }} aria-hidden="true" />

        <motion.div className="idea__iris" style={{ clipPath }} aria-hidden="true">
          <motion.div className="idea__wall" style={{ rotateX, rotateZ, scale }}>
            {COLUMNS.map((items, i) => (
              <Column key={items[0].id} items={items} index={i} progress={p} />
            ))}
          </motion.div>
          <motion.div className="idea__shade" style={{ opacity: shade }} />
        </motion.div>

        <motion.div
          className="idea__line idea__line--last"
          style={{ opacity: lastOpacity, scale: lastScale }}
        >
          <p className="display">
            {t(copy.services.ideaB)} <span className="gradient-text">{t(copy.services.ideaC)}</span>
          </p>
          <p className="idea__note">{t(copy.services.ideaNote)}</p>
        </motion.div>

        <motion.i className="idea__bar" style={{ scaleY: bars }} aria-hidden="true" />
        <motion.i
          className="idea__bar idea__bar--end"
          style={{ scaleY: bars }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
};

const IdeaScene = ({ onCover }) => {
  const { recruiter } = useUIMode();
  const reduced = useReducedMotion();
  // Quem pediu menos movimento vê os mesmos projetos na seção mais abaixo.
  return reduced || recruiter ? null : <Scene onCover={onCover} />;
};

export default IdeaScene;
