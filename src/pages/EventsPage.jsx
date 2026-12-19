import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, MessageCircle } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import EventCard from '../components/events/EventCard';
import EventCalendar from '../components/events/EventCalendar';
import PastEventsGrid from '../components/events/PastEventsGrid';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import Button from '../components/common/Button';
import PrivateGatheringsBanner from '../components/home/PrivateGatheringsBanner';
import { useEvents, useSiteSettings } from '../sanity/useSanityData';
import { useLanguage } from '../i18n/LanguageContext';

export default function EventsPage({ onOpenRegistration, setSelectedEvent }) {
  const [searchParams] = useSearchParams();
  const tallerParam = searchParams.get('taller');
  const bookParam = searchParams.get('book');
  const { events, loading } = useEvents();
  const { settings } = useSiteSettings();
  const { language, t } = useLanguage();
  const [highlightedId, setHighlightedId] = useState(null);

  const currentYear = new Date().getFullYear();

  // Deep-link handling: scroll smoothly to the matching workshop card & optionally open modal
  useEffect(() => {
    if (!tallerParam || events.length === 0) return;

    const matched = events.find(
      (e) => e.slug === tallerParam || e._id === tallerParam || e.id === tallerParam
    );
    if (!matched) return;

    setSelectedEvent?.(matched);
    const matchedKey = matched.slug || matched._id || matched.id;
    setHighlightedId(matchedKey);

    const timer = setTimeout(() => {
      const cardEl = document.getElementById(`event-${matchedKey}`);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (bookParam === '1') {
        onOpenRegistration?.(matched);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [tallerParam, bookParam, events, setSelectedEvent, onOpenRegistration]);

  const handleRegisterClick = (event) => {
    onOpenRegistration?.(event);
  };

  const whatsappCommunityLink =
    settings.whatsappGroupLink ||
    'https://chat.whatsapp.com/Gxmfkwt48mhAHCXUQFu0mq?s=cl&p=a&mlu=4';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-28 sm:pt-32 pb-16 sm:pb-24 bg-beige paper-grain min-h-screen relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Page Header with Semantic H1 */}
        <SectionHeading
          as="h1"
          badge={
            language === 'es'
              ? `Encuentros en Núremberg · ${currentYear}`
              : `Nuremberg Gatherings · ${currentYear}`
          }
          title={t('events.title')}
          description={t('events.description')}
          alignment="center"
        />

        {/* Visual Calendar Overview */}
        <div className="mb-14 sm:mb-16">
          <EventCalendar onSelectEvent={handleRegisterClick} />
        </div>

        {/* Detailed Workshops List */}
        <div className="space-y-8">
          <div className="text-left">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-dark font-sans">
              {language === 'es' ? 'Detalles Completos' : 'Complete Details'}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-earth-dark mt-1">
              {language === 'es' ? 'Próximos Talleres Disponibles' : 'Upcoming Available Workshops'}
            </h2>
          </div>

          {loading ? (
            <LoadingSkeleton type="horizontal-card" count={3} />
          ) : events.length > 0 ? (
            <div className="space-y-8">
              {events.map((event) => {
                const key = event.slug || event._id || event.id;
                return (
                  <EventCard
                    key={event._id || event.id}
                    event={event}
                    isHighlighted={highlightedId === key}
                    onRegister={handleRegisterClick}
                  />
                );
              })}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto bg-offwhite-pure rounded-3xl border border-beige-300/80 shadow-soft p-8 sm:p-10 text-center">
              <div className="w-12 h-12 rounded-2xl bg-terracotta/15 text-terracotta-dark flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-earth-dark mb-3">
                {t('events.noEventsTitle')}
              </h3>
              <p className="font-sans text-sm sm:text-base text-earth-light leading-relaxed mb-7">
                {t('events.noEventsDesc')}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={whatsappCommunityLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button variant="sage" size="md" icon={MessageCircle} className="w-full sm:w-auto">
                    {t('events.noEventsCta')}
                  </Button>
                </a>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => handleRegisterClick(null)}
                  className="w-full sm:w-auto"
                >
                  {language === 'es' ? 'Apuntarme a Lista de Espera' : 'Join Waitlist'}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Past Events Grid (automatically populated from Sanity past dates) */}
        <PastEventsGrid />
      </div>

      {/* Private Gatherings Callout */}
      <div className="mt-16">
        <PrivateGatheringsBanner />
      </div>
    </motion.div>
  );
}
