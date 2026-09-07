import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, MessageCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Button from './Button';
import { useLanguage } from '../../i18n/LanguageContext';
import { translations } from '../../i18n/translations';
import { useSiteSettings } from '../../sanity/useSanityData';
import { Link } from 'react-router-dom';

export default function FAQSection({ id = 'faq', onOpenRegistration }) {
  const { language, t } = useLanguage();
  const { settings } = useSiteSettings();
  const [openIndex, setOpenIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  // Read FAQ data from translations safely for current language with English fallback
  const currentTranslations = translations[language] || translations.en;
  const faqData = currentTranslations?.faq || translations.en?.faq || {};
  const items = faqData.items || [];

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const queryTrimmed = searchQuery.trim().toLowerCase();
  const filteredItems = queryTrimmed
    ? items.filter(
        (item) =>
          item.q.toLowerCase().includes(queryTrimmed) ||
          item.a.toLowerCase().includes(queryTrimmed)
      )
    : items;

  const cleanNumber = (settings?.whatsappNumber || '491758117303').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    language === 'es'
      ? '¡Hola Zandalee! 💗 Tengo una pregunta sobre The Heart Ritual:'
      : 'Hi Zandalee! 💗 I have a question about The Heart Ritual:'
  )}`;

  return (
    <section id={id} className="py-14 sm:py-20 md:py-28 bg-beige relative overflow-hidden">
      {/* Decorative ambient glows */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-rose/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-terracotta/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge={faqData.badge || 'FAQ 💗🎨'}
          title={faqData.title || 'Frequently Asked Questions'}
          subtitle={faqData.subtitle || 'Questions & Answers'}
          description={faqData.description || 'Everything you might wonder before joining our circle.'}
          alignment="center"
        />

        {/* Search filter input */}
        <div className="max-w-md mx-auto mb-8 sm:mb-10 relative">
          <div className="relative">
            <Search className="w-4 h-4 text-earth-light/60 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'es'
                  ? 'Buscar una duda (materiales, idioma, nivel...)'
                  : 'Search a question (materials, language, level...)'
              }
              className="w-full pl-11 pr-16 py-3 rounded-full bg-offwhite/90 border border-beige-300 text-earth text-sm placeholder:text-earth-light/50 focus:outline-none focus:ring-2 focus:ring-terracotta/50 shadow-soft transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-earth-light hover:text-earth font-sans py-1 px-1.5"
              >
                {language === 'es' ? 'Limpiar' : 'Clear'}
              </button>
            )}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3 sm:space-y-4">
          {filteredItems.length === 0 ? (
            <div className="text-center py-8 sm:py-10 bg-offwhite/60 rounded-3xl border border-beige-300 p-5 sm:p-6">
              <p className="font-serif text-earth-light text-sm sm:text-base mb-3">
                {language === 'es'
                  ? 'No encontramos preguntas que coincidan con tu búsqueda.'
                  : 'No questions matched your search.'}
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-sans font-semibold text-terracotta hover:underline py-1 px-2"
              >
                {language === 'es' ? 'Ver todas las preguntas' : 'View all questions'}
              </button>
            </div>
          ) : (
            filteredItems.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.02 }}
                  className={`rounded-2xl sm:rounded-3xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-offwhite border-terracotta/35 shadow-card'
                      : 'bg-offwhite/70 border-beige-300/80 hover:bg-offwhite hover:border-beige-400'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(index)}
                    className="w-full p-4 sm:p-6 text-left flex items-center justify-between gap-3 sm:gap-4 focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center space-x-2.5 sm:space-x-3.5">
                      <span
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold font-sans transition-colors ${
                          isOpen ? 'bg-terracotta text-white' : 'bg-beige-200 text-earth'
                        }`}
                      >
                        {index + 1 < 10 ? `0${index + 1}` : index + 1}
                      </span>
                      <span className="font-serif text-sm sm:text-lg font-semibold text-earth-dark leading-snug">
                        {item.q}
                      </span>
                    </div>

                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className={`p-1.5 sm:p-2 rounded-full shrink-0 transition-colors ${
                        isOpen ? 'bg-rose/30 text-terracotta' : 'bg-beige-200/60 text-earth-light'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-4 pb-5 sm:px-6 sm:pb-6 pt-1 text-left border-t border-beige-200/50">
                          <p className="font-sans text-xs sm:text-base text-earth-light leading-relaxed pl-9 sm:pl-11">
                            {item.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}
        </div>

        {/* Closing Warm Banner */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 sm:mt-16 p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-offwhite via-offwhite to-beige-100 border border-terracotta/25 text-center shadow-lift relative overflow-hidden"
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-3 sm:mb-4 rounded-full bg-rose/25 flex items-center justify-center p-2 sm:p-2.5">
            <img
              src="/images/logo-emblem.png"
              alt="The Heart Ritual"
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain"
            />
          </div>

          <h3 className="font-dancing text-2xl sm:text-4xl font-bold text-earth-dark mb-1.5 sm:mb-2">
            {faqData.closingTitle || 'Welcome to The HeArt Ritual ✨'}
          </h3>

          <p className="font-serif text-sm sm:text-lg text-terracotta-dark italic mb-4 sm:mb-6">
            "{faqData.closingSubtitle || 'Where heart meets art.'}"
          </p>

          <p className="font-sans text-xs sm:text-sm text-earth-light max-w-md mx-auto mb-6 sm:mb-8">
            {language === 'es'
              ? '¿Tienes alguna otra duda o quieres organizar un taller privado? Escríbeme con total confianza.'
              : 'Have a special question or want to book a private circle? Message me directly anytime.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-2 w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-sans font-semibold text-xs tracking-wider uppercase shadow-soft hover:shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{language === 'es' ? 'Preguntar por WhatsApp' : 'Ask on WhatsApp'}</span>
            </a>

            {onOpenRegistration ? (
              <Button
                variant="primary"
                size="md"
                className="w-full sm:w-auto py-3.5"
                onClick={() => onOpenRegistration()}
              >
                {t('nav.bookSpot')}
              </Button>
            ) : (
              <Link to="/eventos" className="w-full sm:w-auto inline-block">
                <Button variant="primary" size="md" className="w-full py-3.5">
                  {t('nav.bookSpot')}
                </Button>
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}