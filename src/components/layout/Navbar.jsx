import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Heart, Calendar, Globe, Headphones, Mail, Radio } from 'lucide-react';
import Button from '../common/Button';
import { useLanguage } from '../../i18n/LanguageContext';
import { useSiteSettings } from '../../sanity/useSanityData';

export default function Navbar({ onOpenRegistration }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const { settings } = useSiteSettings();

  const spotifyUrl =
    settings.spotifyPlaylistUrl ||
    'https://open.spotify.com/playlist/0DFICFE2hgMizCZ5JNzVdc?si=u25tphOOSf-AllOsooDuKw&utm_source=whatsapp&pi=S3pDWYXcQeivA';
  const podcastUrl = settings.spotifyPodcastUrl || '';
  const substackUrl =
    settings.substackUrl || 'https://substack.com/@theheartritual';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.workshops'), path: '/eventos' },
    { name: t('nav.learn'), path: '/aprende' },
    { name: t('nav.gallery'), path: '/galeria' },
    { name: t('nav.about'), path: '/sobre-mi' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'glass-nav shadow-soft py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3 lg:gap-4">
          {/* Logo with Frosted Glass Pill */}
          <Link
            to="/"
            className="group flex items-center space-x-2 text-earth-dark focus:outline-none bg-offwhite/95 hover:bg-offwhite backdrop-blur-md px-3 sm:px-5 h-10 sm:h-12 rounded-full border border-beige-200/80 shadow-soft transition-all duration-300 shrink-0 whitespace-nowrap"
          >
            <img
              src="/images/logo-emblem.png"
              alt="The Heart Ritual"
              className="w-6 h-6 sm:w-8 sm:h-8 object-contain shrink-0 group-hover:scale-110 transition-transform duration-300"
            />
            <span className="font-dancing text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-earth-dark group-hover:text-terracotta-dark transition-colors whitespace-nowrap">
              The Heart Ritual
            </span>
          </Link>

          {/* Desktop Navigation with Frosted Glass Pill */}
          <nav className="hidden lg:flex items-center space-x-1 bg-offwhite/95 backdrop-blur-md px-3 h-11 sm:h-12 rounded-full border border-beige-200/80 shadow-soft shrink-0">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative px-3.5 py-1.5 rounded-full text-sm font-medium font-sans whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'text-earth-deep font-semibold bg-terracotta/15'
                      : 'text-earth/80 hover:text-earth-dark hover:bg-beige-200/50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>
                    {isActive && (
                      <motion.div
                        layoutId="navIndicator"
                        className="absolute bottom-1 left-3 right-3 h-0.5 bg-terracotta rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Area: Socials, Language Switcher & CTA */}
          <div className="hidden md:flex items-center space-x-2.5 lg:space-x-3 shrink-0">
            {/* Spotify, Podcast & Substack media pill with readable text */}
            <div className="flex items-center space-x-1 bg-offwhite/95 backdrop-blur-md rounded-full border border-beige-200/80 px-2 h-11 sm:h-12 shadow-soft shrink-0">
              {/* Spotify Playlist */}
              <a
                href={spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full hover:bg-[#1DB954]/15 text-[#1DB954] transition-all flex items-center space-x-1.5 text-xs font-semibold font-sans whitespace-nowrap hover:scale-105"
                title={t('nav.spotifyTooltip')}
                aria-label="Spotify Playlist"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.495 17.306c-.215.353-.673.465-1.026.25-2.812-1.718-6.353-2.107-10.523-1.155-.403.092-.803-.16-.895-.563-.092-.403.16-.803.563-.895 4.57-1.044 8.473-.598 11.63 1.336.354.216.466.674.251 1.027zm1.467-3.262c-.27.441-.85.58-1.291.31-3.218-1.978-8.125-2.55-11.932-1.394-.496.15-1.024-.132-1.174-.627-.15-.495.132-1.023.627-1.173 4.356-1.322 9.774-.682 13.46 1.593.441.27.58.85.31 1.291zm.127-3.393c-3.857-2.29-10.222-2.502-13.91-1.382-.591.18-1.218-.16-1.398-.751-.18-.592.16-1.218.751-1.399 4.24-1.288 11.274-1.042 15.714 1.595.53.314.704 1.002.39 1.532-.314.53-1.002.704-1.532.39z" />
                </svg>
                <span>{t('nav.spotify')}</span>
              </a>

              {/* Podcast */}
              {podcastUrl ? (
                <a
                  href={podcastUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full hover:bg-rose-dark/15 text-rose-dark transition-all flex items-center space-x-1.5 text-xs font-semibold font-sans whitespace-nowrap hover:scale-105"
                  title={t('nav.podcastTooltip')}
                  aria-label="Spotify Podcast"
                >
                  <Radio className="w-3.5 h-3.5 shrink-0" />
                  <span>{t('nav.podcast')}</span>
                </a>
              ) : (
                <Link
                  to="/aprende"
                  className="px-3 py-1.5 rounded-full hover:bg-rose-dark/15 text-rose-dark transition-all flex items-center space-x-1.5 text-xs font-semibold font-sans whitespace-nowrap hover:scale-105"
                  title={t('nav.podcastTooltip')}
                  aria-label="Spotify Podcast"
                >
                  <Radio className="w-3.5 h-3.5 shrink-0" />
                  <span>{t('nav.podcast')}</span>
                </Link>
              )}

              {/* Substack Newsletter */}
              <a
                href={substackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full hover:bg-terracotta/15 text-terracotta-dark transition-all flex items-center space-x-1.5 text-xs font-semibold font-sans whitespace-nowrap hover:scale-105"
                title={t('nav.substackTooltip')}
                aria-label="Substack Newsletter"
              >
                <span>💌</span>
                <span>{t('nav.substack')}</span>
              </a>
            </div>

            {/* Language Switcher Pill */}
            <div className="flex items-center bg-offwhite/95 backdrop-blur-md rounded-full border border-beige-200/80 p-1 h-11 sm:h-12 shadow-soft shrink-0">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold font-sans transition-all duration-200 ${
                  language === 'en'
                    ? 'bg-terracotta text-earth-deep shadow-sm'
                    : 'text-earth/70 hover:text-earth-dark'
                }`}
                aria-label="Switch to English"
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('es')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold font-sans transition-all duration-200 ${
                  language === 'es'
                    ? 'bg-terracotta text-earth-deep shadow-sm'
                    : 'text-earth/70 hover:text-earth-dark'
                }`}
                aria-label="Cambiar a Español"
              >
                ES
              </button>
            </div>

            {/* CTA Button */}
            {onOpenRegistration ? (
              <Button
                variant="primary"
                size="md"
                onClick={() => onOpenRegistration()}
                icon={Calendar}
                className="shadow-soft h-11 sm:h-12 px-5 whitespace-nowrap text-sm font-semibold"
              >
                {t('nav.bookSpot')}
              </Button>
            ) : (
              <Link to="/eventos">
                <Button variant="primary" size="md" icon={Calendar} className="shadow-soft h-11 sm:h-12 px-5 whitespace-nowrap text-sm font-semibold">
                  {t('nav.bookSpot')}
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Right Controls: Language switcher & Hamburger */}
          <div className="flex md:hidden items-center space-x-1.5 sm:space-x-2">
            {/* Mobile Language Switcher */}
            <div className="flex items-center bg-offwhite/90 backdrop-blur-md rounded-full border border-beige-200/70 p-0.5 shadow-soft">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`min-w-[28px] min-h-[28px] px-2 py-1 rounded-full text-[11px] font-bold font-sans transition-colors ${
                  language === 'en'
                    ? 'bg-terracotta text-earth-deep shadow-sm'
                    : 'text-earth/70'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('es')}
                className={`min-w-[28px] min-h-[28px] px-2 py-1 rounded-full text-[11px] font-bold font-sans transition-colors ${
                  language === 'es'
                    ? 'bg-terracotta text-earth-deep shadow-sm'
                    : 'text-earth/70'
                }`}
              >
                ES
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-offwhite/90 backdrop-blur-md border border-beige-200/70 text-earth hover:bg-offwhite shadow-soft focus:outline-none transition-colors"
              aria-label="Open navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-earth-deep/40 backdrop-blur-sm md:hidden"
            />

            {/* Slide-in Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 w-[88vw] max-w-sm z-50 bg-offwhite shadow-lift border-l border-beige-200 p-5 sm:p-6 flex flex-col justify-between overflow-y-auto md:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-beige-200">
                  <div className="flex items-center space-x-2">
                    <img
                      src="/images/logo-emblem.png"
                      alt="The Heart Ritual"
                      className="w-7 h-7 object-contain"
                    />
                    <span className="font-dancing text-2xl font-bold text-earth-dark">
                      The Heart Ritual
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-beige-200/60 text-earth transition-colors"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Links */}
                <div className="py-5 flex flex-col space-y-1.5">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `px-4 py-3 rounded-2xl text-base font-medium font-sans flex items-center justify-between transition-colors ${
                          isActive
                            ? 'bg-terracotta/15 text-earth-deep font-semibold'
                            : 'text-earth hover:bg-beige-100'
                        }`
                      }
                    >
                      <span>{link.name}</span>
                      <span className="text-terracotta text-lg">→</span>
                    </NavLink>
                  ))}
                </div>

                {/* Spotify, Podcast & Substack Mobile Quick Links */}
                <div className="pt-3 pb-4 grid grid-cols-3 gap-2 border-t border-beige-200/60">
                  <a
                    href={spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-2xl bg-offwhite border border-[#1DB954]/30 text-[#1DB954] hover:bg-[#1DB954]/10 transition-colors flex flex-col items-center justify-center space-y-1 text-center text-xs font-semibold font-sans shadow-sm"
                  >
                    <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.495 17.306c-.215.353-.673.465-1.026.25-2.812-1.718-6.353-2.107-10.523-1.155-.403.092-.803-.16-.895-.563-.092-.403.16-.803.563-.895 4.57-1.044 8.473-.598 11.63 1.336.354.216.466.674.251 1.027zm1.467-3.262c-.27.441-.85.58-1.291.31-3.218-1.978-8.125-2.55-11.932-1.394-.496.15-1.024-.132-1.174-.627-.15-.495.132-1.023.627-1.173 4.356-1.322 9.774-.682 13.46 1.593.441.27.58.85.31 1.291zm.127-3.393c-3.857-2.29-10.222-2.502-13.91-1.382-.591.18-1.218-.16-1.398-.751-.18-.592.16-1.218.751-1.399 4.24-1.288 11.274-1.042 15.714 1.595.53.314.704 1.002.39 1.532-.314.53-1.002.704-1.532.39z" />
                    </svg>
                    <span className="text-[11px] leading-tight">Playlist</span>
                  </a>

                  {podcastUrl ? (
                    <a
                      href={podcastUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-2xl bg-offwhite border border-rose/40 text-rose-dark hover:bg-rose/10 transition-colors flex flex-col items-center justify-center space-y-1 text-center text-xs font-semibold font-sans shadow-sm"
                    >
                      <Radio className="w-4 h-4 shrink-0" />
                      <span className="text-[11px] leading-tight">Podcast</span>
                    </a>
                  ) : (
                    <Link
                      to="/aprende"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="p-2.5 rounded-2xl bg-offwhite border border-rose/40 text-rose-dark hover:bg-rose/10 transition-colors flex flex-col items-center justify-center space-y-1 text-center text-xs font-semibold font-sans shadow-sm"
                    >
                      <Radio className="w-4 h-4 shrink-0" />
                      <span className="text-[11px] leading-tight">Podcast</span>
                    </Link>
                  )}

                  <a
                    href={substackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-2xl bg-offwhite border border-terracotta/30 text-terracotta-dark hover:bg-terracotta/10 transition-colors flex flex-col items-center justify-center space-y-1 text-center text-xs font-semibold font-sans shadow-sm"
                  >
                    <span className="text-base leading-none">💌</span>
                    <span className="text-[11px] leading-tight">{language === 'es' ? 'Cartitas' : 'Letters'}</span>
                  </a>
                </div>
              </div>

              {/* Mobile Bottom CTA & Language Toggle */}
              <div className="pt-5 border-t border-beige-200 space-y-3.5">
                {/* Language Select */}
                <div className="flex items-center justify-between p-3 rounded-2xl bg-beige-100 border border-beige-200">
                  <div className="flex items-center space-x-2 text-xs font-sans text-earth-dark font-medium">
                    <Globe className="w-4 h-4 text-terracotta" />
                    <span>Language / Idioma:</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => setLanguage('en')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                        language === 'en' ? 'bg-terracotta text-earth-deep shadow-sm' : 'text-earth/60'
                      }`}
                    >
                      English
                    </button>
                    <button
                      onClick={() => setLanguage('es')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                        language === 'es' ? 'bg-terracotta text-earth-deep shadow-sm' : 'text-earth/60'
                      }`}
                    >
                      Español
                    </button>
                  </div>
                </div>

                <p className="text-xs text-earth-light text-center font-serif italic">
                  {t('nav.tagline')}
                </p>

                {onOpenRegistration ? (
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full shadow-soft font-semibold py-3"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onOpenRegistration();
                    }}
                  >
                    {t('nav.bookSpot')}
                  </Button>
                ) : (
                  <Link to="/eventos" onClick={() => setIsMobileMenuOpen(false)} className="block w-full">
                    <Button variant="primary" size="md" className="w-full shadow-soft font-semibold py-3">
                      {t('nav.viewWorkshops')}
                    </Button>
                  </Link>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
