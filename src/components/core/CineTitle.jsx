import { motion, useReducedMotion } from 'framer-motion';
import { useOpened } from '@/components/core/openingContext';

const STEP = 0.28;

/**
 * Palavras que aparecem uma depois da outra. `after` é o texto que vem antes,
 * para a segunda metade do título só começar quando a primeira terminar.
 */
const CineTitle = ({ children, className = '', after = '' }) => {
  const opened = useOpened();
  const still = useReducedMotion();
  const words = children.split(' ');
  const before = after ? after.split(' ').length : 0;

  if (still) return <span className={className}>{children}</span>;

  // O gradiente vai em cada palavra: num elemento pai ele some quando os
  // filhos têm transform.
  return words.map((word, i) => (
    <span key={`${word}-${i}`}>
      <motion.span
        className={`cine-word ${className}`}
        initial={{ opacity: 0, y: '0.25em' }}
        animate={opened ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease: 'easeOut', delay: (before + i) * STEP }}
      >
        {word}
      </motion.span>
      {i < words.length - 1 && ' '}
    </span>
  ));
};

export default CineTitle;
