import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSiteSettings } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);
  const { settings } = useSiteSettings();
  const { t } = useLanguage();

  const whatsappUrl =
    settings.whatsappGroupLink ||
    'https://chat.whatsapp.com/Gxmfkwt48mhAHCXUQFu0mq?s=cl&p=a&mlu=4';

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-30 flex items-center select-none">
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="hidden sm:block mr-3 px-3.5 py-2 rounded-2xl bg-earth-dark text-offwhite-pure text-xs font-medium font-sans shadow-medium border border-terracotta/30 whitespace-nowrap"
          >
            <span className="flex items-center space-x-1.5">
              <span>{t('floatingWhatsApp.tooltip')}</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button with pulsing animation */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
        animate={{
          scale: [1, 1.06, 1],
          boxShadow: [
            '0 4px 20px rgba(37, 211, 102, 0.35)',
            '0 6px 28px rgba(37, 211, 102, 0.6)',
            '0 4px 20px rgba(37, 211, 102, 0.35)',
          ],
        }}
        transition={{
          repeat: Infinity,
          duration: 2.2,
          ease: 'easeInOut',
        }}
        className="w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lift focus:outline-none focus:ring-4 focus:ring-[#25D366]/40 cursor-pointer"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-7 h-7 sm:w-8 sm:h-8 fill-current" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.771.815 2.796.815 3.18 0 5.766-2.587 5.767-5.767.001-3.182-2.584-5.767-5.767-5.767zm0 10.518c-.899 0-1.637-.253-2.378-.692l-.17-.101-1.764.463.471-1.72-.112-.178c-.482-.767-.736-1.532-.736-2.524 0-2.618 2.13-4.748 4.749-4.748 2.619 0 4.748 2.13 4.748 4.748 0 2.62-2.129 4.752-4.748 4.752zm3.327-3.52c-.183-.092-1.082-.534-1.25-.595-.168-.061-.29-.092-.412.092-.122.183-.473.595-.58.718-.107.122-.214.137-.397.046-.183-.092-.773-.285-1.472-.908-.544-.485-.912-1.085-1.019-1.268-.107-.183-.011-.282.08-.373.083-.082.183-.214.275-.32.091-.107.122-.183.183-.306.061-.122.031-.229-.015-.32-.046-.092-.412-.992-.565-1.358-.148-.357-.298-.308-.412-.314l-.351-.006c-.122 0-.32.046-.488.229-.168.183-.641.626-.641 1.527 0 .901.656 1.771.748 1.893.092.122 1.291 1.972 3.128 2.764.437.189.778.301 1.044.386.439.14.839.12 1.155.073.353-.053 1.082-.443 1.235-.87.153-.427.153-.794.107-.87-.046-.076-.168-.122-.351-.214z"/>
        </svg>
      </motion.a>
    </div>
  );
}
