import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { useUIMode } from '@/components/core/uiModeContext';

/** Corte entre páginas: duas faixas se fecham e se abrem sobre a nova cena. */
const CinemaCut = () => {
  const { pathname } = useLocation();
  const { recruiter, revealed } = useUIMode();
  const still = useReducedMotion() || recruiter;
  const previous = useRef(pathname);
  const [cut, setCut] = useState(0);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (revealed && !still) setCut(n => n + 1);
  }, [pathname, revealed, still]);

  if (!cut || still) return null;
  return (
    <div key={cut} className="cine-cut" aria-hidden="true">
      <i />
      <i />
    </div>
  );
};

export default CinemaCut;
