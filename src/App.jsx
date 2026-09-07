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

// Scroll to top helper on route navigation
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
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
    <div className="flex flex-col min-h-screen bg-beige text-earth selection:bg-rose-light/50 selection:text-earth-dark">
      {/* Scroll Progress Top Bar */}
      <ScrollProgress />

      {/* Global Scroll to top */}
      <ScrollToTop />

      {/* Sticky Glass Navbar */}
      <Navbar onOpenRegistration={() => handleOpenRegistration(null)} />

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
                  isRegistrationOpen={isRegistrationOpen}
                  setIsRegistrationOpen={setIsRegistrationOpen}
                  selectedEvent={selectedEvent}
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

      {/* Global Registration Modal (accessible from Navbar/Hero/Events) */}
      <RegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
        initialEvent={selectedEvent}
      />

      {/* Floating Pulsing WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Rich Earth Brown Footer */}
      <Footer />
    </div>
  );
}
