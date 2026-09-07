import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import EventCard from '../components/events/EventCard';
import EventCalendar from '../components/events/EventCalendar';
import RegistrationModal from '../components/events/RegistrationModal';
import PastEventsGrid from '../components/events/PastEventsGrid';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import { useEvents } from '../sanity/useSanityData';
import { useLanguage } from '../i18n/LanguageContext';

export default function EventsPage({
  isRegistrationOpen,
  setIsRegistrationOpen,
  selectedEvent,
  setSelectedEvent,
}) {
  const [searchParams] = useSearchParams();
  const tallerParam = searchParams.get('taller');
  const { events, loading } = useEvents();
  const { language, t } = useLanguage();

  // If a workshop is selected via query param (e.g., /eventos?taller=paint-and-brunch)
  useEffect(() => {
    if (tallerParam && events.length > 0) {
      const matched = events.find(
        (e) => e.slug === tallerParam || e._id === tallerParam || e.id === tallerParam
      );
      if (matched) {
        setSelectedEvent(matched);
      }
    }
  }, [tallerParam, events, setSelectedEvent]);

  const handleRegisterClick = (event) => {
    setSelectedEvent(event);
    setIsRegistrationOpen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="pt-24 sm:pt-28 md:pt-36 pb-20 sm:pb-24 bg-beige min-h-screen relative overflow-hidden"
    >
      {/* Decorative ambient blurred shapes */}
      <div className="absolute top-20 -left-32 w-80 h-80 bg-rose/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-terracotta/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center space-x-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-terracotta/15 text-terracotta-dark text-xs font-semibold tracking-widest uppercase font-sans mb-3 sm:mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Nuremberg Gatherings 2025</span>
          </span>

          <h1 className="font-dancing text-4xl sm:text-6xl md:text-7xl font-bold text-earth-dark mb-3 sm:mb-4 px-2 break-words">
            {t('events.title')}
          </h1>

          <p className="font-serif text-lg sm:text-2xl text-earth-light italic px-2">
            {t('events.subtitle')} • Nuremberg
          </p>

          <div className="h-1.5 w-24 bg-gradient-to-r from-rose to-terracotta rounded-full mx-auto mt-3 sm:mt-4" />
        </motion.div>

        {/* Visual Calendar & Next Dates Overview */}
        <div className="mb-16">
          <EventCalendar onSelectEvent={handleRegisterClick} />
        </div>

        {/* Next Workshops Detailed List */}
        <div className="space-y-10">
          <div className="text-left mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-terracotta-dark font-sans">
              {language === 'es' ? 'Detalles Completos' : 'Complete Details'}
            </span>
            <h2 className="font-dancing text-3xl sm:text-4xl font-bold text-earth-dark">
              {language === 'es' ? 'Próximos Talleres Disponibles' : 'Upcoming Available Workshops'}
            </h2>
          </div>

          {loading ? (
            <LoadingSkeleton type="horizontal-card" count={3} />
          ) : (
            <div className="space-y-8">
              {events.map((event) => (
                <EventCard
                  key={event._id || event.id}
                  event={event}
                  onRegister={handleRegisterClick}
                />
              ))}
            </div>
          )}
        </div>

        {/* Past Events Gallery */}
        <PastEventsGrid />
      </div>

      {/* Registration Modal */}
      <RegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
        initialEvent={selectedEvent}
      />
    </motion.div>
  );
}
