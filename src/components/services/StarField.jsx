import { Suspense, lazy, useRef } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useUIMode } from '@/components/core/uiModeContext';

const CinematicScene = lazy(() => import('@/components/three/CinematicScene'));

/** As estrelas da home, fixas atrás da página inteira e movidas pela rolagem. */
const StarField = ({ paused }) => {
  const { recruiter, revealed } = useUIMode();
  const reduced = useReducedMotion();
  const progress = useRef(0);
  const { scrollYProgress } = useScroll();
  useMotionValueEvent(scrollYProgress, 'change', value => {
    progress.current = value;
  });

  if (!revealed || recruiter || reduced) return null;
  return (
    <div className="sv-stars" aria-hidden="true">
      <Suspense fallback={null}>
        {/* Brilho baixo: aqui há texto pequeno sobre o fundo em toda a página. */}
        <CinematicScene progress={progress} paused={paused} glow={0.09} />
      </Suspense>
    </div>
  );
};

export default StarField;
