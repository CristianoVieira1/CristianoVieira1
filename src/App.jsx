import { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import Seo from '@/components/seo/Seo';
import SmoothScroll from '@/components/core/SmoothScroll';
import CustomCursor from '@/components/core/CustomCursor';
import Grain from '@/components/core/Grain';
import Preloader from '@/components/core/Preloader';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GameProvider from '@/components/game/GameProvider';
import UIModeProvider from '@/components/core/UIModeProvider';
import { useUIMode } from '@/components/core/uiModeContext';
import PlayMode from '@/components/game/PlayMode';
import CheatCode from '@/components/game/CheatCode';
import CinemaCut from '@/components/core/CinemaCut';
import AssistantProvider from '@/components/assistant/AssistantProvider';
import Assistant from '@/components/assistant/Assistant';
import useScrollReveal from '@/hooks/useScrollReveal';

const Home = lazy(() => import('./pages/Home'));
const Services = lazy(() => import('./pages/Services'));
const Projects = lazy(() => import('./pages/Projects'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Certifications = lazy(() => import('./pages/Certifications'));
const Recommendations = lazy(() => import('./pages/Recommendations'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Terminal = lazy(() => import('./pages/Terminal'));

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

/** Quem quer um projeto tem a página de vendas como início. */
const Start = () => (useUIMode().client ? <Navigate to="/servicos" replace /> : <Home />);

const AnimatedRoutes = () => {
  const location = useLocation();
  useScrollReveal();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Start /></Page>} />
          <Route path="/servicos" element={<Page><Services /></Page>} />
          <Route path="/services" element={<Navigate to="/servicos" replace />} />
          <Route path="/projects" element={<Page><Projects /></Page>} />
          <Route path="/about" element={<Page><About /></Page>} />
          <Route path="/certifications" element={<Page><Certifications /></Page>} />
          <Route path="/recommendations" element={<Page><Recommendations /></Page>} />
          <Route path="/contact" element={<Page><Contact /></Page>} />
          <Route path="/terminal" element={<Page><Terminal /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
};

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <BrowserRouter>
      <Seo />
      <UIModeProvider>
      <GameProvider>
      <AssistantProvider>
        <Preloader onDone={() => setLoaded(true)} />
        <CustomCursor />
        <Grain />
        <CinemaCut />

        <SmoothScroll>
          <Navbar />
          <PlayMode />
          <CheatCode />
          <main style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.6s var(--ease-power3-out)' }}>
            <AnimatedRoutes />
          </main>
          <Footer />
        </SmoothScroll>
        {loaded && <Assistant />}
      </AssistantProvider>
      </GameProvider>
      </UIModeProvider>
    </BrowserRouter>
  );
}

export default App;
