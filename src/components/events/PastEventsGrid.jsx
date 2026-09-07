import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, MapPin } from 'lucide-react';
import Lightbox from '../common/Lightbox';
import { useEvents } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function PastEventsGrid() {
  const { pastEvents } = useEvents();
  const { t } = useLanguage();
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
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h3 className="font-dancing text-4xl sm:text-5xl font-bold text-earth-dark mb-2">
          {t('events.pastEventsTitle')}
        </h3>
        <div className="h-1 w-20 bg-terracotta rounded-full mx-auto mb-4" />
        <p className="font-serif text-sm sm:text-base text-earth-light">
          {t('events.pastEventsDesc')}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {pastEvents.map((event, index) => (
          <motion.div
            key={event.id || index}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            onClick={() => openLightbox(index)}
            className="group relative rounded-3xl overflow-hidden shadow-soft cursor-pointer bg-beige-200 aspect-[4/3]"
          >
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            {/* Hover Dark Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-earth-deep/85 via-earth-deep/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity flex flex-col justify-end p-6 text-offwhite-pure">
              <span className="text-[11px] font-sans uppercase tracking-widest text-terracotta-light">
                {event.formattedDate || event.date}
              </span>
              <h4 className="font-dancing text-2xl font-bold text-offwhite-pure leading-tight mb-2">
                {event.title}
              </h4>
              <div className="flex items-center justify-between text-xs font-sans text-offwhite/80">
                <span className="flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-rose-light" />
                  <span>{event.location}</span>
                </span>
                <span className="flex items-center space-x-1 text-terracotta-light">
                  <Users className="w-3.5 h-3.5" />
                  <span>{event.attendees || 15} {t('events.attendees')}</span>
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        items={pastEvents.map((e) => ({
          image: e.image,
          caption: e.title,
          description: `${e.formattedDate || e.date} • ${e.location}`,
          category: 'Past Gathering',
        }))}
        currentIndex={activePhotoIndex}
        setCurrentIndex={setActivePhotoIndex}
      />
    </div>
  );
}
