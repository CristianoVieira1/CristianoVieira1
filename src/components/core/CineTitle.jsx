import { motion, useReducedMotion } from 'framer-motion';
import { useUIMode } from '@/components/core/uiModeContext';

/** Palavras que sobem de trás de uma linha, como título de abertura de filme. */
const CineTitle = ({ children, className = '', delay = 0 }) => {
  const { recruiter, revealed } = useUIMode();
  const still = useReducedMotion() || recruiter;
  const words = children.split(' ');

  if (still) return <span className={className}>{children}</span>;

  // O gradiente vai em cada palavra: num elemento pai ele some quando os
  // filhos têm transform.
  return words.map((word, i) => (
    <span key={`${word}-${i}`}>
      <span className="cine-word">
        <motion.span
          className={className}
          initial={{ y: '115%', rotate: 5 }}
          animate={revealed ? { y: 0, rotate: 0 } : undefined}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: delay + i * 0.08 }}
        >
          {word}
        </motion.span>
      </span>
      {i < words.length - 1 && ' '}
    </span>
  ));
};

export default CineTitle;
