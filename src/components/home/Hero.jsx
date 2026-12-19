import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowDownRight, Check, Compass } from 'lucide-react';
import Button from '../common/Button';
import { useEvents } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function Hero({ onOpenRegistration }) {
  const { events } = useEvents();
  const { language, t, tRaw } = useLanguage();

  const nextEvent = events && events.length > 0 ? events[0] : null;
  const reassuranceItems = tRaw('hero.reassurance', []);

  const handleScrollToWorkshops = () => {
    const el = document.getElementById('upcoming-workshops');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-[92vh] lg:min-h-[94vh] flex flex-col justify-between overflow-hidden bg-earth-deep">
      {/* Full-Bleed Living Watercolor Table Photography (cropped away from rug edge, steady slow drift) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/hero-bg.jpg"
          alt="Watercolor palette, brushes, Creativity Passport and roses on a warm wooden table — The Heart Ritual Nuremberg"
          className="w-full h-full object-cover object-[72%_center] sm:object-[68%_center] animate-ken-burns origin-center saturate-[0.96] contrast-[1.04]"
        />
        {/* Cinema-grade directional velvet scrim: crisp legibility on left while roses & pigments glow on right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1E130D]/75 via-[#241710]/65 to-[#1B110C]/85 lg:bg-gradient-to-r lg:from-[#1D120C]/90 lg:via-[#261811]/72 lg:to-[#221610]/32"
        />
        {/* Subtle vertical vignette for header and bottom reassurance bar contrast */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#1A100B]/80 via-transparent to-[#1A100B]/45"
        />
      </div>

      {/* Main Above-the-Fold Content */}
      <div className="relative z-10 flex-1 flex items-center pt-28 sm:pt-32 pb-12 sm:pb-16">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            {/* Left Editorial Narrative & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-8 text-left"
            >
              {/* Live Next Gathering Pill OR Location Eyebrow */}
              {nextEvent ? (
                <button
                  type="button"
                  onClick={() => onOpenRegistration?.(nextEvent)}
                  className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-earth-deep/55 hover:bg-earth-deep/75 backdrop-blur-md border border-offwhite-pure/25 text-xs font-medium font-sans text-offwhite-pure transition-colors shadow-soft mb-6 max-w-full"
                >
                  <span className="w-2 h-2 rounded-full bg-terracotta-light shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    <strong className="font-semibold text-terracotta-light">
                      {t('hero.nextGatheringPrefix')}
                    </strong>{' '}
                    {nextEvent.shortDate} · {nextEvent.title}
                  </span>
                </button>
              ) : (
                <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-terracotta-light font-sans mb-5">
                  <span className="w-6 h-[1px] bg-terracotta-light/80" aria-hidden="true" />
                  <span>{t('hero.badge')}</span>
                </div>
              )}

              {/* Benefit-Driven Serif H1 with Luminous Italic Emphasis */}
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.15rem] font-semibold text-offwhite-pure tracking-[-0.02em] leading-[1.08] mb-5 max-w-3xl text-shadow-md">
                {t('hero.titleStart')}{' '}
                <span className="italic font-normal text-terracotta-light">
                  {t('hero.titleItalic')}
                </span>{' '}
                {t('hero.titleEnd')}
              </h1>

              {/* Poetic Whisper in Dancing Script */}
              <p className="font-dancing text-2xl sm:text-3xl text-rose-light mb-4 text-shadow-sm">
                “{t('hero.subtitle')}”
              </p>

              {/* Clear Value Description */}
              <p className="font-sans text-base sm:text-lg text-offwhite/90 leading-relaxed max-w-xl mb-8 text-shadow-sm">
                {t('hero.description')}
              </p>

              {/* High-Contrast Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Button
                  variant="white"
                  size="lg"
                  icon={Calendar}
                  onClick={() => onOpenRegistration?.(nextEvent)}
                  className="w-full sm:w-auto !bg-terracotta-light hover:!bg-offwhite-pure !text-earth-deep shadow-lift"
                >
                  {t('hero.ctaPrimary')}
                </Button>

                <Button
                  variant="outlineWhite"
                  size="lg"
                  icon={ArrowDownRight}
                  iconPosition="right"
                  onClick={handleScrollToWorkshops}
                  className="w-full sm:w-auto"
                >
                  {t('hero.ctaWorkshops')}
                </Button>
              </div>
            </motion.div>

            {/* Right Subtle Studio Card (lets background roses & palette breathe cleanly) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 flex lg:justify-end"
            >
              <div className="w-full sm:w-auto sm:min-w-[290px] max-w-sm rounded-2xl bg-earth-deep/55 backdrop-blur-md border border-offwhite-pure/20 p-4 shadow-lift text-offwhite-pure">
                <div className="flex items-center gap-3.5">
                  <img
                    src="/images/concept-artist.jpg"
                    alt="Zandalee guiding watercolor gatherings in Nuremberg"
                    className="w-12 h-12 rounded-full object-cover object-[center_20%] border border-terracotta-light/60 shrink-0"
                  />
                  <div className="min-w-0 text-left">
                    <p className="font-serif text-sm font-semibold text-offwhite-pure leading-snug">
                      {language === 'es' ? 'Guiado por Zandalee' : 'Guided by Zandalee'}
                    </p>
                    <p className="font-sans text-xs text-offwhite/80 mt-0.5 flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-terracotta-light shrink-0" />
                      <span className="truncate">
                        {t('hero.passportNoteTitle')} · Nuremberg
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Anchored Translucent Glass 4-Point Reassurance Strip */}
      <div className="relative z-10 bg-earth-deep/55 backdrop-blur-md border-t border-offwhite-pure/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-3">
            {Array.isArray(reassuranceItems) &&
              reassuranceItems.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-2.5 text-xs sm:text-sm font-sans font-medium text-offwhite-pure"
                >
                  <span className="w-5 h-5 rounded-full bg-terracotta-light/25 text-terracotta-light flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" strokeWidth={2.5} />
                  </span>
                  <span className="leading-snug">{item}</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
