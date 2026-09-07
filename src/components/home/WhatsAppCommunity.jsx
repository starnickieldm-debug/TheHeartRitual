import React from 'react';
import { motion } from 'framer-motion';
import Button from '../common/Button';
import { useSiteSettings } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function WhatsAppCommunity() {
  const { settings } = useSiteSettings();
  const { t } = useLanguage();
  const whatsappCommunityLink =
    settings.whatsappGroupLink ||
    'https://chat.whatsapp.com/Gxmfkwt48mhAHCXUQFu0mq?s=cl&p=a&mlu=4';

  return (
    <section className="py-20 md:py-28 bg-beige relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl md:rounded-[2.5rem] overflow-hidden p-8 sm:p-12 md:p-16 text-center text-offwhite-pure shadow-lift bg-gradient-to-br from-sage-dark via-sage to-terracotta border border-white/20"
        >
          {/* Subtle light orbs */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-rose/30 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-terracotta/40 blur-3xl pointer-events-none" />

          {/* Large pulsing WhatsApp icon */}
          <div className="relative z-10 flex justify-center mb-6">
            <motion.div
              animate={{
                scale: [1, 1.12, 1],
                boxShadow: [
                  '0 0 0 0 rgba(255, 255, 255, 0.4)',
                  '0 0 0 16px rgba(255, 255, 255, 0)',
                  '0 0 0 0 rgba(255, 255, 255, 0.4)',
                ],
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-20 h-20 rounded-full bg-offwhite-pure text-[#25D366] flex items-center justify-center shadow-lift"
            >
              <svg className="w-10 h-10 fill-current" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.771.815 2.796.815 3.18 0 5.766-2.587 5.767-5.767.001-3.182-2.584-5.767-5.767-5.767zm0 10.518c-.899 0-1.637-.253-2.378-.692l-.17-.101-1.764.463.471-1.72-.112-.178c-.482-.767-.736-1.532-.736-2.524 0-2.618 2.13-4.748 4.749-4.748 2.619 0 4.748 2.13 4.748 4.748 0 2.62-2.129 4.752-4.748 4.752zm3.327-3.52c-.183-.092-1.082-.534-1.25-.595-.168-.061-.29-.092-.412.092-.122.183-.473.595-.58.718-.107.122-.214.137-.397.046-.183-.092-.773-.285-1.472-.908-.544-.485-.912-1.085-1.019-1.268-.107-.183-.011-.282.08-.373.083-.082.183-.214.275-.32.091-.107.122-.183.183-.306.061-.122.031-.229-.015-.32-.046-.092-.412-.992-.565-1.358-.148-.357-.298-.308-.412-.314l-.351-.006c-.122 0-.32.046-.488.229-.168.183-.641.626-.641 1.527 0 .901.656 1.771.748 1.893.092.122 1.291 1.972 3.128 2.764.437.189.778.301 1.044.386.439.14.839.12 1.155.073.353-.053 1.082-.443 1.235-.87.153-.427.153-.794.107-.87-.046-.076-.168-.122-.351-.214z"/>
              </svg>
            </motion.div>
          </div>

          {/* Title */}
          <h2 className="relative z-10 font-dancing text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-offwhite-pure">
            {t('whatsappBanner.title')}
          </h2>

          {/* Text */}
          <p className="relative z-10 font-serif text-base sm:text-xl text-offwhite/90 max-w-2xl mx-auto leading-relaxed mb-8">
            {t('whatsappBanner.description')}
          </p>

          {/* Button */}
          <div className="relative z-10 flex justify-center">
            <a
              href={whatsappCommunityLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="primary"
                size="lg"
                className="bg-offwhite-pure !text-earth-dark hover:!bg-white shadow-lift !px-8 !py-4 font-bold"
              >
                {t('whatsappBanner.button')}
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
