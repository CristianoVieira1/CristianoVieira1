import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Escreve e apaga os exemplos no campo, um depois do outro. */
export const useTypedHint = (hints, fallback) => {
  const still = useReducedMotion();
  const [at, setAt] = useState({ hint: 0, size: 0, back: false });

  useEffect(() => {
    if (still) return undefined;
    const full = hints[at.hint % hints.length].length;
    const done = !at.back && at.size === full;
    const timer = setTimeout(
      () => {
        if (done) setAt({ ...at, back: true });
        else if (at.back && at.size === 0)
          setAt({ hint: (at.hint + 1) % hints.length, size: 0, back: false });
        else setAt({ ...at, size: at.size + (at.back ? -1 : 1) });
      },
      done ? 1800 : at.back ? 22 : 55
    );
    return () => clearTimeout(timer);
  }, [at, hints, still]);

  return still ? fallback : hints[at.hint % hints.length].slice(0, at.size);
};
