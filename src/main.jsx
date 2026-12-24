import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App.jsx';
import { LanguageProvider } from '@/i18n/LanguageContext';
import './styles/global.css';
import './styles/ui.css';
import './styles/cinema.css';
import 'lenis/dist/lenis.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </React.StrictMode>
);
