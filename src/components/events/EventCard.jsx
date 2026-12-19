import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Check, ExternalLink, Users, Sparkles } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { useLanguage } from '../../i18n/LanguageContext';

export default function EventCard({ event, isHighlighted = false, onRegister }) {
  const { t } = useLanguage();

  const totalCapacity = typeof event.capacity?.total === 'number' ? event.capacity.total : 12;
  const bookedSpots = typeof event.capacity?.booked === 'number' ? event.capacity.booked : 0;
  const remainingSpots = Math.max(0, totalCapacity - bookedSpots);
  const percentageSpots =
    totalCapacity > 0 ? Math.min(100, Math.round((bookedSpots / totalCapacity) * 100)) : 0;
  const isSoldOut = remainingSpots === 0;
  const cardId = event.slug || event._id || event.id;

  return (
    <motion.div
      id={`event-${cardId}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className="scroll-mt-28"
    >
      <Card
        className={`flex flex-col lg:flex-row overflow-hidden ${
          isHighlighted ? 'ring-2 ring-terracotta-dark border-terracotta-dark' : ''
        }`}
      >
        {/* Left Column: Image */}
        <div className="relative lg:w-2/5 min-h-[220px] sm:min-h-[280px] lg:min-h-[360px] overflow-hidden group bg-beige-200">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-earth-deep/55 via-earth-deep/15 to-transparent" />

          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            {event.category && (
              <Badge variant="white" size="sm">
                {event.category}
              </Badge>
            )}
            {event.price && (
              <Badge variant="paid" size="sm">
                {event.price}
              </Badge>
            )}
          </div>
        </div>

        {/* Right Column: Detailed Workshop Info */}
        <div className="p-6 sm:p-8 lg:w-3/5 flex flex-col justify-between text-left">
          <div>
            {/* Date & Time Meta */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm font-sans text-earth-light mb-2.5">
              <span className="flex items-center space-x-1.5 font-medium">
                <Calendar className="w-4 h-4 text-terracotta-dark shrink-0" />
                <span>{event.formattedDate || event.date}</span>
              </span>
              {(event.formattedTime || event.time) && (
                <span className="flex items-center space-x-1.5 font-medium">
                  <Clock className="w-4 h-4 text-terracotta-dark shrink-0" />
                  <span>{event.formattedTime || event.time}</span>
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="font-serif text-2xl sm:text-3xl text-earth-dark font-semibold mb-3 leading-snug">
              {event.title}
            </h3>

            {/* Location with Maps Link */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-sans text-sage-dark mb-4">
              <span className="inline-flex items-center space-x-1.5 font-medium">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{event.location}</span>
              </span>
              {event.mapsUrl && (
                <a
                  href={event.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-terracotta-dark hover:text-terracotta-deep underline-offset-4 hover:underline inline-flex items-center space-x-1 font-semibold"
                >
                  <span>({t('events.openInMaps')})</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            {/* Description */}
            <p className="font-sans text-sm sm:text-base text-earth-light leading-relaxed mb-6">
              {event.description}
            </p>

            {/* Inclusions */}
            {event.includes && event.includes.length > 0 && (
              <div className="mb-6 bg-beige-50 rounded-2xl p-4 sm:p-5 border border-beige-200">
                <h4 className="text-xs font-sans font-semibold uppercase tracking-widest text-earth-dark mb-3 flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-terracotta-dark" />
                  <span>{t('events.includesTitle')}</span>
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm font-sans text-earth">
                  {event.includes.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="p-0.5 rounded-full bg-sage-soft/25 text-sage-dark shrink-0 mt-0.5">
                        <Check className="w-3 h-3" strokeWidth={2.5} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Bottom Bar: Spots progress + Action */}
          <div className="pt-5 border-t border-beige-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="w-full sm:w-1/2">
              <div className="flex justify-between items-center text-xs font-sans mb-2">
                <span className="font-medium text-earth-light flex items-center space-x-1.5">
                  <Users className="w-3.5 h-3.5 text-terracotta-dark" />
                  <span>{t('events.spotsBooked')}:</span>
                </span>
                <span className="font-semibold text-earth-dark">
                  {bookedSpots}/{totalCapacity} ·{' '}
                  <span className={isSoldOut ? 'text-rose-dark' : 'text-sage-dark'}>
                    {isSoldOut
                      ? t('events.bookedOut')
                      : `${remainingSpots} ${t('events.spotsLeft')}`}
                  </span>
                </span>
              </div>
              <div className="w-full bg-beige-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-sage to-terracotta-dark h-full rounded-full transition-all duration-700"
                  style={{ width: `${percentageSpots}%` }}
                />
              </div>
              {!event.price && (
                <p className="text-[11px] font-sans text-earth-light mt-1.5">
                  {t('events.priceOnRequest')}
                </p>
              )}
            </div>

            <div className="w-full sm:w-auto shrink-0">
              <Button
                variant={isSoldOut ? 'secondary' : 'primary'}
                size="md"
                className="w-full sm:w-auto"
                onClick={() => onRegister(event)}
              >
                {isSoldOut ? t('events.requestWaitlist') : t('events.reserveSpot')}
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
