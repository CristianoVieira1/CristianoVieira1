import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useOpened } from '@/components/core/openingContext';

const CinematicScene = lazy(() => import('@/components/three/CinematicScene'));

/** As estrelas da home, fixas atrás da página inteira e movidas pela rolagem. */
const StarField = ({ paused, light }) => {
  const opened = useOpened();
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  const progress = useRef(0);

  // O 3D é pesado: carrega só depois que a abertura e o título terminam.
  useEffect(() => {
    if (!opened) return undefined;
    const timer = setTimeout(() => setReady(true), 1300);
    return () => clearTimeout(timer);
  }, [opened]);

  const { scrollYProgress } = useScroll();
  useMotionValueEvent(scrollYProgress, 'change', value => {
    progress.current = value;
  });

  if (!ready || reduced) return null;
  return (
    <div className="sv-stars" aria-hidden="true">
      <Suspense fallback={null}>
        {/* Brilho baixo: aqui há texto pequeno sobre o fundo em toda a página. */}
        <CinematicScene progress={progress} paused={paused} light={light} glow={0.09} />
      </Suspense>
    </div>
  );
};

export default StarField;
