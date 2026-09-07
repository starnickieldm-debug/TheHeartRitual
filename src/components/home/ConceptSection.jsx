import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Sparkles, Users, ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import { useLanguage } from '../../i18n/LanguageContext';

export default function ConceptSection() {
  const { t } = useLanguage();

  return (
    <section className="py-14 sm:py-20 md:py-28 bg-offwhite relative overflow-hidden border-y border-beige-200/60">
      {/* Decorative watercolor ambient glows */}
      <div className="absolute top-1/4 -right-24 w-96 h-96 bg-sage/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-24 w-96 h-96 bg-rose/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
          {/* Left Column: Taller, Sticky & Balanced Image */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-none mx-auto">
              {/* Organic decorative background blur - contained on mobile to prevent horizontal overflow */}
              <div className="absolute -inset-1 sm:-inset-4 bg-gradient-to-tr from-terracotta/30 via-rose/30 to-sage/30 rounded-[2.5rem] blur-xl opacity-70 transform -rotate-1 sm:-rotate-2 pointer-events-none" />

              {/* Clean Large Photo Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative rounded-[2rem] overflow-hidden shadow-lift border-4 border-offwhite-pure bg-beige-100 aspect-[4/4.6] sm:aspect-auto sm:h-[500px] lg:h-[720px] w-full"
              >
                <img
                  src="/images/concept-artist.jpg"
                  alt="Zandee painting watercolor artwork - The Heart Ritual"
                  className="w-full h-full object-cover object-[center_25%]"
                />
              </motion.div>

              {/* Floating Heart Emblem Badge - Safely anchored inside on mobile, popping out on desktop */}
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-3 right-3 sm:-top-4 sm:-right-4 p-2 sm:p-2.5 rounded-full bg-offwhite-pure/95 backdrop-blur-sm border-2 border-beige-200 shadow-lift z-10"
              >
                <img
                  src="/images/logo-emblem.png"
                  alt="The Heart Ritual"
                  className="w-6 h-6 sm:w-7 sm:h-7 object-contain"
                />
              </motion.div>
            </div>
          </div>

          {/* Right Column: Narrative Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            <div className="flex items-center space-x-2 mb-2 sm:mb-3">
              <span className="text-xs md:text-sm font-semibold tracking-widest text-terracotta-dark uppercase font-sans px-3 py-1 bg-terracotta/10 rounded-full inline-block">
                {t('concept.badge')}
              </span>
              <span className="text-sm">💗 🎨</span>
            </div>

            <h2 className="font-dancing text-3xl sm:text-5xl md:text-6xl text-earth-dark font-bold mb-3 sm:mb-4 leading-tight">
              {t('concept.title')}
            </h2>

            <div className="h-1.5 w-24 bg-gradient-to-r from-rose to-terracotta rounded-full mb-5 sm:mb-6" />

            {/* Story Paragraphs */}
            <div className="space-y-3.5 sm:space-y-4 font-serif text-sm sm:text-base md:text-lg text-earth-light leading-relaxed mb-6 sm:mb-8">
              <p>
                <strong className="text-earth-dark font-serif">{t('concept.p1_strong')}</strong> {t('concept.p1')}
              </p>
              <p>
                {t('concept.p2')}
              </p>
              <p className="font-medium text-earth-dark">
                {t('concept.p3')}
              </p>
              <p>
                {t('concept.p4')}
              </p>
              <p>
                {t('concept.p5')}
              </p>
              <p>
                {t('concept.p6')}
              </p>
              <p>
                {t('concept.p7')}
              </p>

              {/* Highlight Quote Box */}
              <div className="p-4 sm:p-5 rounded-2xl bg-beige-100/80 border-l-4 border-terracotta my-3 sm:my-4">
                <p className="italic text-earth-dark font-serif text-sm sm:text-base md:text-lg">
                  {t('concept.quote')}
                </p>
                <p className="font-dancing text-xl sm:text-2xl text-terracotta-dark font-bold mt-2">
                  {t('concept.closing')}
                </p>
              </div>
            </div>

            {/* Core Values List (No Experience Needed & International Community) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 mb-6 sm:mb-8">
              <div className="flex items-start space-x-3 p-3.5 sm:p-4 rounded-2xl bg-beige-100/70 border border-beige-200 shadow-sm">
                <div className="p-2 sm:p-2.5 rounded-xl bg-terracotta/20 text-terracotta-dark shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs sm:text-sm text-earth-dark">{t('concept.card1Title')}</h4>
                  <p className="font-serif text-xs text-earth-light mt-0.5 sm:mt-1 leading-relaxed">
                    {t('concept.card1Text')}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3.5 sm:p-4 rounded-2xl bg-beige-100/70 border border-beige-200 shadow-sm">
                <div className="p-2 sm:p-2.5 rounded-xl bg-sage/20 text-sage-dark shrink-0 mt-0.5">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs sm:text-sm text-earth-dark">{t('concept.card2Title')}</h4>
                  <p className="font-serif text-xs text-earth-light mt-0.5 sm:mt-1 leading-relaxed">
                    {t('concept.card2Text')}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Link */}
            <div>
              <Link to="/sobre-mi" className="inline-block w-full sm:w-auto">
                <Button variant="primary" size="md" className="w-full sm:w-auto shadow-sm" icon={ArrowRight} iconPosition="right">
                  {t('concept.learnMore')}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
