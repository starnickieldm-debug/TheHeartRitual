import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useSiteSettings } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function FloatingWhatsApp({ hidden = false }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const [hasScrolledPastHero, setHasScrolledPastHero] = useState(false);
  const [isNearBottom, setIsNearBottom] = useState(false);
  const { settings } = useSiteSettings();
  const { language, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      const distanceFromBottom =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      setHasScrolledPastHero(window.scrollY > 260);
      setIsNearBottom(distanceFromBottom < 380);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cleanNumber = (settings.whatsappNumber || '491758117303').replace(/[^0-9]/g, '');
  const prefilled =
    language === 'es'
      ? '¡Hola Zandalee! Tengo una pregunta sobre los talleres de The Heart Ritual en Núremberg.'
      : 'Hi Zandalee! I have a question about The Heart Ritual workshops in Nuremberg.';
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(prefilled)}`;

  const shouldShow = !hidden && hasScrolledPastHero && !isNearBottom;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-30 flex items-center select-none"
        >
          {/* Hover Tooltip */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.18 }}
                className="hidden sm:block mr-3 px-4 py-2 rounded-full bg-earth-dark text-offwhite-pure text-xs font-medium font-sans shadow-medium border border-terracotta/25 whitespace-nowrap"
              >
                {t('floatingWhatsApp.tooltip')}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Calm Botanical-Themed Direct WhatsApp Button (zero frantic pulsing) */}
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            onFocus={() => setShowTooltip(true)}
            onBlur={() => setShowTooltip(false)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-sage-dark hover:bg-sage-deep text-offwhite-pure flex items-center justify-center shadow-medium border border-offwhite-pure/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-terracotta-dark transition-colors"
            aria-label={t('floatingWhatsApp.tooltip')}
          >
            <MessageCircle className="w-6 h-6" />
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
