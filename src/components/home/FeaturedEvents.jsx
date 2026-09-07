import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';
import LoadingSkeleton from '../common/LoadingSkeleton';
import { useEvents } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function FeaturedEvents() {
  const { featuredEvents, events, loading } = useEvents();
  const { t } = useLanguage();

  // Use featured events or fallback to first 3 events
  const displayEvents = featuredEvents.length > 0 ? featuredEvents : events.slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="py-20 md:py-28 bg-beige relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-1/2 -left-40 w-80 h-80 bg-rose/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-40 w-96 h-96 bg-terracotta/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title={t('events.title')}
          subtitle={t('events.subtitle')}
          description={t('events.description')}
          alignment="center"
        />

        {/* Loading state skeleton */}
        {loading ? (
          <LoadingSkeleton type="card" count={3} />
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {displayEvents.map((event) => {
              const totalCapacity = typeof event.capacity?.total === 'number' ? event.capacity.total : 12;
              const bookedSpots = typeof event.capacity?.booked === 'number' ? event.capacity.booked : 0;
              const remainingSpots = Math.max(0, totalCapacity - bookedSpots);
              const isSoldOut = remainingSpots === 0;

              return (
                <motion.div key={event._id || event.id} variants={cardVariants}>
                  <Card className="h-full flex flex-col group bg-offwhite border border-beige-200">
                    {/* Card Image */}
                    <div className="relative h-48 sm:h-56 overflow-hidden">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-earth-deep/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                      {/* Category */}
                      {event.category && (
                        <div className="absolute bottom-3.5 left-3.5 sm:bottom-4 sm:left-4">
                          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-offwhite/90 text-earth-dark backdrop-blur-sm shadow-sm">
                            {event.category}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Card Body */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-dancing text-2xl sm:text-3xl text-earth-dark font-bold group-hover:text-terracotta-dark transition-colors mb-2.5 sm:mb-3 leading-snug">
                          {event.title}
                        </h3>

                        <div className="space-y-1.5 sm:space-y-2 mb-3.5 sm:mb-4 text-xs font-sans text-earth-light">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-terracotta shrink-0" />
                            <span>
                              {event.formattedDate || event.date} • {event.formattedTime || event.time}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sage-dark shrink-0" />
                            <span>{event.location}</span>
                          </div>
                        </div>

                        <p className="font-serif text-sm text-earth-light/90 line-clamp-2 leading-relaxed mb-5 sm:mb-6">
                          {event.description}
                        </p>
                      </div>

                      {/* Action Button */}
                      <div className="pt-3.5 sm:pt-4 border-t border-beige-200 flex items-center justify-between">
                        <span className="text-xs text-earth-light font-sans font-medium">
                          {isSoldOut ? t('events.bookedOut') : `${remainingSpots} ${t('events.spotsLeft')}`}
                        </span>
                        <Link to={`/eventos?taller=${event.slug || event.id || event._id}`}>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="!px-3 !py-1.5 text-xs text-terracotta-dark font-semibold group/btn"
                          >
                            <span>{isSoldOut ? t('events.bookedOut') : t('events.reserveSpot')}</span>
                            <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover/btn:translate-x-1" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* View All Events Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-10 sm:mt-14"
        >
          <Link to="/eventos" className="inline-block w-full sm:w-auto">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto shadow-sm" icon={Sparkles}>
              {t('events.viewAll')}
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
