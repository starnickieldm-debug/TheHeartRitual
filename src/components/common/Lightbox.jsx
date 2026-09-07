import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({
  isOpen,
  onClose,
  items = [],
  currentIndex = 0,
  setCurrentIndex,
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) handleNext();
      if (e.key === 'ArrowLeft' && items.length > 1) handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, currentIndex, items.length]);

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

  if (!isOpen || items.length === 0) return null;

  const currentItem = items[currentIndex] || items[0];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 bg-earth-deep/90 backdrop-blur-md"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-5 sm:right-5 z-50 w-11 h-11 flex items-center justify-center rounded-full bg-offwhite/20 text-offwhite hover:bg-offwhite hover:text-earth transition-colors focus:outline-none shadow-soft"
          aria-label="Close image viewer"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Prev Button */}
        {items.length > 1 && (
          <button
            onClick={handlePrev}
            className="absolute left-2 sm:left-6 z-50 w-11 h-11 flex items-center justify-center rounded-full bg-offwhite/25 text-offwhite hover:bg-offwhite hover:text-earth transition-colors focus:outline-none shadow-soft"
            aria-label="Previous photograph"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Image Content */}
        <motion.div
          key={currentIndex}
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-4xl max-h-[90vh] sm:max-h-[85vh] flex flex-col items-center bg-offwhite rounded-2xl sm:rounded-3xl overflow-hidden shadow-lift border border-beige-300/40 w-full sm:w-auto"
        >
          <div className="relative overflow-hidden max-h-[55vh] sm:max-h-[70vh] w-full flex items-center justify-center bg-earth/5">
            <img
              src={currentItem.image}
              alt={currentItem.caption || currentItem.title || 'The Heart Ritual photograph'}
              className="object-contain max-h-[55vh] sm:max-h-[70vh] w-auto select-none"
            />
          </div>

          <div className="w-full p-4 sm:p-6 bg-offwhite text-center border-t border-beige-200">
            {(currentItem.caption || currentItem.title) && (
              <h3 className="font-dancing text-2xl sm:text-3xl text-earth-dark font-bold leading-tight">
                {currentItem.caption || currentItem.title}
              </h3>
            )}
            {currentItem.description && (
              <p className="font-serif text-xs sm:text-base text-earth-light mt-1 max-w-xl mx-auto line-clamp-2 sm:line-clamp-none">
                {currentItem.description}
              </p>
            )}
            {currentItem.location && (
              <p className="font-sans text-xs text-terracotta-dark font-medium mt-1">
                📍 {currentItem.location} — {currentItem.date}
              </p>
            )}
            <div className="text-[11px] sm:text-xs text-earth-light/60 font-sans mt-1.5 sm:mt-2">
              {currentIndex + 1} of {items.length}
            </div>
          </div>
        </motion.div>

        {/* Next Button */}
        {items.length > 1 && (
          <button
            onClick={handleNext}
            className="absolute right-2 sm:right-6 z-50 w-11 h-11 flex items-center justify-center rounded-full bg-offwhite/25 text-offwhite hover:bg-offwhite hover:text-earth transition-colors focus:outline-none shadow-soft"
            aria-label="Next photograph"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
