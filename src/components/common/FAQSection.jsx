import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';
import Button from './Button';
import { useLanguage } from '../../i18n/LanguageContext';
import { translations } from '../../i18n/translations';
import { useSiteSettings } from '../../sanity/useSanityData';

export default function FAQSection({ id = 'faq', onOpenRegistration }) {
  const { language, t } = useLanguage();
  const { settings } = useSiteSettings();
  const [openIndex, setOpenIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const currentTranslations = translations[language] || translations.en;
  const faqData = currentTranslations?.faq || translations.en?.faq || {};
  const items = faqData.items || [];

  const queryTrimmed = searchQuery.trim().toLowerCase();
  const filteredItems = queryTrimmed
    ? items.filter(
        (item) =>
          item.q.toLowerCase().includes(queryTrimmed) ||
          item.a.toLowerCase().includes(queryTrimmed)
      )
    : items;

  const visibleItems =
    queryTrimmed || showAll ? filteredItems : filteredItems.slice(0, 5);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const cleanNumber = (settings?.whatsappNumber || '491758117303').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    language === 'es'
      ? '¡Hola Zandalee! Tengo una pregunta sobre los talleres de The Heart Ritual:'
      : 'Hi Zandalee! I have a question about The Heart Ritual workshops:'
  )}`;

  return (
    <section id={id} className="py-16 sm:py-20 md:py-24 bg-beige paper-grain relative scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge={faqData.badge || 'FAQ'}
          title={faqData.title || 'Frequently Asked Questions'}
          description={faqData.description}
          alignment="center"
        />

        {/* Search Input (16px on mobile to prevent iOS Safari zoom) */}
        <div className="max-w-md mx-auto mb-8 relative">
          <label htmlFor="faq-search" className="sr-only">
            {language === 'es' ? 'Buscar pregunta frecuente' : 'Search frequently asked questions'}
          </label>
          <Search className="w-4 h-4 text-earth-light absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="faq-search"
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setOpenIndex(0);
            }}
            placeholder={
              language === 'es'
                ? 'Buscar (materiales, pago, idioma, lluvia...)'
                : 'Search (materials, price, language, rain...)'
            }
            className="w-full pl-11 pr-20 py-3 rounded-full bg-offwhite-pure border border-beige-300 text-earth-dark text-base sm:text-sm placeholder:text-earth-light/70 focus:outline-none focus:ring-2 focus:ring-terracotta-dark/40 focus:border-terracotta-dark shadow-soft"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-terracotta-dark hover:text-terracotta-deep font-sans font-semibold py-1 px-1.5"
            >
              {language === 'es' ? 'Limpiar' : 'Clear'}
            </button>
          )}
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {visibleItems.length === 0 ? (
            <div className="text-center py-8 bg-offwhite-pure rounded-3xl border border-beige-300 p-6">
              <p className="font-sans text-earth-light text-sm sm:text-base mb-3">
                {language === 'es'
                  ? 'No encontramos preguntas que coincidan con tu búsqueda.'
                  : 'No questions matched your search.'}
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-sans font-semibold text-terracotta-dark hover:underline py-1 px-2"
              >
                {language === 'es' ? 'Ver todas las preguntas' : 'View all questions'}
              </button>
            </div>
          ) : (
            visibleItems.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'bg-offwhite-pure border-terracotta/50 shadow-card'
                      : 'bg-offwhite-pure/80 border-beige-300/80 hover:bg-offwhite-pure hover:border-beige-400'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(index)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-terracotta-dark"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center space-x-3">
                      <span
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-semibold font-sans transition-colors ${
                          isOpen
                            ? 'bg-terracotta-dark text-offwhite-pure'
                            : 'bg-beige-200 text-earth-dark'
                        }`}
                      >
                        {index + 1 < 10 ? `0${index + 1}` : index + 1}
                      </span>
                      <span className="font-serif text-base sm:text-lg font-semibold text-earth-dark leading-snug">
                        {item.q}
                      </span>
                    </div>

                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`p-1.5 rounded-full shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-terracotta/15 text-terracotta-dark'
                          : 'bg-beige-200/70 text-earth-light'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                      >
                        <div className="px-4 pb-5 sm:px-5 sm:pb-6 pt-1 text-left border-t border-beige-200/70">
                          <p className="font-sans text-sm sm:text-[15px] text-earth-light leading-relaxed pl-10 sm:pl-11">
                            {item.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>

        {/* Show More / Less Toggle (keeps Home concise & scannable) */}
        {!queryTrimmed && filteredItems.length > 5 && (
          <div className="text-center mt-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll
                ? faqData.showLess || (language === 'es' ? 'Ver menos' : 'Show fewer')
                : `${faqData.showMore || (language === 'es' ? 'Ver todas' : 'Show all')} (${filteredItems.length})`}
            </Button>
          </div>
        )}

        {/* Warm Direct-Help Closing Card */}
        <div className="mt-10 sm:mt-12 p-6 sm:p-8 rounded-3xl bg-offwhite-pure border border-beige-300/80 text-center shadow-soft">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-earth-dark mb-1.5">
            {faqData.closingTitle}
          </h3>
          <p className="font-sans text-sm sm:text-base text-earth-light max-w-md mx-auto mb-6">
            {faqData.closingSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button variant="sage" size="md" icon={MessageCircle} className="w-full sm:w-auto">
                {language === 'es' ? 'Preguntar por WhatsApp' : 'Ask on WhatsApp'}
              </Button>
            </a>

            {onOpenRegistration ? (
              <Button
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
                onClick={() => onOpenRegistration(null)}
              >
                {t('nav.bookSpot')}
              </Button>
            ) : (
              <Link to="/eventos" className="w-full sm:w-auto inline-block">
                <Button variant="primary" size="md" className="w-full">
                  {t('nav.bookSpot')}
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
