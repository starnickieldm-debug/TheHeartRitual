import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Button from './Button';
import { useLanguage } from '../../i18n/LanguageContext';

export default function LegalModal({ type, onClose }) {
  const { t, tRaw } = useLanguage();
  const closeRef = useRef(null);
  const prevFocusRef = useRef(null);

  const isOpen = type === 'privacy' || type === 'terms';

  useEffect(() => {
    if (!isOpen) return;
    prevFocusRef.current = document.activeElement;
    closeRef.current?.focus();

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
      prevFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const title = type === 'privacy' ? t('legal.privacyTitle') : t('legal.termsTitle');
  const paragraphs = tRaw(type === 'privacy' ? 'legal.privacyBody' : 'legal.termsBody', []);

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-earth-deep/65 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.22 }}
          className="relative z-10 w-full max-w-lg bg-offwhite-pure rounded-3xl border border-beige-300 shadow-lift p-6 sm:p-8 max-h-[85vh] overflow-y-auto"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center text-earth-dark hover:bg-beige-200 transition-colors"
            aria-label={t('legal.close')}
          >
            <X className="w-5 h-5" />
          </button>

          <h3
            id="legal-modal-title"
            className="font-serif text-2xl sm:text-3xl font-semibold text-earth-dark pr-10 mb-5"
          >
            {title}
          </h3>

          <div className="space-y-3.5 font-sans text-sm text-earth leading-relaxed">
            {Array.isArray(paragraphs) &&
              paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}
          </div>

          <div className="mt-7 flex justify-end">
            <Button variant="secondary" size="sm" onClick={onClose}>
              {t('legal.close')}
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
