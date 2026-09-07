import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Palette, Heart, Instagram, MessageCircle } from 'lucide-react';
import Button from '../common/Button';
import { useSiteSettings } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function AboutHero() {
  const { settings } = useSiteSettings();
  const { t } = useLanguage();

  const cleanNumber = (settings.whatsappNumber || '491758117303').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    "Hello Zandalee! I'd love to connect with you about The Heart Ritual workshops in Nuremberg ✨"
  )}`;

  const instagramHandle = settings.instagramHandle || 'the.heartritual';
  const instagramUrl = instagramHandle.startsWith('http')
    ? instagramHandle
    : `https://instagram.com/${instagramHandle.replace('@', '')}`;

  return (
    <div className="pt-24 pb-14 md:pt-36 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Clean Portrait with organic shape & float animation */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md mx-auto">
              {/* Organic glowing background */}
              <div className="absolute -inset-1 sm:-inset-4 bg-gradient-to-tr from-rose/40 via-terracotta/30 to-sage/40 rounded-[2.5rem] blur-2xl opacity-70 pointer-events-none" />

              {/* Floating Clean Portrait Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative rounded-[2rem] overflow-hidden shadow-lift border-4 border-offwhite bg-beige-200 aspect-[3/4] w-full"
              >
                <img
                  src="/images/about-elena.jpg"
                  alt="Zandalee, Founder of The Heart Ritual in Nuremberg"
                  className="w-full h-full object-cover object-[center_20%]"
                />
              </motion.div>

              {/* Floating Heart Emblem Badge */}
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-3 right-3 sm:-top-4 sm:-right-4 p-2 sm:p-2.5 rounded-full bg-offwhite/95 backdrop-blur-sm border-2 border-beige-200 shadow-lift z-10"
              >
                <img
                  src="/images/logo-emblem.png"
                  alt="The Heart Ritual"
                  className="w-6 h-6 sm:w-7 sm:h-7 object-contain"
                />
              </motion.div>
            </div>
          </div>

          {/* Right Column: Bio & Story */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            <span className="text-xs md:text-sm font-semibold tracking-widest text-terracotta-dark uppercase font-sans mb-2 sm:mb-3 px-3 py-1 bg-terracotta/10 rounded-full inline-block w-max">
              {t('about.badge')}
            </span>

            <h1 className="font-dancing text-4xl sm:text-6xl md:text-7xl text-earth-dark font-bold mb-3 sm:mb-4 leading-tight">
              {t('about.title')}
            </h1>

            <div className="h-1.5 w-24 bg-gradient-to-r from-rose to-terracotta rounded-full mb-5 sm:mb-6" />

            {/* Story Paragraphs */}
            <div className="space-y-3.5 sm:space-y-4 font-serif text-sm sm:text-base md:text-lg text-earth-light leading-relaxed mb-6 sm:mb-8">
              <p className="italic text-earth-dark font-medium">
                {t('about.tagline')}
              </p>
              <p>
                {t('about.p1')}
              </p>
              <p>
                {t('about.p2')}
              </p>
              <p className="font-medium text-earth-dark">
                {t('about.p3')}
              </p>
              <p>
                {t('about.p4')}
              </p>
              <p>
                {t('about.p5')}
              </p>
              <p>
                {t('about.p6')}
              </p>
              <div className="p-4 sm:p-5 rounded-2xl bg-beige-100/80 border-l-4 border-terracotta my-3 sm:my-4">
                <p className="italic text-earth-dark font-serif text-sm sm:text-base md:text-lg">
                  {t('about.quote')}
                </p>
              </div>
            </div>

            {/* Facts list with icons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 mb-6 sm:mb-8">
              <div className="p-3.5 sm:p-4 rounded-2xl bg-offwhite border border-beige-200 flex flex-col items-center text-center shadow-soft">
                <span className="p-2 sm:p-2.5 rounded-full bg-rose/25 text-rose-dark mb-1.5 sm:mb-2">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-terracotta-dark" />
                </span>
                <span className="font-sans font-bold text-xs text-earth-dark">{t('about.factCity')}</span>
                <span className="font-serif text-[11px] sm:text-xs text-earth-light">{t('about.factCitySub')}</span>
              </div>

              <div className="p-3.5 sm:p-4 rounded-2xl bg-offwhite border border-beige-200 flex flex-col items-center text-center shadow-soft">
                <span className="p-2 sm:p-2.5 rounded-full bg-terracotta/25 text-terracotta-dark mb-1.5 sm:mb-2">
                  <Palette className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span className="font-sans font-bold text-xs text-earth-dark">{t('about.factArt')}</span>
                <span className="font-serif text-[11px] sm:text-xs text-earth-light">{t('about.factArtSub')}</span>
              </div>

              <div className="p-3.5 sm:p-4 rounded-2xl bg-offwhite border border-beige-200 flex flex-col items-center text-center shadow-soft">
                <span className="p-2 sm:p-2.5 rounded-full bg-sage/25 text-sage-dark mb-1.5 sm:mb-2">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-sage/40 text-sage-dark" />
                </span>
                <span className="font-sans font-bold text-xs text-earth-dark">{t('about.factCommunity')}</span>
                <span className="font-serif text-[11px] sm:text-xs text-earth-light">{t('about.factCommunitySub')}</span>
              </div>
            </div>

            {/* Contact Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-block">
                <Button variant="primary" size="md" icon={MessageCircle} className="w-full sm:w-auto shadow-soft py-3">
                  <span>{t('about.msgWhatsApp')}</span>
                </Button>
              </a>

              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-block">
                <Button variant="secondary" size="md" icon={Instagram} className="w-full sm:w-auto py-3">
                  <span>{t('about.followInsta')}</span>
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
