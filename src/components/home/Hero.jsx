import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowDown, Check } from 'lucide-react';
import Button from '../common/Button';
import { useEvents, useSiteSettings } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function Hero({ onOpenRegistration }) {
  const { events } = useEvents();
  const { settings } = useSiteSettings();
  const { t, tRaw } = useLanguage();

  const nextEvent = events && events.length > 0 ? events[0] : null;
  const reassuranceItems = tRaw('hero.reassurance', []);

  const handleScrollToWorkshops = () => {
    const el = document.getElementById('upcoming-workshops');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative min-h-[92vh] md:min-h-screen flex items-center justify-center overflow-hidden pt-24 sm:pt-28 pb-20 sm:pb-24 bg-earth-deep">
      {/* Full-Bleed Warm Watercolor Table Background — steady gentle Ken Burns drift, zero flicker */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/hero-bg.jpg"
          alt="Watercolor painting supplies, Creativity Passport, cake and roses on a wooden table — The Heart Ritual Nuremberg"
          className="w-full h-full object-cover object-center animate-ken-burns origin-center brightness-[0.96] saturate-[1.02]"
        />
        {/* Luminous warm radial spotlight: keeps roses & watercolor pans rich and alive around the edges while ensuring crisp centered text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 76% 70% at 50% 48%, rgba(36, 22, 15, 0.74) 0%, rgba(44, 27, 19, 0.48) 64%, rgba(28, 17, 11, 0.62) 100%)',
          }}
        />
        {/* Subtle warm sunset tint top & bottom for seamless header/page integration */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#2B1B13]/45 via-transparent to-[#2A1A12]/40"
        />
      </div>

      {/* Centered Poetic Sanctuary Composition */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center"
      >
        {/* Top Frosted Pill Badge with Cleaned Watercolor Heart Emblem */}
        <motion.div variants={itemVariants} className="mb-5 sm:mb-6">
          {nextEvent ? (
            <button
              type="button"
              onClick={() => onOpenRegistration?.(nextEvent)}
              className="inline-flex items-center space-x-2.5 px-4 sm:px-5 py-2 rounded-full bg-offwhite-pure/20 hover:bg-offwhite-pure/30 backdrop-blur-md border border-offwhite-pure/35 text-offwhite-pure text-xs sm:text-sm font-medium tracking-wide shadow-soft transition-colors max-w-full"
            >
              <img
                src="/images/logo-emblem.png"
                alt=""
                className="w-5 h-5 object-contain shrink-0"
              />
              <span className="truncate">
                <strong className="font-semibold text-terracotta-light">
                  {t('hero.nextGatheringPrefix')}
                </strong>{' '}
                {nextEvent.shortDate} · {nextEvent.title}
              </span>
            </button>
          ) : (
            <span className="inline-flex items-center space-x-2.5 px-4 sm:px-5 py-2 rounded-full bg-offwhite-pure/20 backdrop-blur-md border border-offwhite-pure/35 text-offwhite-pure text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase shadow-soft">
              <img
                src="/images/logo-emblem.png"
                alt=""
                className="w-5 h-5 object-contain shrink-0"
              />
              <span>{t('hero.badge')}</span>
            </span>
          )}
        </motion.div>

        {/* Iconic Handwritten Brand Title in Dancing Script */}
        <motion.h1
          variants={itemVariants}
          className="font-dancing text-6xl sm:text-7xl md:text-[5.5rem] lg:text-[6.25rem] text-offwhite-pure font-bold leading-[1.06] mb-3 sm:mb-4 px-2 drop-shadow-[0_4px_24px_rgba(28,16,10,0.55)]"
        >
          {settings.heroTitle || t('hero.title')}
        </motion.h1>

        {/* Delicate Hairline Ornament + Poetic Serif Subtitle */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-3 sm:gap-4 mb-5 sm:mb-6"
        >
          <span className="hidden sm:block w-10 h-[1px] bg-terracotta-light/70" aria-hidden="true" />
          <p className="font-serif italic text-xl sm:text-2xl md:text-3xl text-offwhite-pure/95 font-normal tracking-wide text-shadow-sm">
            “{t('hero.subtitle')}”
          </p>
          <span className="hidden sm:block w-10 h-[1px] bg-terracotta-light/70" aria-hidden="true" />
        </motion.div>

        {/* Warm, Legible Centered Description */}
        <motion.p
          variants={itemVariants}
          className="font-sans text-sm sm:text-base md:text-lg text-offwhite-pure/95 max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-9 text-shadow-md px-2"
        >
          {t('hero.description')}
        </motion.p>

        {/* Balanced Centered Action Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-xs sm:max-w-none mb-9 sm:mb-10"
        >
          <Button
            variant="white"
            size="lg"
            icon={Calendar}
            onClick={() => onOpenRegistration?.(nextEvent)}
            className="w-full sm:w-auto !bg-terracotta-light hover:!bg-offwhite-pure !text-earth-deep shadow-lift !px-8"
          >
            {t('hero.ctaPrimary')}
          </Button>

          <Button
            variant="outlineWhite"
            size="lg"
            icon={ArrowDown}
            iconPosition="right"
            onClick={handleScrollToWorkshops}
            className="w-full sm:w-auto !bg-offwhite-pure/15 hover:!bg-offwhite-pure hover:!text-earth-dark !border-offwhite-pure/75 !px-8"
          >
            {t('hero.ctaWorkshops')}
          </Button>
        </motion.div>

        {/* Airy Floating Micro-Reassurance Strip (2x2 clean grid on mobile, single pill on sm+) */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center justify-center gap-x-5 gap-y-2.5 px-5 py-3 sm:py-2.5 rounded-2xl sm:rounded-full bg-earth-deep/45 backdrop-blur-md border border-offwhite-pure/25 text-xs sm:text-[13px] font-sans font-medium text-offwhite-pure text-left sm:text-center w-full max-w-sm sm:w-auto sm:max-w-none"
        >
          {Array.isArray(reassuranceItems) &&
            reassuranceItems.map((item, idx) => (
              <span key={idx} className="inline-flex items-center space-x-1.5">
                <Check className="w-3.5 h-3.5 text-terracotta-light shrink-0" strokeWidth={2.5} />
                <span>{item}</span>
              </span>
            ))}
        </motion.div>
      </motion.div>

      {/* Soft Seamless Watercolor-Style Feather into the Warm Beige Canvas Below */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-20 sm:h-24 bg-gradient-to-t from-beige via-beige/55 to-transparent pointer-events-none z-10"
      />
    </section>
  );
}
