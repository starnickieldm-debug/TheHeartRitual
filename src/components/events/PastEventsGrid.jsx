import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Lightbox from '../common/Lightbox';
import { useEvents } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function PastEventsGrid() {
  const { pastEvents } = useEvents();
  const { language, t } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const openLightbox = (index) => {
    setActivePhotoIndex(index);
    setLightboxOpen(true);
  };

  if (!pastEvents || pastEvents.length === 0) {
    return null;
  }

  return (
    <div className="mt-20 pt-16 border-t border-beige-300/70">
      <SectionHeading
        badge={t('events.pastEventsSubtitle')}
        title={t('events.pastEventsTitle')}
        description={t('events.pastEventsDesc')}
        alignment="center"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {pastEvents.map((event, index) => (
          <motion.button
            type="button"
            key={event._id || event.id || index}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24) }}
            onClick={() => openLightbox(index)}
            aria-label={`${event.title} — ${t('gallery.viewFullSize')}`}
            className="group relative block text-left rounded-2xl sm:rounded-3xl overflow-hidden shadow-soft hover:shadow-card cursor-pointer bg-beige-200 aspect-[4/3] w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-dark"
          >
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-earth-deep/85 via-earth-deep/30 to-transparent flex flex-col justify-end p-5 sm:p-6 text-offwhite-pure">
              <span className="text-[11px] font-sans font-semibold uppercase tracking-widest text-terracotta-light mb-1">
                {event.formattedDate || event.date}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-offwhite-pure leading-snug mb-2">
                {event.title}
              </h3>
              <div className="flex items-center text-xs font-sans text-offwhite/90">
                <MapPin className="w-3.5 h-3.5 text-terracotta-light mr-1.5 shrink-0" />
                <span className="truncate">{event.location}</span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        items={pastEvents.map((e) => ({
          image: e.image,
          caption: e.title,
          description: e.description || `${e.formattedDate || e.date} · ${e.location}`,
          location: e.location,
          date: e.formattedDate || e.date,
          category: language === 'es' ? 'Encuentro pasado' : 'Past Gathering',
        }))}
        currentIndex={activePhotoIndex}
        setCurrentIndex={setActivePhotoIndex}
      />
    </div>
  );
}
