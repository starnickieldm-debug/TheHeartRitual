import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Clock, ArrowRight, Calendar } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { useEvents } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function EventCalendar({ onSelectEvent }) {
  const { events } = useEvents();
  const { language, t } = useLanguage();

  const [currentDate, setCurrentDate] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDayKey, setSelectedDayKey] = useState(null);

  // Sync automatically to the month of the FIRST UPCOMING event (never jumps to past)
  useEffect(() => {
    if (events && events.length > 0) {
      const nextWithDate = events.find((e) => e.timestamp);
      if (nextWithDate) {
        const d = new Date(nextWithDate.timestamp);
        setCurrentDate(new Date(d.getFullYear(), d.getMonth(), 1));
      }
    }
  }, [events]);

  const monthsEn = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const monthsEs = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
  ];
  const daysWeekEn = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const daysWeekEs = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  const months = language === 'es' ? monthsEs : monthsEn;
  const daysWeek = language === 'es' ? daysWeekEs : daysWeekEn;

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
    setSelectedDayKey(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
    setSelectedDayKey(null);
  };

  const firstDayIndex = (new Date(currentYear, currentMonth, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const getDateKey = (day) => {
    const dayPadded = String(day).padStart(2, '0');
    const monthPadded = String(currentMonth + 1).padStart(2, '0');
    return `${currentYear}-${monthPadded}-${dayPadded}`;
  };

  const getEventsForDay = (dateKey) =>
    events.filter((e) => e.localDateKey === dateKey);

  const selectedDayEvents = selectedDayKey ? getEventsForDay(selectedDayKey) : [];

  return (
    <div className="bg-offwhite-pure rounded-3xl p-5 sm:p-8 shadow-soft border border-beige-300/70">
      {/* Calendar Header */}
      <div className="flex items-center justify-between pb-5 border-b border-beige-200 gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-earth-dark">
            {months[currentMonth]} {currentYear}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-earth-light mt-1 flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full bg-terracotta-dark inline-block shrink-0"
              aria-hidden="true"
            />
            <span>
              {language === 'es'
                ? 'Selecciona un día marcado para ver detalles y reservar'
                : 'Select a highlighted date to preview and request a spot'}
            </span>
          </p>
        </div>

        <div className="flex items-center space-x-1.5 shrink-0">
          <button
            type="button"
            onClick={handlePrevMonth}
            className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-beige-200 text-earth-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-dark"
            aria-label={language === 'es' ? 'Mes anterior' : 'Previous month'}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-beige-200 text-earth-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-dark"
            aria-label={language === 'es' ? 'Mes siguiente' : 'Next month'}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Days of week header */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-earth-light py-3 sm:py-4 font-sans">
        {daysWeek.map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>

      {/* Days Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentYear}-${currentMonth}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-7 gap-1.5 sm:gap-2"
        >
          {[...Array(firstDayIndex)].map((_, i) => (
            <div key={`empty-${i}`} className="min-h-[44px] sm:h-16 rounded-xl" />
          ))}

          {[...Array(daysInMonth)].map((_, i) => {
            const dayNumber = i + 1;
            const dateKey = getDateKey(dayNumber);
            const dayEvents = getEventsForDay(dateKey);
            const hasEvents = dayEvents.length > 0;
            const isSelected = selectedDayKey === dateKey;

            if (!hasEvents) {
              return (
                <div
                  key={dayNumber}
                  className="min-h-[44px] sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center bg-beige-100/55 text-earth-light/85 text-xs sm:text-sm font-sans"
                >
                  {dayNumber}
                </div>
              );
            }

            const eventNames = dayEvents.map((e) => e.title).join(', ');
            return (
              <button
                key={dayNumber}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${dayNumber} ${months[currentMonth]} ${currentYear}: ${eventNames}`}
                onClick={() => setSelectedDayKey(isSelected ? null : dateKey)}
                className={`relative min-h-[44px] sm:h-16 rounded-xl sm:rounded-2xl flex flex-col items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-dark ${
                  isSelected
                    ? 'bg-terracotta-dark text-offwhite-pure shadow-soft'
                    : 'bg-terracotta/15 hover:bg-terracotta/25 text-earth-deep border border-terracotta/45'
                }`}
              >
                <span className="text-xs sm:text-base font-sans font-bold">{dayNumber}</span>
                <div className="flex items-center gap-1 mt-1">
                  {dayEvents.slice(0, 3).map((ev, idx) => (
                    <span
                      key={ev._id || idx}
                      className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${
                        isSelected ? 'bg-offwhite-pure' : 'bg-terracotta-dark'
                      }`}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Selected Day Popover (supports 1 or multiple workshops on same day) */}
      <AnimatePresence>
        {selectedDayEvents.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-6 pt-6 border-t border-beige-200 overflow-hidden space-y-3"
          >
            {selectedDayEvents.map((ev) => {
              const total = typeof ev.capacity?.total === 'number' ? ev.capacity.total : 12;
              const booked = typeof ev.capacity?.booked === 'number' ? ev.capacity.booked : 0;
              const remaining = Math.max(0, total - booked);
              const isSoldOut = remaining === 0;

              return (
                <div
                  key={ev._id || ev.id}
                  className="bg-beige-100/90 rounded-2xl p-5 border border-beige-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 text-left">
                    <div className="flex items-center flex-wrap gap-2">
                      <Badge variant="terracotta" size="sm">
                        {ev.category || (language === 'es' ? 'Taller' : 'Workshop')}
                      </Badge>
                      {ev.price && (
                        <Badge variant="earth" size="sm">
                          {ev.price}
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-earth-dark">
                      {ev.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-earth-light font-sans">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-terracotta-dark" />
                        <span>{ev.formattedDate}</span>
                      </span>
                      {ev.formattedTime && (
                        <span className="flex items-center space-x-1">
                          <Clock className="w-3.5 h-3.5 text-terracotta-dark" />
                          <span>{ev.formattedTime}</span>
                        </span>
                      )}
                      <span className="flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5 text-sage-dark" />
                        <span>{ev.location}</span>
                      </span>
                      <span
                        className={`font-semibold ${
                          isSoldOut ? 'text-rose-dark' : 'text-sage-dark'
                        }`}
                      >
                        {isSoldOut
                          ? t('events.bookedOut')
                          : `${remaining} ${t('events.spotsLeft')}`}
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <Button
                      variant={isSoldOut ? 'secondary' : 'primary'}
                      size="sm"
                      onClick={() => onSelectEvent(ev)}
                      icon={ArrowRight}
                      iconPosition="right"
                      className="w-full sm:w-auto"
                    >
                      {isSoldOut ? t('events.requestWaitlist') : t('events.reserveSpot')}
                    </Button>
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
