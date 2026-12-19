import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check, MessageCircle } from 'lucide-react';
import Button from '../common/Button';
import { useSiteSettings } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function PrivateGatheringsBanner() {
  const { settings } = useSiteSettings();
  const { language, t, tRaw } = useLanguage();
  const highlights = tRaw('privateEvents.highlights', []);

  const cleanNumber = (settings?.whatsappNumber || '491758117303').replace(/[^0-9]/g, '');
  const message =
    language === 'es'
      ? '¡Hola Zandalee! Me gustaría consultar disponibilidad y precios para organizar un taller privado de The Heart Ritual en Núremberg.'
      : 'Hi Zandalee! I would love to inquire about availability and pricing for hosting a private Heart Ritual gathering in Nuremberg.';
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;

  return (
    <section className="py-14 sm:py-16 bg-offwhite-pure border-y border-beige-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-beige-100/90 border border-beige-300/80 p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-8 text-left">
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-terracotta-dark font-sans mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('privateEvents.badge')}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-earth-dark leading-tight mb-3">
              {t('privateEvents.title')}
            </h2>
            <p className="font-sans text-sm sm:text-base text-earth-light leading-relaxed mb-5 max-w-2xl">
              {t('privateEvents.description')}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {Array.isArray(highlights) &&
                highlights.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-sans font-medium text-earth-dark"
                  >
                    <Check className="w-3.5 h-3.5 text-sage-dark" strokeWidth={2.5} />
                    <span>{item}</span>
                  </span>
                ))}
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button variant="earth" size="md" icon={MessageCircle} className="w-full sm:w-auto">
                {t('privateEvents.cta')}
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
