import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollProgress from './components/layout/ScrollProgress';
import FloatingWhatsApp from './components/layout/FloatingWhatsApp';
import RegistrationModal from './components/events/RegistrationModal';

// Pages
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import LearnPage from './pages/LearnPage';
import { useLanguage } from './i18n/LanguageContext';

// Scroll to top or hash target on route navigation + update document title
function RouteEffects() {
  const { pathname, hash } = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const titles = {
      '/':
        language === 'es'
          ? 'The Heart Ritual | Talleres de Acuarela y Mindfulness en Núremberg'
          : 'The Heart Ritual | Mindful Watercolor Workshops in Nuremberg',
      '/eventos':
        language === 'es'
          ? 'Próximos Talleres | The Heart Ritual Núremberg'
          : 'Upcoming Workshops | The Heart Ritual Nuremberg',
      '/galeria':
        language === 'es'
          ? 'Galería Creativa | The Heart Ritual'
          : 'Creative Gallery | The Heart Ritual',
      '/aprende':
        language === 'es'
          ? 'Aprende y Respira | The Heart Ritual'
          : 'Learn & Breathe | The Heart Ritual',
      '/sobre-mi':
        language === 'es'
          ? 'Sobre Zandalee | The Heart Ritual'
          : 'About Zandalee | The Heart Ritual',
    };
    document.title = titles[pathname] || titles['/'];
  }, [pathname, language]);

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const location = useLocation();
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleOpenRegistration = (event = null) => {
    setSelectedEvent(event);
    setIsRegistrationOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-beige text-earth selection:bg-rose-light/70 selection:text-earth-dark">
      {/* Scroll Progress Top Bar */}
      <ScrollProgress />

      {/* Route scroll & document title management */}
      <RouteEffects />

      {/* Sticky Minimal Glass Navbar */}
      <Navbar onOpenRegistration={handleOpenRegistration} />

      {/* Main Page Routes with AnimatePresence */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={<HomePage onOpenRegistration={handleOpenRegistration} />}
            />
            <Route
              path="/eventos"
              element={
                <EventsPage
                  onOpenRegistration={handleOpenRegistration}
                  setSelectedEvent={setSelectedEvent}
                />
              }
            />
            <Route path="/sobre-mi" element={<AboutPage />} />
            <Route path="/galeria" element={<GalleryPage />} />
            <Route path="/aprende" element={<LearnPage />} />
            <Route
              path="*"
              element={<HomePage onOpenRegistration={handleOpenRegistration} />}
            />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Single Global Registration Modal (never double-mounted) */}
      <RegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
        initialEvent={selectedEvent}
      />

      {/* Calm Floating WhatsApp Button (auto-hides when modal open or near footer) */}
      <FloatingWhatsApp hidden={isRegistrationOpen} />

      {/* Rich Earth Brown Footer */}
      <Footer />
    </div>
  );
}
