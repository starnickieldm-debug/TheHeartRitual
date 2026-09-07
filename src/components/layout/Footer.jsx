import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Instagram, Send, MapPin, CheckCircle2, ExternalLink, Radio } from 'lucide-react';
import { useSiteSettings } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { settings } = useSiteSettings();
  const { language, t } = useLanguage();

  const substackUrl = settings.substackUrl || 'https://substack.com/@theheartritual';
  const spotifyUrl =
    settings.spotifyPlaylistUrl ||
    'https://open.spotify.com/playlist/0DFICFE2hgMizCZ5JNzVdc?si=u25tphOOSf-AllOsooDuKw&utm_source=whatsapp&pi=S3pDWYXcQeivA';
  const podcastUrl = settings.spotifyPodcastUrl || '';

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      const target = substackUrl.includes('?')
        ? `${substackUrl}&email=${encodeURIComponent(email)}`
        : `${substackUrl}/subscribe?email=${encodeURIComponent(email)}`;
      window.open(target, '_blank');
      setEmail('');
    } else {
      window.open(substackUrl, '_blank');
    }
  };

  const instagramUrl = settings.instagramHandle?.startsWith('http')
    ? settings.instagramHandle
    : `https://instagram.com/${(settings.instagramHandle || 'the.heartritual').replace('@', '')}`;

  const whatsappUrl = `https://wa.me/${(settings.whatsappNumber || '491758117303').replace(/[^0-9]/g, '')}`;

  return (
    <footer className="bg-earth-dark text-offwhite-pure pt-16 pb-12 relative overflow-hidden border-t-4 border-terracotta/40">
      {/* Decorative background glows */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-terracotta/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-sage/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 pb-12 border-b border-earth-light/25">
          {/* Column 1: Brand & Philosophy */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img
                src="/images/logo-emblem.png"
                alt="The Heart Ritual"
                className="w-10 h-10 object-contain drop-shadow-md brightness-110"
              />
              <span className="font-dancing text-3xl font-bold text-offwhite-pure">
                {settings.heroTitle || 'The Heart Ritual'}
              </span>
            </div>
            <p className="font-serif text-sm text-offwhite/80 leading-relaxed">
              {t('footer.tagline')}
            </p>
            <div className="flex items-center space-x-2 text-xs text-terracotta-light font-sans">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{settings.locationAddress || 'Nuremberg, Bavaria — Germany'}</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-dancing text-2xl font-bold text-terracotta-light">
              {t('footer.explore')}
            </h4>
            <ul className="space-y-1 sm:space-y-2.5 text-sm font-sans">
              <li>
                <Link
                  to="/"
                  className="text-offwhite/80 hover:text-terracotta-light transition-colors flex items-center space-x-1.5 py-1.5 sm:py-0.5"
                >
                  <span className="text-terracotta">›</span>
                  <span>{t('nav.home')}</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/eventos"
                  className="text-offwhite/80 hover:text-terracotta-light transition-colors flex items-center space-x-1.5 py-1.5 sm:py-0.5"
                >
                  <span className="text-terracotta">›</span>
                  <span>{t('nav.workshops')}</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/aprende"
                  className="text-offwhite/80 hover:text-terracotta-light transition-colors flex items-center space-x-1.5 py-1.5 sm:py-0.5"
                >
                  <span className="text-terracotta">›</span>
                  <span>{t('nav.learn')}</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/galeria"
                  className="text-offwhite/80 hover:text-terracotta-light transition-colors flex items-center space-x-1.5 py-1.5 sm:py-0.5"
                >
                  <span className="text-terracotta">›</span>
                  <span>{t('nav.gallery')}</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/sobre-mi"
                  className="text-offwhite/80 hover:text-terracotta-light transition-colors flex items-center space-x-1.5 py-1.5 sm:py-0.5"
                >
                  <span className="text-terracotta">›</span>
                  <span>{t('nav.about')}</span>
                </Link>
              </li>
              <li>
                <a
                  href="/#faq"
                  className="text-offwhite/80 hover:text-terracotta-light transition-colors flex items-center space-x-1.5 py-1.5 sm:py-0.5"
                >
                  <span className="text-terracotta">›</span>
                  <span>{t('faq.title') || 'FAQ'}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Community, Social & Spotify */}
          <div className="space-y-4">
            <h4 className="font-dancing text-2xl font-bold text-terracotta-light">
              {t('footer.connect')}
            </h4>
            <p className="text-sm text-offwhite/80 font-serif">
              {language === 'es'
                ? 'Sigue a @the.heartritual en Instagram, únete al grupo de WhatsApp y escucha nuestra música en Spotify.'
                : 'Follow @the.heartritual on Instagram, join our WhatsApp circle, and listen to our Spotify playlist.'}
            </p>
            <div className="flex items-center space-x-3 pt-2">
              {/* Instagram */}
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-earth hover:bg-terracotta text-offwhite transition-all duration-300 hover:scale-110 shadow-sm"
                aria-label="Instagram"
                title="Instagram @the.heartritual"
              >
                <Instagram className="w-5 h-5" />
              </a>

              {/* WhatsApp */}
              <a
                href={settings.whatsappGroupLink || whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-earth hover:bg-[#25D366] text-offwhite transition-all duration-300 hover:scale-110 shadow-sm"
                aria-label="WhatsApp Community"
                title="WhatsApp Group"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.771.815 2.796.815 3.18 0 5.766-2.587 5.767-5.767.001-3.182-2.584-5.767-5.767-5.767zm0 10.518c-.899 0-1.637-.253-2.378-.692l-.17-.101-1.764.463.471-1.72-.112-.178c-.482-.767-.736-1.532-.736-2.524 0-2.618 2.13-4.748 4.749-4.748 2.619 0 4.748 2.13 4.748 4.748 0 2.62-2.129 4.752-4.748 4.752zm3.327-3.52c-.183-.092-1.082-.534-1.25-.595-.168-.061-.29-.092-.412.092-.122.183-.473.595-.58.718-.107.122-.214.137-.397.046-.183-.092-.773-.285-1.472-.908-.544-.485-.912-1.085-1.019-1.268-.107-.183-.011-.282.08-.373.083-.082.183-.214.275-.32.091-.107.122-.183.183-.306.061-.122.031-.229-.015-.32-.046-.092-.412-.992-.565-1.358-.148-.357-.298-.308-.412-.314l-.351-.006c-.122 0-.32.046-.488.229-.168.183-.641.626-.641 1.527 0 .901.656 1.771.748 1.893.092.122 1.291 1.972 3.128 2.764.437.189.778.301 1.044.386.439.14.839.12 1.155.073.353-.053 1.082-.443 1.235-.87.153-.427.153-.794.107-.87-.046-.076-.168-.122-.351-.214z" />
                </svg>
              </a>

              {/* Spotify Playlist */}
              <a
                href={spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-earth hover:bg-[#1DB954] text-offwhite transition-all duration-300 hover:scale-110 shadow-sm"
                aria-label="Spotify Playlist"
                title="Spotify Playlist"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.495 17.306c-.215.353-.673.465-1.026.25-2.812-1.718-6.353-2.107-10.523-1.155-.403.092-.803-.16-.895-.563-.092-.403.16-.803.563-.895 4.57-1.044 8.473-.598 11.63 1.336.354.216.466.674.251 1.027zm1.467-3.262c-.27.441-.85.58-1.291.31-3.218-1.978-8.125-2.55-11.932-1.394-.496.15-1.024-.132-1.174-.627-.15-.495.132-1.023.627-1.173 4.356-1.322 9.774-.682 13.46 1.593.441.27.58.85.31 1.291zm.127-3.393c-3.857-2.29-10.222-2.502-13.91-1.382-.591.18-1.218-.16-1.398-.751-.18-.592.16-1.218.751-1.399 4.24-1.288 11.274-1.042 15.714 1.595.53.314.704 1.002.39 1.532-.314.53-1.002.704-1.532.39z" />
                </svg>
              </a>

              {/* Podcast */}
              {podcastUrl ? (
                <a
                  href={podcastUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-earth hover:bg-rose-dark text-offwhite transition-all duration-300 hover:scale-110 shadow-sm"
                  aria-label="Spotify Podcast"
                  title="Podcast"
                >
                  <Radio className="w-5 h-5" />
                </a>
              ) : (
                <Link
                  to="/aprende"
                  className="p-3 rounded-full bg-earth hover:bg-rose-dark text-offwhite transition-all duration-300 hover:scale-110 shadow-sm"
                  aria-label="Podcast"
                  title="Podcast"
                >
                  <Radio className="w-5 h-5" />
                </Link>
              )}
            </div>
          </div>

          {/* Column 4: Substack Newsletter */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-xl">💌</span>
              <h4 className="font-dancing text-2xl font-bold text-terracotta-light">
                {t('footer.newsletterTitle')}
              </h4>
            </div>
            <p className="text-sm text-offwhite/80 font-serif">
              {t('footer.newsletterDesc')}
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('footer.newsletterPlaceholder')}
                  className="w-full px-4 py-3 sm:py-2.5 pr-11 text-base sm:text-xs rounded-full bg-earth border border-earth-light/40 text-offwhite placeholder:text-offwhite/40 focus:outline-none focus:border-terracotta"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 p-2 sm:p-1.5 rounded-full bg-terracotta text-earth-dark hover:bg-terracotta-light transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
                  aria-label="Subscribe to Substack"
                  title="Suscribirse en Substack"
                >
                  <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>

              <div className="flex items-center justify-between pt-1">
                <a
                  href={substackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs text-terracotta-light hover:text-offwhite transition-colors font-sans font-medium"
                >
                  <span>{language === 'es' ? 'Leer en Substack' : 'Read on Substack'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <span className="text-[10px] text-offwhite/60 font-sans">
                  {t('footer.newsletterNote')}
                </span>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-offwhite/70 font-sans gap-4">
          <p>© 2026 The Heart Ritual | {t('footer.copyright')} <span className="text-terracotta">💛</span> {t('footer.inNuremberg')}</p>
          <div className="flex items-center space-x-4">
            <span className="hover:text-terracotta-light transition-colors cursor-pointer">{t('footer.privacy')}</span>
            <span>•</span>
            <span className="hover:text-terracotta-light transition-colors cursor-pointer">{t('footer.terms')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
