import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Users } from 'lucide-react';
import Button from '../common/Button';
import { useSiteSettings } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function Hero({ onOpenRegistration }) {
  const { settings } = useSiteSettings();
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <div className="relative min-h-[92vh] md:min-h-screen flex items-center justify-center overflow-hidden pt-24 sm:pt-28 md:pt-20 pb-16">
      {/* Background Image with warm watercolor vibe */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/hero-bg.jpg"
          alt="Watercolor painting supplies, roses and mindful creative workshop - The Heart Ritual"
          className="w-full h-full object-cover object-center transform scale-105 animate-pulse-subtle"
        />
        {/* Soft Dark & Warm Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-earth-deep/60 via-earth-dark/50 to-earth-deep/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-terracotta-dark/15 mix-blend-color" />
      </div>

      {/* Main Centered Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center"
      >
        {/* Subtle Pill Badge */}
        <motion.div variants={itemVariants}>
          <span className="inline-flex items-center space-x-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-offwhite-pure/25 backdrop-blur-md border border-offwhite/40 text-offwhite-pure text-xs md:text-sm font-medium tracking-widest uppercase mb-4 sm:mb-6 shadow-sm">
            <img
              src="/images/logo-emblem.png"
              alt="The Heart Ritual"
              className="w-4 h-4 md:w-5 md:h-5 object-contain"
            />
            <span>{t('hero.badge')}</span>
          </span>
        </motion.div>

        {/* Main Title in Dancing Script */}
        <motion.h1
          variants={itemVariants}
          className="font-dancing text-5xl sm:text-7xl md:text-8xl text-offwhite-pure font-bold tracking-tight text-shadow-md leading-[1.1] sm:leading-none mb-3 sm:mb-4 px-2 break-words"
        >
          {t('hero.title')}
        </motion.h1>

        {/* Subtitle in Playfair Display */}
        <motion.h2
          variants={itemVariants}
          className="font-serif text-xl sm:text-3xl md:text-4xl text-offwhite/95 font-medium italic mb-4 sm:mb-6 text-shadow-sm px-2"
        >
          "{t('hero.subtitle')}"
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="font-serif text-sm sm:text-lg md:text-xl text-offwhite/90 max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10 text-shadow-sm px-2"
        >
          {t('hero.description')}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none"
        >
          <Link to="/eventos" className="w-full sm:w-auto">
            <Button
              variant="primary"
              size="lg"
              className="w-full sm:w-auto shadow-lift py-3.5"
              icon={Calendar}
            >
              {t('hero.ctaWorkshops')}
            </Button>
          </Link>

          <a
            href={
              settings.whatsappGroupLink ||
              'https://chat.whatsapp.com/Gxmfkwt48mhAHCXUQFu0mq?s=cl&p=a&mlu=4'
            }
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button
              variant="outlineWhite"
              size="lg"
              className="w-full sm:w-auto py-3.5"
              icon={Users}
            >
              {t('hero.ctaCommunity')}
            </Button>
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom organic curve gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-beige to-transparent pointer-events-none" />
    </div>
  );
}
