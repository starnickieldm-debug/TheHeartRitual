import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Check, ExternalLink, Users, Sparkles } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { useLanguage } from '../../i18n/LanguageContext';

export default function EventCard({ event, onRegister }) {
  const { t } = useLanguage();

  const totalCapacity = typeof event.capacity?.total === 'number' ? event.capacity.total : 12;
  const bookedSpots = typeof event.capacity?.booked === 'number' ? event.capacity.booked : 0;
  const remainingSpots = Math.max(0, totalCapacity - bookedSpots);
  const percentageSpots = totalCapacity > 0 ? Math.min(100, Math.round((bookedSpots / totalCapacity) * 100)) : 0;
  const isSoldOut = remainingSpots === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="flex flex-col lg:flex-row overflow-hidden border border-beige-200/90 shadow-soft hover:shadow-lift bg-offwhite">
        {/* Left Column: Image */}
        <div className="relative lg:w-2/5 min-h-[210px] sm:min-h-[260px] lg:min-h-[380px] overflow-hidden group">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-earth-deep/70 via-earth-deep/20 to-transparent" />

          {/* Badges over image */}
          {event.category && (
            <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 flex flex-col gap-2">
              <Badge variant="white" size="sm">
                {event.category}
              </Badge>
            </div>
          )}

          {/* Tagline on image if available */}
          {event.tagline && (
            <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-4 text-offwhite-pure">
              <p className="font-serif italic text-xs sm:text-sm text-offwhite/90 line-clamp-2">
                "{event.tagline}"
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Detailed Workshop Info */}
        <div className="p-5 sm:p-8 lg:w-3/5 flex flex-col justify-between">
          <div>
            {/* Header info */}
            <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1.5 sm:gap-y-2 text-xs font-sans text-earth-light mb-2">
              <span className="flex items-center space-x-1.5 font-medium">
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-terracotta" />
                <span>{event.formattedDate || event.date}</span>
              </span>
              <span className="flex items-center space-x-1.5 font-medium">
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-terracotta" />
                <span>{event.formattedTime || event.time || '10:00 AM - 12:30 PM'}</span>
              </span>
            </div>

            {/* Title */}
            <h3 className="font-dancing text-2xl sm:text-3xl lg:text-4xl text-earth-dark font-bold mb-2.5 sm:mb-3 leading-snug">
              {event.title}
            </h3>

            {/* Location with Google Maps link */}
            <div className="flex items-center space-x-1.5 sm:space-x-2 text-xs font-sans text-sage-dark mb-3.5 sm:mb-4">
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sage shrink-0" />
              <span>{event.location}</span>
              {event.mapsUrl && (
                <a
                  href={event.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-terracotta-dark hover:underline flex items-center space-x-0.5 ml-1"
                >
                  <span>({t('events.openInMaps')})</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            {/* Description */}
            <p className="font-serif text-sm sm:text-base text-earth-light/95 leading-relaxed mb-6">
              {event.description}
            </p>

            {/* What's Included */}
            {event.includes && event.includes.length > 0 && (
              <div className="mb-6 bg-beige-100/60 rounded-2xl p-4 border border-beige-200">
                <h4 className="text-xs font-sans font-bold uppercase tracking-wider text-earth-dark mb-2.5 flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-terracotta" />
                  <span>{t('events.includesTitle')}</span>
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans text-earth">
                  {event.includes.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="p-0.5 rounded-full bg-sage/30 text-sage-dark shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Bottom Bar: Spots progress + Register Button */}
          <div className="pt-4 border-t border-beige-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Spots capacity progress */}
            <div className="w-full sm:w-1/2">
              <div className="flex justify-between items-center text-xs font-sans mb-1.5">
                <span className="font-medium text-earth-light flex items-center space-x-1">
                  <Users className="w-3.5 h-3.5 text-terracotta" />
                  <span>{t('events.spotsBooked')}:</span>
                </span>
                <span className="font-bold text-earth-dark">
                  {bookedSpots}/{totalCapacity} ({isSoldOut ? t('events.bookedOut') : `${remainingSpots} ${t('events.spotsLeft')}`})
                </span>
              </div>
              <div className="w-full bg-beige-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-sage to-terracotta h-full rounded-full transition-all duration-1000"
                  style={{ width: `${percentageSpots}%` }}
                />
              </div>
            </div>

            {/* CTA Button */}
            <div className="w-full sm:w-auto">
              <Button
                variant={isSoldOut ? 'secondary' : 'primary'}
                size="md"
                className="w-full sm:w-auto shadow-md"
                onClick={() => onRegister(event)}
              >
                {isSoldOut ? t('events.bookedOut') : t('events.reserveSpot')}
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
