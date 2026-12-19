import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Palette, Heart, Instagram, MessageCircle } from 'lucide-react';
import Button from '../common/Button';
import { useSiteSettings } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function AboutHero() {
  const { settings } = useSiteSettings();
  const { language, t } = useLanguage();

  const cleanNumber = (settings.whatsappNumber || '491758117303').replace(/[^0-9]/g, '');
  const whatsappText =
    language === 'es'
      ? '¡Hola Zandalee! Me encantaría conectar contigo sobre los talleres de The Heart Ritual en Núremberg.'
      : "Hello Zandalee! I'd love to connect with you about The Heart Ritual workshops in Nuremberg.";
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(whatsappText)}`;

  const instagramHandle = settings.instagramHandle || 'the.heartritual';
  const instagramUrl = instagramHandle.startsWith('http')
    ? instagramHandle
    : `https://instagram.com/${instagramHandle.replace('@', '')}`;

  return (
    <section className="pt-28 pb-16 sm:pt-32 sm:pb-24 bg-beige paper-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Clean Sticky Editorial Portrait */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative w-full max-w-sm sm:max-w-md mx-auto">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 -translate-x-2 translate-y-2 rounded-[2rem] border border-beige-300 pointer-events-none"
              />

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative rounded-[1.75rem] sm:rounded-[2rem] overflow-hidden shadow-medium border border-offwhite-pure bg-beige-200 aspect-[3/4] w-full"
              >
                <img
                  src="/images/about-zandalee.jpg"
                  alt="Zandalee, Founder of The Heart Ritual in Nuremberg"
                  className="w-full h-full object-cover object-[center_20%]"
                />
              </motion.div>
            </div>
          </div>

          {/* Right Column: Full Story & Credentials */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-terracotta-dark font-sans mb-3">
              <span className="w-5 h-[1px] bg-terracotta" aria-hidden="true" />
              <span>{t('about.badge')}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-earth-dark font-semibold tracking-[-0.02em] leading-[1.1] mb-4">
              {t('about.title')}
            </h1>

            <p className="font-serif italic text-lg sm:text-xl text-terracotta-dark mb-6">
              {t('about.tagline')}
            </p>

            {/* Full Story Paragraphs (Readable Sans 16px) */}
            <div className="space-y-4 font-sans text-base text-earth-light leading-relaxed mb-7">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              <p className="font-medium text-earth-dark">{t('about.p3')}</p>
              <p>{t('about.p4')}</p>
              <p>{t('about.p5')}</p>
              <p>{t('about.p6')}</p>

              <blockquote className="p-5 sm:p-6 rounded-2xl bg-offwhite-pure border-l-2 border-terracotta-dark my-5 shadow-soft">
                <p className="font-serif italic text-base sm:text-lg text-earth-dark leading-relaxed">
                  {t('about.quote')}
                </p>
                <cite className="block not-italic mt-3 font-dancing text-2xl sm:text-3xl font-semibold text-terracotta-dark">
                  — Zandalee
                </cite>
              </blockquote>
            </div>

            {/* 3 Quick Facts */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-8">
              <div className="p-4 rounded-2xl bg-offwhite-pure border border-beige-300/70 flex flex-col items-center text-center shadow-soft">
                <span className="w-10 h-10 rounded-full bg-terracotta/15 text-terracotta-dark flex items-center justify-center mb-2">
                  <MapPin className="w-4 h-4" />
                </span>
                <span className="font-sans font-semibold text-sm text-earth-dark">
                  {t('about.factCity')}
                </span>
                <span className="font-sans text-xs text-earth-light mt-0.5">
                  {t('about.factCitySub')}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-offwhite-pure border border-beige-300/70 flex flex-col items-center text-center shadow-soft">
                <span className="w-10 h-10 rounded-full bg-rose-light/70 text-rose-dark flex items-center justify-center mb-2">
                  <Palette className="w-4 h-4" />
                </span>
                <span className="font-sans font-semibold text-sm text-earth-dark">
                  {t('about.factArt')}
                </span>
                <span className="font-sans text-xs text-earth-light mt-0.5">
                  {t('about.factArtSub')}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-offwhite-pure border border-beige-300/70 flex flex-col items-center text-center shadow-soft">
                <span className="w-10 h-10 rounded-full bg-sage-soft/25 text-sage-dark flex items-center justify-center mb-2">
                  <Heart className="w-4 h-4" />
                </span>
                <span className="font-sans font-semibold text-sm text-earth-dark">
                  {t('about.factCommunity')}
                </span>
                <span className="font-sans text-xs text-earth-light mt-0.5">
                  {t('about.factCommunitySub')}
                </span>
              </div>
            </div>

            {/* Contact Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-block"
              >
                <Button variant="primary" size="md" icon={MessageCircle} className="w-full sm:w-auto">
                  {t('about.msgWhatsApp')}
                </Button>
              </a>

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-block"
              >
                <Button variant="secondary" size="md" icon={Instagram} className="w-full sm:w-auto">
                  {t('about.followInsta')}
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
