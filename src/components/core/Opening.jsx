import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const OPEN_MS = 800;
const TOTAL_MS = 1700;

/**
 * Abertura de cinema: um ponto de luz vira um horizonte e a tela se abre.
 * Chama onOpen quando a tela começa a abrir.
 */
const Opening = ({ onOpen }) => {
  const reduced = useReducedMotion();
  const [gone, setGone] = useState(Boolean(reduced));

  useEffect(() => {
    if (reduced) {
      onOpen();
      return undefined;
    }
    const open = setTimeout(onOpen, OPEN_MS);
    const end = setTimeout(() => setGone(true), TOTAL_MS);
    return () => {
      clearTimeout(open);
      clearTimeout(end);
    };
  }, [onOpen, reduced]);

  if (gone) return null;
  return (
    <div className="opening" aria-hidden="true">
      <i />
      <i />
      <b />
    </div>
  );
};

export default Opening;
