import { useCallback, useEffect, useMemo, useState } from 'react';
import { UIModeContext, UI_MODE_STORAGE_KEY } from '@/components/core/uiModeContext';

/**
 * Site-wide presentation mode. "Recruiter mode" flattens the experience:
 * no reveal animations, no custom cursor, no grain, and the homepage swaps
 * the cinematic 3D stage for a clean, scannable hero. Persisted across visits.
 */
export default function UIModeProvider({ children }) {
  const [recruiter, setRecruiterState] = useState(() => {
    try {
      return localStorage.getItem(UI_MODE_STORAGE_KEY) === 'recruiter';
    } catch {
      return false;
    }
  });

  // Visitors who came for a project: every page sells, and home is /servicos.
  const [wantsProject, setClient] = useState(false);
  const client = wantsProject && !recruiter;

  // The 3D stage waits for this, so visitors who pick another path never load it.
  const [entered, setEntered] = useState(false);
  const enter = useCallback(() => setEntered(true), []);
  // Opening animations wait for the entrance curtain to be gone.
  const [revealed, setRevealed] = useState(false);
  const reveal = useCallback(() => setRevealed(true), []);

  useEffect(() => {
    document.body.classList.toggle('recruiter-mode', recruiter);
  }, [recruiter]);

  const setRecruiter = useCallback(value => {
    setRecruiterState(value);
    try {
      localStorage.setItem(UI_MODE_STORAGE_KEY, value ? 'recruiter' : 'cinematic');
    } catch {
      /* storage unavailable — mode just won't persist */
    }
  }, []);

  const toggleRecruiter = useCallback(() => setRecruiter(!recruiter), [recruiter, setRecruiter]);

  const value = useMemo(
    () => ({
      recruiter,
      setRecruiter,
      toggleRecruiter,
      client,
      setClient,
      entered,
      enter,
      revealed,
      reveal,
    }),
    [recruiter, setRecruiter, toggleRecruiter, client, entered, enter, revealed, reveal]
  );
  return <UIModeContext.Provider value={value}>{children}</UIModeContext.Provider>;
}
