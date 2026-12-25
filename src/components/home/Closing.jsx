import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { IconArrowUpRight, IconPlus } from '@tabler/icons-react';
import { useAssistant } from '@/components/assistant/assistantContext';
import { FAQ, FINALE } from '@/data/home';
import { useT } from '@/i18n/LanguageContext';

export const Faq = () => {
  const t = useT();
  return (
    <section className="section container hm-faq">
      <h2 className="section-title" data-reveal>
        {t(FAQ.title)}
      </h2>
      <div>
        {FAQ.items.map(item => (
          <details key={item.q.pt} name="faq">
            <summary>
              {t(item.q)}
              <IconPlus size={20} />
            </summary>
            <p>{t(item.a)}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

/** Botão que se inclina na direção do ponteiro. */
const Magnet = ({ children, ...props }) => {
  const still = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 14 });
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 14 });
  const move = e => {
    if (still || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - box.left - box.width / 2) * 0.28);
    y.set((e.clientY - box.top - box.height / 2) * 0.45);
  };
  const rest = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.button
      type="button"
      style={{ x, y }}
      onPointerMove={move}
      onPointerLeave={rest}
      {...props}
    >
      {children}
    </motion.button>
  );
};

/** Cena final: um clarão laranja cresce e abre a chamada. */
export const Finale = () => {
  const t = useT();
  const { openAssistant } = useAssistant();
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end end'] });
  const radius = useTransform(scrollYProgress, [0, 0.8], [4, 90]);
  const clipPath = useTransform(radius, r => `circle(${r}% at 50% 60%)`);
  const scale = useTransform(scrollYProgress, [0.1, 0.9], [0.82, 1]);

  return (
    <section className={`hm-end${still ? ' is-still' : ''}`} ref={ref}>
      <motion.div className="hm-pin hm-end__light" style={still ? undefined : { clipPath }}>
        <motion.div className="container" style={still ? undefined : { scale }}>
          <h2 className="display">{t(FINALE.title)}</h2>
          <p>{t(FINALE.body)}</p>
          <Magnet className="hm-end__cta" onClick={() => openAssistant()}>
            {t(FINALE.cta)}
            <IconArrowUpRight size={20} />
          </Magnet>
        </motion.div>
      </motion.div>
    </section>
  );
};
