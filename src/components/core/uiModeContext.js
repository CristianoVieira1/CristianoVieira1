import { createContext, useContext } from 'react';

export const UI_MODE_STORAGE_KEY = 'ui-mode';

export const UIModeContext = createContext({
  recruiter: false,
  setRecruiter: () => {},
  toggleRecruiter: () => {},
  client: false,
  setClient: () => {},
  entered: false,
  enter: () => {},
  revealed: false,
  reveal: () => {},
});
export const useUIMode = () => useContext(UIModeContext);
