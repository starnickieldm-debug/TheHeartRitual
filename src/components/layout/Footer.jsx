import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Send, MapPin, ExternalLink, Radio, Headphones, Mail, MessageCircle } from 'lucide-react';
import { useSiteSettings } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';
import LegalModal from '../common/LegalModal';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [legalModal, setLegalModal] = useState(null); // 'privacy' | 'terms' | null
  const { settings } = useSiteSettings();
  const { language, t } = useLanguage();

  const currentYear = new Date().getFullYear();
  const substackUrl = settings.substackUrl || 'https://substack.com/@theheartritual';
  const spotifyUrl =
    settings.spotifyPlaylistUrl ||
    'https://open.spotify.com/playlist/0DFICFE2hgMizCZ5JNzVdc?si=u25tphOOSf-AllOsooDuKw&utm_source=whatsapp&pi=S3pDWYXcQeivA';
  const podcastUrl = settings.spotifyPodcastUrl || '';

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      const target = substackUrl.includes('?')
        ? `${substackUrl}&email=${encodeURIComponent(email.trim())}`
        : `${substackUrl}/subscribe?email=${encodeURIComponent(email.trim())}`;
      window.open(target, '_blank', 'noopener,noreferrer');
      setEmail('');
    } else {
      window.open(substackUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const instagramUrl = settings.instagramHandle?.startsWith('http')
    ? settings.instagramHandle
    : `https://instagram.com/${(settings.instagramHandle || 'the.heartritual').replace('@', '')}`;

  const whatsappUrl = `https://wa.me/${(settings.whatsappNumber || '491758117303').replace(/[^0-9]/g, '')}`;

  return (
    <>
      <footer className="bg-earth-dark text-offwhite-pure pt-16 pb-10 relative overflow-hidden border-t border-terracotta/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-offwhite-pure/15">
            {/* Column 1: Brand & Location */}
            <div className="space-y-4">
              <Link to="/" className="inline-flex items-center space-x-3 group">
                <img
                  src="/images/logo-emblem.png"
                  alt="The Heart Ritual"
                  className="w-9 h-9 object-contain"
                />
                <span className="font-serif text-2xl font-semibold text-offwhite-pure group-hover:text-terracotta-light transition-colors">
                  {settings.heroTitle || 'The Heart Ritual'}
                </span>
              </Link>
              <p className="font-sans text-sm text-offwhite/85 leading-relaxed">
                {t('footer.tagline')}
              </p>
              <div className="flex items-center space-x-2 text-xs text-terracotta-light font-sans">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{settings.locationAddress || 'Nuremberg, Bavaria — Germany'}</span>
              </div>
            </div>

            {/* Column 2: Explore */}
            <div className="space-y-4">
              <h4 className="font-serif text-lg font-semibold text-terracotta-light tracking-wide">
                {t('footer.explore')}
              </h4>
              <ul className="space-y-1.5 text-sm font-sans">
                {[
                  { to: '/', label: t('nav.home') },
                  { to: '/eventos', label: t('nav.workshops') },
                  { to: '/galeria', label: t('nav.gallery') },
                  { to: '/aprende', label: t('nav.learn') },
                  { to: '/sobre-mi', label: t('nav.about') },
                ].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-offwhite/85 hover:text-terracotta-light transition-colors inline-flex items-center py-1"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href="/#faq"
                    className="text-offwhite/85 hover:text-terracotta-light transition-colors inline-flex items-center py-1"
                  >
                    {t('faq.title')}
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Community & Audio */}
            <div className="space-y-4">
              <h4 className="font-serif text-lg font-semibold text-terracotta-light tracking-wide">
                {t('footer.connect')}
              </h4>
              <p className="text-sm text-offwhite/85 font-sans leading-relaxed">
                {language === 'es'
                  ? 'Acompáñanos en Instagram, únete al círculo de WhatsApp o escucha nuestra música en Spotify.'
                  : 'Follow @the.heartritual on Instagram, join our WhatsApp circle, or listen on Spotify.'}
              </p>
              <div className="flex items-center flex-wrap gap-2.5 pt-1">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full bg-earth hover:bg-terracotta-dark text-offwhite-pure transition-colors flex items-center justify-center"
                  aria-label="Instagram"
                  title="Instagram @the.heartritual"
                >
                  <Instagram className="w-4 h-4" />
                </a>

                <a
                  href={settings.whatsappGroupLink || whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full bg-earth hover:bg-sage text-offwhite-pure transition-colors flex items-center justify-center"
                  aria-label="WhatsApp Community"
                  title="WhatsApp Community"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>

                <a
                  href={spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full bg-earth hover:bg-sage text-offwhite-pure transition-colors flex items-center justify-center"
                  aria-label="Spotify Playlist"
                  title="Spotify Playlist"
                >
                  <Headphones className="w-4 h-4" />
                </a>

                {podcastUrl ? (
                  <a
                    href={podcastUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full bg-earth hover:bg-rose-dark text-offwhite-pure transition-colors flex items-center justify-center"
                    aria-label="Spotify Podcast"
                    title="Podcast"
                  >
                    <Radio className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    to="/aprende"
                    className="w-11 h-11 rounded-full bg-earth hover:bg-rose-dark text-offwhite-pure transition-colors flex items-center justify-center"
                    aria-label="Podcast"
                    title="Podcast"
                  >
                    <Radio className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>

            {/* Column 4: Substack Newsletter */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-terracotta-light shrink-0" />
                <h4 className="font-serif text-lg font-semibold text-terracotta-light tracking-wide">
                  {t('footer.newsletterTitle')}
                </h4>
              </div>
              <p className="text-sm text-offwhite/85 font-sans leading-relaxed">
                {t('footer.newsletterDesc')}
              </p>

              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <div className="relative">
                  <label htmlFor="footer-email" className="sr-only">
                    {t('footer.newsletterPlaceholder')}
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('footer.newsletterPlaceholder')}
                    className="w-full px-4 py-3 pr-12 text-base sm:text-sm rounded-full bg-earth border border-offwhite-pure/25 text-offwhite-pure placeholder:text-offwhite/65 focus:outline-none focus:border-terracotta-light"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-terracotta-light text-earth-deep hover:bg-offwhite-pure transition-colors flex items-center justify-center"
                    aria-label={language === 'es' ? 'Suscribirse en Substack' : 'Subscribe on Substack'}
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <a
                    href={substackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs text-terracotta-light hover:text-offwhite-pure transition-colors font-sans font-medium"
                  >
                    <span>{language === 'es' ? 'Leer en Substack' : 'Read on Substack'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <span className="text-xs text-offwhite/75 font-sans">
                    {t('footer.newsletterNote')}
                  </span>
                </div>
              </form>
            </div>
          </div>

          {/* Bottom Bar (Fixed duplicate copyright + real legal modals!) */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-offwhite/80 font-sans gap-4">
            <p>
              © {currentYear} {t('footer.copyrightText')}
            </p>
            <div className="flex items-center space-x-5">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-terracotta-light transition-colors underline-offset-4 hover:underline py-1"
              >
                {t('footer.privacy')}
              </button>
              <span aria-hidden="true" className="text-offwhite/40">
                ·
              </span>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-terracotta-light transition-colors underline-offset-4 hover:underline py-1"
              >
                {t('footer.terms')}
              </button>
            </div>
          </div>
        </div>
      </footer>

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </>
  );
}
