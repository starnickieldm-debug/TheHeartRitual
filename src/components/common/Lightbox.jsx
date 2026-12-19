import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

export default function Lightbox({
  isOpen,
  onClose,
  items = [],
  currentIndex = 0,
  setCurrentIndex,
}) {
  const { language } = useLanguage();
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  const handlePrev = (e) => {
    e?.stopPropagation();
    if (setCurrentIndex) {
      setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
    }
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    if (setCurrentIndex) {
      setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) handleNext();
      if (e.key === 'ArrowLeft' && items.length > 1) handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, items.length]);

  if (!isOpen || items.length === 0) return null;

  const currentItem = items[currentIndex] || items[0];

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={
          currentItem.caption ||
          currentItem.title ||
          (language === 'es' ? 'Visor de fotografía' : 'Photograph viewer')
        }
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 bg-earth-deep/92 backdrop-blur-md"
      >
        {/* Close Button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-5 sm:right-5 z-50 w-11 h-11 flex items-center justify-center rounded-full bg-offwhite-pure/15 text-offwhite-pure hover:bg-offwhite-pure hover:text-earth-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offwhite-pure"
          aria-label={language === 'es' ? 'Cerrar visor' : 'Close image viewer'}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Prev Button */}
        {items.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-2 sm:left-6 z-50 w-11 h-11 flex items-center justify-center rounded-full bg-offwhite-pure/20 text-offwhite-pure hover:bg-offwhite-pure hover:text-earth-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offwhite-pure"
            aria-label={language === 'es' ? 'Fotografía anterior' : 'Previous photograph'}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Image Content */}
        <motion.div
          key={currentIndex}
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-4xl max-h-[90vh] sm:max-h-[86vh] flex flex-col items-center bg-offwhite-pure rounded-2xl sm:rounded-3xl overflow-hidden shadow-lift border border-beige-300/40 w-full sm:w-auto"
        >
          <div className="relative overflow-hidden max-h-[58vh] sm:max-h-[70vh] w-full flex items-center justify-center bg-earth-deep/5">
            <img
              src={currentItem.image}
              alt={currentItem.caption || currentItem.title || 'The Heart Ritual photograph'}
              className="object-contain max-h-[58vh] sm:max-h-[70vh] w-auto select-none"
            />
          </div>

          <div className="w-full p-4 sm:p-6 bg-offwhite-pure text-center border-t border-beige-200">
            {(currentItem.caption || currentItem.title) && (
              <h3 className="font-serif text-xl sm:text-2xl text-earth-dark font-semibold leading-snug">
                {currentItem.caption || currentItem.title}
              </h3>
            )}
            {currentItem.description && (
              <p className="font-sans text-sm text-earth-light mt-1.5 max-w-xl mx-auto line-clamp-3 sm:line-clamp-none">
                {currentItem.description}
              </p>
            )}
            {currentItem.location && (
              <p className="font-sans text-xs text-terracotta-dark font-semibold mt-2 inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {currentItem.location}
                  {currentItem.date ? ` — ${currentItem.date}` : ''}
                </span>
              </p>
            )}
            <div className="text-xs text-earth-light font-sans mt-2">
              {currentIndex + 1} {language === 'es' ? 'de' : 'of'} {items.length}
            </div>
          </div>
        </motion.div>

        {/* Next Button */}
        {items.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-2 sm:right-6 z-50 w-11 h-11 flex items-center justify-center rounded-full bg-offwhite-pure/20 text-offwhite-pure hover:bg-offwhite-pure hover:text-earth-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offwhite-pure"
            aria-label={language === 'es' ? 'Siguiente fotografía' : 'Next photograph'}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
