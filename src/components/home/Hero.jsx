import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowDownRight, Check, Sparkles, Compass } from 'lucide-react';
import Button from '../common/Button';
import { useEvents } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function Hero({ onOpenRegistration }) {
  const { events } = useEvents();
  const { t, tRaw } = useLanguage();

  const nextEvent = events && events.length > 0 ? events[0] : null;
  const reassuranceItems = tRaw('hero.reassurance', []);

  const handleScrollToWorkshops = () => {
    const el = document.getElementById('upcoming-workshops');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-20 lg:pb-24 bg-beige paper-grain watercolor-wash-warm overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Value Proposition & Reassurance */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 text-left"
          >
            {/* Live Next Gathering Pill OR Location Eyebrow */}
            {nextEvent ? (
              <button
                type="button"
                onClick={() => onOpenRegistration?.(nextEvent)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-offwhite-pure border border-beige-300 text-xs font-medium font-sans text-earth-dark hover:border-terracotta-dark transition-colors shadow-soft mb-6 max-w-full"
              >
                <span className="w-2 h-2 rounded-full bg-sage shrink-0" aria-hidden="true" />
                <span className="truncate">
                  <strong className="font-semibold text-terracotta-dark">
                    {t('hero.nextGatheringPrefix')}
                  </strong>{' '}
                  {nextEvent.shortDate} · {nextEvent.title}
                </span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-terracotta-dark font-sans mb-5">
                <span className="w-6 h-[1px] bg-terracotta" aria-hidden="true" />
                <span>{t('hero.badge')}</span>
              </div>
            )}

            {/* Benefit-Driven Editorial Serif H1 */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[3.9rem] font-semibold text-earth-dark tracking-[-0.02em] leading-[1.08] mb-5">
              {t('hero.titleStart')}{' '}
              <span className="italic font-normal text-terracotta-dark">
                {t('hero.titleItalic')}
              </span>{' '}
              {t('hero.titleEnd')}
            </h1>

            {/* Subtitle & Clear Explanation */}
            <p className="font-sans text-base sm:text-lg text-earth-light leading-relaxed max-w-xl mb-8">
              {t('hero.description')}
            </p>

            {/* Focused Primary & Secondary CTAs (Zero off-site exit leak) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-9">
              <Button
                variant="primary"
                size="lg"
                icon={Calendar}
                onClick={() => onOpenRegistration?.(nextEvent)}
                className="w-full sm:w-auto"
              >
                {t('hero.ctaPrimary')}
              </Button>

              <Button
                variant="secondary"
                size="lg"
                icon={ArrowDownRight}
                iconPosition="right"
                onClick={handleScrollToWorkshops}
                className="w-full sm:w-auto"
              >
                {t('hero.ctaWorkshops')}
              </Button>
            </div>

            {/* 4-Point Instant Reassurance Bar */}
            <div className="pt-6 border-t border-beige-300/80 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3">
              {Array.isArray(reassuranceItems) &&
                reassuranceItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center space-x-2 text-xs sm:text-[13px] font-sans font-medium text-earth-dark"
                  >
                    <span className="w-5 h-5 rounded-full bg-sage-soft/25 text-sage-dark flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" strokeWidth={2.5} />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
            </div>
          </motion.div>

          {/* Right Column: Editorial Sunlit Studio Composition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-md mx-auto lg:max-w-none">
              {/* Subtle architectural hairline frame offset (replaces noisy blur orbs) */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 translate-x-2.5 translate-y-2.5 rounded-[2rem] rounded-t-[10rem] border border-terracotta/35 pointer-events-none"
              />

              {/* Main Editorial Arch Portrait: Zandalee actively painting with watercolors */}
              <div className="relative rounded-[1.75rem] rounded-t-[8rem] sm:rounded-[2rem] sm:rounded-t-[10rem] overflow-hidden shadow-lift border border-offwhite-pure bg-beige-200 aspect-[4/5] sm:aspect-[4/4.8]">
                <img
                  src="/images/concept-artist.jpg"
                  alt="Zandalee painting vibrant botanical watercolor artwork on an oak table in Nuremberg"
                  className="w-full h-full object-cover object-[center_20%] animate-ken-burns"
                />
                {/* Soft bottom vignette for subtle depth & location pill */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-earth-deep/45 via-earth-deep/10 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 right-4 text-offwhite-pure">
                  <span className="inline-flex items-center gap-1 text-[11px] font-sans font-semibold uppercase tracking-widest bg-earth-deep/45 backdrop-blur-md px-3 py-1 rounded-full border border-offwhite-pure/25">
                    <Sparkles className="w-3 h-3" />
                    <span>Nuremberg</span>
                  </span>
                </div>
              </div>

              {/* Tasteful Creativity Passport Studio Card (highlights hidden brand gem) */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-6 bg-offwhite-pure/95 backdrop-blur-md rounded-2xl border border-beige-300/90 shadow-medium px-4 py-3 flex items-center gap-3 max-w-xs">
                <div className="w-10 h-10 rounded-xl bg-beige-100 border border-beige-300/70 flex items-center justify-center text-terracotta-dark shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-serif text-sm font-semibold text-earth-dark leading-tight truncate">
                    {t('hero.passportNoteTitle')}
                  </p>
                  <p className="font-sans text-xs text-earth-light mt-0.5 truncate">
                    {t('hero.passportNoteSub')}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
