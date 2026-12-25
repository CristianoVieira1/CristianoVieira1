import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { MANIFESTO } from '@/data/home';
import { useT } from '@/i18n/LanguageContext';

const Word = ({ children, progress, from, to, still }) => {
  const opacity = useTransform(progress, [from, to], [0.14, 1]);
  return <motion.span style={{ opacity: still ? 1 : opacity }}>{children} </motion.span>;
};

/** O texto acende palavra por palavra enquanto a tela fica parada. */
const Manifesto = () => {
  const t = useT();
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 40%', 'end end'] });
  const words = t(MANIFESTO).split(' ');

  return (
    <section className={`hm-read${still ? ' is-still' : ''}`} ref={ref}>
      <div className="hm-pin">
        <p className="display container">
          {words.map((word, i) => (
            <Word
              key={`${word}-${i}`}
              progress={scrollYProgress}
              from={(i / words.length) * 0.85}
              to={((i + 3) / words.length) * 0.85}
              still={still}
            >
              {word}
            </Word>
          ))}
        </p>
      </div>
    </section>
  );
};

export default Manifesto;
