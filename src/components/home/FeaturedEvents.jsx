import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight, Sparkles, MessageCircle, Clock } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';
import LoadingSkeleton from '../common/LoadingSkeleton';
import { useEvents, useSiteSettings } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function FeaturedEvents({ onOpenRegistration }) {
  const { featuredEvents, events, loading } = useEvents();
  const { settings } = useSiteSettings();
  const { language, t } = useLanguage();

  const displayEvents = featuredEvents.length > 0 ? featuredEvents : events.slice(0, 3);

  const whatsappCommunityLink =
    settings.whatsappGroupLink ||
    'https://chat.whatsapp.com/Gxmfkwt48mhAHCXUQFu0mq?s=cl&p=a&mlu=4';

  return (
    <section
      id="upcoming-workshops"
      className="py-16 sm:py-20 md:py-24 bg-beige paper-grain relative scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge={t('events.badge')}
          title={t('events.title')}
          description={t('events.description')}
          alignment="center"
        />

        {loading ? (
          <LoadingSkeleton type="card" count={3} />
        ) : displayEvents.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {displayEvents.map((event, index) => {
                const totalCapacity =
                  typeof event.capacity?.total === 'number' ? event.capacity.total : 12;
                const bookedSpots =
                  typeof event.capacity?.booked === 'number' ? event.capacity.booked : 0;
                const remainingSpots = Math.max(0, totalCapacity - bookedSpots);
                const isSoldOut = remainingSpots === 0;

                return (
                  <motion.div
                    key={event._id || event.id || index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                  >
                    <Card className="h-full flex flex-col group">
                      {/* Card Image */}
                      <div className="relative h-52 sm:h-56 overflow-hidden bg-beige-200">
                        <img
                          src={event.image}
                          alt={event.title}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-earth-deep/50 via-transparent to-transparent" />

                        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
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

                      {/* Card Body */}
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="space-y-1.5 mb-3 text-xs font-sans font-medium text-earth-light">
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-3.5 h-3.5 text-terracotta-dark shrink-0" />
                              <span>{event.formattedDate || event.date}</span>
                            </div>
                            {(event.formattedTime || event.time) && (
                              <div className="flex items-center space-x-2">
                                <Clock className="w-3.5 h-3.5 text-terracotta-dark shrink-0" />
                                <span>{event.formattedTime || event.time}</span>
                              </div>
                            )}
                            <div className="flex items-center space-x-2">
                              <MapPin className="w-3.5 h-3.5 text-sage-dark shrink-0" />
                              <span className="truncate">{event.location}</span>
                            </div>
                          </div>

                          <h3 className="font-serif text-2xl text-earth-dark font-semibold group-hover:text-terracotta-dark transition-colors mb-2.5 leading-snug">
                            {event.title}
                          </h3>

                          <p className="font-sans text-sm text-earth-light line-clamp-2 leading-relaxed mb-5">
                            {event.description}
                          </p>
                        </div>

                        {/* Availability + Direct Booking Action */}
                        <div className="pt-4 border-t border-beige-200 space-y-3">
                          <div className="flex items-center justify-between text-xs font-sans">
                            <span
                              className={`font-semibold ${
                                isSoldOut ? 'text-rose-dark' : 'text-sage-dark'
                              }`}
                            >
                              {isSoldOut
                                ? t('events.bookedOut')
                                : `${remainingSpots} ${t('events.spotsLeft')}`}
                            </span>
                            <Link
                              to={`/eventos?taller=${event.slug || event._id}`}
                              className="text-earth-light hover:text-terracotta-dark underline-offset-4 hover:underline transition-colors"
                            >
                              {t('events.detailsLink')} →
                            </Link>
                          </div>

                          <Button
                            variant={isSoldOut ? 'secondary' : 'primary'}
                            size="sm"
                            className="w-full"
                            icon={ArrowRight}
                            iconPosition="right"
                            onClick={() => onOpenRegistration?.(event)}
                          >
                            {isSoldOut ? t('events.requestWaitlist') : t('events.reserveSpot')}
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            <div className="text-center mt-10 sm:mt-12">
              <Link to="/eventos" className="inline-block w-full sm:w-auto">
                <Button variant="secondary" size="md" className="w-full sm:w-auto" icon={Calendar}>
                  {t('events.viewAll')}
                </Button>
              </Link>
            </div>
          </>
        ) : (
          /* Warm, High-Converting Empty / Waitlist State */
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto bg-offwhite-pure rounded-3xl border border-beige-300/80 shadow-soft p-8 sm:p-10 text-center"
          >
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
                onClick={() => onOpenRegistration?.(null)}
                className="w-full sm:w-auto"
              >
                {language === 'es' ? 'Apuntarme a Lista de Espera' : 'Join Waitlist'}
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
