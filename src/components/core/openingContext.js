import { createContext, useContext } from 'react';

/** `true` quando a abertura do site já saiu da frente e os títulos podem entrar. */
export const OpeningContext = createContext(true);
export const useOpened = () => useContext(OpeningContext);
