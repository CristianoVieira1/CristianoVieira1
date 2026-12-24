import { Suspense, lazy, useCallback, useState } from 'react';
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import Seo from '@/components/seo/Seo';
import SmoothScroll from '@/components/core/SmoothScroll';
import CustomCursor from '@/components/core/CustomCursor';
import Grain from '@/components/core/Grain';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Opening from '@/components/core/Opening';
import { OpeningContext } from '@/components/core/openingContext';
import CinemaCut from '@/components/core/CinemaCut';
import AssistantProvider from '@/components/assistant/AssistantProvider';
import Assistant from '@/components/assistant/Assistant';
import useScrollReveal from '@/hooks/useScrollReveal';

const Services = lazy(() => import('./pages/Services'));
const Projects = lazy(() => import('./pages/Projects'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Certifications = lazy(() => import('./pages/Certifications'));
const Recommendations = lazy(() => import('./pages/Recommendations'));
const Resume = lazy(() => import('./pages/Resume'));
const ServiceLanding = lazy(() => import('./pages/ServiceLanding'));
const NotFound = lazy(() => import('./pages/NotFound'));

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.35, ease: [0.25, 1, 0.5, 1] } },
};

const Page = ({ children }) => (
  <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  useScrollReveal();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Services /></Page>} />
          {/* Endereços antigos, já divulgados ou salvos por alguém. */}
          {['/servicos', '/services', '/terminal'].map(path => (
            <Route key={path} path={path} element={<Navigate to="/" replace />} />
          ))}
          <Route path="/servicos/:slug" element={<Page><ServiceLanding /></Page>} />
          <Route path="/projects" element={<Page><Projects /></Page>} />
          <Route path="/about" element={<Page><About /></Page>} />
          <Route path="/certifications" element={<Page><Certifications /></Page>} />
          <Route path="/recommendations" element={<Page><Recommendations /></Page>} />
          <Route path="/contact" element={<Page><Contact /></Page>} />
          <Route path="/curriculo" element={<Page><Resume /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
};

function App() {
  const [opened, setOpened] = useState(false);
  const open = useCallback(() => setOpened(true), []);

  return (
    <BrowserRouter>
      <Seo />
      <OpeningContext.Provider value={opened}>
        <AssistantProvider>
          <Opening onOpen={open} />
          <CustomCursor />
          <Grain />
          <CinemaCut />

          <SmoothScroll>
            <Navbar />
            <main>
              <AnimatedRoutes />
            </main>
            <Footer />
          </SmoothScroll>
          {opened && <Assistant />}
        </AssistantProvider>
      </OpeningContext.Provider>
    </BrowserRouter>
  );
}

export default App;
