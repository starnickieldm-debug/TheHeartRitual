import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Clock, ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { useEvents } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function EventCalendar({ onSelectEvent }) {
  const { events } = useEvents();
  const { language, t } = useLanguage();

  // Current month state: defaults to current date, then syncs with first upcoming event
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [selectedDayEvent, setSelectedDayEvent] = useState(null);

  // Automatically navigate calendar to the month of the upcoming events
  React.useEffect(() => {
    if (events && events.length > 0 && events[0].date) {
      const firstEventDate = new Date(events[0].date);
      if (!isNaN(firstEventDate.getTime())) {
        setCurrentDate(new Date(firstEventDate.getFullYear(), firstEventDate.getMonth(), 1));
      }
    }
  }, [events]);

  const monthsEn = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const monthsEs = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  const daysWeekEn = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const daysWeekEs = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  const months = language === 'es' ? monthsEs : monthsEn;
  const daysWeek = language === 'es' ? daysWeekEs : daysWeekEn;

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
    setSelectedDayEvent(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
    setSelectedDayEvent(null);
  };

  // Compute days in month
  const firstDayIndex = (new Date(currentYear, currentMonth, 1).getDay() + 6) % 7; // Monday as 0
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  // Find events for this day
  const getEventForDay = (day) => {
    const dayPadded = String(day).padStart(2, '0');
    const monthPadded = String(currentMonth + 1).padStart(2, '0');
    const isoDateTarget = `${currentYear}-${monthPadded}-${dayPadded}`;

    return events.find((e) => {
      if (e.date) {
        return e.date.startsWith(isoDateTarget);
      }
      return false;
    });
  };

  return (
    <div className="bg-offwhite rounded-3xl p-4 sm:p-8 shadow-soft border border-beige-200">
      {/* Calendar Header */}
      <div className="flex items-center justify-between pb-4 sm:pb-6 border-b border-beige-200">
        <div>
          <h3 className="font-dancing text-2xl sm:text-4xl font-bold text-earth-dark">
            {months[currentMonth]} {currentYear}
          </h3>
          <p className="font-serif text-[11px] sm:text-xs text-earth-light">
            {language === 'es'
              ? 'Toca los días con 🟡 para ver y reservar un taller'
              : 'Tap days marked with 🟡 to preview and book a workshop'}
          </p>
        </div>

        <div className="flex items-center space-x-1 sm:space-x-2">
          <button
            onClick={handlePrevMonth}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full hover:bg-beige-200 text-earth transition-colors focus:outline-none"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNextMonth}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full hover:bg-beige-200 text-earth transition-colors focus:outline-none"
            aria-label="Next month"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Days of week header */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-earth-light py-2.5 sm:py-4 font-sans">
        {daysWeek.map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>

      {/* Days Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentYear}-${currentMonth}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-7 gap-1 sm:gap-2"
        >
          {/* Empty cells before 1st day */}
          {[...Array(firstDayIndex)].map((_, i) => (
            <div key={`empty-${i}`} className="h-10 sm:h-16 rounded-xl sm:rounded-2xl bg-transparent" />
          ))}

          {/* Days */}
          {[...Array(daysInMonth)].map((_, i) => {
            const dayNumber = i + 1;
            const event = getEventForDay(dayNumber);
            const isSelected = Boolean(
              event &&
              selectedDayEvent &&
              ((event._id && selectedDayEvent._id && event._id === selectedDayEvent._id) ||
               (event.id && selectedDayEvent.id && event.id === selectedDayEvent.id))
            );

            return (
              <div
                key={dayNumber}
                onClick={() => {
                  if (event) {
                    setSelectedDayEvent((prev) => {
                      if (!prev) return event;
                      const isSame =
                        (prev._id && event._id && prev._id === event._id) ||
                        (prev.id && event.id && prev.id === event.id);
                      return isSame ? null : event;
                    });
                  }
                }}
                className={`relative h-10 sm:h-16 rounded-xl sm:rounded-2xl flex flex-col items-center justify-center transition-all duration-200 ${
                  event
                    ? isSelected
                      ? 'bg-terracotta/30 border-2 border-terracotta ring-2 ring-terracotta-dark shadow-md cursor-pointer scale-[1.03]'
                      : 'bg-terracotta/15 hover:bg-terracotta/25 cursor-pointer border sm:border-2 border-terracotta/40 shadow-sm'
                    : 'bg-beige-100/50 text-earth/80'
                }`}
              >
                <span
                  className={`text-xs sm:text-base font-sans ${
                    event ? 'font-bold text-earth-deep' : 'font-medium'
                  }`}
                >
                  {dayNumber}
                </span>

                {event && (
                  <motion.span
                    layoutId={`dot-${event._id || event.id}`}
                    className={`w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 rounded-full mt-0.5 ${
                      isSelected ? 'bg-terracotta-dark ring-2 ring-offwhite' : 'bg-terracotta-dark'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Selected Day Event Popover */}
      <AnimatePresence>
        {selectedDayEvent && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-6 pt-6 border-t border-beige-200 overflow-hidden"
          >
            <div className="bg-beige-100 rounded-2xl p-5 border border-terracotta/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center space-x-2">
                  <Badge variant="terracotta" size="sm">
                    {selectedDayEvent.category || 'Workshop'}
                  </Badge>
                </div>
                <h4 className="font-dancing text-2xl font-bold text-earth-dark">
                  {selectedDayEvent.title}
                </h4>
                <div className="flex flex-wrap items-center gap-3 text-xs text-earth-light font-sans">
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-terracotta" />
                    <span>{selectedDayEvent.formattedTime || selectedDayEvent.time || '10:00 AM'}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-sage-dark" />
                    <span>{selectedDayEvent.location}</span>
                  </span>
                  {selectedDayEvent.capacity && (
                    <span className="flex items-center space-x-1 font-medium text-terracotta-dark">
                      <span>•</span>
                      <span>
                        {Math.max(0, (typeof selectedDayEvent.capacity.total === 'number' ? selectedDayEvent.capacity.total : 12) - (typeof selectedDayEvent.capacity.booked === 'number' ? selectedDayEvent.capacity.booked : 0))} {t('events.spotsLeft')}
                      </span>
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => onSelectEvent(selectedDayEvent)}
                  icon={ArrowRight}
                  iconPosition="right"
                >
                  {t('events.reserveSpot')}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
