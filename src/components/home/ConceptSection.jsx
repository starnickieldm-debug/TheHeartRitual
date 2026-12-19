import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Users, ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import { useLanguage } from '../../i18n/LanguageContext';

export default function ConceptSection() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-offwhite-pure relative border-y border-beige-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Clean Editorial Portrait of Zandalee */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-sm sm:max-w-md lg:max-w-none mx-auto">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 -translate-x-2 translate-y-2 rounded-[2rem] border border-beige-300 pointer-events-none"
              />
              <div className="relative rounded-[1.75rem] sm:rounded-[2rem] overflow-hidden shadow-medium border border-beige-200 bg-beige-100 aspect-[3/4]">
                <img
                  src="/images/concept-artist.jpg"
                  alt="Zandalee painting vibrant botanical watercolor artwork in Nuremberg"
                  className="w-full h-full object-cover object-[center_20%]"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Concise Scannable Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7 text-left"
          >
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-terracotta-dark font-sans mb-3">
              <span className="w-5 h-[1px] bg-terracotta" aria-hidden="true" />
              <span>{t('concept.badge')}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-earth-dark font-semibold tracking-[-0.015em] leading-[1.15] mb-5">
              {t('concept.title')}
            </h2>

            <div className="space-y-4 font-sans text-base text-earth-light leading-relaxed mb-6">
              <p>
                <strong className="text-earth-dark font-semibold">
                  {t('concept.p1_strong')}
                </strong>{' '}
                {t('concept.p1')}
              </p>
              <p>{t('concept.p2')}</p>
              <p>{t('concept.p3')}</p>
            </div>

            {/* Editorial Pull-Quote + Signature in Dancing Script */}
            <blockquote className="p-5 sm:p-6 rounded-2xl bg-beige-100/80 border-l-2 border-terracotta-dark my-6">
              <p className="font-serif italic text-base sm:text-lg text-earth-dark leading-relaxed">
                {t('concept.quote')}
              </p>
              <div className="mt-3 flex items-baseline gap-3">
                <cite className="not-italic font-dancing text-2xl sm:text-3xl font-semibold text-terracotta-dark">
                  — {t('concept.signature')}
                </cite>
                <span className="font-sans text-xs text-earth-light">
                  {t('concept.signatureRole')}
                </span>
              </div>
            </blockquote>

            {/* Two Compact Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-7">
              <div className="flex items-start space-x-3 p-4 rounded-2xl bg-beige-50 border border-beige-200">
                <span className="p-2 rounded-xl bg-terracotta/15 text-terracotta-dark shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-sans font-semibold text-sm text-earth-dark">
                    {t('concept.card1Title')}
                  </h3>
                  <p className="font-sans text-xs text-earth-light mt-1 leading-relaxed">
                    {t('concept.card1Text')}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 rounded-2xl bg-beige-50 border border-beige-200">
                <span className="p-2 rounded-xl bg-sage-soft/25 text-sage-dark shrink-0 mt-0.5">
                  <Users className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-sans font-semibold text-sm text-earth-dark">
                    {t('concept.card2Title')}
                  </h3>
                  <p className="font-sans text-xs text-earth-light mt-1 leading-relaxed">
                    {t('concept.card2Text')}
                  </p>
                </div>
              </div>
            </div>

            <Link to="/sobre-mi" className="inline-block w-full sm:w-auto">
              <Button
                variant="secondary"
                size="md"
                icon={ArrowRight}
                iconPosition="right"
                className="w-full sm:w-auto"
              >
                {t('concept.learnMore')}
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
