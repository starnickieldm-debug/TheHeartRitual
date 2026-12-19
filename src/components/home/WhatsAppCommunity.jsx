import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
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
    <section className="py-16 sm:py-20 bg-beige relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden p-8 sm:p-12 md:p-14 text-center text-offwhite-pure shadow-lift bg-gradient-to-br from-sage-deep via-sage-dark to-earth-dark border border-offwhite-pure/15"
        >
          <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-terracotta-light font-sans mb-4">
            <span className="w-5 h-[1px] bg-terracotta-light/70" aria-hidden="true" />
            <span>{t('whatsappBanner.badge')}</span>
            <span className="w-5 h-[1px] bg-terracotta-light/70" aria-hidden="true" />
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold mb-4 text-offwhite-pure leading-tight max-w-2xl mx-auto">
            {t('whatsappBanner.title')}
          </h2>

          <p className="font-sans text-sm sm:text-base md:text-lg text-offwhite/90 max-w-2xl mx-auto leading-relaxed mb-8">
            {t('whatsappBanner.description')}
          </p>

          <div className="flex justify-center">
            <a
              href={whatsappCommunityLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button variant="white" size="lg" icon={MessageCircle} className="w-full sm:w-auto">
                {t('whatsappBanner.button')}
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
