import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Calendar, Globe, Headphones, Mail, Radio } from 'lucide-react';
import Button from '../common/Button';
import { useLanguage } from '../../i18n/LanguageContext';
import { useSiteSettings } from '../../sanity/useSanityData';

export default function Navbar({ onOpenRegistration }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const { settings } = useSiteSettings();

  const isHomeHeroOverlay = location.pathname === '/' && !isScrolled;

  const spotifyUrl =
    settings.spotifyPlaylistUrl ||
    'https://open.spotify.com/playlist/0DFICFE2hgMizCZ5JNzVdc?si=u25tphOOSf-AllOsooDuKw&utm_source=whatsapp&pi=S3pDWYXcQeivA';
  const podcastUrl = settings.spotifyPodcastUrl || '';
  const substackUrl =
    settings.substackUrl || 'https://substack.com/@theheartritual';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.workshops'), path: '/eventos' },
    { name: t('nav.gallery'), path: '/galeria' },
    { name: t('nav.learn'), path: '/aprende' },
    { name: t('nav.about'), path: '/sobre-mi' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isHomeHeroOverlay
            ? 'bg-gradient-to-b from-earth-deep/55 via-earth-deep/25 to-transparent py-4 sm:py-5'
            : isScrolled
            ? 'glass-nav shadow-soft py-2.5 sm:py-3'
            : 'bg-beige/80 backdrop-blur-md border-b border-beige-200/70 py-3.5 sm:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Zone 1: Clean Brand Mark */}
          <Link
            to="/"
            className="group flex items-center space-x-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-dark rounded-full pr-2 shrink-0"
          >
            <img
              src="/images/logo-emblem.png"
              alt="The Heart Ritual"
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
            />
            <span
              className={`font-serif text-lg sm:text-xl font-semibold tracking-[-0.01em] transition-colors whitespace-nowrap ${
                isHomeHeroOverlay
                  ? 'text-offwhite-pure group-hover:text-terracotta-light'
                  : 'text-earth-dark group-hover:text-terracotta-dark'
              }`}
            >
              The Heart Ritual
            </span>
          </Link>

          {/* Zone 2: Centered Primary Navigation (Desktop lg+) */}
          <nav
            aria-label={language === 'es' ? 'Navegación principal' : 'Primary navigation'}
            className="hidden lg:flex items-center space-x-1"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative px-4 py-2 rounded-full text-sm font-medium font-sans whitespace-nowrap transition-colors duration-200 ${
                    isHomeHeroOverlay
                      ? isActive
                        ? 'text-offwhite-pure font-semibold'
                        : 'text-offwhite/85 hover:text-offwhite-pure hover:bg-offwhite-pure/10'
                      : isActive
                      ? 'text-earth-deep font-semibold'
                      : 'text-earth-light hover:text-earth-dark hover:bg-beige-200/50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>
                    {isActive && (
                      <motion.div
                        layoutId="navIndicator"
                        className={`absolute bottom-1 left-4 right-4 h-[2px] rounded-full ${
                          isHomeHeroOverlay ? 'bg-terracotta-light' : 'bg-terracotta-dark'
                        }`}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Language Toggle + Primary CTA (Desktop lg+) */}
          <div className="hidden lg:flex items-center space-x-3 shrink-0">
            <div
              role="group"
              aria-label={language === 'es' ? 'Selector de idioma' : 'Language selector'}
              className={`flex items-center rounded-full p-0.5 transition-colors ${
                isHomeHeroOverlay
                  ? 'bg-earth-deep/45 border border-offwhite-pure/25'
                  : 'bg-offwhite-pure border border-beige-300/80 shadow-sm'
              }`}
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold font-sans transition-colors ${
                  isHomeHeroOverlay
                    ? language === 'en'
                      ? 'bg-offwhite-pure text-earth-deep'
                      : 'text-offwhite/85 hover:text-offwhite-pure'
                    : language === 'en'
                    ? 'bg-earth-dark text-offwhite-pure'
                    : 'text-earth-light hover:text-earth-dark'
                }`}
                aria-pressed={language === 'en'}
                aria-label="Switch to English"
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('es')}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold font-sans transition-colors ${
                  isHomeHeroOverlay
                    ? language === 'es'
                      ? 'bg-offwhite-pure text-earth-deep'
                      : 'text-offwhite/85 hover:text-offwhite-pure'
                    : language === 'es'
                    ? 'bg-earth-dark text-offwhite-pure'
                    : 'text-earth-light hover:text-earth-dark'
                }`}
                aria-pressed={language === 'es'}
                aria-label="Cambiar a Español"
              >
                ES
              </button>
            </div>

            {onOpenRegistration ? (
              <Button
                variant={isHomeHeroOverlay ? 'white' : 'primary'}
                size="sm"
                onClick={() => onOpenRegistration(null)}
                icon={Calendar}
                className={`!px-5 !py-2.5 !min-h-[42px] text-xs font-semibold whitespace-nowrap ${
                  isHomeHeroOverlay
                    ? '!bg-terracotta-light hover:!bg-offwhite-pure !text-earth-deep'
                    : ''
                }`}
              >
                {t('nav.bookSpot')}
              </Button>
            ) : (
              <Link to="/eventos">
                <Button
                  variant={isHomeHeroOverlay ? 'white' : 'primary'}
                  size="sm"
                  icon={Calendar}
                  className={`!px-5 !py-2.5 !min-h-[42px] text-xs font-semibold whitespace-nowrap ${
                    isHomeHeroOverlay
                      ? '!bg-terracotta-light hover:!bg-offwhite-pure !text-earth-deep'
                      : ''
                  }`}
                >
                  {t('nav.bookSpot')}
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile & Tablet Controls (< lg) */}
          <div className="flex lg:hidden items-center space-x-2">
            <div className="hidden sm:block">
              <Button
                variant={isHomeHeroOverlay ? 'white' : 'primary'}
                size="sm"
                onClick={() => onOpenRegistration?.(null)}
                className={`!px-4 !min-h-[40px] text-xs ${
                  isHomeHeroOverlay
                    ? '!bg-terracotta-light hover:!bg-offwhite-pure !text-earth-deep'
                    : ''
                }`}
              >
                {t('nav.bookSpot')}
              </Button>
            </div>

            <div
              className={`flex items-center rounded-full p-0.5 transition-colors ${
                isHomeHeroOverlay
                  ? 'bg-earth-deep/45 border border-offwhite-pure/25'
                  : 'bg-offwhite-pure border border-beige-300/80 shadow-sm'
              }`}
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`min-w-[34px] min-h-[34px] px-2 rounded-full text-xs font-semibold font-sans transition-colors ${
                  isHomeHeroOverlay
                    ? language === 'en'
                      ? 'bg-offwhite-pure text-earth-deep'
                      : 'text-offwhite/85'
                    : language === 'en'
                    ? 'bg-earth-dark text-offwhite-pure'
                    : 'text-earth-light'
                }`}
                aria-pressed={language === 'en'}
                aria-label="English"
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('es')}
                className={`min-w-[34px] min-h-[34px] px-2 rounded-full text-xs font-semibold font-sans transition-colors ${
                  isHomeHeroOverlay
                    ? language === 'es'
                      ? 'bg-offwhite-pure text-earth-deep'
                      : 'text-offwhite/85'
                    : language === 'es'
                    ? 'bg-earth-dark text-offwhite-pure'
                    : 'text-earth-light'
                }`}
                aria-pressed={language === 'es'}
                aria-label="Español"
              >
                ES
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`w-11 h-11 flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-dark transition-colors ${
                isHomeHeroOverlay
                  ? 'bg-earth-deep/45 border border-offwhite-pure/25 text-offwhite-pure hover:bg-earth-deep/70'
                  : 'bg-offwhite-pure border border-beige-300/80 text-earth-dark hover:bg-beige-200/70 shadow-sm'
              }`}
              aria-expanded={isMobileMenuOpen}
              aria-label={
                isMobileMenuOpen
                  ? language === 'es'
                    ? 'Cerrar menú'
                    : 'Close navigation menu'
                  : language === 'es'
                  ? 'Abrir menú'
                  : 'Open navigation menu'
              }
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Slide-in Drawer (< lg) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-earth-deep/45 backdrop-blur-sm lg:hidden"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={language === 'es' ? 'Menú de navegación' : 'Navigation menu'}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-[86vw] max-w-sm z-50 bg-offwhite-pure shadow-lift border-l border-beige-300 p-6 flex flex-col justify-between overflow-y-auto lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-beige-200">
                  <div className="flex items-center space-x-2.5">
                    <img
                      src="/images/logo-emblem.png"
                      alt="The Heart Ritual"
                      className="w-8 h-8 object-contain"
                    />
                    <span className="font-serif text-xl font-semibold text-earth-dark">
                      The Heart Ritual
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-beige-200 text-earth-dark transition-colors"
                    aria-label={language === 'es' ? 'Cerrar menú' : 'Close menu'}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Primary Routes */}
                <nav className="py-5 flex flex-col space-y-1">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `px-4 py-3.5 rounded-2xl text-base font-medium font-sans flex items-center justify-between transition-colors ${
                          isActive
                            ? 'bg-terracotta/15 text-earth-deep font-semibold'
                            : 'text-earth hover:bg-beige-100'
                        }`
                      }
                    >
                      <span>{link.name}</span>
                      <span className="text-terracotta-dark text-sm" aria-hidden="true">
                        →
                      </span>
                    </NavLink>
                  ))}
                </nav>

                {/* Community Audio & Letters */}
                <div className="pt-4 border-t border-beige-200">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-earth-light mb-3 px-1">
                    {t('nav.moreTitle')}
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    <a
                      href={spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-2xl bg-beige-50 border border-beige-300/80 text-sage-dark hover:bg-sage/10 transition-colors flex flex-col items-center justify-center space-y-1.5 text-center text-xs font-semibold font-sans"
                    >
                      <Headphones className="w-4 h-4 shrink-0" />
                      <span className="text-[11px] leading-tight">{t('nav.spotify')}</span>
                    </a>

                    {podcastUrl ? (
                      <a
                        href={podcastUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-2xl bg-beige-50 border border-beige-300/80 text-rose-dark hover:bg-rose/15 transition-colors flex flex-col items-center justify-center space-y-1.5 text-center text-xs font-semibold font-sans"
                      >
                        <Radio className="w-4 h-4 shrink-0" />
                        <span className="text-[11px] leading-tight">{t('nav.podcast')}</span>
                      </a>
                    ) : (
                      <Link
                        to="/aprende"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="p-3 rounded-2xl bg-beige-50 border border-beige-300/80 text-rose-dark hover:bg-rose/15 transition-colors flex flex-col items-center justify-center space-y-1.5 text-center text-xs font-semibold font-sans"
                      >
                        <Radio className="w-4 h-4 shrink-0" />
                        <span className="text-[11px] leading-tight">{t('nav.podcast')}</span>
                      </Link>
                    )}

                    <a
                      href={substackUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-2xl bg-beige-50 border border-beige-300/80 text-terracotta-dark hover:bg-terracotta/10 transition-colors flex flex-col items-center justify-center space-y-1.5 text-center text-xs font-semibold font-sans"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      <span className="text-[11px] leading-tight">{t('nav.substack')}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Drawer Bottom */}
              <div className="pt-5 border-t border-beige-200 space-y-4">
                <div className="flex items-center justify-between p-3 rounded-2xl bg-beige-100 border border-beige-200">
                  <div className="flex items-center space-x-2 text-xs font-sans text-earth-dark font-medium">
                    <Globe className="w-4 h-4 text-terracotta-dark" />
                    <span>Language / Idioma</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <button
                      type="button"
                      onClick={() => setLanguage('en')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                        language === 'en'
                          ? 'bg-earth-dark text-offwhite-pure'
                          : 'text-earth-light'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => setLanguage('es')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                        language === 'es'
                          ? 'bg-earth-dark text-offwhite-pure'
                          : 'text-earth-light'
                      }`}
                    >
                      Español
                    </button>
                  </div>
                </div>

                <p className="text-xs text-earth-light text-center font-serif italic">
                  {t('nav.tagline')}
                </p>

                <Button
                  variant="primary"
                  size="md"
                  icon={Calendar}
                  className="w-full"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenRegistration?.(null);
                  }}
                >
                  {t('nav.bookSpot')}
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
